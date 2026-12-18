// v1 regression: legacy (pre-pipeline) pages keep rendering as the old flat
// stream — the standing "leave the old ones" decision.
// Usage: node tests/reader-v1-check.js <baseUrl> <v1-pageId>
const { chromium } = require("playwright-core");

const BASE = process.argv[2] || "https://read.atomic.community";
const ID = process.argv[3] || "abbbdcc3";

let failures = 0;
const check = (ok, label, detail) => {
  console.log((ok ? "PASS " : "FAIL ") + label + (detail ? ` — ${detail}` : ""));
  if (!ok) failures += 1;
};

(async () => {
  const browser = await chromium.launch({ channel: "chrome", headless: true });
  const page = await browser.newPage({ viewport: { width: 1280, height: 900 } });
  const consoleErrors = [];
  page.on("pageerror", (e) => consoleErrors.push(e.message));
  page.on("console", (m) => { if (m.type() === "error") consoleErrors.push(m.text()); });

  await page.goto(`${BASE}/play.html?id=${ID}&cb=${Date.now()}`, { waitUntil: "networkidle" });
  await page.waitForSelector("#transcript .word", { timeout: 20000 });

  const state = await page.evaluate(() => ({
    words: document.querySelectorAll("#transcript .word").length,
    headings: document.querySelectorAll("#transcript .transcript-heading").length,
    paras: document.querySelectorAll("#transcript .transcript-paragraph").length,
    sublineHidden: document.getElementById("page-subline")?.hidden ?? true,
    firstWords: [...document.querySelectorAll("#transcript .word")].slice(0, 6).map((w) => w.textContent).join(" ")
  }));

  check(state.words > 1000, "legacy page renders all its words", `got ${state.words}`);
  check(state.headings === 0 && state.paras === 0, "legacy page stays a flat stream", JSON.stringify(state));
  check(state.sublineHidden, "legacy page shows no subline", JSON.stringify(state));
  check(state.firstWords.startsWith("The notice informed"), "word order intact", state.firstWords);
  check(consoleErrors.length === 0, "zero console errors", JSON.stringify(consoleErrors.slice(0, 3)));

  await browser.close();
  console.log(`\nV1 ${failures ? failures + " FAILURES" : "PASS"}`);
  process.exit(failures ? 1 : 0);
})().catch((e) => {
  console.error("V1 ERR", e.stack || e.message);
  process.exit(1);
});
