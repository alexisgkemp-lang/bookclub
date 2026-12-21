// Regression system for the text pipeline: every reported speech/formatting
// bug becomes a fixture here. Run with: npm test  (node --test)
import test from "node:test";
import assert from "node:assert/strict";

import {
  typographize,
  parseBlocks,
  buildSpeech,
  buildPage,
  mapAlignment,
  mapWordsToTokens,
  numberToWords,
  ordinalToWords,
  yearToWords
} from "../src/text-pipeline.mjs";

// ── helpers ──────────────────────────────────────────────────────────────

// fake ElevenLabs alignment covering an exact string, one char per tick
function alignmentFromText(speechText, { step = 0.05, dur = 0.04 } = {}) {
  const characters = speechText.split("");
  return {
    characters,
    character_start_times_seconds: characters.map((_, i) => Number((i * step).toFixed(3))),
    character_end_times_seconds: characters.map((_, i) => Number((i * step + dur).toFixed(3)))
  };
}

// fake alignment built from a word list (spacing may differ from our speech text)
function alignmentFromWords(words, { step = 0.2 } = {}) {
  const characters = [];
  const starts = [];
  const ends = [];
  let t = 0;
  for (const w of words) {
    for (const ch of w) {
      characters.push(ch);
      starts.push(Number(t.toFixed(3)));
      ends.push(Number((t + step * 0.8).toFixed(3)));
      t += step * 0.8 / Math.max(w.length, 1);
    }
    characters.push(" ");
    starts.push(Number(t.toFixed(3)));
    ends.push(Number((t + 0.01).toFixed(3)));
    t += step * 0.2;
  }
  return { characters, character_start_times_seconds: starts, character_end_times_seconds: ends };
}

function speechOf(text) {
  const { speechText, tokens, notes } = buildSpeech(parseBlocks(typographize(text)));
  return { speechText, tokens, notes };
}

// ── numbers ──────────────────────────────────────────────────────────────

test("number words", () => {
  assert.equal(numberToWords(0), "zero");
  assert.equal(numberToWords(19), "nineteen");
  assert.equal(numberToWords(21), "twenty one");
  assert.equal(numberToWords(105), "one hundred five");
  assert.equal(numberToWords(1500), "one thousand five hundred");
});

test("ordinal words", () => {
  assert.equal(ordinalToWords(1), "first");
  assert.equal(ordinalToWords(2), "second");
  assert.equal(ordinalToWords(3), "third");
  assert.equal(ordinalToWords(19), "nineteenth");
  assert.equal(ordinalToWords(22), "twenty second");
  assert.equal(ordinalToWords(30), "thirtieth");
});

test("year words", () => {
  assert.equal(yearToWords(1984), "nineteen eighty four");
  assert.equal(yearToWords(1905), "nineteen oh five");
  assert.equal(yearToWords(2005), "two thousand five");
  assert.equal(yearToWords(2026), "twenty twenty six");
});

// ── typography ───────────────────────────────────────────────────────────

test("typographize: quotes, apostrophes, ellipsis, dashes", () => {
  const out = typographize(`"It's fine," she said... really--isn't it?`);
  assert.match(out, /“It’s fine,”/);
  assert.match(out, /…/);
  assert.doesNotMatch(out, /--/);
  assert.match(out, /really—isn’t it\?/);
});

test("typographize keeps a true em dash as an em dash", () => {
  const out = typographize("wait—what");
  assert.equal(out, "wait—what");
});

// ── blocks ───────────────────────────────────────────────────────────────

test("parseBlocks: hash headings and blank-line paragraphs", () => {
  const blocks = parseBlocks("# The Beginning\n\nFirst paragraph here.\n\nSecond one.");
  assert.deepEqual(blocks.map((b) => b.type), ["heading", "paragraph", "paragraph"]);
  assert.equal(blocks[0].text, "The Beginning");
});

test("parseBlocks: soft line breaks merge into one paragraph", () => {
  const blocks = parseBlocks("one line wraps\nonto the next line.\n\nAnd a new paragraph.");
  assert.equal(blocks.length, 2);
  assert.equal(blocks[0].text, "one line wraps onto the next line.");
});

// ── FIXTURE (2026-12-20): speech lines in fiction are separated by SINGLE
// newlines — the story "A Clean, Well-Lighted Place" parsed as ONE block. ──

test("FIXTURE: dialogue lines separated by single newlines stay separate blocks", () => {
  const blocks = parseBlocks(
    "“Last week he tried to commit suicide,” one waiter said.\n“Why?”\n“He was in despair.”"
  );
  assert.equal(blocks.length, 3);
  assert.equal(blocks[0].text, "“Last week he tried to commit suicide,” one waiter said.");
  assert.equal(blocks[1].text, "“Why?”");
  assert.equal(blocks[2].text, "“He was in despair.”");
});

test("FIXTURE: narrative after a closed speech line starts a new block", () => {
  const blocks = parseBlocks("“He has plenty of money.”\nThey sat together at a table that was close against the wall.");
  assert.equal(blocks.length, 2);
});

test("FIXTURE: speech opening mid-paragraph after narrative still splits", () => {
  const blocks = parseBlocks("him.\n“Last week he tried to commit suicide,” one waiter said.");
  assert.equal(blocks.length, 2);
});

test("typographic wraps inside a paragraph still merge (incl. wrapped dialogue)", () => {
  const blocks = parseBlocks(
    "the old man liked to sit late because he was deaf and he felt the\ndifference.\n\nAnd a new paragraph."
  );
  assert.equal(blocks.length, 2);
  const speech = parseBlocks("“This speech line wraps\nonto the next line,” he said.");
  assert.equal(speech.length, 1, "a wrapped speech line stays one block");
});

test("a possessive ending in bare ’ does NOT split the paragraph", () => {
  const blocks = parseBlocks("the James boys’\nreputation was on the line.");
  assert.equal(blocks.length, 1);
});

test("FIXTURE: stray combining marks are stripped, real accents survive", () => {
  assert.equal(typographize("night.” ̊\n“What did he want?"), "night.”\n“What did he want?");
  // decomposed "é" (e + combining acute) must NOT be stripped
  assert.equal(typographize("caf\u0065\u0301"), "caf\u0065\u0301");
});

test("parseBlocks: short unpunctuated single line becomes a heading", () => {
  const blocks = parseBlocks("The Notice\n\nIt was a temporary matter.");
  assert.deepEqual(blocks.map((b) => b.type), ["heading", "paragraph"]);
});

test("parseBlocks: real sentences are never headings", () => {
  const blocks = parseBlocks("The notice informed them that it was a temporary matter.");
  assert.equal(blocks[0].type, "paragraph");
});

// ── speech rules (the reported bugs live here) ───────────────────────────

test("FIXTURE: 2:00 AM is spoken as 'two a.m.'", () => {
  const { speechText, notes } = speechOf("It happened at 2:00 AM.");
  assert.match(speechText, /two a\.m\./);
  assert.doesNotMatch(speechText, /2:00/);
  assert.ok(notes.some((n) => n.includes("2:00 AM")));
});

test("time variants", () => {
  assert.match(speechOf("at 2:30 p.m.").speechText, /two thirty p\.m\./);
  assert.match(speechOf("at 2:00 sharp").speechText, /two o'clock/);
  assert.match(speechOf("by 7am").speechText, /seven a\.m\./);
});

test("dates, ordinals, years", () => {
  assert.match(speechOf("on the 19th of March").speechText, /nineteenth/);
  assert.match(speechOf("the 1st time").speechText, /first/);
  assert.match(speechOf("in 1984").speechText, /nineteen eighty four/);
  assert.match(speechOf("since 2026").speechText, /twenty twenty six/);
});

test("money, percent, numbers, abbreviations, symbols", () => {
  assert.match(speechOf("costs $20").speechText, /twenty dollars/);
  assert.match(speechOf("£2.50 each").speechText, /two pounds fifty/);
  assert.match(speechOf("50% done").speechText, /fifty percent/);
  assert.match(speechOf("1,500 people").speechText, /one thousand five hundred/);
  assert.match(speechOf("Dr. Ahmed").speechText, /doctor/);
  assert.match(speechOf("cats & dogs").speechText, /cats and dogs/);
});

test("FIXTURE: '$9 billion' is spoken as 'nine billion dollars'", () => {
  const { speechText, notes } = speechOf("It cost $9 billion.");
  assert.match(speechText, /nine billion dollars/);
  assert.doesNotMatch(speechText, /dollars billion/);
  assert.ok(notes.some((n) => n.includes("$9 billion")));
});

test("money with scales and decimals", () => {
  assert.match(speechOf("$2.5 billion").speechText, /two point five billion dollars/);
  assert.match(speechOf("$5k").speechText, /five thousand dollars/);
  assert.match(speechOf("£3 million").speechText, /three million pounds/);
  assert.match(speechOf("$1 billion").speechText, /one billion dollars/);
  assert.match(speechOf("$1,200 trillion").speechText, /one thousand two hundred trillion dollars/);
  assert.match(speechOf("the $9bn deal").speechText, /nine billion dollars/);
});

test("FIXTURE: em dashes become a spoken pause and never '--'", () => {
  const { speechText, tokens } = speechOf("She paused—then left.");
  assert.match(speechText, /She paused, then left/);
  assert.doesNotMatch(speechText, /--/);
  const display = tokens
    .map((t, i) => (i && t.glued ? t.word : (i ? " " : "") + t.word))
    .join("");
  assert.match(display, /paused—then/);
  assert.doesNotMatch(display, /--/);
});

test("standalone spaced dashes are pauses too", () => {
  assert.match(speechOf("wait — really?").speechText, /wait, really/);
});

test("FIXTURE: headings get a spoken full stop and a hard pause before the body", () => {
  const { speechText } = speechOf("# The Hour\n\nThe clock struck 2:00 AM.");
  assert.equal(speechText, 'The Hour.\n<break time="1.2s" />\n\nThe clock struck two a.m.');
});

test("blocks without ending punctuation get a spoken stop too", () => {
  const long = "This paragraph is long enough that the auto heading rule cannot mistake it for a heading and it just stops";
  const { speechText } = speechOf(`# T\n\n${long}`);
  assert.ok(speechText.startsWith('T.\n<break time="1.2s" />'), `heading not stopped: ${JSON.stringify(speechText.slice(0, 30))}`);
  assert.ok(speechText.endsWith(`${long}.`), `paragraph not stopped: ${JSON.stringify(speechText.slice(-30))}`);
});

test("body paragraphs flow naturally (no hard break between them)", () => {
  const { speechText } = speechOf("First paragraph here.\n\nSecond paragraph here.");
  assert.equal(speechText, "First paragraph here.\n\nSecond paragraph here.");
});

// ── tokens + lookup ──────────────────────────────────────────────────────

test("lookup strips punctuation for the dictionary", () => {
  const { tokens } = speechOf(`“Hello,” she said.`);
  const hello = tokens.find((t) => t.word.includes("Hello"));
  assert.equal(hello.lookup, "Hello");
});

test("every token's speech slice is exactly its speech", () => {
  const { speechText, tokens } = speechOf("It happened at 2:00 AM and then really left.");
  for (const tok of tokens) {
    if (tok.speechStart < 0) continue;
    assert.equal(speechText.slice(tok.speechStart, tok.speechEnd), tok.speech);
  }
});

// ── alignment mapping ────────────────────────────────────────────────────

test("exact mapping: timings cover every token and are monotonic", () => {
  const { speechText, tokens } = speechOf("It happened at 2:00 AM and then really left.");
  const result = mapAlignment(alignmentFromText(speechText), speechText, tokens);
  assert.equal(result.ok, true);
  assert.equal(result.report.strategy, "exact");
  assert.equal(result.report.monotonic, true);
  for (const tok of result.tokens) {
    assert.ok(Number.isFinite(tok.start) && Number.isFinite(tok.end), `bad timing for ${tok.word}`);
    assert.ok(tok.end >= tok.start, `negative duration for ${tok.word}`);
  }
  const am = result.tokens.find((t) => t.word === "AM");
  const two = result.tokens.find((t) => t.word === "2:00");
  assert.ok(am.end > two.start, "the time tokens should carry the spoken span");
});

test("word-level fallback maps when spacing drifts", () => {
  const { speechText, tokens } = speechOf("It happened at 2:00 AM and then really left.");
  // a rogue alignment with different whitespace: same words, one extra filler
  const words = speechText.split(/\s+/).filter(Boolean);
  words.splice(3, 0, "um");
  const result = mapAlignment(alignmentFromWords(words), speechText, tokens);
  assert.equal(result.ok, true);
  assert.equal(result.report.strategy, "aligned");
  assert.ok(result.report.timedTokens > 0);
  for (const tok of result.tokens) {
    assert.ok(Number.isFinite(tok.start) && Number.isFinite(tok.end), `bad timing for ${tok.word}`);
  }
});

test("FIXTURE: audio ground-truth timings map onto the tokens", () => {
  // Scribe writes digits where our speech text has words — both dialects must
  // match with NO interpolation fallback (the regression: "2:00" vs "two")
  const { tokens } = speechOf("The clock struck 2:00 AM and 50% left on the 19th of 1984.");
  const heard = ["The", "clock", "struck", "2:00", "a.m.,", "and", "50%", "left", "on", "the", "19th", "of", "1984."];
  const words = heard.map((word, i) => ({ word, start: i * 0.4, end: i * 0.4 + 0.3 }));
  const result = mapWordsToTokens(words, "", tokens, "audio");
  assert.equal(result.ok, true);
  assert.equal(result.report.strategy, "audio");
  assert.equal(result.warnings.filter((w) => w.includes("interpolation")).length, 0,
    `unexpected interpolations: ${JSON.stringify(result.warnings)}`);
  const twoTok = result.tokens.find((t) => t.word === "2:00");
  const amTok = result.tokens.find((t) => t.word === "AM");
  const pctTok = result.tokens.find((t) => t.word === "50%");
  const near = (a, b) => Math.abs(a - b) < 1e-9;
  assert.ok(twoTok && near(twoTok.start, 1.2) && near(twoTok.end, 1.5), JSON.stringify(twoTok));
  assert.ok(amTok && near(amTok.start, 1.6), JSON.stringify(amTok));
  assert.ok(pctTok && near(pctTok.start, 2.4) && near(pctTok.end, 2.7), JSON.stringify(pctTok));
});

test("hyphen compounds match across transcription spellings", () => {
  const { tokens } = speechOf("She was thirty-three in a navy-blue coat.");
  const heard = ["She", "was", "33", "in", "a", "navy", "blue", "coat."];
  const words = heard.map((word, i) => ({ word, start: i * 0.4, end: i * 0.4 + 0.3 }));
  const result = mapWordsToTokens(words, "", tokens, "audio");
  assert.equal(result.ok, true);
  assert.equal(result.warnings.filter((w) => w.includes("interpolation")).length, 0,
    `unexpected interpolations: ${JSON.stringify(result.warnings)}`);
  const thirtyThree = result.tokens.find((t) => t.word === "thirty-three");
  const navy = result.tokens.find((t) => t.word === "navy-blue");
  assert.ok(thirtyThree && Math.abs(thirtyThree.start - 0.8) < 1e-9, JSON.stringify(thirtyThree));
  assert.ok(navy && Math.abs(navy.start - 2.0) < 1e-9, JSON.stringify(navy));
});

test("garbage alignment fails loudly instead of shipping broken sync", () => {
  const { speechText, tokens } = speechOf("It happened at 2:00 AM.");
  const result = mapAlignment(alignmentFromWords(["completely", "unrelated", "words"]), speechText, tokens);
  assert.equal(result.ok, false);
  assert.ok(result.warnings.length > 0);
});

test("empty alignment fails loudly", () => {
  const { speechText, tokens } = speechOf("Hello there.");
  const result = mapAlignment({}, speechText, tokens);
  assert.equal(result.ok, false);
});

// ── end-to-end fixture for the original report ───────────────────────────

test("FIXTURE (end to end): the reported text survives the pipeline", () => {
  const input = [
    "The Hour",
    "",
    "The clock struck 2:00 AM and the house was still--nobody moved.",
    "",
    "# Section Two",
    "",
    "She had 2 rules--live and let live--and 50% of the time, that was enough (19th June, 1984)."
  ].join("\n");

  const { display, blocks, speechText, tokens } = buildPage(input);

  // structure: headings are their own blocks, never mixed into body paragraphs
  assert.deepEqual(blocks.map((b) => b.type), ["heading", "paragraph", "heading", "paragraph"]);
  assert.equal(blocks[0].text, "The Hour");
  assert.equal(blocks[2].text, "Section Two");

  // display: true typography — em dashes, time intact, no double hyphens
  assert.match(display, /2:00 AM/);
  assert.match(display, /still—nobody/);
  assert.match(display, /rules—live and let live—and/);
  assert.doesNotMatch(display, /--/);

  // speech: numbers and times expanded, dashes are pauses
  assert.match(speechText, /two a\.m\./);
  assert.match(speechText, /two rules, live and let live, and fifty percent/);
  assert.match(speechText, /nineteenth June, nineteen eighty four/);
  assert.doesNotMatch(speechText, /--/);
});

test("FIXTURE: word pairs joined by an em dash are separate karaoke units", () => {
  const { speechText, tokens } = speechOf("the house was still—nobody moved.");
  const still = tokens.find((t) => t.word === "still—");
  const nobody = tokens.find((t) => t.word === "nobody");
  assert.ok(still && nobody, `expected two tokens, got ${tokens.map((t) => t.word).join(" | ")}`);
  assert.equal(nobody.glued, true);
  assert.equal(still.glued, false);
  assert.equal(still.lookup, "still");
  assert.equal(nobody.lookup, "nobody");
  assert.match(speechText, /still, nobody/);

  // separate, non-overlapping timings
  const result = mapAlignment(alignmentFromText(speechText), speechText, tokens);
  const s = result.tokens.find((t) => t.word === "still—");
  const n = result.tokens.find((t) => t.word === "nobody");
  assert.ok(n.start >= s.end - 0.05, `windows overlap: ${JSON.stringify({ s, n })}`);
});

test("a leading em dash merges into its word", () => {
  const { tokens } = speechOf("—Wait for me.");
  const wait = tokens.find((t) => t.word === "—Wait");
  assert.ok(wait && wait.lookup === "Wait", JSON.stringify(tokens.map((t) => t.word)));
});

test("FIXTURE (end to end) v2: display keeps the em dash, speech reads numbers", () => {
  const input = "The clock struck 2:00 AM and the house was still -- nobody moved.";
  const { display, speechText, tokens } = buildPage(input);
  assert.doesNotMatch(display, /--/);
  assert.match(display, /—/);
  assert.match(speechText, /two a\.m\./);
  assert.match(speechText, /still, nobody/);
  assert.doesNotMatch(speechText, /--/);

  // mapping holds over the whole thing
  const result = mapAlignment(alignmentFromText(speechText), speechText, tokens);
  assert.equal(result.ok, true);
  assert.equal(result.report.monotonic, true);
});
