// Speak-drill API smoke: model take generation, scoring honesty (clean take
// scores high; wrong words are caught with substitution pairs), the LLM ear
// feedback shape, and friendly handling of empty audio.
// Usage: node tests/speak-smoke.js [baseUrl]
const BASE = process.argv[2] || "http://127.0.0.1:8787";
const fs = require("fs");
const path = require("path");

const vars = fs.readFileSync(path.join(__dirname, "..", ".dev.vars"), "utf8");
const EL_KEY = vars.match(/^ELEVENLABS_API_KEY=(.+)$/m)[1].trim();

let failures = 0;
const check = (ok, label, detail) => {
  console.log((ok ? "PASS " : "FAIL ") + label + (detail ? ` — ${detail}` : ""));
  if (!ok) failures += 1;
};

async function makeTake(text) {
  const res = await fetch("https://api.elevenlabs.io/v1/text-to-speech/jfIS2w2yJi0grJZPyEsk?output_format=pcm_16000", {
    method: "POST",
    headers: { "xi-api-key": EL_KEY, "content-type": "application/json" },
    body: JSON.stringify({ text, model_id: "eleven_v4_turbo" })
  });
  if (!res.ok) throw new Error(`TTS failed: ${res.status} ${await res.text()}`);
  const pcm = Buffer.from(await res.arrayBuffer());
  // WAV wrapper: the stress/rhythm cues need real PCM, not mp3
  const wav = Buffer.alloc(44 + pcm.length);
  wav.write("RIFF", 0); wav.writeUInt32LE(36 + pcm.length, 4); wav.write("WAVE", 8);
  wav.write("fmt ", 12); wav.writeUInt32LE(16, 16); wav.writeUInt16LE(1, 20);
  wav.writeUInt16LE(1, 22); wav.writeUInt32LE(16000, 24); wav.writeUInt32LE(32000, 28);
  wav.writeUInt16LE(2, 32); wav.writeUInt16LE(16, 34); wav.write("data", 36);
  wav.writeUInt32LE(pcm.length, 40);
  pcm.copy(wav, 44);
  return wav;
}

(async () => {
  // 1. drill list + card
  const listRes = await fetch(`${BASE}/api/drills`);
  const list = await listRes.json();
  check(listRes.ok && list.sets?.length >= 1 && list.sets[0].count >= 4,
    "drill sets listed", JSON.stringify(list.sets?.map((s) => `${s.id}:${s.count}`)));

  const t0 = Date.now();
  const drillRes = await fetch(`${BASE}/api/drill/demo/0`);
  const drill = await drillRes.json();
  check(drillRes.ok, "drill card loads (model take generated)", `${Date.now() - t0}ms`);
  check(drill.sentence?.length > 10 && drill.pointLabel && drill.trap,
    "card has sentence + language point + trap", `${drill.pointLabel}`);
  check(Array.isArray(drill.modelWords) && drill.modelWords.length >= 5,
    "model take is timed by Scribe", `words=${drill.modelWords?.length}`);
  check(/\/api\/drill-audio\/demo\/0/.test(drill.modelAudio), "model audio url present", drill.modelAudio);

  // model audio is real bytes and caches immutably
  const audioRes = await fetch(`${BASE}${drill.modelAudio}`);
  const audioBuf = Buffer.from(await audioRes.arrayBuffer());
  check(audioRes.ok && audioBuf.length > 10000, "model audio serves", `${audioBuf.length} bytes`);
  check(/immutable/.test(audioRes.headers.get("cache-control") || ""), "model audio cache is immutable",
    audioRes.headers.get("cache-control"));

  // 2. clean take scores high
  const clean = await makeTake(drill.sentence);
  const scoreRes = await fetch(`${BASE}/api/speak-score`, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ setId: "demo", index: 0, mimeType: "audio/wav", audio: clean.toString("base64") })
  });
  const score = await scoreRes.json();
  check(scoreRes.ok, "speak-score answers", score.error);
  check(score.intelligibility >= 90, "clean take scores high", `intelligibility=${score.intelligibility} stars=${score.stars}`);
  check(score.tokens.every((t) => ["clean", "near"].includes(t.status)),
    "clean take: no red words", JSON.stringify(score.tokens.map((t) => t.status)));
  check(score.metrics.rhythmScore !== null && score.metrics.paceRatio !== null,
    "delivery metrics measured", JSON.stringify(score.metrics));
  check(score.stress && Number.isFinite(score.stress.agreement) && score.stress.agreement > 0.65,
    "stress: same-voice takes must read at least 2 pips (native bar)", JSON.stringify(score.stress).slice(0, 140));
  check(score.rhythm && Number.isFinite(score.rhythm.agreement) && score.rhythm.agreement > 0.6,
    "rhythm (beat lanes) agreement with the model", `agreement=${score.rhythm.agreement} ticks=${score.rhythm.model?.length}+${score.rhythm.user?.length}`);

  // THE GAME: keep-up round trip — a take that matches the pop reads full;
  // a pacer that ran away marks the same take as behind
  const gameRes = await fetch(`${BASE}/api/speak-score`, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({
      setId: "demo", index: 0, mimeType: "audio/wav", audio: clean.toString("base64"),
      pacerWindows: score.tokens.map((t) => ({ start: t.start ?? 0, end: (t.end ?? 0) + 0.5 }))
    })
  });
  const game = await gameRes.json();
  check(game.keepUp && game.keepUp.kept === game.keepUp.total && game.keepUp.behind.length === 0,
    "keep-up: a take that matches the pop reads full", JSON.stringify(game.keepUp));
  const runawayRes = await fetch(`${BASE}/api/speak-score`, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({
      setId: "demo", index: 0, mimeType: "audio/wav", audio: clean.toString("base64"),
      pacerWindows: score.tokens.map((t) => ({ start: (t.start ?? 0) - 2, end: (t.start ?? 0) - 1 }))
    })
  });
  const runaway = await runawayRes.json();
  check(runaway.keepUp && runaway.keepUp.kept < runaway.keepUp.total,
    "keep-up: a pacer that ran away counts as behind", JSON.stringify(runaway.keepUp));

  // THE WORD MARK's results layer: the learner's line and the wash arrive
  // with the score (the sentence annotates itself — the marks are retired)
  check(game.wordmark && Array.isArray(game.wordmark.line) && Array.isArray(game.wordmark.wash),
    "word mark: line + wash arrive with the score", JSON.stringify(game.wordmark).slice(0, 120));
  check(game.wordmark && game.wordmark.line.length === game.tokens.length - 1
      && game.wordmark.wash.length === game.tokens.length,
    "word mark: one line segment per edge, one wash per word",
    `line=${game.wordmark?.line?.length} wash=${game.wordmark?.wash?.length} tokens=${game.tokens.length}`);
  check(game.wordmark && game.wordmark.line.some((s) => s !== "none"),
    "word mark: a matching take LINKS (segments judge the learner's gaps)",
    JSON.stringify(game.wordmark?.line));

  // 3. wrong words are caught with substitution pairs (one wrong word in an
  // 8-word sentence IS 92% intelligible — the score stays honest, the
  // evidence must surface)
  const wrong = await makeTake("What do you want to do about a hat?");
  const wrongRes = await fetch(`${BASE}/api/speak-score`, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ setId: "demo", index: 0, mimeType: "audio/wav", audio: wrong.toString("base64") })
  });
  const wrongScore = await wrongRes.json();
  check(wrongRes.ok, "wrong-words take scored", wrongScore.error);
  check(wrongScore.stars <= 2, "a red word caps the stars (no 'Perfect')", `stars=${wrongScore.stars}`);
  check((wrongScore.stress?.inversions || []).length === 0,
    "word errors take priority — stress coaching waits", JSON.stringify(wrongScore.stress?.inversions));
  check(wrongScore.intelligibility <= score.intelligibility,
    "wrong words never score higher", `${wrongScore.intelligibility} vs ${score.intelligibility}`);
  check((wrongScore.substitutions || []).some((s) => /hat/.test(s.heard)),
    "the wrong word surfaces as a substitution pair",
    JSON.stringify(wrongScore.substitutions));

  // a garbled take must score clearly low
  const garbage = await makeTake("Bananas yesterday hospital quickly purple.");
  const garbageRes = await fetch(`${BASE}/api/speak-score`, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ setId: "demo", index: 0, mimeType: "audio/wav", audio: garbage.toString("base64") })
  });
  const garbageScore = await garbageRes.json();
  check(garbageScore.intelligibility < 40, "garbled take scores low",
    `intelligibility=${garbageScore.intelligibility}`);

  // 4. feedback layer: measured facts first — a clean take must be praised
  //    with ZERO invented issues (the bar: RP is the target, not the TTS voice)
  const evidence = (s) => ({
    heard: s.heard, tokens: s.tokens, extras: s.extras,
    substitutions: s.substitutions, metrics: s.metrics,
    stress: s.stress, rhythm: s.rhythm, intelligibility: s.intelligibility
  });

  // 3b. a super-slow word-by-word reading must be ambered AND coached
  const slow = await makeTake("What… do… you… want… to… do… about… it?");
  const slowRes = await fetch(`${BASE}/api/speak-score`, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ setId: "demo", index: 0, mimeType: "audio/wav", audio: slow.toString("base64") })
  });
  const slowScore = await slowRes.json();
  check(slowRes.ok && slowScore.rhythm && slowScore.rhythm.agreement < 0.6,
    "super-slow take ambers the rhythm dial",
    `agreement=${slowScore.rhythm.agreement} pace=${slowScore.metrics?.paceRatio}`);
  const fbSlowRes = await fetch(`${BASE}/api/speak-feedback`, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({
      setId: "demo", index: 0, mimeType: "audio/wav",
      audio: slow.toString("base64"), evidence: evidence(slowScore)
    })
  });
  const fbSlow = await fbSlowRes.json();
  check((fbSlow.checks || []).some((c) => c.id === "flow" && c.pass === false),
    "flow check names the slow pace", JSON.stringify(fbSlow.checks));
  check(fbSlow.fallback || (fbSlow.one_tip || "").length > 0,
    "slow take gets a pace tip", JSON.stringify({ tip: fbSlow.one_tip }));
  const fbRes = await fetch(`${BASE}/api/speak-feedback`, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({
      setId: "demo", index: 0, mimeType: "audio/wav",
      audio: clean.toString("base64"), evidence: evidence(score)
    })
  });
  const fb = await fbRes.json();
  check(fbRes.ok && fb.verdict === "clean" && (fb.one_tip === null || fb.one_tip === undefined),
    "clean take: clean verdict and NO invented tip",
    JSON.stringify({ verdict: fb.verdict, one_tip: fb.one_tip }));
  check(Array.isArray(fb.sounds) && fb.sounds.length === 0,
    "clean take: zero sound issues (no nitpicks on good speech)", JSON.stringify(fb.sounds));
  check(typeof fb.praise === "string" && fb.praise.length > 5,
    "clean take: praise names the win", JSON.stringify(fb.praise));
  check(Array.isArray(fb.checks) && fb.checks.length >= 1 && fb.checks.every((c) => c.pass !== false),
    "language-point checks measured and passing", JSON.stringify(fb.checks));

  // the ear must flag a wrong-words take (accuracy contract) —
  // only skippable when the ear is down and templates take over
  const fbWrongRes = await fetch(`${BASE}/api/speak-feedback`, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({
      setId: "demo", index: 0, mimeType: "audio/wav",
      audio: wrong.toString("base64"), evidence: evidence(wrongScore)
    })
  });
  const fbWrong = await fbWrongRes.json();
  check(fbWrong.fallback || fbWrong.verdict === "needs_work",
    "ear flags the wrong-words take as needs_work",
    `verdict=${fbWrong.verdict} fallback=${!!fbWrong.fallback}`);
  check(fbWrong.fallback || (fbWrong.sounds || []).length > 0 || (fbWrong.one_tip || "").length > 0,
    "wrong take gets a named issue or tip", JSON.stringify({ sounds: fbWrong.sounds, tip: fbWrong.one_tip }));

  // 5. empty audio is friendly, not an error
  const emptyRes = await fetch(`${BASE}/api/speak-score`, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ setId: "demo", index: 0, mimeType: "audio/wav", audio: "" })
  });
  check(emptyRes.status === 400, "empty audio rejected politely", `status ${emptyRes.status}`);

  // silence-only wav: friendly "couldn't hear" message
  const silence = Buffer.alloc(44 + 32000 * 2);
  silence.write("RIFF", 0); silence.writeUInt32LE(36 + 32000 * 2, 4); silence.write("WAVE", 8);
  silence.write("fmt ", 12); silence.writeUInt32LE(16, 16); silence.writeUInt16LE(1, 20);
  silence.writeUInt16LE(1, 22); silence.writeUInt32LE(16000, 24); silence.writeUInt32LE(32000, 28);
  silence.writeUInt16LE(2, 32); silence.writeUInt16LE(16, 34); silence.write("data", 36);
  silence.writeUInt32LE(32000 * 2, 40);
  const silentRes = await fetch(`${BASE}/api/speak-score`, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ setId: "demo", index: 0, mimeType: "audio/wav", audio: silence.toString("base64") })
  });
  const silent = await silentRes.json();
  check(silentRes.ok && silent.empty && /couldn't hear/i.test(silent.message || ""),
    "silence gives a friendly nudge", JSON.stringify(silent).slice(0, 120));

  // 6. unknown drill 404s
  const missing = await fetch(`${BASE}/api/drill/demo/99`);
  check(missing.status === 404, "unknown drill 404s", `status ${missing.status}`);

  console.log(`\nSPEAK SMOKE ${failures ? failures + " FAILURES" : "PASS"}`);
  process.exit(failures ? 1 : 0);
})().catch((e) => {
  console.error("SPEAK SMOKE ERR", e.stack || e.message);
  process.exit(1);
});
