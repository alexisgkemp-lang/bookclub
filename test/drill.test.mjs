import test from "node:test";
import assert from "node:assert/strict";
import {
  targetTokens, matchAttempt, matchPartial, mixLive, runChecks,
  syllableCount, pitchTrack, extractCues, blendCues, stressProfile, averageProfiles,
  compareStress, rhythmLanes, splitAttempts, scoreBestAttempt, keepUp, markStates,
  sizeTiers, linkSegments, learnerLine, stressWash,
  deliveryMetrics, scoreAttempt, FILLERS
} from "../src/drill.mjs";

// helper: build heard words with synthetic timings (one per word)
const heard = (text, step = 0.3, from = 0.2) =>
  String(text).split(/\s+/).filter(Boolean).map((word, i) => ({
    word, start: from + i * step, end: from + i * step + step * 0.8
  }));

// model take timings for a 10-word sentence over 3 seconds
const modelFor = (sentence) => {
  const ws = String(sentence).split(/\s+/).filter(Boolean);
  return ws.map((word, i) => ({ word, start: 0.1 + i * 0.3, end: 0.1 + i * 0.3 + 0.25 }));
};

const SENTENCE = "I think thirty-three of them think that way, don't you?";

test("targetTokens keeps display and canonical units", () => {
  const toks = targetTokens(SENTENCE);
  assert.equal(toks.length, 10);
  assert.equal(toks[0].display, "I");
  // "thirty-three" is ONE display token with TWO canonical units
  const th = toks.find((t) => t.display === "thirty-three");
  assert.deepEqual(th.units, ["thirty", "three"]);
  // punctuation stripped for matching
  assert.equal(toks[8].norm, "dont");
  assert.equal(toks[9].norm, "you");
});

test("FIXTURE: a perfect take is all clean", () => {
  const r = matchAttempt(SENTENCE, heard("I think thirty-three of them think that way don't you"));
  assert.ok(r.tokens.every((t) => t.status === "clean"), JSON.stringify(r.tokens.map(t => t.status)));
  assert.equal(r.extras.length, 0);
});

test("FIXTURE: think->sink is a substitution pair, not a silent miss", () => {
  const r = matchAttempt(SENTENCE, heard("I sink thirty-three of them think that way don't you"));
  const think = r.tokens.find((t) => t.display === "think");
  assert.equal(think.status, "substituted");
  assert.equal(think.heard, "sink");
  // the rest of the sentence is still clean
  assert.equal(r.tokens.filter((t) => t.status === "clean").length, 9);
});

test("FIXTURE: thirty-three heard as 'thirty free' is near (partial), with evidence", () => {
  const r = matchAttempt(SENTENCE, heard("I think thirty free of them think that way don't you"));
  const t33 = r.tokens.find((t) => t.display === "thirty-three");
  assert.equal(t33.status, "near");
  assert.equal(t33.heard, "thirty free");
  assert.equal(r.tokens.find((t) => t.display === "think").status, "clean");
});

test("dropped function word registers as missed without wrecking the take", () => {
  const r = matchAttempt(SENTENCE, heard("I think thirty-three them think that way don't you"));
  assert.equal(r.tokens.find((t) => t.display === "of").status, "missed");
  assert.equal(r.tokens.filter((t) => t.status === "clean").length, 9);
});

test("FIXTURE: fillers are never scored and never extras", () => {
  assert.ok(FILLERS.has("um"));
  const r = matchAttempt(SENTENCE, heard("um I think thirty-three of them think that way don't you"));
  assert.ok(r.tokens.every((t) => t.status === "clean"));
  assert.equal(r.extras.length, 0);
});

test("FIXTURE: genuine extra words are reported, with timings", () => {
  const r = matchAttempt("I like tea", heard("I really like tea a lot"));
  assert.deepEqual(r.extras.map((e) => e.word).sort(), ["a", "lot", "really"].sort());
  assert.ok(r.extras.every((e) => Number.isFinite(e.start)));
});

test("FIXTURE: numbers match in either spelling (canonUnits shared with the reader)", () => {
  const r = matchAttempt("I have 2 rules", heard("I have two rules"));
  assert.ok(r.tokens.every((t) => t.status === "clean"), JSON.stringify(r.tokens));
  const r2 = matchAttempt("the 21st of May", heard("the twenty-first of May"));
  assert.ok(r2.tokens.every((t) => t.status === "clean"), JSON.stringify(r2.tokens.map(t => t.status)));
});

test("contractions match across apostrophes", () => {
  const r = matchAttempt("don't you", heard("dont you"));
  assert.ok(r.tokens.every((t) => t.status === "clean"));
});

test("word family near-match: walked/walk, sinks/sink", () => {
  const r = matchAttempt("they walk home", heard("they walked home"));
  assert.equal(r.tokens.find((t) => t.display === "walk").status, "near");
  const r2 = matchAttempt("the boat sinks", heard("the boat sink"));
  assert.equal(r2.tokens.find((t) => t.display === "sinks").status, "near");
});

test("timings roll up from the heard words that produced the token", () => {
  const words = heard("I think thirty free of them think that way don't you");
  const r = matchAttempt(SENTENCE, words);
  const t33 = r.tokens.find((t) => t.display === "thirty-three");
  // covers exactly the "thirty free" window
  const thirty = words.find((w) => w.word === "thirty");
  const free = words.find((w) => w.word === "free");
  assert.equal(t33.start, thirty.start);
  assert.equal(t33.end, free.end);
});

test("completely garbled take scores low and shows missed words", () => {
  const r = scoreAttempt({
    sentence: "I like reading in the morning",
    modelWords: modelFor("I like reading in the morning"),
    heardWords: heard("banana yesterday hospital quickly")
  });
  assert.ok(r.intelligibility < 40, `intelligibility ${r.intelligibility}`);
  assert.ok(r.tokens.some((t) => t.status === "missed"));
});

test("clean take scores high (>=90 intelligibility)", () => {
  const r = scoreAttempt({
    sentence: "I like reading in the morning",
    modelWords: modelFor("I like reading in the morning"),
    heardWords: heard("I like reading in the morning")
  });
  assert.ok(r.intelligibility >= 90, `intelligibility ${r.intelligibility}`);
  assert.equal(r.stars, 3);
  assert.equal(r.substitutions.length, 0);
});

test("FIXTURE: hesitation is measured and costs rhythm, not intelligibility", () => {
  const words = heard("I like reading in the morning", 0.3, 0.2);
  // a stall before "in": everything after it shifts, order preserved
  for (let i = 3; i < words.length; i += 1) {
    words[i].start += 1.5;
    words[i].end += 1.5;
  }
  const r = scoreAttempt({
    sentence: "I like reading in the morning",
    modelWords: modelFor("I like reading in the morning"),
    heardWords: words
  });
  assert.equal(r.intelligibility, 100);
  assert.equal(r.metrics.hesitations, 1);
  assert.ok(r.metrics.rhythmScore < 100);
  assert.equal(r.stars < 3, true);
});

test("pace deviation is measured against the model take", () => {
  const fast = heard("I like reading in the morning", 0.15, 0.2); // twice the model pace
  const r = deliveryMetrics(modelFor("I like reading in the morning"), fast,
    matchAttempt("I like reading in the morning", fast).tokens);
  assert.ok(r.paceRatio > 1.2, `paceRatio ${r.paceRatio}`);
  const slow = heard("I like reading in the morning", 0.6, 0.2);
  const r2 = deliveryMetrics(modelFor("I like reading in the morning"), slow,
    matchAttempt("I like reading in the morning", slow).tokens);
  assert.ok(r2.paceRatio < 0.8, `paceRatio ${r2.paceRatio}`);
});

test("audio events like [laughter] are ignored", () => {
  const words = heard("I think thirty-three of them think that way don't you");
  words.push({ word: "[laughter]", start: 4, end: 4.4 });
  const r = matchAttempt(SENTENCE, words);
  assert.ok(r.tokens.every((t) => t.status === "clean"));
  assert.equal(r.extras.length, 0);
});

test("empty audio is handled without crashing", () => {
  const r = scoreAttempt({
    sentence: "hello there", modelWords: modelFor("hello there"), heardWords: []
  });
  assert.equal(r.intelligibility, 0);
  assert.ok(r.tokens.every((t) => t.status === "missed"));
  assert.equal(r.metrics.rhythmScore, null);
});

// ---- live prefix matching (the streaming pop-in) ----

test("FIXTURE: words light up as the prefix grows", () => {
  const s = "I think thirty-three of them think";
  const p1 = matchPartial(s, [{ word: "I" }, { word: "think" }]);
  assert.deepEqual(p1.map((t) => t.live), ["heard", "heard", "pending", "pending", "pending", "pending"]);
  const p2 = matchPartial(s, [{ word: "I" }, { word: "think" }, { word: "33" }], p1);
  assert.equal(p2[2].live, "heard", "digits light word-spelled targets");
  assert.equal(p2[1].live, "heard", "the FIRST 'think' lights, not the last");
  assert.equal(p2[5].live, "pending");
});

test("FIXTURE: partial revisions refine but never jump back", () => {
  const s = "I think thirty-three of them think that way";
  const heard1 = "I think 33 of them think that way".split(" ").map((w) => ({ word: w }));
  const st1 = matchPartial(s, heard1);
  assert.ok(st1.every((t) => t.live === "heard"));
  // the classic revision: "think that way" gets re-heard as "thank you"
  const heard2 = "I think 33 of them, thank you".split(" ").map((w) => ({ word: w }));
  const st2 = matchPartial(s, heard2, st1);
  for (let i = 0; i < st1.length; i += 1) {
    assert.equal(st2[i].live, "heard", `word ${i} ("${st2[i].display}") jumped back`);
  }
});

test("live: near matches light amber, wrong words stay dim", () => {
  const s = "they walk home now";
  const st = matchPartial(s, [{ word: "they" }, { word: "walked" }, { word: "hospital" }]);
  assert.deepEqual(st.map((t) => t.live), ["heard", "near", "wrong", "pending"]);
});

test("live: fillers never light or block words", () => {
  const s = "I think thirty-three of them";
  const st = matchPartial(s, [{ word: "um" }, { word: "I" }, { word: "uh" }, { word: "think" }]);
  assert.deepEqual(st.map((t) => t.live), ["heard", "heard", "pending", "pending", "pending"]);
});

test("live: wrong can still promote to heard on a later partial", () => {
  const s = "I think that way";
  const st1 = matchPartial(s, [{ word: "I" }, { word: "thank" }]);
  assert.equal(st1[1].live, "near");
  const st2 = matchPartial(s, [{ word: "I" }, { word: "think" }, { word: "that" }, { word: "way" }], st1);
  assert.deepEqual(st2.map((t) => t.live), ["heard", "heard", "heard", "heard"]);
});

// ---- faded -> bold: tentative (interim) vs committed (early-word/final) ----

test("FIXTURE: tentative matches light FADED and can be taken back", () => {
  const s = "I think that way";
  const committed = matchPartial(s, []);                      // nothing committed yet
  const t1 = matchPartial(s, [{ word: "I" }, { word: "first" }]); // interim mis-hears
  const st1 = mixLive(committed, t1);
  // "first" is not "think" — only the genuine match fades in
  assert.deepEqual(st1.map((t) => t.live), ["early", "pending", "pending", "pending"]);
  // the interim revises: "I thank that" lights the rest faded
  const t2 = matchPartial(s, [{ word: "I" }, { word: "thank" }, { word: "that" }]);
  const st2 = mixLive(committed, t2);
  assert.deepEqual(st2.map((t) => t.live), ["early", "early", "early", "pending"]);
  // and a later interim that drops them takes the fades away again
  const t3 = matchPartial(s, [{ word: "I" }]);
  const st3 = mixLive(committed, t3);
  assert.deepEqual(st3.map((t) => t.live), ["early", "pending", "pending", "pending"]);
});

test("FIXTURE: committed words are BOLD and never fade back", () => {
  const s = "I think that way";
  const base1 = matchPartial(s, [{ word: "I" }, { word: "think" }]);
  const tentative = matchPartial(s, [{ word: "I" }, { word: "think" }, { word: "that" }]);
  const st = mixLive(base1, tentative);
  assert.deepEqual(st.map((t) => t.live), ["heard", "heard", "early", "pending"]);
  // later tentative drops the word again — committed stays, faded goes
  const tentative2 = matchPartial(s, [{ word: "I" }, { word: "think" }]);
  const st2 = mixLive(base1, tentative2);
  assert.deepEqual(st2.map((t) => t.live), ["heard", "heard", "pending", "pending"]);
});

test("committed near is amber-bold and sticky too", () => {
  const s = "they walk home";
  const base = matchPartial(s, [{ word: "they" }, { word: "walked" }]);
  const tentative = matchPartial(s, [{ word: "they" }, { word: "walk" }, { word: "home" }]);
  const st = mixLive(base, tentative);
  assert.deepEqual(st.map((t) => t.live), ["heard", "near", "early"]);
});

// ---- language-point checks: the deterministic coaching facts ----

const timed = (pairs) => pairs.map(([word, start, end]) => ({ word, start, end }));

test("FIXTURE: phrase_gaps — 'What do you' as one beat passes, choppy fails", () => {
  const s = "What do you want to do about it?";
  const check = [{ id: "one-beat", label: "x", type: "phrase_gaps", words: ["What", "do", "you"], maxGap: 0.18 }];
  const model = modelFor(s);

  const smooth = scoreAttempt({
    sentence: s, modelWords: model,
    heardWords: timed([["What", 0, 0.2], ["do", 0.23, 0.38], ["you", 0.42, 0.56],
      ["want", 0.6, 0.8], ["to", 0.82, 0.9], ["do", 0.93, 1.05], ["about", 1.1, 1.3], ["it", 1.33, 1.45]])
  });
  const ok = runChecks(check, s, smooth, model)[0];
  assert.equal(ok.pass, true, ok.detail);
  assert.match(ok.detail, /longest gap \d+ms/);

  const choppy = scoreAttempt({
    sentence: s, modelWords: model,
    heardWords: timed([["What", 0, 0.2], ["do", 0.6, 0.75], ["you", 1.2, 1.35],
      ["want", 1.4, 1.6], ["to", 1.63, 1.7], ["do", 1.73, 1.85], ["about", 1.9, 2.1], ["it", 2.13, 2.25]])
  });
  const bad = runChecks(check, s, choppy, model)[0];
  assert.equal(bad.pass, false, bad.detail);
});

test("FIXTURE: clean_words — the th substitution is named on the check", () => {
  const s = "I think thirty-three of them think that way, don't you?";
  const check = [{ id: "th", label: "x", type: "clean_words", words: ["think", "thirty-three", "them", "that"] }];
  const model = modelFor(s);
  const score = scoreAttempt({
    sentence: s, modelWords: model,
    heardWords: heard("I sink thirty-three of them think that way don't you")
  });
  const r = runChecks(check, s, score, model)[0];
  assert.equal(r.pass, false);
  assert.match(r.detail, /sink/);
});

test("FIXTURE: no_extra — 'should of' fails the should've check", () => {
  const s = "I should have told you earlier, but I didn't.";
  const check = [{ id: "shouldve", label: "x", type: "no_extra", words: ["of"] }];
  const model = modelFor(s);
  const badScore = scoreAttempt({
    sentence: s, modelWords: model,
    heardWords: heard("I should of told you earlier but I didn't")
  });
  const bad = runChecks(check, s, badScore, model)[0];
  assert.equal(bad.pass, false);
  assert.match(bad.detail, /“of”/);

  const goodScore = scoreAttempt({
    sentence: s, modelWords: model,
    heardWords: heard("I should've told you earlier but I didn't")
  });
  const good = runChecks(check, s, goodScore, model)[0];
  assert.equal(good.pass, true, good.detail);
});

test("FIXTURE: compression — 'cup of tea' said in one sweep passes, drawn out fails", () => {
  const s = "There's nothing better than a cup of tea in the morning.";
  const check = [{ id: "cuppa", label: "x", type: "compression", words: ["cup", "of", "tea"], ratio: 1.3 }];
  const model = modelFor(s);
  const quick = scoreAttempt({
    sentence: s, modelWords: model,
    heardWords: timed([["There's", 0, 0.2], ["nothing", 0.22, 0.5], ["better", 0.52, 0.75],
      ["than", 0.77, 0.85], ["a", 0.86, 0.9], ["cup", 0.92, 1.05], ["of", 1.06, 1.1], ["tea", 1.12, 1.3],
      ["in", 1.32, 1.4], ["the", 1.41, 1.46], ["morning", 1.48, 1.8]])
  });
  const ok = runChecks(check, s, quick, model)[0];
  assert.equal(ok.pass, true, ok.detail);

  const drawn = scoreAttempt({
    sentence: s, modelWords: model,
    heardWords: timed([["There's", 0, 0.2], ["nothing", 0.22, 0.5], ["better", 0.52, 0.75],
      ["than", 0.77, 0.85], ["a", 0.86, 0.9], ["cup", 0.95, 1.25], ["of", 1.4, 1.6], ["tea", 1.85, 2.2],
      ["in", 2.25, 2.3], ["the", 2.31, 2.35], ["morning", 2.37, 2.7]])
  });
  const bad = runChecks(check, s, drawn, model)[0];
  assert.equal(bad.pass, false, bad.detail);
  assert.match(bad.detail, /vs model \d+ms/);
});

test("FIXTURE: stress — 'mind' carrying more length than 'would' passes", () => {
  const s = "Would you mind waiting for a moment?";
  const check = [{ id: "stress-mind", label: "x", type: "stress", word: "mind", against: "Would" }];
  const model = modelFor(s);
  const stressed = scoreAttempt({
    sentence: s, modelWords: model,
    heardWords: timed([["Would", 0, 0.12], ["you", 0.13, 0.2], ["mind", 0.22, 0.55],
      ["waiting", 0.58, 0.85], ["for", 0.87, 0.95], ["a", 0.96, 1.0], ["moment", 1.02, 1.3]])
  });
  const ok = runChecks(check, s, stressed, model)[0];
  assert.equal(ok.pass, true, ok.detail);

  const wrongWay = scoreAttempt({
    sentence: s, modelWords: model,
    heardWords: timed([["Would", 0, 0.35], ["you", 0.37, 0.44], ["mind", 0.46, 0.6],
      ["waiting", 0.63, 0.9], ["for", 0.92, 1.0], ["a", 1.01, 1.05], ["moment", 1.07, 1.35]])
  });
  const bad = runChecks(check, s, wrongWay, model)[0];
  assert.equal(bad.pass, false, bad.detail);
});

test("checks stay quiet (pass: null) when the words were missed", () => {
  const s = "What do you want to do about it?";
  const check = [{ id: "one-beat", label: "x", type: "phrase_gaps", words: ["What", "do", "you"], maxGap: 0.18 }];
  const score = scoreAttempt({ sentence: s, modelWords: modelFor(s), heardWords: heard("banana hospital") });
  const r = runChecks(check, s, score, modelFor(s))[0];
  assert.equal(r.pass, null);
  assert.match(r.detail, /missed|not enough/);
});

// ---- stress cues: the "Gemini method" (pitch + duration/syllable + loudness) ----

const sine = (hz, secs, amp = 0.3, sr = 16000) => {
  const n = Math.floor(sr * secs);
  const a = new Int16Array(n);
  for (let i = 0; i < n; i += 1) {
    a[i] = Math.round(32767 * amp * Math.sin((2 * Math.PI * hz * i) / sr));
  }
  return a;
};
const concat = (...arrs) => {
  const out = new Int16Array(arrs.reduce((n, a) => n + a.length, 0));
  let off = 0;
  for (const a of arrs) { out.set(a, off); off += a.length; }
  return out;
};

test("FIXTURE: syllable counts (compounds, silent-e, exclamations)", () => {
  assert.equal(syllableCount("would"), 1);
  assert.equal(syllableCount("waiting"), 2);
  assert.equal(syllableCount("moment"), 2);
  assert.equal(syllableCount("thirty-three"), 3);
  assert.equal(syllableCount("NO!"), 1);
  assert.equal(syllableCount("about"), 2);
  assert.equal(syllableCount("minute"), 2);
});

test("FIXTURE: pitch detector reads synthetic tones to within a semitone", () => {
  const meanF0 = (a) => {
    const t = pitchTrack(a, 16000);
    return t.length ? t.reduce((s, x) => s + x.f0, 0) / t.length : 0;
  };
  const low = meanF0(sine(100, 1.0));
  const high = meanF0(sine(200, 1.0));
  assert.ok(Math.abs(low - 100) < 6, `low f0 ${low.toFixed(1)}Hz`);
  assert.ok(Math.abs(high - 200) < 10, `high f0 ${high.toFixed(1)}Hz`);
});

test("FIXTURE: cues — pitch in semitones, loudness relative to the sentence", () => {
  // word 1: quiet low tone; word 2: louder high tone (one octave up)
  const samples = concat(sine(100, 1.0, 0.12), sine(200, 1.0, 0.4));
  const words = [{ word: "low", start: 0, end: 1 }, { word: "HIGH!", start: 1, end: 2 }];
  const cues = extractCues(samples, words, 16000);
  assert.ok(cues[1].pitchSemi - cues[0].pitchSemi > 9,
    `pitch jump ${cues[1].pitchSemi - cues[0].pitchSemi} semitones ≈ 12`);
  assert.ok(cues[1].dbDelta > cues[0].dbDelta + 6,
    `loudness gap ${cues[1].dbDelta.toFixed(1)} vs ${cues[0].dbDelta.toFixed(1)} dB`);
});

test("FIXTURE: blend — pitch wins, and the final word's duration is discounted", () => {
  const cues = [
    { word: "a", pitchSemi: 0, durNorm: 1, dbDelta: 0 },
    { word: "MID", pitchSemi: 1, durNorm: 1.6, dbDelta: 1 },
    { word: "b", pitchSemi: 0, durNorm: 1, dbDelta: 0 },
    { word: "end", pitchSemi: 0, durNorm: 1.6, dbDelta: 0 } // duration bump only, on the LAST word
  ];
  const s = blendCues(cues).scores;
  assert.ok(s[1] > s[3], `mid ${s[1]} beats final ${s[3]} — pre-boundary discount bites`);
  assert.equal(s[1], 1, "min-max: the punchiest word lands at 1.0");
  assert.ok(s[0] < 0.35, `weak word sits low (${s[0]})`);
});

test("stress blend survives unvoiced takes (pitch missing)", () => {
  const cues = [
    { word: "a", pitchSemi: null, durNorm: 1, dbDelta: -3 },
    { word: "beat", pitchSemi: null, durNorm: 1.8, dbDelta: 3 }
  ];
  const s = blendCues(cues).scores;
  assert.ok(s.every((v) => Number.isFinite(v)), JSON.stringify(s));
  assert.ok(s[1] > s[0]);
});

test("FIXTURE: stress agreement ranks the WORDS, tolerates native curve variation", () => {
  // the real profiles from two independent generations of the same voice
  // (smoke data): slightly different curves, same stress pattern
  const model = { scores: [0.68, 0.34, 0, 0.91, 0.55, 0.97, 1, 0.21], spread: 1 };
  const nativeish = { scores: [0.74, 0.17, 0, 0.88, 1, 0.98, 0.82, 0.19], spread: 1 };
  const words = ["What", "do", "you", "want", "to", "do", "about", "it"];
  const r = compareStress(nativeish, model, words);
  // "full" = the dial's 3-pip bar (≥0.72), not perfection
  assert.ok(r.agreement >= 0.72, `native-variation agreement ${r.agreement} must read full`);
  assert.equal(r.inversions.length, 0, JSON.stringify(r.inversions));

  // a monotone take (flat cues) can NOT pass just by matching ranks
  const flat = { scores: [0.5, 0.45, 0.5, 0.55, 0.5, 0.55, 0.5, 0.45], spread: 0.05 };
  const rf = compareStress(flat, model, words);
  assert.ok(rf.agreement < 0.35, `flat take agreement ${rf.agreement} must read low`);
});

test("FIXTURE: compareStress names inversions and stays quiet on a match", () => {
  const model = { scores: [0.2, 0.9, 0.3, 0.8], spread: 1 };
  const words = ["you", "MIND", "for", "moment"];
  const flat = { scores: [0.5, 0.2, 0.5, 0.55], spread: 0.08 };
  const r = compareStress(flat, model, words);
  assert.ok(r.agreement !== null && r.agreement < 0.5, `agreement ${r.agreement}`);
  assert.deepEqual(r.inversions.map((i) => `${i.kind}:${i.word}`), ["missed:MIND"]);

  const over = { scores: [0.85, 0.2, 0.2, 0.7], spread: 1 };
  const r2 = compareStress(over, model, words);
  assert.deepEqual(r2.inversions.map((i) => `${i.kind}:${i.word}`).sort(), ["missed:MIND", "over:you"]);

  const same = compareStress(model, model, words);
  assert.equal(same.agreement, 1);
  assert.equal(same.inversions.length, 0);
});

test("FIXTURE: mid-scale jitter NEVER flags as an inversion", () => {
  // the live-failure case (2026-12-20): same-voice generation jitter swung
  // "to" to u=0.9 vs m=0.35 — mid-scale disagreement is noise, not misplacement
  const model = { scores: [0.2, 0.35, 0.3, 0.8], spread: 1 };
  const jittered = { scores: [0.5, 0.9, 0.5, 0.55], spread: 1 };
  const words = ["you", "to", "for", "moment"];
  const r = compareStress(jittered, model, words);
  assert.equal(r.inversions.length, 0, JSON.stringify(r.inversions));
});

test("FIXTURE: score extremes alone never flag — the word must RANK at the edge too", () => {
  // the live-failure case (2026-12-20, round 2): min-max stretched "do" to
  // 0.9 while it merely ranked mid-table, and the key had it low-ish —
  // flagged "'do' is punched too hard" on a perfect take
  const model = { scores: [0.9, 0.15, 0.2, 0.8, 0.5, 1, 0.55, 0.05], spread: 1 };
  const stretched = { scores: [0.7, 0.9, 0.35, 0.85, 1, 0.95, 0.8, 0.1], spread: 1 };
  const words = ["What", "do", "you", "want", "to", "do", "about", "it"];
  const r = compareStress(stretched, model, words);
  assert.equal(r.inversions.length, 0, JSON.stringify(r.inversions));
});

test("FIXTURE: beat lanes — tempo is style, stalls are error, jitter tolerated", () => {
  const model = [{ start: 0, end: 0.2 }, { start: 0.3, end: 0.5 }, { start: 0.6, end: 0.9 }, { start: 0.9, end: 1.2 }];
  const same = rhythmLanes(model, model);
  assert.equal(same.agreement, 1);
  assert.equal(same.model.length, 4);

  // 1.3x slower — a perfectly natural different tempo must PASS
  const slower = model.map((m) => ({ start: m.start * 1.3, end: m.end * 1.3 }));
  const slow = rhythmLanes(model, slower);
  assert.ok(slow.agreement > 0.9, `tempo change must not cost: ${slow.agreement}`);

  // relaxed 1.25x slower — still natural style, full marks
  const relaxed = model.map((m) => ({ start: m.start * 1.25, end: m.end * 1.25 }));
  assert.ok(rhythmLanes(model, relaxed).agreement > 0.9, "relaxed slower read passes");

  // 3x slower — a super-slow crawl is NOT flow, it must amber/reject
  const crawl = model.map((m) => ({ start: m.start * 3, end: m.end * 3 }));
  const c = rhythmLanes(model, crawl);
  assert.ok(c.agreement <= 0.5, `super-slow must amber: ${c.agreement}`);

  // native-ish onset jitter ±40ms
  const jittered = model.map((m, i) => ({ start: m.start + (i % 2 ? 0.04 : -0.04), end: m.end }));
  const j = rhythmLanes(model, jittered);
  assert.ok(j.agreement > 0.7, `jittered agreement ${j.agreement}`);

  // a real stall mid-sentence IS a rhythm problem
  const stalled = [
    { start: 0, end: 0.2 }, { start: 0.3, end: 0.5 },
    { start: 1.3, end: 1.5 }, { start: 1.6, end: 1.9 }
  ];
  const d = rhythmLanes(model, stalled);
  assert.ok(d.agreement < 0.55, `stalled agreement ${d.agreement} must read low`);
});

test("FIXTURE: flow check — super-slow is named and fails, natural passes", () => {
  const s = "Would you mind waiting?";
  const model = modelFor(s);
  const slowScore = scoreAttempt({
    sentence: s, modelWords: model,
    heardWords: timed([["Would", 0, 0.4], ["you", 0.9, 1.2], ["mind", 1.8, 2.2], ["waiting", 2.9, 3.4]])
  });
  const slow = runChecks([], s, slowScore, model).find((c) => c.id === "flow");
  assert.equal(slow.pass, false);
  assert.match(slow.detail, /conversational is 0\.65/);

  const normalScore = scoreAttempt({
    sentence: s, modelWords: model,
    heardWords: timed([["Would", 0, 0.12], ["you", 0.15, 0.24], ["mind", 0.27, 0.5], ["waiting", 0.53, 0.9]])
  });
  const ok = runChecks([], s, normalScore, model).find((c) => c.id === "flow");
  assert.equal(ok.pass, true, ok.detail);
});

test("FIXTURE: pace is measured on the SENTENCE, not stray audio", () => {
  const s = "I like tea";
  const model = modelFor(s);
  const single = scoreAttempt({
    sentence: s, modelWords: model,
    heardWords: timed([["I", 0, 0.15], ["like", 0.25, 0.45], ["tea", 0.55, 0.8]])
  });
  // the same first copy plus a repeat of the whole line (the looping fake
  // mic does exactly this) — pace must NOT read slower
  const doubled = scoreAttempt({
    sentence: s, modelWords: model,
    heardWords: timed([["I", 0, 0.15], ["like", 0.25, 0.45], ["tea", 0.55, 0.8],
      ["I", 1.0, 1.15], ["like", 1.25, 1.45], ["tea", 1.55, 1.8]])
  });
  assert.ok(Math.abs(single.metrics.paceRatio - doubled.metrics.paceRatio) < 0.05,
    `pace ${single.metrics.paceRatio} vs doubled ${doubled.metrics.paceRatio}`);
  assert.ok(doubled.metrics.paceRatio > 0.7, `doubled take pace ${doubled.metrics.paceRatio}`);
});

test("FIXTURE: the answer key is the MEAN of generations — kills false inversions", () => {
  // the live-failure case (2026-12-20): one synthesis put "about" at 0.15,
  // the learner-side take at 0.9 → false "punching 'about'" on a clean take.
  // Three key generations averaging 0.15/0.4/0.5 → 0.35 must not flag.
  const words = ["What", "do", "you", "want", "to", "do", "about", "it"];
  const jit = (about, to) => ({ scores: [0.9, 0.5, 0.35, 0.85, to, 0.95, about, 0.1], spread: 1 });
  const key = averageProfiles([jit(0.15, 0.55), jit(0.4, 0.45), jit(0.5, 0.6)]);
  const user = { scores: [1, 0.52, 0.37, 0.84, 0.56, 0.81, 0.9, 0.06], spread: 1 };
  const r = compareStress(user, key, words);
  assert.equal(r.inversions.length, 0, JSON.stringify(r.inversions));
  // while a genuinely punched word against a light key STILL flags
  const loud = { scores: [0.9, 0.5, 0.35, 0.85, 0.55, 0.95, 0.1, 0.06], spread: 1 };
  const key2 = averageProfiles([jit(0.9, 0.55), jit(0.85, 0.6), jit(0.88, 0.5)]);
  const r2 = compareStress(loud, key2, words);
  assert.ok(r2.inversions.some((i) => i.kind === "missed" && i.word === "about"),
    JSON.stringify(r2.inversions));
});

test("FIXTURE: the word mark — sizes, line and wash map from the scores", () => {
  // sizes: the sentence silhouette IS the stress profile
  assert.deepEqual(sizeTiers([0.9, 0.15, 0.02, 0.5, 0.8]),
    ["large", "small", "small", "mid", "large"]);

  // the target line follows the MODEL's gaps
  const windows = [
    { start: 0, end: 0.2 }, { start: 0.24, end: 0.4 },  // linked (40ms)
    { start: 1.2, end: 1.5 }                            // a real pause
  ];
  assert.deepEqual(linkSegments(windows), [true, false]);

  // the learner's line: solid linked, wavy hesitant, broken lost
  const tokens = [
    { start: 0, end: 0.2 }, { start: 0.3, end: 0.5 }, { start: 1.0, end: 1.3 }
  ];
  assert.deepEqual(learnerLine([true, true], tokens, []), ["solid", "wavy"]);
  // a lost word breaks ITS edge only — later edges judge on their own gap
  assert.deepEqual(learnerLine([true, true], tokens, [0]), ["broken", "wavy"]);
  assert.deepEqual(learnerLine([false, true], tokens, []), ["none", "wavy"]);

  // the wash: landed, flattened (none), over-punched (rank-anchored)
  const wash = stressWash([0.9, 0.2, 0.15], [0.8, 0.05, 0.9]);
  assert.equal(wash[0], "landed");
  assert.equal(wash[1], "none");
  // "over" needs the word top-ranked in its own take too
  assert.equal(wash[2], "over");
  assert.equal(stressWash([0.9, 0.2, 0.15], [0.8, 0.05, 0.35])[2], "none");
});

test("FIXTURE: the marks — the glance layer maps scores to shapes", () => {
  // a clean take: one solid line, the ˈ lands
  const clean = markStates({
    tokens: [
      { display: "What", status: "clean" }, { display: "do", status: "clean" },
      { display: "you", status: "near" }
    ],
    stress: { agreement: 0.9, inversions: [] },
    rhythm: { model: [0, 0.5, 1], user: [0.02, 0.5, 0.98] }
  });
  assert.deepEqual(clean.line.map((b) => b.state), ["solid", "solid", "light"]);
  assert.equal(clean.stress, "landed");
  assert.equal(clean.waves.model.length, 3);

  // broken take: hollow + gap bars, flattened stress
  const broken = markStates({
    tokens: [
      { display: "What", status: "substituted" }, { display: "do", status: "missed" }
    ],
    stress: { agreement: 0.3, inversions: [] },
    rhythm: { model: [0, 1], user: [0, 1] }
  });
  assert.deepEqual(broken.line.map((b) => b.state), ["hollow", "gap"]);
  assert.equal(broken.stress, "hollow");

  // inversions decide the ˈ: over-punched vs flattened
  const over = markStates({ stress: { agreement: 0.8, inversions: [{ kind: "over" }] } });
  assert.equal(over.stress, "over");
  const missed = markStates({ stress: { agreement: 0.8, inversions: [{ kind: "missed" }] } });
  assert.equal(missed.stress, "hollow");
  assert.equal(markStates({ stress: null }).stress, "none");
});

test("FIXTURE: keep-up — the game counts who chased the pop", () => {
  const pop = [
    { start: 0, end: 0.4 }, { start: 0.4, end: 0.8 },
    { start: 0.8, end: 1.2 }, { start: 1.2, end: 1.6 }
  ];
  // perfectly on the ball (even a touch early) = kept up
  const perfect = timed([["I", 0, 0.2], ["like", 0.45, 0.6], ["tea", 0.9, 1.1], ["now", 1.25, 1.5]]);
  assert.deepEqual(keepUp(pop, perfect), { kept: 4, total: 4, behind: [] });

  // fell behind on the last two words (spoken after the pop moved on)
  const trailing = timed([["I", 0, 0.2], ["like", 0.45, 0.6], ["tea", 1.9, 2.1], ["now", 2.4, 2.6]]);
  const k = keepUp(pop, trailing);
  assert.equal(k.kept, 2);
  assert.deepEqual(k.behind, [2, 3]);

  // a missed word is behind; a word the pop never reached never counts
  const gaps = [{ word: "I", start: 0, end: 0.2 }, { word: "like", start: 0.45, end: 0.6 },
    { word: "tea", start: null, end: null }, { word: "now", start: 1.3, end: 1.5 }];
  const g = keepUp(pop, gaps);
  assert.deepEqual(g.behind, [2]);
  assert.equal(keepUp([pop[0], pop[1], null, null], gaps).behind.length, 0);
});

test("FIXTURE: best attempt wins — repeats and babble never hurt the take", () => {
  const s = "I like tea";
  const model = modelFor(s);
  const copy1 = timed([["I", 0, 0.15], ["like", 0.25, 0.45], ["tea", 0.55, 0.8]]);
  const copy2 = timed([["I", 4, 4.15], ["like", 4.25, 4.45], ["tea", 4.55, 4.8]]);

  // the same sentence said twice, far apart: score the clean copy
  const doubled = scoreBestAttempt({ sentence: s, modelWords: model, heardWords: [...copy1, ...copy2] });
  assert.equal(doubled.score.intelligibility, 100);
  assert.equal(doubled.score.substitutions.length, 0);
  assert.equal(doubled.heardWords.length, 3, "one attempt's words only");

  // a PARTIAL first try then a full second try: the full try stands
  const partialThenFull = scoreBestAttempt({
    sentence: s, modelWords: model,
    heardWords: [timed([["I", 0, 0.15], ["like", 0.25, 0.45]])[0], timed([["I", 0, 0.15], ["like", 0.25, 0.45]])[1], ...copy2]
  });
  assert.equal(partialThenFull.score.intelligibility, 100,
    `second try scored ${partialThenFull.score.intelligibility}`);
  assert.equal(partialThenFull.score.stars, 3, "a clean retry earns full reward");

  // and a single take is unchanged
  const single = scoreBestAttempt({ sentence: s, modelWords: model, heardWords: copy1 });
  assert.equal(single.score.intelligibility, 100);
});

test("FIXTURE: hesitations never split an attempt — only real gaps do", () => {
  const hes = timed([["I", 0, 0.15], ["like", 1.8, 2.0], ["tea", 2.1, 2.35]]);
  assert.equal(splitAttempts(hes, 2.5).length, 1, "a 1.65s hesitation stays one attempt");
  const twoTries = timed([["I", 0, 0.15], ["like", 0.25, 0.45], ["tea", 5, 5.25]]);
  assert.equal(splitAttempts(twoTries, 2.5).length, 2, "a 4.5s gap is a new attempt");
});

test("FIXTURE: a red word caps the stars and the words dial — 'Perfect' never lies", () => {
  // Alex's deliberate test (2026-12-20): said "Why" instead of "What" —
  // the word was caught but the dial still read full marks and the stars
  // said "Perfect". One wrong word must cost a pip AND the 3rd star.
  const s = "What do you want to do about it?";
  const model = modelFor(s);
  const score = scoreAttempt({
    sentence: s, modelWords: model,
    heardWords: heard("Why do you want to do about it?")
  });
  const red = score.tokens.filter((t) => t.status === "substituted" || t.status === "missed");
  assert.equal(red.length, 1, "the wrong word IS caught");
  assert.ok(score.intelligibility < 95, `intelligibility ${score.intelligibility} must not read perfect`);
  assert.ok(score.combined >= 85, `combined ${score.combined} — the cap is what must bite`);
  assert.equal(score.stars, 2, "3 stars must require the words to come through");
});

test("stressProfile runs end-to-end on synthetic speech-like audio", () => {
  // three "words": quiet low, loud high (punchy), quiet low
  const samples = concat(sine(110, 0.8, 0.1), sine(220, 0.6, 0.45), sine(110, 0.8, 0.1));
  const words = [{ word: "the", start: 0, end: 0.8 }, { word: "BEAT", start: 0.8, end: 1.4 }, { word: "here.", start: 1.4, end: 2.2 }];
  const prof = stressProfile(samples, words, 16000);
  assert.equal(prof.scores.length, 3);
  assert.ok(prof.scores[1] > prof.scores[0] && prof.scores[1] > prof.scores[2],
    `the punchy word scores top: ${JSON.stringify(prof.scores)}`);
  assert.ok(prof.scores.every((v) => v >= 0 && v <= 1));
  assert.ok(prof.spread > 0.3, `structured take has spread (${prof.spread})`);
});

test("end-to-end pop-in: faded first, then bold as words commit", () => {
  const s = "I think thirty-three of them";
  // interim grows first (faded)
  let committed = matchPartial(s, []);
  let tentative = matchPartial(s, [{ word: "I" }, { word: "think" }, { word: "33" }]);
  let st = mixLive(committed, tentative);
  assert.deepEqual(st.map((t) => t.live), ["early", "early", "early", "pending", "pending"]);
  // engine commits the first words (bold), interim moves on
  committed = matchPartial(s, [{ word: "I" }, { word: "think" }]);
  tentative = matchPartial(s, [{ word: "I" }, { word: "think" }, { word: "33" }, { word: "of" }, { word: "them" }]);
  st = mixLive(committed, tentative);
  assert.deepEqual(st.map((t) => t.live), ["heard", "heard", "early", "early", "early"]);
  // everything commits
  committed = matchPartial(s, [{ word: "I" }, { word: "think" }, { word: "33" }, { word: "of" }, { word: "them" }]);
  st = mixLive(committed, tentative);
  assert.deepEqual(st.map((t) => t.live), ["heard", "heard", "heard", "heard", "heard"]);
});
