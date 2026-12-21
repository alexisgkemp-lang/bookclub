// Speak page UI check with a FAKE MIC: the keep-up game end to end.
// The pop leads from preloaded timings (the recognizer is only the grader),
// the take wraps when the pop finishes, and results land fast.
// Usage: node tests/speak-ui-check.js [baseUrl]
const { chromium } = require("playwright-core");
const fs = require("fs");
const path = require("path");

const BASE = process.argv[2] || "http://127.0.0.1:8787";
const OUT = path.join(require("os").tmpdir(), "opencode", "speak-ui");
fs.mkdirSync(OUT, { recursive: true });

const vars = fs.readFileSync(path.join(__dirname, "..", ".dev.vars"), "utf8");
const EL_KEY = vars.match(/^ELEVENLABS_API_KEY=(.+)$/m)[1].trim();

let failures = 0;
const check = (ok, label, detail) => {
  console.log((ok ? "PASS " : "FAIL ") + label + (detail ? ` — ${detail}` : ""));
  if (!ok) failures += 1;
};

// the sentence the fake mic will "say"
const FAKE_SAYS = "What do you want to do about it?";

async function buildFakeMicWav() {
  const res = await fetch(
    "https://api.elevenlabs.io/v1/text-to-speech/jfIS2w2yJi0grJZPyEsk?output_format=pcm_16000",
    {
      method: "POST",
      headers: { "xi-api-key": EL_KEY, "content-type": "application/json" },
      body: JSON.stringify({ text: FAKE_SAYS, model_id: "eleven_v4_turbo" })
    }
  );
  if (!res.ok) throw new Error(`TTS failed: ${res.status} ${await res.text()}`);
  const pcm = Buffer.from(await res.arrayBuffer());

  // 3s of silence between loops so a take captures ONE clean utterance
  const silence = Buffer.alloc(32000 * 3);
  const data = Buffer.concat([silence, pcm]);
  const wav = Buffer.alloc(44 + data.length);
  wav.write("RIFF", 0); wav.writeUInt32LE(36 + data.length, 4); wav.write("WAVE", 8);
  wav.write("fmt ", 12); wav.writeUInt32LE(16, 16); wav.writeUInt16LE(1, 20);
  wav.writeUInt16LE(1, 22); wav.writeUInt32LE(16000, 24); wav.writeUInt32LE(32000, 28);
  wav.writeUInt16LE(2, 32); wav.writeUInt16LE(16, 34); wav.write("data", 36);
  wav.writeUInt32LE(data.length, 40);
  data.copy(wav, 44);
  return path.join(OUT, "fake-mic.wav").replace(/\\/g, "/");
}

async function takeOnce(page) {
  // one full take: press Speak and wait for the take to wrap ITSELF
  await page.click("#speak-button");
  // THE AUTOMATIC LISTEN: the model voice plays BEFORE the learner's turn
  await page.waitForFunction(() => {
    const a = document.getElementById("model-audio");
    return !a.paused && a.currentTime > 0.2;
  }, null, { timeout: 6000 });
  await page.waitForFunction(
    () => document.querySelectorAll(".drill-word.popped").length >= 3,
    null, { timeout: 20000 }
  );
  const during = await page.evaluate(() => ({
    popped: document.querySelectorAll(".drill-word.popped").length,
    recording: document.getElementById("speak-button").classList.contains("is-recording"),
    verdictColors: document.querySelectorAll(".bloom-substituted, .bloom-missed").length
  }));
  await page.waitForFunction(
    () => !document.getElementById("speak-button").classList.contains("is-recording"),
    null, { timeout: 25000 }
  );
  await page.waitForSelector("#result-panel:not([hidden])", { timeout: 15000 });
  await page.waitForFunction(
    () => document.getElementById("keepup").textContent.length > 0
      || document.querySelectorAll(".mark-bar").length > 0,
    null, { timeout: 15000 }
  );
  return { during, autoListen: true };
}

(async () => {
  const wavPath = await buildFakeMicWav();
  const browser = await chromium.launch({
    channel: "chrome",
    headless: true,
    args: [
      "--use-fake-ui-for-media-stream",
      "--use-fake-device-for-media-stream",
      `--use-file-for-fake-audio-capture=${wavPath}`
    ]
  });
  const page = await browser.newPage({ viewport: { width: 1280, height: 900 } });
  const consoleErrors = [];
  page.on("pageerror", (e) => consoleErrors.push(e.message));
  page.on("console", (m) => { if (m.type() === "error") consoleErrors.push(m.text()); });

  await page.goto(`${BASE}/speak.html?set=demo&n=0&cb=${Date.now()}`, { waitUntil: "networkidle" });
  await page.waitForSelector(".drill-word", { timeout: 20000 });

  // THE AIM: beat words render LARGER than the rest
  const aim = await page.evaluate(() => {
    const beats = [...document.querySelectorAll(".drill-word.beat")];
    const normal = document.querySelector(".drill-word:not(.beat)");
    return {
      beats: beats.length,
      larger: beats.every((b) => parseFloat(getComputedStyle(b).fontSize) >
        parseFloat(getComputedStyle(normal).fontSize))
    };
  });
  check(aim.beats >= 2 && aim.larger, "beat words render LARGER (the aim)",
    JSON.stringify(aim));

  // THE GAME: the pop leads — it advances with ZERO recognizer dependency,
  // and no verdict colors ever appear before the results
  const take = await takeOnce(page);
  const during = take.during;
  check(take.autoListen, "the model voice plays AUTOMATICALLY before your turn");
  check(during.popped >= 3 && during.recording,
    "the pop advances word-by-word while recording (no recognizer needed)", JSON.stringify(during));
  check(during.verdictColors === 0, "no verdict colors before the results", `count=${during.verdictColors}`);

  // RESULTS: recolored sentence + the keep-up line + dials
  const result = await page.evaluate(() => ({
    bloom: [...document.querySelectorAll(".drill-word")].map((w) =>
      [...w.classList].find((c) => c.startsWith("bloom-")) || null),
    behind: document.querySelectorAll(".drill-word.behind").length,
    keepup: document.getElementById("keepup").textContent,
    markCount: document.querySelectorAll(".mark").length,
    stamping: document.querySelectorAll(".mark.stamping").length,
    lineBars: [...document.querySelectorAll(".mark-bar")].map((b) => b.getAttribute("class").split(" ").pop()),
    waveLen: (document.getElementById("wave-user").getAttribute("d") || "").length,
    stressClass: document.getElementById("mark-stress").getAttribute("class"),
    coachHidden: document.getElementById("feedback-card").hidden,
    starsGone: !document.getElementById("stars")
  }));
  const good = result.bloom.filter((b) => b === "bloom-clean" || b === "bloom-near").length;
  check(good >= 5, "words came through — the sentence is recolored", JSON.stringify(result.bloom));
  const m = result.keepup.match(/Kept up with (\d+) of (\d+)/);
  check(m && Number(m[1]) >= 5 && Number(m[2]) === 8,
    "THE GAME: the keep-up count reads", JSON.stringify(result.keepup));
  check(result.behind <= 3, "words that fell behind are marked (and only those)", `behind=${result.behind}`);
  check(result.markCount === 3 && result.stamping === 3,
    "the three marks STAMP IN at results", JSON.stringify({ marks: result.markCount, stamping: result.stamping }));
  check(result.lineBars.length === 8 && result.lineBars.every((s) => s === "solid"),
    "the Inked Line stamps in WHOLE on a good take", JSON.stringify(result.lineBars));
  check(result.waveLen > 20, "the Two Waves are drawn", `len=${result.waveLen}`);
  check(/stress-landed/.test(result.stressClass), "the ˈ is filled — the beat landed", result.stressClass);
  const stressDrawn = await page.evaluate(() =>
    (document.getElementById("stress-glyph").getAttribute("d") || "").length);
  check(stressDrawn > 10, "the ˈ is drawn as a SHAPE (never a font glyph)", `d-length=${stressDrawn}`);
  check(result.coachHidden && result.starsGone,
    "coaching machinery is OFF (kept in code, hidden)", JSON.stringify(result.coachHidden));

  // NEXT + AUDIO REGRESSION: Next swaps the model take (the pacer's source)
  await page.click("#next-button");
  await page.waitForFunction(
    () => document.getElementById("progress-label").textContent.includes("2 of"),
    null, { timeout: 15000 }
  );
  const secondSentence = await page.evaluate(() =>
    document.getElementById("drill-sentence").textContent.trim());
  check(/should have told/i.test(secondSentence), "Next shows the second sentence", secondSentence.slice(0, 50));
  await page.click("#hear-button");
  await page.waitForTimeout(800);
  const audioState = await page.evaluate(() => {
    const a = document.getElementById("model-audio");
    return { src: a.currentSrc, t: a.currentTime, paused: a.paused };
  });
  check(/\/api\/drill-audio\/demo\/1$/.test(audioState.src),
    "Next swaps the model audio to the NEW sentence", audioState.src);
  check(!audioState.paused && audioState.t > 0, "the new sentence's audio actually plays", JSON.stringify(audioState));

  // THE POP DEMO: the model voice runs the pop over the ENTIRE text, in sync
  let sawFullPop = false;
  for (let k = 0; k < 60 && !sawFullPop; k += 1) {
    sawFullPop = await page.evaluate(() => {
      const words = document.querySelectorAll(".drill-word").length;
      return words > 0 && document.querySelectorAll(".drill-word.popped").length === words;
    });
    if (!sawFullPop) await page.waitForTimeout(100);
  }
  check(sawFullPop, "the pop demo runs over the entire text with the model voice");
  const sync = await page.evaluate(() => {
    const probe = document.querySelector(".drill-word");
    return {
      delay: parseFloat(getComputedStyle(probe).transitionDelay),
      fade: parseFloat(getComputedStyle(probe).transitionDuration)
    };
  });
  check(sync.delay < 0.1 && sync.fade <= 0.25,
    "SYNC: the pop lands WITH the audio (no ripple delay, crisp fade)", JSON.stringify(sync));

  // the demo must FADE BACK afterwards — a bolded sentence shows no pop
  await page.waitForFunction(() => document.getElementById("model-audio").ended,
    null, { timeout: 10000 });
  await page.waitForFunction(
    () => document.querySelectorAll(".drill-word.popped").length === 0,
    null, { timeout: 6000 }
  );
  await page.waitForTimeout(400); // let the 160ms fade settle before sampling
  const afterDemo = await page.evaluate(() => ({
    popped: document.querySelectorAll(".drill-word.popped").length,
    faded: getComputedStyle(document.querySelector(".drill-word:not(.beat)")).opacity
  }));
  check(afterDemo.popped === 0 && Number(afterDemo.faded) < 0.7,
    "the demo reverts to faded afterwards", JSON.stringify(afterDemo));

  // the mismatched take (fake mic says drill 1's words against drill 2's
  // text) must show the BROKEN line and a hollow ˈ
  await takeOnce(page);
  const redTake = await page.evaluate(() => ({
    bars: [...document.querySelectorAll(".mark-bar")].map((b) => b.getAttribute("class").split(" ").pop()),
    stressClass: document.getElementById("mark-stress").getAttribute("class")
  }));
  check(redTake.bars.some((s) => s === "hollow" || s === "gap"),
    "the Inked Line stamps in BROKEN on a red take", JSON.stringify(redTake.bars));
  check(!/stress-landed/.test(redTake.stressClass),
    "the ˈ does not read 'landed' on a red take", redTake.stressClass);

  // retry resets the stage
  await page.click("#retry-button");
  const reset = await page.evaluate(() => ({
    resultHidden: document.getElementById("result-panel").hidden,
    popped: document.querySelectorAll(".drill-word.popped").length,
    bloomed: [...document.querySelectorAll(".drill-word")]
      .filter((w) => [...w.classList].some((c) => c.startsWith("bloom-"))).length
  }));
  check(reset.resultHidden && reset.popped === 0 && reset.bloomed === 0,
    "Try again resets the words", JSON.stringify(reset));

  check(consoleErrors.length === 0, "zero console errors", JSON.stringify(consoleErrors.slice(0, 3)));

  await browser.close();
  console.log(`\nSPEAK UI ${failures ? failures + " FAILURES" : "PASS"}`);
  process.exit(failures ? 1 : 0);
})().catch((e) => {
  console.error("SPEAK UI ERR", e.stack || e.message);
  process.exit(1);
});
