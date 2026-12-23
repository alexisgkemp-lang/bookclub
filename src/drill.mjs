// Speak-drill scoring: match what a learner said against the target sentence.
//
// Design rules (from the accuracy review):
// - ASR evidence and sound judgement are separate layers. This module ONLY
//   reports what the recognizer heard: per-word status + substitution pairs
//   ("think" was heard as "sink"). The LLM ear (worker layer) interprets.
// - Never punish recognizer noise: words are graded at UNIT level through the
//   same canonUnits canonicalisation the reader's karaoke trusts, so
//   "twenty-one"/"21", "don't"/"dont" and number spellings always match.
// - Feel-good comes from framing and progress elsewhere; the numbers here
//   stay honest.

import { canonUnits, normWord } from "./text-pipeline.mjs";

// Filler words the recognizer may add or the learner may say — never scored.
export const FILLERS = new Set(["um", "uh", "erm", "er", "hmm", "mm", "mhm", "hm"]);

// Function words weigh less than content words when scoring.
const STOPWORDS = new Set([
  "a", "an", "the", "of", "to", "in", "on", "at", "for", "and", "or", "but",
  "is", "are", "was", "were", "be", "been", "am", "do", "does", "did", "so",
  "as", "that", "this", "it", "its", "you", "your", "i", "me", "my", "we",
  "us", "our", "they", "them", "their", "he", "she", "his", "her", "with",
  "from", "by", "up", "down", "out", "off", "than", "then", "there", "here",
  "would", "will", "can", "could", "should", "shall", "may", "might", "have",
  "has", "had", "not", "no", "if", "when", "who", "what", "which", "how"
]);

const weight = (norm) => (STOPWORDS.has(norm) ? 1 : 1.6);

// Display tokens for a target sentence: keep the printed word (punctuation
// and all) alongside its canonical units for matching. Every whitespace
// token is kept (even punctuation-only ones) so token indexes line up 1:1
// with the spans the browser renders.
export function targetTokens(sentence) {
  return String(sentence)
    .split(/\s+/)
    .filter(Boolean)
    .map((display) => {
      const units = canonUnits(display);
      return {
        display,
        units,
        norm: units.join(" "),
        // no spoken units = nothing to score (punctuation-only tokens)
        weight: units.length ? Math.max(...units.map(weight)) : 0
      };
    });
}

function levenshtein(a, b) {
  if (Math.abs(a.length - b.length) > 2) return 99;
  const prev = Array.from({ length: b.length + 1 }, (_, i) => i);
  for (let i = 1; i <= a.length; i += 1) {
    let diag = prev[0];
    prev[0] = i;
    for (let j = 1; j <= b.length; j += 1) {
      const tmp = prev[j];
      prev[j] = Math.min(
        prev[j] + 1,
        prev[j - 1] + 1,
        diag + (a[i - 1] === b[j - 1] ? 0 : 1)
      );
      diag = tmp;
    }
  }
  return prev[b.length];
}

// "Near" = recognisably attempted: same word family ("walked"/"walk",
// "sinks"/"sink") or a one-letter miss ("thre"/"three").
function nearMatch(a, b) {
  if (a === b) return true;
  if (a.length >= 4 && b.length >= 4 && (a.startsWith(b) || b.startsWith(a))) {
    return Math.abs(a.length - b.length) <= 3;
  }
  return a.length >= 3 && b.length >= 3 && levenshtein(a, b) <= 1;
}

// Unit-level alignment (Needleman-Wunsch). Sequences are tiny (≤30 units),
// so the full DP is cheap and gives true alignments in the presence of
// substitutions and dropped words — the greedy walk in mapWordsToTokens is
// tuned for near-identical sequences and learner speech isn't that.
function alignUnits(expected, heard) {
  const n = expected.length;
  const m = heard.length;
  const gap = 1;
  const cost = (e, h) => (e === h ? 0 : nearMatch(e, h) ? 0.4 : 1.1);

  const dp = Array.from({ length: n + 1 }, () => new Float64Array(m + 1));
  for (let i = 1; i <= n; i += 1) dp[i][0] = i * gap;
  for (let j = 1; j <= m; j += 1) dp[0][j] = j * gap;
  for (let i = 1; i <= n; i += 1) {
    for (let j = 1; j <= m; j += 1) {
      dp[i][j] = Math.min(
        dp[i - 1][j - 1] + cost(expected[i - 1], heard[j - 1]),
        dp[i - 1][j] + gap,
        dp[i][j - 1] + gap
      );
    }
  }

  const ops = [];
  let i = n;
  let j = m;
  while (i > 0 || j > 0) {
    // tie-break order matters: preferring "miss" on equal cost makes
    // matches land LEFTMOST (heard words light the earliest plausible
    // target words) instead of drifting to later repeats — "I think"
    // must light the first "think", not the second.
    if (i > 0 && dp[i][j] === dp[i - 1][j] + gap) {
      ops.push({ type: "miss", e: expected[i - 1], hi: null });
      i -= 1;
    } else if (i > 0 && j > 0 &&
        dp[i][j] === dp[i - 1][j - 1] + cost(expected[i - 1], heard[j - 1])) {
      const e = expected[i - 1];
      const h = heard[j - 1];
      ops.push({ type: e === h ? "match" : nearMatch(e, h) ? "near" : "sub", e, h, hi: j - 1 });
      i -= 1;
      j -= 1;
    } else {
      ops.push({ type: "extra", h: heard[j - 1], hi: j - 1 });
      j -= 1;
    }
  }
  return ops.reverse();
}

// Match a target sentence against what the recognizer heard.
//   heardWords: [{ word, start, end }]  (Scribe shape, fillers allowed)
// Returns per-token status + substitution pairs + extra words.
export function matchAttempt(sentence, heardWords) {
  const tokens = targetTokens(sentence);

  // Flatten both sides to canonical units; remember which token/heard-word
  // each unit came from so timings and evidence survive the expansion.
  const expected = [];
  tokens.forEach((tok, ti) => {
    for (const u of tok.units) expected.push({ norm: u, ti });
  });

  const heard = [];
  const keptWords = [];
  for (const w of heardWords || []) {
    const raw = String(w.word || "").trim();
    if (!raw || /^[[({].*[\])}]$/.test(raw)) continue; // audio events like [laughter]
    const units = canonUnits(raw);
    if (!units.length) continue;
    const fillers = units.every((u) => FILLERS.has(u));
    const idx = keptWords.length;
    keptWords.push({ display: raw, start: w.start, end: w.end, fillers });
    if (fillers) continue;
    for (const u of units) heard.push({ norm: u, wi: idx });
  }

  const ops = alignUnits(expected.map((e) => e.norm), heard.map((h) => h.norm));

  const perToken = tokens.map((tok, ti) => ({
    display: tok.display,
    ti,
    weight: tok.weight,
    status: "missed",
    heard: null,
    start: null,
    end: null,
    units: []
  }));
  const extras = [];
  const unitStatus = tokens.map(() => []);

  // Walk the ops in expected-order with a moving token pointer: expected
  // units were emitted token by token, so sequential ops map 1:1 in order.
  let expPtr = 0;
  for (const op of ops) {
    if (op.type === "extra") {
      const w = keptWords[heard[op.hi].wi];
      extras.push({ word: w.display, start: w.start, end: w.end });
      continue;
    }
    // consume expected units in order; "miss"/"match"/"near"/"sub" all
    // consume exactly one expected unit
    const expectedUnit = expected[expPtr];
    expPtr += 1;
    unitStatus[expectedUnit.ti].push(op);
    if (op.hi !== null && op.hi !== undefined) {
      const w = keptWords[heard[op.hi].wi];
      const t = perToken[expectedUnit.ti];
      t.start = t.start === null ? w.start : Math.min(t.start, w.start);
      t.end = t.end === null ? w.end : Math.max(t.end, w.end);
    }
  }

  for (const t of perToken) {
    const opsFor = unitStatus[t.ti];
    const heardBits = opsFor.filter((o) => o.hi !== null && o.hi !== undefined)
      .map((o) => keptWords[heard[o.hi].wi].display);
    t.heard = heardBits.length ? heardBits.join(" ") : null;

    // punctuation-only tokens carry nothing to say — never "missed"
    if (!tokens[t.ti].units.length) {
      t.status = "clean";
      continue;
    }
    const kinds = new Set(opsFor.map((o) => o.type));
    if (kinds.has("match") && !kinds.has("sub") && !kinds.has("miss") && !kinds.has("near")) {
      t.status = "clean";
    } else if (kinds.has("match") || kinds.has("near")) {
      // partially right ("thirty-three" heard "thirty-free")
      t.status = "near";
    } else if (t.heard) {
      t.status = "substituted";
    } else {
      t.status = "missed";
    }
  }

  return { tokens: perToken, extras };
}

// Delivery metrics: pace and hesitations vs the model take's timings.
// Pure measurement — no LLM, no opinions.
export function deliveryMetrics(modelWords, heardWords, perToken) {
  const heard = (heardWords || []).filter((w) => Number.isFinite(w.end));
  const model = (modelWords || []).filter((w) => Number.isFinite(w.end));
  const out = {
    heardDuration: null, modelDuration: null, paceRatio: null,
    hesitations: 0, longestGap: 0, rhythmScore: null
  };
  if (!heard.length || !model.length) return out;

  const span = (ws) => Math.max(...ws.map((w) => w.end)) - Math.min(...ws.map((w) => w.start));
  // pace is measured on the TARGET sentence's own delivery (its token
  // windows), not the whole recording — a repeated line or stray audio at
  // the edges must never read as "slow"
  const tokenTimes = (perToken || []).filter((t) => Number.isFinite(t.start) && Number.isFinite(t.end));
  const spoken = (perToken || []).filter((t) => t.status !== "missed").length;
  const target = (perToken || []).length || 1;
  const useTokens = tokenTimes.length >= 2 && tokenTimes.length >= Math.max(2, target * 0.5);
  out.heardDuration = round2(useTokens ? span(tokenTimes) : span(heard));
  out.modelDuration = round2(span(model));

  const modelRate = model.length / out.modelDuration;   // words/sec
  const heardRate = spoken / out.heardDuration;
  out.paceRatio = out.modelDuration ? round2(heardRate / modelRate) : null;

  // internal gaps (between consecutive spoken words) — hesitations
  const sorted = [...heard].sort((a, b) => a.start - b.start);
  for (let i = 1; i < sorted.length; i += 1) {
    const gap = sorted[i].start - sorted[i - 1].end;
    if (gap > 0.6) {
      out.hesitations += 1;
      out.longestGap = Math.max(out.longestGap, gap);
    }
  }
  out.longestGap = round2(out.longestGap);

  let score = 100;
  // tempo band: 0.75x–1.33x the model's speed is natural STYLE — only
  // deviation beyond the band costs anything. Speaking slower is not a flaw.
  if (out.paceRatio !== null) {
    const deviation = Math.max(0, Math.abs(out.paceRatio - 1) - 0.25);
    score -= Math.min(25, deviation * 60);
  }
  score -= out.hesitations * 25;
  if (out.longestGap > 1.2) score -= 20;
  if (heard.length < target * 0.6) score -= 25; // gave up mid-sentence
  out.rhythmScore = Math.max(0, Math.round(score));
  return out;
}

const round2 = (n) => Math.round(n * 100) / 100;

const UNIT_POINTS = { match: 1, near: 0.6, sub: 0.25, miss: 0 };
const TOKEN_POINTS = { clean: 1, near: 0.6, substituted: 0.25, missed: 0 };

// Full score for an attempt. Two axes stay separate (intelligibility from the
// recognizer evidence; delivery from timing measurement) — never merged into
// one vanity number, but stars use a blend for the reward.
export function scoreAttempt({ sentence, modelWords, heardWords }) {
  const { tokens, extras } = matchAttempt(sentence, heardWords);
  const metrics = deliveryMetrics(modelWords, heardWords, tokens);

  let got = 0;
  let total = 0;
  for (const t of tokens) {
    total += t.weight;
    got += t.weight * TOKEN_POINTS[t.status];
  }
  const intelligibility = total ? Math.round((got / total) * 100) : 0;

  const substitutions = tokens
    .filter((t) => t.status === "substituted" || t.status === "near")
    .filter((t) => t.heard && t.heard.toLowerCase() !== t.display.toLowerCase())
    .map((t) => ({ target: t.display, heard: t.heard }));

  const combined = Math.round(intelligibility * 0.72 + (metrics.rhythmScore ?? 0) * 0.28);
  let stars = combined >= 85 ? 3 : combined >= 65 ? 2 : combined >= 40 ? 1 : 0;
  // "Perfect" must never coexist with a red word: if a word didn't come
  // through, the reward caps at 2 stars however good the rest was
  const hasRed = tokens.some((t) => t.status === "substituted" || t.status === "missed");
  if (hasRed) stars = Math.min(stars, 2);

  return {
    tokens,
    extras,
    substitutions,
    metrics,
    intelligibility,
    combined,
    stars
  };
}

// ---------------------------------------------------------------------------
// THE MARKS — the glance layer. Pure mapping from scores to the three
// engraved semiotics' states: the Inked Line (a bar per word), the Two Waves
// (onset arrays), the ˈ (stress verdict). The SVGs only draw what this says.
// ---------------------------------------------------------------------------

export function markStates({ tokens, stress, rhythm } = {}) {
  // the Inked Line: one bar per word — solid=came through, light=nearly,
  // hollow=wrong word, gap=missing
  const line = (tokens || []).map((t) => ({
    width: Math.max(4, Math.min(26, stripPunct(t.display || "•").length * 5 + 4)),
    state: t.status === "clean" ? "solid"
      : t.status === "near" ? "light"
      : t.status === "substituted" ? "hollow"
      : "gap"
  }));

  // the Two Waves: onset patterns (already normalised 0..1) — the ghost is
  // the model's beat, the navy is the learner's; matched = one clean stroke
  const waves = {
    model: (rhythm?.model || []).filter((x) => Number.isFinite(x)),
    user: (rhythm?.user || []).filter((x) => Number.isFinite(x))
  };

  // the ˈ: filled = the beat landed, hollow = flattened, over = punched
  const inversions = stress?.inversions || [];
  const stressState = !stress ? "none"
    : inversions.some((i) => i.kind === "over") ? "over"
    : inversions.some((i) => i.kind === "missed")
      || (Number.isFinite(stress.agreement) && stress.agreement < 0.5) ? "hollow"
      : "landed";

  return { line, waves, stress: stressState };
}

// ---------------------------------------------------------------------------
// THE WORD MARK — the sentence IS the scoreboard (anti-Duolingo: one clean
// sentence per screen, no chrome). Three sizes carry the stress aim, an
// underline carries connectedness, washes carry the stress verdict, ink
// colour carries word accuracy. All pure — fixtures pin every mapping.
// ---------------------------------------------------------------------------

// sizes from the answer key: the sentence's silhouette IS the stress profile
export function sizeTiers(keyScores) {
  return (keyScores || []).map((s) => (s >= 0.75 ? "large" : s >= 0.4 ? "mid" : "small"));
}

// which adjacent words the MODEL joins — the target line's segments
// (connected speech shows as one stroke; breaks land at pauses)
export function linkSegments(modelWindows, threshold = 0.15) {
  const links = [];
  for (let i = 0; i < (modelWindows || []).length - 1; i += 1) {
    const a = modelWindows[i];
    const b = modelWindows[i + 1];
    const gap = Number.isFinite(a?.end) && Number.isFinite(b?.start) ? b.start - a.end : null;
    links.push(gap !== null && gap <= threshold);
  }
  return links;
}

// the LEARNER's line over those segments: solid where they linked, wavy
// where they hesitated, broken where they fell behind or lost a word
export function learnerLine(modelLinks, userTokens, behind = [], gapLimit = 0.35) {
  return (modelLinks || []).map((linked, i) => {
    if (!linked) return "none";
    const a = userTokens[i];
    const b = userTokens[i + 1];
    const lost = behind.includes(i) || behind.includes(i + 1)
      || !Number.isFinite(a?.start) || !Number.isFinite(b?.start);
    if (lost) return "broken";
    const gap = b.start - a.end;
    if (gap <= gapLimit) return "solid";
    return gap <= gapLimit * 2 ? "wavy" : "broken";
  });
}

// the WASH behind the words: where the learner's beat landed (warm), where
// it was punched too hard (amber), nothing where it was flattened. The same
// noise discipline as inversions: "over" needs score AND rank extremes.
export function stressWash(modelScores, userScores) {
  const n = Math.min((modelScores || []).length, (userScores || []).length);
  const u = (userScores || []).slice(0, n);
  const m = (modelScores || []).slice(0, n);
  const ru = ranks(u);
  return Array.from({ length: n }, (_, i) => {
    if (m[i] >= 0.55 && u[i] >= 0.45) return "landed";
    if (u[i] >= 0.85 && m[i] <= 0.2 && ru[i] >= n - 1) return "over";
    return "none";
  });
}

// KEEP-UP: the pacer (its realised pop windows) leads, the learner chases —
// the game that makes reading aloud the point. A word counts as kept-up if
// the learner had STARTED it before the pacer moved on (window end + grace).
// Missed words are behind; being early always counts as kept-up; words the
// pop never reached (a stalled take) are never counted against anyone.
export function keepUp(pacerWindows, userTokens, grace = 0.6) {
  const total = (userTokens || []).length;
  const behind = [];
  let kept = 0;
  for (let i = 0; i < total; i += 1) {
    const p = (pacerWindows || [])[i];
    const u = userTokens[i];
    if (!u) continue;
    if (!p || !Number.isFinite(p.end)) {
      if (Number.isFinite(u.start)) kept += 1;
      continue;
    }
    const ok = Number.isFinite(u.start) && u.start <= p.end + grace;
    if (ok) kept += 1;
    else behind.push(i);
  }
  return { kept, total, behind };
}

// Split a recording into attempts at LONG silences (> minGap seconds).
// Hesitations inside a sentence stay part of the attempt (they are measured
// as hesitations); only genuine gaps between tries split.
export function splitAttempts(heardWords, minGap = 2.5) {
  const words = (heardWords || []).filter((w) => Number.isFinite(w.start) && Number.isFinite(w.end));
  const out = [];
  let cur = [];
  for (const w of words) {
    if (cur.length && w.start - cur[cur.length - 1].end > minGap) {
      out.push(cur);
      cur = [];
    }
    cur.push(w);
  }
  if (cur.length) out.push(cur);
  return out.length ? out : [heardWords || []];
}

// BEST ATTEMPT WINS: a recording may hold repeats or babble around the take.
// Scoring a MIX across copies produced phantom substitutions and false
// stress inversions (the doubled-take artifact that nagged clean takes) —
// each attempt is scored alone and the best one stands. Every attempt
// contains its own honest try, and babble around it can never hurt.
export function scoreBestAttempt({ sentence, modelWords, heardWords, minGap = 2.5 }) {
  const segments = splitAttempts(heardWords, minGap);
  let best = null;
  let bestHeard = [];
  for (const seg of segments) {
    const r = scoreAttempt({ sentence, modelWords, heardWords: seg });
    if (!best || r.combined > best.combined) {
      best = r;
      bestHeard = seg;
    }
  }
  return { score: best, heardWords: bestHeard };
}

// Live prefix matching for the streaming pop-in: which target words have we
// heard SO FAR. Partials revise themselves ("I think 13." -> "I think 33 of
// them…"), so results are monotonic — words only ever refine (pending ->
// near -> heard) and never jump back. Pass the previous states in.
const LIVE_RANK = { pending: 0, wrong: 0, near: 1, heard: 2 };

export function matchPartial(sentence, heardWords, prevStates = []) {
  const { tokens } = matchAttempt(sentence, heardWords);
  return tokens.map((t, i) => {
    let live = t.status === "clean" ? "heard"
      : t.status === "near" ? "near"
      : t.status === "substituted" ? "wrong"
      : "pending";
    if (!t.weight) live = "heard"; // punctuation-only: nothing to hear
    const prev = prevStates[i]?.live;
    if (prev && LIVE_RANK[prev] > LIVE_RANK[live]) live = prev;
    return { display: t.display, live };
  });
}

// Two tiers of live evidence (the faded -> bold pop-in):
// - base states come from COMMITTED words (engine-committed early words and
//   final results): heard/near are bold and sticky
// - tentative states come from the interim hypothesis, which REVISES
//   ("I think" -> "I first" -> "I think 33"): words it supports are shown
//   faded ("early") and may be taken back at any moment
export function mixLive(base, tentative) {
  return base.map((t, i) => {
    if (t.live === "heard" || t.live === "near" || t.live === "wrong") return t;
    const tent = tentative[i]?.live;
    if (tent === "heard" || tent === "near") return { display: t.display, live: "early" };
    return t;
  });
}

// ---------------------------------------------------------------------------
// Language-point checks: the meaningful coaching layer. Every drill's friction
// point is measurable (gaps, substitutions, compression, stress) — these
// FACTS are the feedback; the LLM only phrases them. Deterministic, so a
// perfect take can never be nagged with invented nitpicks.
// ---------------------------------------------------------------------------

const stripPunct = (s) => String(s).toLowerCase().replace(/^[^\p{L}\p{N}]+|[^\p{L}\p{N}]+$/gu, "");

// find phrase words in order (each search starts after the previous hit)
function sequentialFind(tokens, words) {
  const out = [];
  let cursor = 0;
  for (const word of words) {
    let hit = -1;
    for (let i = cursor; i < tokens.length; i += 1) {
      if (stripPunct(tokens[i].display) === stripPunct(word)) { hit = i; break; }
    }
    out.push(hit >= 0 ? tokens[hit] : null);
    if (hit >= 0) cursor = hit + 1;
  }
  return out;
}

const spanOf = (toks) => {
  const withTime = toks.filter((t) => t && Number.isFinite(t.start) && Number.isFinite(t.end));
  if (withTime.length < 2) return null;
  return Math.max(...withTime.map((t) => t.end)) - Math.min(...withTime.map((t) => t.start));
};

// checks: data from drills.mjs; score: the speak-score result (tokens with
// timings + extras + substitutions); modelWords: the model take's timings.
export function runChecks(checks, sentence, score, modelWords) {
  const tokens = score?.tokens || [];
  const extras = score?.extras || [];
  const modelTokens = (modelWords && modelWords.length)
    ? matchAttempt(sentence, modelWords).tokens
    : [];
  const out = [];

  for (const check of checks || []) {
    const result = { id: check.id, label: check.label, pass: null, detail: "not enough data" };

    if (check.type === "phrase_gaps") {
      const toks = sequentialFind(tokens, check.words);
      if (toks.some((t) => !t || t.status === "missed")) {
        result.detail = "some of these words were missed";
      } else {
        const gaps = [];
        for (let i = 1; i < toks.length; i += 1) {
          if (Number.isFinite(toks[i].start) && Number.isFinite(toks[i - 1].end)) {
            gaps.push(Math.max(0, toks[i].start - toks[i - 1].end));
          }
        }
        if (!gaps.length) {
          result.detail = "no timings measured";
        } else {
          const worst = Math.max(...gaps);
          result.pass = worst <= check.maxGap;
          result.detail = `longest gap ${Math.round(worst * 1000)}ms (one beat = under ${Math.round(check.maxGap * 1000)}ms)`;
        }
      }
    } else if (check.type === "clean_words") {
      const toks = sequentialFind(tokens, check.words);
      if (toks.some((t) => !t)) {
        result.detail = "some of these words were missed";
      } else {
        const bad = toks.filter((t) => t.status !== "clean");
        result.pass = bad.length === 0;
        result.detail = bad.length
          ? `heard as ${bad.map((t) => `“${t.heard || t.status}”`).join(", ")}`
          : "every one came through clearly";
      }
    } else if (check.type === "no_extra") {
      // the trap word must not be heard at all — as an extra OR as the
      // recognizer's stand-in inside a target slot ("should OF" lands as a
      // substitution for "have", not an extra)
      const isHit = (w) => check.words.some((x) => stripPunct(w) === stripPunct(x));
      const hits = [
        ...extras.filter((e) => isHit(e.word)).map((e) => e.word),
        ...(score.substitutions || []).filter((s) => isHit(s.heard)).map((s) => s.heard)
      ];
      result.pass = hits.length === 0;
      result.detail = hits.length
        ? `“${hits[0]}” slipped in where it doesn't belong`
        : "no trap words in the take";
    } else if (check.type === "compression") {
      const userSpan = spanOf(sequentialFind(tokens, check.words));
      const modelSpan = spanOf(sequentialFind(modelTokens, check.words));
      if (userSpan === null || modelSpan === null) {
        result.detail = "no timings measured";
      } else {
        const ratio = check.ratio || 1.3;
        result.pass = userSpan <= modelSpan * ratio;
        result.detail = `your phrase ${Math.round(userSpan * 1000)}ms vs model ${Math.round(modelSpan * 1000)}ms`;
      }
    } else if (check.type === "stress") {
      const a = sequentialFind(tokens, [check.word])[0];
      const b = sequentialFind(tokens, [check.against])[0];
      const dur = (t) => (t && Number.isFinite(t.start) && Number.isFinite(t.end) ? t.end - t.start : null);
      const da = dur(a);
      const db = dur(b);
      if (da === null || db === null) {
        result.detail = "no timings measured";
      } else {
        result.pass = da >= db;
        result.detail = `“${check.word}” ${Math.round(da * 1000)}ms vs “${check.against}” ${Math.round(db * 1000)}ms`;
      }
    }

    out.push(result);
  }

  // Always-on system check: FLOW. The conversational band is 0.65–1.6x the
  // model's pace — within it, tempo is style; beyond it a super-slow (or
  // rushed) reading breaks connected speech. As named evidence it opens the
  // coaching gate, so a slow take is told — gently and specifically.
  const pace = score?.metrics?.paceRatio;
  if (Number.isFinite(pace)) {
    const ok = pace >= 0.65 && pace <= 1.6;
    out.push({
      id: "flow",
      label: "flows at conversational speed",
      pass: ok,
      detail: ok
        ? `pace ${pace}× the model — natural`
        : `pace ${pace}× the model — conversational is 0.65–1.6×`
    });
  }
  return out;
}

// ---------------------------------------------------------------------------
// The three measurable factors — profiles compared against the model take,
// which IS the answer key (no accent rules, no absolute thresholds).
//   stress:  prominence = z(word duration) + z(word loudness) per take.
//            Loudness (RMS) comes from the PCM we already hold; when either
//            side lacks PCM the comparison degrades to duration-only, and
//            BOTH sides downgrade together so the scales stay comparable.
//   rhythm:  word onsets vs the model's onsets (the beat lanes).
// ---------------------------------------------------------------------------

// Stress cues (the "Gemini method", implemented in pure JS so the math is
// fixture-able in one place): per word
//   pitch      = 90th-percentile voiced F0 in semitones vs the speaker's own
//                median (cancels voice identity; 90th pct rejects mic clicks)
//   duration   = seconds per SYLLABLE, relative to the sentence average
//                (a 4-syllable weak word must not outscore a punched "NO!")
//   loudness   = RMS -> dB, minus the sentence's average dB (cancels mic gain)
// blended 0.45 / 0.35 / 0.20 -> z-scores -> min-max to 0.0-1.0. The final
// word's duration cue is halved: English pre-boundary lengthening would
// otherwise fake high stress on every sentence's last word.

export function syllableCount(word) {
  return String(word)
    .toLowerCase()
    .split(/[^a-z]+/)
    .filter(Boolean)
    .reduce((n, part) => {
      const groups = part
        .replace(/(?:[^laeiouy]es|[^laeiouy]e)$/, "")
        .match(/[aeiouy]{1,2}/g);
      return n + Math.max(1, groups ? groups.length : 1);
    }, 0) || 1;
}

// lightweight autocorrelation pitch detector: decimate to ~8kHz, 25ms
// frames / 20ms hop, voiced = enough energy + a clear periodicity peak.
// Everything runs in the DECIMATED time base so frame times are honest.
export function pitchTrack(samples, sampleRate = 16000) {
  const dec = Math.max(1, Math.round(sampleRate / 8000));
  const sr = sampleRate / dec;
  const n = Math.floor(samples.length / dec);
  const sig = new Float32Array(n);
  for (let i = 0; i < n; i += 1) sig[i] = samples[i * dec] / 32768;

  const frame = Math.round(sr * 0.025);
  const hop = Math.round(sr * 0.02);
  const minLag = Math.floor(sr / 400); // 400 Hz ceiling
  const maxLag = Math.ceil(sr / 60);   // 60 Hz floor
  const out = [];
  const corr = (start, lag) => {
    let sum = 0;
    for (let i = 0; i < frame; i += 1) sum += sig[start + i] * sig[start + i + lag];
    return sum;
  };

  for (let start = 0; start + frame + maxLag < n; start += hop) {
    let energy = 0;
    for (let i = 0; i < frame; i += 1) energy += sig[start + i] * sig[start + i];
    const rms = Math.sqrt(energy / frame);
    if (rms < 0.012) continue; // silence / unvoiced murmur

    const norm0 = energy || 1e-9;
    const corrs = [];
    let maxCorr = 0;
    for (let lag = minLag; lag <= maxLag; lag += 1) {
      const normed = corr(start, lag) / norm0;
      corrs.push(normed);
      if (normed > maxCorr) maxCorr = normed;
    }
    if (maxCorr <= 0.34) continue; // no periodicity: unvoiced

    // octave errors are the plague of autocorrelation: a subharmonic (2x, 3x
    // the period) can score marginally HIGHER than the fundamental. Among
    // near-equal peaks, take the SHORTEST lag — the true fundamental.
    let bestLag = 0;
    for (let i = 0; i < corrs.length; i += 1) {
      if (corrs[i] >= maxCorr * 0.92) { bestLag = minLag + i; break; }
    }
    if (!bestLag) bestLag = minLag + corrs.indexOf(maxCorr);

    // parabolic interpolation around the peak for sub-lag precision
    let lag = bestLag;
    if (bestLag > minLag && bestLag < maxLag) {
      const y0 = corr(start, bestLag - 1) / norm0;
      const y2 = corr(start, bestLag + 1) / norm0;
      const denom = y0 - 2 * (corr(start, bestLag) / norm0) + y2;
      if (Math.abs(denom) > 1e-9) lag = bestLag - 0.5 * (y2 - y0) / denom;
    }
    out.push({ t: start / sr, f0: sr / lag });
  }
  return out;
}

const median = (vals) => {
  const s = [...vals].sort((a, b) => a - b);
  return s.length ? s[Math.floor(s.length / 2)] : 0;
};
const percentile = (vals, p) => {
  const s = [...vals].sort((a, b) => a - b);
  return s.length ? s[Math.min(s.length - 1, Math.floor(s.length * p))] : 0;
};

// per-word acoustic cues from raw PCM16 samples + word timings
export function extractCues(samples, words, sampleRate = 16000) {
  const track = pitchTrack(samples, sampleRate);
  const allF0 = track.map((f) => f.f0);
  const fMedian = median(allF0) || 0;

  const rows = words.map((w) => {
    const syl = syllableCount(w.word);
    const dur = Math.max(0.02, w.end - w.start);
    const s0 = Math.max(0, Math.floor(w.start * sampleRate));
    const s1 = Math.min(samples.length, Math.floor(w.end * sampleRate));
    let sum = 0;
    let n = 0;
    for (let s = s0; s < s1; s += 1) {
      const v = samples[s] / 32768;
      sum += v * v;
      n += 1;
    }
    const rms = n ? Math.sqrt(sum / n) : 0;
    const voiced = track.filter((f) => f.t >= w.start - 0.01 && f.t <= w.end + 0.01).map((f) => f.f0);
    return {
      word: w.word,
      durSyl: dur / syl,
      f0: voiced.length ? percentile(voiced, 0.9) : 0,
      db: rms > 0 ? 20 * Math.log10(rms) : -90
    };
  });

  const meanDurSyl = rows.reduce((a, r) => a + r.durSyl, 0) / (rows.length || 1);
  const meanDb = rows.reduce((a, r) => a + r.db, 0) / (rows.length || 1);
  return rows.map((r) => ({
    word: r.word,
    pitchSemi: fMedian && r.f0 ? 12 * Math.log2(r.f0 / fMedian) : null,
    durNorm: meanDurSyl ? r.durSyl / meanDurSyl : 1,
    dbDelta: r.db - meanDb
  }));
}

// blend the three cues into one 0.0-1.0 score per word (the sentence's own
// relative stress pattern — no absolute thresholds, no accent rules)
export function blendCues(cues) {
  if (!cues.length) return [];
  const z = (vals) => {
    const m = vals.reduce((a, b) => a + b, 0) / vals.length;
    const sd = Math.sqrt(vals.reduce((a, b) => a + (b - m) ** 2, 0) / vals.length) || 1;
    return vals.map((v) => (v - m) / sd);
  };
  const hasPitch = cues.every((c) => Number.isFinite(c.pitchSemi));
  const pz = hasPitch ? z(cues.map((c) => c.pitchSemi)) : cues.map(() => null);
  const dz = z(cues.map((c) => c.durNorm));
  const lz = z(cues.map((c) => c.dbDelta));

  const raw = cues.map((c, i) => {
    // pre-boundary lengthening: the final word's duration cue is halved
    const durW = i === cues.length - 1 ? 0.35 * 0.5 : 0.35;
    if (hasPitch) return 0.45 * pz[i] + durW * dz[i] + 0.2 * lz[i];
    // no pitch track (unvoiced or no PCM): re-normalise dur + loudness
    const wSum = durW + 0.2;
    return (durW * dz[i] + 0.2 * lz[i]) / wSum;
  });
  const lo = Math.min(...raw);
  const hi = Math.max(...raw);
  const range = hi - lo;
  const scores = raw.map((v) => round2(range ? (v - lo) / range : 0.5));

  // FLATNESS: z-scores always spread (they're standardized), so a monotone
  // take hides inside them. Measure flatness on the RAW cues instead.
  const std = (vals) => {
    const m = vals.reduce((a, b) => a + b, 0) / (vals.length || 1);
    return Math.sqrt(vals.reduce((a, b) => a + (b - m) ** 2, 0) / (vals.length || 1));
  };
  const spread = round2(Math.max(0, Math.min(1,
    0.6 * Math.min(1, std(cues.map((c) => c.durNorm)) / 0.22) +
    0.4 * Math.min(1, std(cues.map((c) => c.dbDelta)) / 2.2)
  )));
  return { scores, spread };
}

export function stressProfile(samples, words, sampleRate = 16000) {
  return blendCues(extractCues(samples, words, sampleRate));
}

// The ANSWER KEY is the mean of several model generations. Word-level
// min-max scores swing ±0.3 between syntheses of the SAME voice, and a
// single-take key produced false "stress inversions" on perfectly good takes.
export function averageProfiles(profiles) {
  const list = (profiles || []).filter((p) => p && Array.isArray(p.scores) && p.scores.length);
  if (!list.length) return null;
  const n = list[0].scores.length;
  const mean = [];
  for (let i = 0; i < n; i += 1) {
    mean.push(list.reduce((a, p) => a + (p.scores[i] ?? 0.5), 0) / list.length);
  }
  const lo = Math.min(...mean);
  const hi = Math.max(...mean);
  const range = hi - lo || 1;
  return {
    scores: mean.map((v) => round2((v - lo) / range)),
    spread: round2(list.reduce((a, p) => a + (p.spread ?? 1), 0) / list.length)
  };
}

// ranks with ties averaged (for Spearman)
function ranks(vals) {
  const idx = vals.map((v, i) => [v, i]).sort((a, b) => a[0] - b[0]);
  const r = new Array(vals.length);
  let i = 0;
  while (i < idx.length) {
    let j = i;
    while (j + 1 < idx.length && idx[j + 1][0] === idx[i][0]) j += 1;
    const avg = (i + j) / 2 + 1;
    for (let k = i; k <= j; k += 1) r[idx[k][1]] = avg;
    i = j + 1;
  }
  return r;
}

// compare a take's STRESS PATTERN against the model's: rank agreement (did
// the beat land on the same WORDS — not "match this exact curve"), a flatness
// guard for monotone takes, and the INVERSIONS — named words where the beat
// landed wrong (the coaching gold).
export function compareStress(userProfile, modelProfile, words) {
  const u = (userProfile && userProfile.scores) || [];
  const m = (modelProfile && modelProfile.scores) || [];
  const n = Math.min(u.length, m.length);
  if (n < 2) return { agreement: null, inversions: [], user: u, model: m };

  const ru = ranks(u.slice(0, n));
  const rm = ranks(m.slice(0, n));
  const mean = (a) => a.reduce((x, y) => x + y, 0) / a.length;
  const mu = mean(ru);
  const mm = mean(rm);
  let num = 0; let du = 0; let dm = 0;
  for (let i = 0; i < n; i += 1) {
    num += (ru[i] - mu) * (rm[i] - mm);
    du += (ru[i] - mu) ** 2;
    dm += (rm[i] - mm) ** 2;
  }
  const spearman = du && dm ? num / Math.sqrt(du * dm) : 0;
  // generous curve: rank chaos reads "middle", strong agreement reads "full"
  const flatness = Number.isFinite(userProfile?.spread) ? userProfile.spread : 1;
  const agreement = round2(Math.max(0, Math.min(1, 0.5 + 0.5 * spearman)) * flatness);

  // inversion = the model puts the beat here and the learner flattened it
  // (or punched a word the model keeps light). The KEY is averaged across
  // generations (stable — its score is trustworthy); the USER side is a
  // single take whose min-max scores stretch the loudest word to 1.0, so
  // the user word must also genuinely RANK at the edge of its own take.
  const inversions = [];
  for (let i = 0; i < n; i += 1) {
    const word = (words && words[i]) || `word ${i + 1}`;
    const uTop = ru[i] >= n - 1;
    const uBottom = ru[i] <= 2;
    if (m[i] >= 0.75 && u[i] <= 0.25 && uBottom) {
      inversions.push({ word, kind: "missed", detail: `the beat should land on “${word}”` });
    } else if (u[i] >= 0.85 && m[i] <= 0.2 && uTop) {
      inversions.push({ word, kind: "over", detail: `“${word}” is punched too hard — keep it light` });
    }
  }
  return { agreement, inversions, user: u.slice(0, n), model: m.slice(0, n) };
}

// beat lanes: word onsets from both takes, normalised to 0..1 of the
// sentence span so the UI can overlay them as ticks. The SCORE is tempo-free:
// it compares the RELATIVE gap pattern (each gap as a fraction of its own
// take), because speaking faster or slower is STYLE, not error — only a
// different gap shape (choppiness) or stalls are rhythm problems.
export function rhythmLanes(modelWords, userTokens) {
  const timed = (items) => (items || []).filter((t) => Number.isFinite(t.start));
  const model = timed(modelWords).map((t) => t.start);
  const user = timed(userTokens).map((t) => t.start);
  if (!model.length || !user.length) {
    return { agreement: null, meanOffset: null, model: [], user: [], span: null };
  }
  const ends = [...timed(modelWords), ...timed(userTokens)]
    .filter((t) => Number.isFinite(t.end))
    .map((t) => t.end);
  const span = Math.max(...ends) || 1;

  // raw onset offset (kept for the beat-lane visual's sake)
  const n = Math.min(model.length, user.length);
  let off = 0;
  for (let i = 0; i < n; i += 1) off += Math.abs(user[i] - model[i]);
  const meanOffset = round2(off / n);

  // tempo-free rhythm shape: relative inter-word gaps vs the model's
  const relGaps = (onsets) => {
    const total = onsets[onsets.length - 1] - onsets[0] || 1;
    const gaps = [];
    for (let i = 1; i < onsets.length; i += 1) gaps.push((onsets[i] - onsets[i - 1]) / total);
    return gaps;
  };
  const mg = relGaps(model);
  const ug = relGaps(user);
  const k = Math.min(mg.length, ug.length);
  let shapeDiff = 0;
  for (let i = 0; i < k; i += 1) shapeDiff += Math.abs(ug[i] - mg[i]);
  shapeDiff = k ? shapeDiff / k : 0;
  let agreement = 1 - shapeDiff * 2.2;

  // stalls are rhythm problems at ANY tempo (absolute gaps, generous)
  let stalls = 0;
  for (let i = 1; i < user.length; i += 1) {
    if (user[i] - user[i - 1] > 0.8) stalls += 1;
  }
  agreement -= stalls * 0.15;

  // TEMPO gate at the extremes: within 0.65x–1.4x the model's speaking rate,
  // tempo is STYLE (a relaxed slower read passes). Beyond the band a super
  // slow or rushed utterance is not flow — it degrades toward "rejected".
  const rate = (onsets) => (onsets.length > 1
    ? (onsets.length - 1) / ((onsets[onsets.length - 1] - onsets[0]) || 1)
    : 0);
  const mRate = rate(model);
  const uRate = rate(user);
  const tempo = mRate && uRate ? uRate / mRate : 1;
  let tempoFactor = 1;
  if (tempo < 0.65) tempoFactor = Math.pow(Math.max(0, tempo / 0.65), 1.2);
  else if (tempo > 1.4) tempoFactor = Math.pow(1.4 / tempo, 1.2);
  agreement *= tempoFactor;

  agreement = round2(Math.max(0, Math.min(1, agreement)));

  return {
    agreement,
    meanOffset,
    model: model.map((t) => round2(t / span)),
    user: user.map((t) => round2(t / span)),
    span: round2(span)
  };
}
