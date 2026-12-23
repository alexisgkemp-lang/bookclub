// Speak page UI check with a FAKE MIC: the word-mark game end to end.
// One clean sentence per screen — sizes carry the stress aim, the line
// carries connectedness (target live, learner's at results), washes carry
// the stress verdict, ink colour carries word accuracy. The pop leads from
// preloaded timings (the recognizer is only the grader), the take wraps
// when the pop finishes, and results annotate the sentence itself.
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
    verdictColors: document.querySelectorAll(".ink-substituted, .ink-missed").length,
    segsShown: [...document.querySelectorAll(".link-seg")]
      .filter((s) => !s.classList.contains("seg-hidden")).length,
    segsTotal: document.querySelectorAll(".link-seg").length
  }));
  await page.waitForFunction(
    () => !document.getElementById("speak-button").classList.contains("is-recording"),
    null, { timeout: 25000 }
  );
  // (result-panel is an invisible state anchor — the results live ON the
  // sentence, so we wait on its hidden flag, not on visibility)
  await page.waitForFunction(
    () => !document.getElementById("result-panel").hidden,
    null, { timeout: 15000 }
  );
  await page.waitForFunction(
    () => document.querySelectorAll(".drill-word.ink-clean, .drill-word.ink-near, .drill-word.ink-substituted, .drill-word.ink-missed").length > 0
      || document.querySelectorAll(".link-seg.seg-solid, .link-seg.seg-wavy, .link-seg.seg-broken").length > 0,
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

  // THE AIM: three type sizes — the sentence's silhouette IS the stress profile
  const aim = await page.evaluate(() => {
    const words = [...document.querySelectorAll(".drill-word")];
    const px = (w) => parseFloat(getComputedStyle(w).fontSize);
    const large = words.filter((w) => w.classList.contains("size-large"));
    const small = words.filter((w) => w.classList.contains("size-small"));
    return {
      words: words.length,
      tiers: ["large", "mid", "small"].map((t) =>
        words.filter((w) => w.classList.contains(`size-${t}`)).length),
      larger: large.length && small.length ? px(large[0]) > px(small[0]) : false
    };
  });
  check(aim.tiers.every((n) => n >= 1) && aim.larger,
    "the sentence carries THREE type sizes (the stress aim)", JSON.stringify(aim));

  // the target line is the aim BEFORE you speak — the line runs under the
  // words the model links
  const lineAim = await page.evaluate(() => ({
    segs: document.querySelectorAll(".link-seg").length,
    shown: [...document.querySelectorAll(".link-seg")]
      .filter((s) => !s.classList.contains("seg-hidden")).length
  }));
  check(lineAim.segs >= 2 && lineAim.shown === lineAim.segs,
    "the target line runs beneath linked words before you speak", JSON.stringify(lineAim));

  // THE GAME: the pop leads — it advances with ZERO recognizer dependency,
  // the running line draws with the pop, and no verdict colours appear
  const take = await takeOnce(page);
  const during = take.during;
  check(take.autoListen, "the model voice plays AUTOMATICALLY before your turn");
  check(during.popped >= 3 && during.recording,
    "the pop advances word-by-word while recording (no recognizer needed)", JSON.stringify(during));
  check(during.segsShown >= 1 && during.segsShown <= during.segsTotal,
    "the running line draws beneath the words as the pop passes", JSON.stringify(during));
  check(during.verdictColors === 0, "no verdict colours before the results", `count=${during.verdictColors}`);

  // RESULTS: the sentence annotates ITSELF — ink, wash, line. No chrome.
  const result = await page.evaluate(() => ({
    ink: [...document.querySelectorAll(".drill-word")].map((w) =>
      [...w.classList].find((c) => c.startsWith("ink-")) || null),
    wash: [...document.querySelectorAll(".drill-word")].map((w) =>
      [...w.classList].find((c) => c.startsWith("wash-")) || null),
    segs: [...document.querySelectorAll(".link-seg")]
      .map((s) => [...s.classList].find((c) => c.startsWith("seg-"))),
    coachHidden: document.getElementById("feedback-card").hidden,
    chromeGone: !document.getElementById("keepup") && !document.getElementById("marks")
      && document.querySelectorAll(".mark").length === 0,
    auxText: [...document.querySelectorAll("p, h1, h2, h3, label")]
      .filter((e) => e.offsetParent !== null && e.id !== "stage-hint" && e.id !== "drill-sentence"
        && !e.closest(".controls") && !e.closest("#feedback-card"))
      .map((e) => e.textContent.trim()).filter(Boolean)
  }));
  const good = result.ink.filter((b) => b === "ink-clean" || b === "ink-near").length;
  check(good >= 5, "words came through — the sentence is inked", JSON.stringify(result.ink));
  check(result.ink.every(Boolean), "every word carries its accuracy ink", JSON.stringify(result.ink));
  check(result.wash.some((w) => w === "wash-landed"),
    "the wash shows where the beat landed", JSON.stringify(result.wash));
  check(result.segs.some((s) => s === "seg-solid" || s === "seg-wavy"),
    "the learner's line overlays the target", JSON.stringify(result.segs));
  check(!result.segs.includes("seg-hidden"),
    "the line is whole on a good take (no gaps left unjudged)", JSON.stringify(result.segs));
  check(result.chromeGone && result.coachHidden && result.auxText.length === 0,
    "ANTI-DUOLINGO: no chrome — only the sentence speaks",
    JSON.stringify({ chromeGone: result.chromeGone, auxText: result.auxText }));

  // NEXT + AUDIO REGRESSION: Next swaps the model take (the pacer's source)
  const firstSentence = await page.evaluate(() =>
    document.getElementById("drill-sentence").textContent.trim());
  await page.click("#next-button");
  await page.waitForFunction(
    (prev) => document.getElementById("drill-sentence").textContent.trim() !== prev,
    firstSentence, { timeout: 15000 }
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
    faded: getComputedStyle(document.querySelector(".drill-word.size-small") ||
      document.querySelector(".drill-word")).opacity
  }));
  check(afterDemo.popped === 0 && Number(afterDemo.faded) < 0.7,
    "the demo reverts to faded afterwards", JSON.stringify(afterDemo));

  // the mismatched take (fake mic says drill 1's words against drill 2's
  // text) must ink the words red/grey and BREAK the line
  await takeOnce(page);
  const redTake = await page.evaluate(() => ({
    ink: [...document.querySelectorAll(".drill-word")].map((w) =>
      [...w.classList].find((c) => c.startsWith("ink-")) || null),
    segs: [...document.querySelectorAll(".link-seg")]
      .map((s) => [...s.classList].find((c) => c.startsWith("seg-"))),
    wash: [...document.querySelectorAll(".drill-word")].map((w) =>
      [...w.classList].find((c) => c.startsWith("wash-")) || null)
  }));
  check(redTake.ink.some((b) => b === "ink-substituted" || b === "ink-missed"),
    "the wrong words ink red/grey on a red take", JSON.stringify(redTake.ink));
  check(redTake.segs.some((s) => s === "seg-broken" || s === "seg-wavy"),
    "the line stamps in BROKEN on a red take", JSON.stringify(redTake.segs));
  check(redTake.wash.filter((w) => w === "wash-landed").length <= 2,
    "the wash does not glow 'landed' on a red take", JSON.stringify(redTake.wash));

  // retry resets the stage — back to the clean aim
  await page.click("#retry-button");
  const reset = await page.evaluate(() => ({
    resultHidden: document.getElementById("result-panel").hidden,
    popped: document.querySelectorAll(".drill-word.popped").length,
    inked: [...document.querySelectorAll(".drill-word")]
      .filter((w) => [...w.classList].some((c) => c.startsWith("ink-") || c.startsWith("wash-"))).length,
    segsRestored: [...document.querySelectorAll(".link-seg")]
      .every((s) => s.classList.contains("seg-target"))
  }));
  check(reset.resultHidden && reset.popped === 0 && reset.inked === 0 && reset.segsRestored,
    "Try again resets the sentence to the aim", JSON.stringify(reset));

  check(consoleErrors.length === 0, "zero console errors", JSON.stringify(consoleErrors.slice(0, 3)));

  await browser.close();
  console.log(`\nSPEAK UI ${failures ? failures + " FAILURES" : "PASS"}`);
  process.exit(failures ? 1 : 0);
})().catch((e) => {
  console.error("SPEAK UI ERR", e.stack || e.message);
  process.exit(1);
});
