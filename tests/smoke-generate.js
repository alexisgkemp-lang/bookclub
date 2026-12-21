// Generate smoke: the /api/generate pipeline round trip against a running
// worker (local or live). Includes a real /api/define call so OpenAI model
// deprecations are caught at deploy time, not by readers.
// Usage: node tests/smoke-generate.js [baseUrl]
const BASE = process.argv[2] || "http://127.0.0.1:8787";
const AUTH = "Basic " + Buffer.from("admin:" + (process.env.ADMIN_PW || "local-smoke-admin")).toString("base64");

const TEXT = [
  "The Hour",
  "",
  "The clock struck 2:00 AM and the house was still--nobody moved.",
  "",
  "# Section Two",
  "",
  "She had 2 rules--live and let live--and 50% of the time, that was enough (19th June, 1984)."
].join("\n");

let failures = 0;
const check = (ok, label, detail) => {
  console.log((ok ? "PASS " : "FAIL ") + label + (detail ? ` — ${detail}` : ""));
  if (!ok) failures += 1;
};

(async () => {
  // 1. admin guard
  const unauth = await fetch(`${BASE}/api/list`);
  check(unauth.status === 401, "admin routes are guarded", `status ${unauth.status}`);

  // 2. dictionary: a real model round trip (guards model deprecations)
  const defRes = await fetch(`${BASE}/api/define`, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ word: "untangle", context: "I can talk about my feelings and untangle my thoughts.", targetLanguage: "Turkish" })
  });
  const def = await defRes.json();
  check(defRes.ok && def.definition && def.translation, "tap-a-word dictionary answers",
    JSON.stringify(def).slice(0, 160));
  check(!/deprecated|model_not_found|OpenAI failed/i.test(JSON.stringify(def)), "no model errors leak through");

  // 3. prepare (no audio cost)
  const prepRes = await fetch(`${BASE}/api/prepare`, {
    method: "POST",
    headers: { "content-type": "application/json", authorization: AUTH },
    body: JSON.stringify({ text: TEXT })
  });
  const prep = await prepRes.json();
  check(prepRes.ok, "prepare returns 200", prep.error);
  check(
    JSON.stringify(prep.blocks?.map((b) => b.type)) === JSON.stringify(["heading", "paragraph", "heading", "paragraph"]),
    "blocks: headings separated from body",
    JSON.stringify(prep.blocks?.map((b) => b.type))
  );
  check(/two a\.m\./.test(prep.speechText || ""), "speech text says 'two a.m.'");
  check(!/--/.test(prep.display || ""), "display has no double hyphens", JSON.stringify((prep.display || "").slice(0, 120)));
  check(/—/.test(prep.display || ""), "display keeps true em dashes");
  check((prep.notes || []).length > 0, "normalisation notes present", JSON.stringify(prep.notes?.slice(0, 3)));

  // 3b. FIXTURE (2026-12-20): line-structured fiction — the Hemingway bug,
  // where single-newline dialogue parsed as ONE block. Must stay separate.
  const DIALOGUE = "“Last week he tried to commit suicide,” one waiter said.\n“Why?”\n“He was in despair.”\nThey sat together at a table.";
  const dialRes = await fetch(`${BASE}/api/prepare`, {
    method: "POST",
    headers: { "content-type": "application/json", authorization: AUTH },
    body: JSON.stringify({ text: DIALOGUE })
  });
  const dial = await dialRes.json();
  check(
    (dial.blocks || []).length === 4,
    "dialogue lines stay separate blocks (single newlines)",
    JSON.stringify(dial.blocks?.map((b) => b.text.slice(0, 24)))
  );

  // 4. generate (real ElevenLabs call)
  const genRes = await fetch(`${BASE}/api/generate`, {
    method: "POST",
    headers: { "content-type": "application/json", authorization: AUTH },
    body: JSON.stringify({ title: "Smoke — The Hour", subline: "A story about a clock and some dashes", text: TEXT })
  });
  const gen = await genRes.json();
  check(genRes.ok, "generate returns 200", gen.error || JSON.stringify(gen.qa));
  if (!genRes.ok) {
    console.log("qa:", JSON.stringify(gen.qa, null, 2));
    process.exit(1);
  }
  check(gen.qa?.totalTokens > 0 && gen.qa?.timedTokens === gen.qa?.totalTokens,
    "every token timed", `${gen.qa?.timedTokens}/${gen.qa?.totalTokens} strategy=${gen.qa?.strategy}`);
  check(gen.qa?.monotonic === true, "timings monotonic");
  check(typeof gen.qa?.model === "string" && gen.qa.model.length > 0, "QA records the model used", gen.qa?.model);
  check(!!gen.qa?.voiceId, "QA records the voice used", `${gen.qa?.voice} / ${gen.qa?.voiceId}`);

  // 5. voice selector: catalog + a female-voice round trip
  const voicesRes = await fetch(`${BASE}/api/voices`, { headers: { authorization: AUTH } });
  const voices = await voicesRes.json();
  check(voicesRes.ok && (voices.voices || []).length >= 2, "voice catalog lists both voices",
    JSON.stringify((voices.voices || []).map((v) => v.label)));

  const femRes = await fetch(`${BASE}/api/generate`, {
    method: "POST",
    headers: { "content-type": "application/json", authorization: AUTH },
    body: JSON.stringify({ title: "Voice Check", subline: "", voice: "l44xfhOdhk7oOVblkI8l", text: TEXT })
  });
  const fem = await femRes.json();
  check(femRes.ok && fem.qa?.voiceId === "l44xfhOdhk7oOVblkI8l" && fem.qa?.timedTokens === fem.qa?.totalTokens && fem.qa?.monotonic,
    "female voice generates with full audio-truth timing", JSON.stringify({ voice: fem.qa?.voice, strategy: fem.qa?.strategy, timed: `${fem.qa?.timedTokens}/${fem.qa?.totalTokens}` }));
  console.log("female demo page:", fem.url || "(none)");

  const badVoice = await fetch(`${BASE}/api/generate`, {
    method: "POST",
    headers: { "content-type": "application/json", authorization: AUTH },
    body: JSON.stringify({ title: "Bad Voice", voice: "not-a-voice", text: TEXT })
  });
  check(badVoice.status === 400, "unknown voices are rejected", `status ${badVoice.status}`);

  // 6. read the stored page back
  const id = new URL(gen.url).searchParams.get("id");
  const pageRes = await fetch(`${BASE}/api/pages/${id}`);
  const page = await pageRes.json();
  check(pageRes.ok && page.schemaVersion === 2, "page stored with schemaVersion 2");
  check(page.subline === "A story about a clock and some dashes", "subline stored", JSON.stringify(page.subline));
  check(page.words?.every((w) => Number.isFinite(w.start) && Number.isFinite(w.end) && w.end >= w.start),
    "stored words have sane timings");
  check(page.blocks?.length === 4, "stored blocks intact");
  check(/two a\.m\./.test(page.speechText || ""), "stored speech text has 'two a.m.'");

  // section pauses: the speech text must carry the sentence stop + SSML break
  // at every heading boundary (the run-on bug had neither)
  let expectedBreaks = 0;
  for (let i = 1; i < page.blocks.length; i += 1) {
    if (page.blocks[i].type === "heading" || page.blocks[i - 1].type === "heading") expectedBreaks += 1;
  }
  const breakCount = (page.speechText.match(/<break time=/g) || []).length;
  check(breakCount === expectedBreaks, "speech text has hard pauses at section boundaries",
    `${breakCount} breaks for ${expectedBreaks} section boundaries`);

  const twoTok = page.words.find((w) => w.word === "2:00");
  const amTok = page.words.find((w) => w.word === "AM");
  check(amTok && twoTok && amTok.end > twoTok.start, "2:00 / AM tokens carry the spoken span",
    JSON.stringify({ twoTok, amTok }));

  console.log(`\nSMOKE ${failures ? failures + " FAILURES" : "PASS"}`);
  console.log("page url:", gen.url);
  process.exit(failures ? 1 : 0);
})().catch((e) => {
  console.error("SMOKE ERR", e.stack || e.message);
  process.exit(1);
});
