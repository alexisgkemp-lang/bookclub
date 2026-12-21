// text-pipeline.mjs — display text vs speech text vs mapping.
//
// The core idea: what the reader SHOWS and what the voice READS are two
// different strings, and we keep an explicit map between them.
//
//   parseBlocks(text)      → blocks (headings / paragraphs) with display text
//   typographize(text)     → ebook-quality display text (curly quotes, …, —)
//   buildSpeech(blocks)    → { speechText, tokens, notes, warnings }
//        tokens carry display word + the speech fragment(s) it is spoken as,
//        with exact char ranges inside speechText.
//   mapAlignment(...)      → per-token start/end seconds, mapped back from the
//        ElevenLabs alignment (exact char map when possible, word-level
//        alignment otherwise), plus a QA report. Never assumed 1:1.
//
// Speech rules are a priority-ordered table (SPEECH_RULES). A new bug becomes
// one new row + one test fixture.

// ───────────────────────────── number words ─────────────────────────────

const ONES = ["zero", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine", "ten",
  "eleven", "twelve", "thirteen", "fourteen", "fifteen", "sixteen", "seventeen", "eighteen", "nineteen"];
const TENS = ["", "", "twenty", "thirty", "forty", "fifty", "sixty", "seventy", "eighty", "ninety"];

function under100(n) {
  if (n < 20) return ONES[n];
  const t = TENS[Math.floor(n / 10)];
  const o = n % 10;
  return o ? `${t} ${ONES[o]}` : t;
}

function under1000(n) {
  if (n < 100) return under100(n);
  const h = ONES[Math.floor(n / 100)] + " hundred";
  const rest = n % 100;
  return rest ? `${h} ${under100(rest)}` : h;
}

export function numberToWords(value) {
  let n = Math.trunc(Math.abs(Number(value)));
  if (!Number.isFinite(n)) return String(value);
  if (n === 0) return "zero";
  if (n > 999999999) return String(value); // out of range: leave for the voice
  const parts = [];
  const scales = [[1000000, "million"], [1000, "thousand"]];
  for (const [size, name] of scales) {
    if (n >= size) {
      const count = Math.floor(n / size);
      parts.push(`${under1000(count)} ${name}`);
      n %= size;
    }
  }
  if (n > 0 || parts.length === 0) parts.push(under1000(n));
  return parts.join(" ");
}

const ORDINAL_ONES = {
  zero: "zeroth", one: "first", two: "second", three: "third", four: "fourth", five: "fifth",
  six: "sixth", seven: "seventh", eight: "eighth", nine: "ninth", ten: "tenth",
  eleven: "eleventh", twelve: "twelfth", thirteen: "thirteenth", fourteen: "fourteenth",
  fifteen: "fifteenth", sixteen: "sixteenth", seventeen: "seventeenth", eighteen: "eighteenth",
  nineteen: "nineteenth"
};
const ORDINAL_TENS = {
  twenty: "twentieth", thirty: "thirtieth", forty: "fortieth", fifty: "fiftieth",
  sixty: "sixtieth", seventy: "seventieth", eighty: "eightieth", ninety: "ninetieth"
};

export function ordinalToWords(value) {
  const n = Math.trunc(Math.abs(Number(value)));
  if (!Number.isFinite(n) || n > 9999) return `${value}th`;
  if (n === 0) return "zeroth";
  if (n < 20) return ORDINAL_ONES[ONES[n]];
  if (n < 100) {
    const t = TENS[Math.floor(n / 10)];
    const o = n % 10;
    return o ? `${t} ${ORDINAL_ONES[ONES[o]]}` : ORDINAL_TENS[t];
  }
  const head = under1000(n - (n % 10));
  const rest = n % 10;
  return rest ? `${head} ${ORDINAL_ONES[ONES[rest]]}` : `${head}th`;
}

export function yearToWords(value) {
  const y = Math.trunc(Math.abs(Number(value)));
  if (!Number.isFinite(y)) return String(value);
  if (y >= 1000 && y <= 1999) {
    const high = Math.floor(y / 100);
    const low = y % 100;
    if (low === 0) return `${ONES[high]} hundred`;
    if (low < 10) return `${ONES[high]} oh ${ONES[low]}`;
    return `${ONES[high]} ${under100(low)}`;
  }
  if (y >= 2000 && y <= 2009) {
    return y === 2000 ? "two thousand" : `two thousand ${ONES[y - 2000]}`;
  }
  if (y >= 2010 && y <= 2099) {
    return `twenty ${under100(y - 2000)}`;
  }
  return numberToWords(y);
}

function minutesToWords(m) {
  if (m === 0) return "";
  if (m < 10) return `oh ${ONES[m]}`;
  return under100(m);
}

function meridiemWord(raw) {
  return /^a/i.test(raw) ? "a.m." : "p.m.";
}

function hourWord(h) {
  const hour = h % 12 === 0 ? 12 : h % 12;
  return ONES[hour];
}

// ───────────────────────────── speech rules ─────────────────────────────
// Priority order: first rule to claim a span of the display text wins.
// `toSpeech(match, text, start)` returns the spoken replacement, or null to
// decline (leaving the span for later rules / verbatim).

export const SPEECH_RULES = [
  {
    name: "time with meridiem",
    re: /\b(\d{1,2}):([0-5]\d)\s*(a\.?\s?m\.?|p\.?\s?m\.?|am|pm)\b/gi,
    toSpeech(m) {
      const h = Number(m[1]);
      if (h > 23) return null;
      const mins = minutesToWords(Number(m[2]));
      return [hourWord(h), mins, meridiemWord(m[3])].filter(Boolean).join(" ");
    }
  },
  {
    name: "time with meridiem, no colon",
    re: /\b(\d{1,2})\s*(a\.?\s?m\.?|p\.?\s?m\.?|am|pm)\b/gi,
    toSpeech(m) {
      const h = Number(m[1]);
      if (h > 23) return null;
      return `${hourWord(h)} ${meridiemWord(m[2])}`;
    }
  },
  {
    name: "clock time",
    re: /\b(\d{1,2}):([0-5]\d)\b/g,
    toSpeech(m) {
      const h = Number(m[1]);
      if (h > 23) return null;
      const mins = minutesToWords(Number(m[2]));
      return mins ? `${hourWord(h)} ${mins}` : `${hourWord(h)} o'clock`;
    }
  },
  {
    name: "money",
    // "$9 billion" -> "nine billion dollars"; scale words (and their casual
    // forms bn/k/m) travel with the amount; unit is always plural with a scale
    re: /([£$€])\s?(\d{1,3}(?:,\d{3})+|\d+(?:[.]\d+)?)(?:\s?((?:hundred|thousand|million|billion|trillion)s?|bn|k|m))?\b/gi,
    toSpeech(m) {
      const unit = m[1] === "£" ? "pound" : m[1] === "€" ? "euro" : "dollar";
      const scale = m[3]
        ? { hundred: "hundred", thousand: "thousand", million: "million", billion: "billion", trillion: "trillion", bn: "billion", k: "thousand", m: "million" }[m[3].toLowerCase().replace(/s$/, "")]
        : null;
      const whole = m[2].split(".")[0].replace(/,/g, "");
      const frac = m[2].split(".")[1] || "";
      const amount = Number(whole);
      if (!Number.isFinite(amount)) return null;

      const wholeWords = numberToWords(whole);
      const decimalWords = frac ? `${wholeWords} point ${frac.split("").map((d) => ONES[Number(d)]).join(" ")}` : wholeWords;

      if (scale) return `${decimalWords} ${scale} ${unit}s`;
      if (frac.length === 2) return `${wholeWords} ${unit}${amount === 1 ? "" : "s"} ${under100(Number(frac))}`;
      return `${decimalWords} ${unit}${amount === 1 ? "" : "s"}`;
    }
  },
  {
    name: "percent",
    re: /(\d{1,3}(?:,\d{3})*|\d+)(?:[.](\d+))?\s?%/g,
    toSpeech(m) {
      const n = m[1].replace(/,/g, "");
      const spoken = m[2] ? `${numberToWords(n)} point ${m[2].split("").map((d) => ONES[Number(d)]).join(" ")}`
        : numberToWords(n);
      return `${spoken} percent`;
    }
  },
  {
    name: "ordinal",
    re: /\b(\d{1,4})(st|nd|rd|th)\b/gi,
    toSpeech(m) {
      return ordinalToWords(Number(m[1]));
    }
  },
  {
    name: "year",
    re: /\b(1[0-9]{3}|20[0-9]{2})\b/g,
    toSpeech(m) {
      return yearToWords(Number(m[1]));
    }
  },
  {
    name: "decimal number",
    re: /\b(\d{1,3}(?:,\d{3})*|\d+)\.(\d+)\b/g,
    toSpeech(m) {
      const whole = numberToWords(m[1].replace(/,/g, ""));
      const digits = m[2].split("").map((d) => ONES[Number(d)]).join(" ");
      return `${whole} point ${digits}`;
    }
  },
  {
    name: "whole number",
    re: /\b\d{1,3}(?:,\d{3})+\b|\b\d+\b/g,
    toSpeech(m) {
      return numberToWords(m[0].replace(/,/g, ""));
    }
  },
  {
    name: "abbreviation",
    re: /\b(Mr|Mrs|Ms|Dr|Prof|Sr|Jr)\.|\be\.?\s?g\.|\bi\.?\s?e\.|\betc\.|\bvs\.?|\bNo\.(?=\s?\d)/gi,
    toSpeech(m) {
      const key = m[0].toLowerCase().replace(/[.\s]/g, "");
      const map = {
        mr: "mister", mrs: "missus", ms: "miz", dr: "doctor", prof: "professor",
        sr: "senior", jr: "junior", eg: "for example", ie: "that is",
        etc: "et cetera", vs: "versus", no: "number"
      };
      return map[key] || null;
    }
  },
  {
    name: "symbols",
    re: /[&§°]/g,
    toSpeech(m) {
      return { "&": "and", "§": "section", "°": " degrees" }[m[0]] || null;
    }
  },
  {
    name: "ellipsis",
    re: /(\.\s?\.\s?\.|…)/g,
    toSpeech() {
      return "...";
    }
  },
  {
    name: "dash pause",
    // a standalone dash (spaced hyphen, 2+ hyphens, en or em dash) = a pause
    re: /(?<=\s)(?:-{1,}|[—–]+)(?=\s|$)|[—–]+|-{2,}/g,
    toSpeech() {
      return ",";
    }
  }
];

// ───────────────────────────── parse + typography ─────────────────────────────

export function typographize(text) {
  let s = String(text ?? "").replace(/\r\n?/g, "\n");

  // stray combining marks (footnote markers like "̊" in web pastes) render as
  // floating junk and become meaningless tokens — strip any mark that is NOT
  // attached to a base letter (decomposed accents survive)
  s = s.replace(/(?<!\p{L})\p{M}/gu, "");

  // dashes: hyphen runs and spaced em dashes become a closed-up em dash (book style)
  s = s.replace(/(\S)\s*--+\s*(\S)/g, "$1—$2");
  s = s.replace(/--+/g, "—");
  s = s.replace(/(\S)\s*—\s*(\S)/g, "$1—$2");

  // ellipsis
  s = s.replace(/\.\s?\.\s?\./g, "…");

  // apostrophes inside words → ’
  s = s.replace(/([A-Za-z])'([A-Za-z])/g, "$1’$2");

  // straight double quotes → curly pairs (by open/close position)
  s = s.replace(/(^|[\s(\[{—–-])"/g, "$1“");
  s = s.replace(/"/g, "”");

  // remaining straight single quotes: opening at a boundary, closing otherwise
  s = s.replace(/(^|[\s(\[{“—–-])'/g, "$1‘");
  s = s.replace(/'/g, "’");

  // tidy spaces and blank lines
  s = s.replace(/[ \t]+/g, " ");
  s = s.replace(/[ \t]+\n/g, "\n");
  s = s.replace(/\n{3,}/g, "\n\n");
  return s.trim();
}

function looksLikeHeading(line) {
  return (
    line.length <= 70 &&
    !/[.!?:;…”’)]$/.test(line) &&
    /^[\p{L}\p{N}“‘"'(]/u.test(line)
  );
}

// Line-structured fiction: a line that OPENS speech begins a new block, and
// so does a line that FOLLOWS closed speech (narrative resumes). Everything
// else is a typographic wrap and merges — the standing rule for hard-wrapped
// prose. Possessives ending in bare ’ do NOT close speech (boys’\nreputation).
const OPEN_SPEECH = /^[“"‘'—–]/;
const CLOSE_SPEECH_DOUBLE = /[”"][.!?…]?$/;
const CLOSE_SPEECH_SINGLE = /[.!?…][’']$/;

function startsNewBlock(prevLine, line) {
  return OPEN_SPEECH.test(line)
    || CLOSE_SPEECH_DOUBLE.test(prevLine)
    || CLOSE_SPEECH_SINGLE.test(prevLine);
}

export function parseBlocks(text) {
  const src = String(text ?? "").replace(/\r\n?/g, "\n").trim();
  if (!src) return [];

  const chunks = src.split(/\n{2,}/).map((c) => c.trim()).filter(Boolean);
  const blocks = [];

  for (const chunk of chunks) {
    const lines = chunk.split("\n").map((l) => l.trim()).filter(Boolean);
    let buffer = [];

    const flush = () => {
      if (!buffer.length) return;
      const merged = buffer.join(" ");
      if (buffer.length === 1 && looksLikeHeading(merged)) {
        blocks.push({ type: "heading", level: 2, text: merged });
      } else {
        blocks.push({ type: "paragraph", level: 0, text: merged });
      }
      buffer = [];
    };

    for (const line of lines) {
      const hash = line.match(/^#{1,6}\s+(.+)$/);
      if (hash) {
        flush();
        blocks.push({ type: "heading", level: 2, text: hash[1].trim() });
        continue;
      }
      if (buffer.length && startsNewBlock(buffer[buffer.length - 1], line)) flush();
      buffer.push(line);
    }
    flush();
  }

  return blocks;
}

// ───────────────────────────── tokens + speech build ─────────────────────────────

function lookupForm(word) {
  return String(word)
    .replace(/^[^\p{L}\p{N}'’]+|[^\p{L}\p{N}'’]+$/gu, "")
    .replace(/’/g, "'");
}

function isToken(word) {
  return /\p{L}|\p{N}/u.test(word);
}

// A display token may join separate words (closed-up em dashes: "still—nobody").
// Each word must be its own karaoke unit, so split after every dash; a part
// that is only punctuation (a leading "—Wait") merges into the next part.
function splitDisplayToken(word) {
  const parts = [];
  let buffer = "";
  for (const char of word) {
    buffer += char;
    if (char === "—" || char === "–") {
      parts.push(buffer);
      buffer = "";
    }
  }
  if (buffer) parts.push(buffer);

  const out = [];
  for (let i = 0; i < parts.length; i += 1) {
    let part = parts[i];
    while (!isToken(part) && i + 1 < parts.length) {
      i += 1;
      part += parts[i];
    }
    out.push(part);
  }
  return out;
}

function joinSpeechParts(parts) {
  let out = "";
  for (let p of parts) {
    if (!p) continue;
    if (!out) { out = p; continue; }
    // never double up the same punctuation ("a.m." + ".)" stays "a.m.)")
    while (p.length && /[.,;:!?…]/.test(p[0]) && out.endsWith(p[0])) {
      p = p.slice(1);
    }
    if (!p) continue;
    out += (/^[.,;:!?…)\]"”’]/.test(p) ? "" : " ") + p;
  }
  return out;
}

// A heading has no ending punctuation by definition, so the voice runs straight
// on into the body (measured: comma intonation + 0.3s silence). Every block's
// speech gets a sentence stop, and section boundaries get an explicit SSML
// break = falling closure + ~1.5s of silence (Scribe-measured). Display text
// is untouched. ElevenLabs' alignment covers the break tag characters exactly
// as sent, so the token mapping is unaffected.
const SPEECH_STOP = /[.!?…][^\p{L}\p{N}]*$/u;
const HEADING_BREAK = '<break time="1.2s" />';

function closeSentence(speech) {
  if (!speech || SPEECH_STOP.test(speech)) return speech;
  return `${speech}.`;
}

export function applySpeechRules(text) {
  const taken = new Array(text.length).fill(false);
  const replacements = [];
  const notes = [];
  const seenNotes = new Set();

  for (const rule of SPEECH_RULES) {
    rule.re.lastIndex = 0;
    let m;
    while ((m = rule.re.exec(text))) {
      if (m[0].length === 0) { rule.re.lastIndex += 1; continue; }
      const start = m.index;
      const end = start + m[0].length;
      let overlaps = false;
      for (let i = start; i < end; i += 1) {
        if (taken[i]) { overlaps = true; break; }
      }
      if (overlaps) continue;

      const speech = rule.toSpeech(m, text, start);
      if (speech == null || speech === m[0]) {
        if (speech === m[0]) {
          for (let i = start; i < end; i += 1) taken[i] = true;
          replacements.push({ start, end, speech, rule: rule.name });
        }
        continue;
      }

      for (let i = start; i < end; i += 1) taken[i] = true;
      replacements.push({ start, end, speech, rule: rule.name });

      const note = `“${m[0].replace(/\s+/g, " ")}” → spoken as “${speech}”`;
      if (!seenNotes.has(note)) {
        seenNotes.add(note);
        notes.push(note);
      }
    }
  }

  replacements.sort((a, b) => a.start - b.start);

  // verbatim gaps
  const segments = [];
  let cursor = 0;
  for (const r of replacements) {
    if (r.start > cursor) segments.push({ start: cursor, end: r.start, speech: null });
    segments.push(r);
    cursor = r.end;
  }
  if (cursor < text.length) segments.push({ start: cursor, end: text.length, speech: null });

  return { segments, notes };
}

export function buildSpeech(blocks) {
  const tokens = [];
  const notes = [];
  const warnings = [];
  const blockSpeech = [];

  blocks.forEach((block, blockIndex) => {
    const text = block.text;
    const { segments, notes: ruleNotes } = applySpeechRules(text);
    notes.push(...ruleNotes.filter((n) => !notes.includes(n)));

    // tokens with their char spans in the block text
    const blockTokens = [];
    const re = /\S+/g;
    let m;
    while ((m = re.exec(text))) {
      const parts = splitDisplayToken(m[0]);
      let offset = m.index;
      parts.forEach((part, partIndex) => {
        blockTokens.push({
          word: part,
          lookup: lookupForm(part),
          block: blockIndex,
          glued: partIndex > 0,
          start: offset,
          end: offset + part.length,
          pieces: []
        });
        offset += part.length;
      });
    }

    // distribute replacement speech across the tokens it covers
    for (const seg of segments) {
      if (seg.speech == null) {
        const slice = text.slice(seg.start, seg.end);
        if (!slice.trim()) continue; // whitespace gaps: the joiner provides spacing
        for (const tok of blockTokens) {
          const from = Math.max(seg.start, tok.start);
          const to = Math.min(seg.end, tok.end);
          if (from < to) tok.pieces.push(text.slice(from, to));
        }
        continue;
      }

      const covered = blockTokens.filter((tok) => tok.start < seg.end && tok.end > seg.start);
      if (covered.length === 0) continue;
      const speechWords = seg.speech.split(/\s+/).filter(Boolean);
      if (covered.length === 1) {
        covered[0].pieces.push(seg.speech);
        continue;
      }
      // spread the spoken words over the covered display tokens, in order
      covered.forEach((tok, i) => {
        const from = Math.floor((i * speechWords.length) / covered.length);
        const to = i === covered.length - 1
          ? speechWords.length
          : Math.floor(((i + 1) * speechWords.length) / covered.length);
        const chunk = speechWords.slice(from, to);
        if (chunk.length) tok.pieces.push(chunk.join(" "));
      });
    }

    for (const tok of blockTokens) {
      tok.speech = joinSpeechParts(tok.pieces);
      delete tok.pieces;
      delete tok.start;
      delete tok.end;
      if (!isToken(tok.word)) warnings.push(`non-word token “${tok.word}” has no meaning to look up`);
      tokens.push(tok);
    }

    blockSpeech.push(joinSpeechParts(blockTokens.map((t) => t.speech)));
  });

  // section boundaries (either side is a heading) get the explicit pause;
  // body paragraphs keep their natural sentence flow
  let speechText = "";
  blocks.forEach((block, i) => {
    const speech = closeSentence(blockSpeech[i]);
    if (i > 0) {
      const sectionBoundary = block.type === "heading" || blocks[i - 1].type === "heading";
      speechText += sectionBoundary ? `\n${HEADING_BREAK}\n\n` : "\n\n";
    }
    speechText += speech;
  });

  // exact char ranges inside speechText (strategy A)
  let pos = 0;
  tokens.forEach((tok) => {
    if (!tok.speech) { tok.speechStart = -1; tok.speechEnd = -1; return; }
    const idx = speechText.indexOf(tok.speech, pos);
    tok.speechStart = idx === -1 ? -1 : idx;
    tok.speechEnd = idx === -1 ? -1 : idx + tok.speech.length;
    if (idx !== -1) pos = idx + tok.speech.length;
  });

  return { speechText, tokens, notes, warnings };
}

// ───────────────────────────── alignment mapping ─────────────────────────────

export function alignmentWords(alignment) {
  const characters = alignment?.characters || [];
  const starts = alignment?.character_start_times_seconds || [];
  const ends = alignment?.character_end_times_seconds || [];
  const words = [];
  let current = "";
  let wordStart = null;
  let lastEnd = null;

  characters.forEach((char, index) => {
    if (/\s/.test(char)) {
      if (current) {
        words.push({ word: current, start: wordStart, end: lastEnd });
        current = "";
        wordStart = null;
      }
      return;
    }
    if (wordStart === null) wordStart = starts[index];
    current += char;
    lastEnd = ends[index];
  });
  if (current) words.push({ word: current, start: wordStart, end: lastEnd });
  return words;
}

function normWord(w) {
  return String(w).toLowerCase().replace(/[^\p{L}\p{N}]/gu, "");
}

// Canonical units for a word: transcription services write digits ("2:00",
// "19th", "50%", "1984") where our speech text has words ("two", "nineteenth",
// "fifty percent", "nineteen eighty four"). Expanding both sides through the
// same canonical form lets the matcher recognise either spelling.
// Exported for the speak-drill matcher (src/drill.mjs) — one canonicalisation
// for every text↔speech matching in the app.
export function canonUnits(raw) {
  const t = String(raw).trim().replace(/^[("“‘\[']+|[).,;:!?"”’\]']+$/g, "");
  if (!t) return [];

  // hyphen/space compounds: our "navy-blue" must match a transcription's
  // "navy blue" or its own "navy-blue" — both become [navy, blue]
  if (/[\s-]/.test(t) && !/^\d/.test(t)) {
    return t.split(/[\s-]+/).flatMap((p) => canonUnits(p));
  }

  const time = t.match(/^(\d{1,2}):([0-5]\d)\s*(a\.?\s?m\.?|p\.?\s?m\.?)?$/i);
  if (time) {
    const h = Number(time[1]);
    if (h <= 23) {
      const units = [hourWord(h)];
      const mm = Number(time[2]);
      if (mm) units.push(...minutesToWords(mm).split(" "));
      if (time[3]) units.push(meridiemWord(time[3]));
      return units.map(normWord).filter(Boolean);
    }
  }

  const ord = t.match(/^(\d{1,4})(st|nd|rd|th)$/i);
  if (ord) return ordinalToWords(Number(ord[1])).split(" ").map(normWord);

  const pct = t.match(/^(\d{1,3}(?:,\d{3})+|\d+)(?:\.(\d+))?\s*%$/);
  if (pct) {
    const units = pct[2]
      ? `${numberToWords(pct[1].replace(/,/g, ""))} point ${pct[2].split("").map((d) => ONES[Number(d)]).join(" ")}`
      : numberToWords(pct[1].replace(/,/g, ""));
    return [...units.split(" "), "percent"].map(normWord);
  }

  const dec = t.match(/^(\d{1,3}(?:,\d{3})+|\d+)\.(\d+)$/);
  if (dec) {
    return [
      ...numberToWords(dec[1].replace(/,/g, "")).split(" "),
      "point",
      ...dec[2].split("").map((d) => ONES[Number(d)])
    ].map(normWord);
  }

  const int = t.match(/^(\d{1,3}(?:,\d{3})+|\d+)$/);
  if (int) {
    const clean = int[1].replace(/,/g, "");
    // our own speech rules read 4-digit numbers as years — stay symmetric
    const words = /^\d{4}$/.test(clean) && Number(clean) >= 1000 && Number(clean) <= 2999
      ? yearToWords(Number(clean))
      : numberToWords(clean);
    return words.split(" ").map(normWord);
  }

  return [normWord(t)].filter(Boolean);
}

export { normWord };

// Word-level mapping: match expected speech words (from the token map) against
// measured word timings and hand each display token its window. Used for the
// alignment fallback AND for Scribe ground-truth timings (which measure the
// audio itself — synthesis alignments can compress pauses and drift).
export function mapWordsToTokens(actualWords, speechText, tokens, via = "aligned") {
  const warnings = [];
  const report = { strategy: via, timedTokens: 0, totalTokens: tokens.length, monotonic: true };

  const expected = [];
  tokens.forEach((tok, tokenIndex) => {
    for (const w of tok.speech.split(/\s+/).filter(Boolean)) {
      for (const unit of canonUnits(w)) expected.push({ norm: unit, tokenIndex });
    }
  });

  const actual = [];
  actualWords.forEach((word, ai) => {
    for (const unit of canonUnits(word.word)) actual.push({ norm: unit, ai });
  });

  // greedy walk with a small lookahead window (both sequences are near-identical)
  const matched = [];
  let ei = 0;
  let ai = 0;
  while (ei < expected.length && ai < actual.length) {
    if (expected[ei].norm && expected[ei].norm === actual[ai].norm) {
      matched.push({ ei, ai });
      ei += 1;
      ai += 1;
      continue;
    }
    let resolved = false;
    for (let w = 1; w <= 8 && !resolved; w += 1) {
      if (ai + w < actual.length && expected[ei].norm === actual[ai + w].norm) {
        ai += w;
        resolved = true;
      } else if (ei + w < expected.length && expected[ei + w].norm === actual[ai].norm) {
        ei += w;
        resolved = true;
      }
    }
    if (!resolved) {
      ei += 1;
      ai += 1;
    }
  }

  const byToken = new Map();
  for (const { ei: e, ai: a } of matched) {
    const tokenIndex = expected[e].tokenIndex;
    const src = actualWords[actual[a].ai];
    const entry = byToken.get(tokenIndex) || { start: Infinity, end: -Infinity };
    entry.start = Math.min(entry.start, src.start);
    entry.end = Math.max(entry.end, src.end);
    byToken.set(tokenIndex, entry);
  }

  report.timedTokens = byToken.size;
  const coverage = expected.length ? matched.length / expected.length : 0;
  if (coverage < 0.6 || byToken.size === 0) {
    warnings.push(`only ${Math.round(coverage * 100)}% of the spoken words could be matched to timings`);
    return { ok: false, tokens, report, warnings };
  }

  // fill gaps by interpolation so every display token has a usable time
  let lastEnd = 0;
  tokens.forEach((tok, i) => {
    const hit = byToken.get(i);
    if (hit) {
      tok.start = hit.start;
      tok.end = hit.end;
      lastEnd = hit.end;
    } else {
      const next = byToken.get(i + 1);
      tok.start = lastEnd;
      tok.end = next ? next.start : lastEnd;
      warnings.push(`“${tok.word}” had no spoken match — timed by interpolation`);
    }
  });
  report.timedTokens = tokens.filter((t) => Number.isFinite(t.start)).length;

  // sanity: monotonic-ish, finite times
  let prevEnd = -Infinity;
  for (const tok of tokens) {
    if (!Number.isFinite(tok.start) || !Number.isFinite(tok.end)) {
      report.monotonic = false;
      tok.start = Number.isFinite(tok.start) ? tok.start : 0;
      tok.end = Number.isFinite(tok.end) ? tok.end : tok.start;
    }
    if (tok.start < prevEnd - 0.75) report.monotonic = false;
    prevEnd = Math.max(prevEnd, tok.end);
  }

  return { ok: report.timedTokens > 0, tokens, report, warnings };
}

export function mapAlignment(alignment, speechText, tokens) {
  const warnings = [];
  const characters = alignment?.characters || [];
  const starts = alignment?.character_start_times_seconds || [];
  const ends = alignment?.character_end_times_seconds || [];
  const report = { strategy: null, timedTokens: 0, totalTokens: tokens.length, monotonic: true };

  if (!characters.length) {
    return { ok: false, tokens, report, warnings: ["the voice service returned no timing data"] };
  }

  // strategy A — the alignment covers our exact speech string
  const joined = characters.join("");
  if (joined === speechText && tokens.some((t) => t.speechStart >= 0)) {
    report.strategy = "exact";
    let lastEnd = 0;
    for (const tok of tokens) {
      if (tok.speechStart >= 0 && tok.speechEnd > tok.speechStart) {
        tok.start = starts[tok.speechStart];
        tok.end = ends[tok.speechEnd - 1];
        lastEnd = tok.end;
      } else {
        tok.start = lastEnd;
        tok.end = lastEnd;
      }
    }
    // tokens with no spoken fragment borrow a moment from their neighbours
    tokens.forEach((tok, i) => {
      if (tok.end > tok.start) return;
      const next = tokens.slice(i + 1).find((t) => t.end > t.start);
      tok.end = next ? Math.max(tok.start, next.start) : lastEnd;
    });
    report.timedTokens = tokens.filter((t) => t.end > t.start).length;
  } else {
    // strategy B — the alignment's words mapped onto the tokens (tolerates
    // whitespace / minor normalization drift)
    return mapWordsToTokens(alignmentWords(alignment), speechText, tokens, "aligned");
  }

  // sanity: monotonic-ish, finite times
  let prevEnd = -Infinity;
  for (const tok of tokens) {
    if (!Number.isFinite(tok.start) || !Number.isFinite(tok.end)) {
      report.monotonic = false;
      tok.start = Number.isFinite(tok.start) ? tok.start : 0;
      tok.end = Number.isFinite(tok.end) ? tok.end : tok.start;
    }
    if (tok.start < prevEnd - 0.75) report.monotonic = false;
    prevEnd = Math.max(prevEnd, tok.end);
  }

  const ok = report.timedTokens > 0;
  return { ok, tokens, report, warnings };
}

// convenience: the whole pipeline from pasted text to a mapped page
export function buildPage(text) {
  const display = typographize(text);
  const blocks = parseBlocks(display);
  const { speechText, tokens, notes, warnings } = buildSpeech(blocks);
  return { display, blocks, speechText, tokens, notes, warnings };
}
