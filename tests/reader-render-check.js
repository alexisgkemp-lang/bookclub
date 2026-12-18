// Reader render check: structure, typography, identity, em-dash karaoke
// units, playback highlight, and a live tap-a-word round trip (guards OpenAI
// model deprecations end to end).
// Usage: node tests/reader-render-check.js <baseUrl> <pageId> [word-in-subline]
const { chromium } = require("playwright-core");

const BASE = process.argv[2] || "http://127.0.0.1:8787";
const ID = process.argv[3] || "";
const EXPECT_SUBLINE = process.argv[4] || "";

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

  const state = await page.evaluate(() => {
    const headings = [...document.querySelectorAll("#transcript .transcript-heading")];
    const paras = [...document.querySelectorAll("#transcript .transcript-paragraph")];
    const words = [...document.querySelectorAll("#transcript .word")];
    return {
      headingCount: headings.length,
      headingTags: headings.map((h) => h.tagName),
      headingTexts: headings.map((h) => h.textContent.trim()),
      paraCount: paras.length,
      wordCount: words.length,
      transcriptText: document.getElementById("transcript").innerText,
      firstWordTabbable: words[0] ? words[0].tabIndex : null,
      title: document.getElementById("page-title").textContent
    };
  });

  check(state.headingCount >= 2, "headings render as blocks", `got ${state.headingCount}`);
  check(state.headingTags.every((t) => t === "H2"), "headings are H2 elements", JSON.stringify(state.headingTags));
  check(state.headingTexts.includes("Section Two"), "hash heading text kept without '#'", JSON.stringify(state.headingTexts));
  check(state.paraCount >= 2, "paragraph blocks render", `got ${state.paraCount}`);
  check(state.wordCount > 30, "word spans present for karaoke", `got ${state.wordCount}`);
  check(!state.transcriptText.includes("--"), "no double hyphens on screen");
  check(state.transcriptText.includes("2:00 AM"), "the time displays exactly as typed");
  check(state.transcriptText.includes("—"), "true em dash on screen");
  check(!state.transcriptText.includes("#"), "no markdown hashes on screen");
  check(consoleErrors.length === 0, "zero console errors", JSON.stringify(consoleErrors.slice(0, 3)));

  // em-dash compounds must be separate karaoke units but render closed-up
  const dashUnits = await page.evaluate(() => {
    const words = [...document.querySelectorAll("#transcript .word")];
    const still = words.find((w) => w.textContent === "still—");
    const nobody = words.find((w) => w.textContent === "nobody");
    return {
      bothSpans: !!(still && nobody),
      glued: nobody ? nobody.dataset.glued === "1" : false,
      disjoint: still && nobody ? Number(nobody.dataset.start) >= Number(still.dataset.end) - 0.05 : false,
      rendersClosedUp: document.getElementById("transcript").innerText.includes("still—nobody"),
      lookups: still && nobody ? [still.dataset.lookup, nobody.dataset.lookup] : null
    };
  });
  check(dashUnits.bothSpans, "still—nobody is TWO word spans", JSON.stringify(dashUnits));
  check(dashUnits.glued && dashUnits.rendersClosedUp, "renders closed-up with no space", JSON.stringify(dashUnits));
  check(dashUnits.disjoint, "the two units have disjoint time windows", JSON.stringify(dashUnits));
  check(JSON.stringify(dashUnits.lookups) === JSON.stringify(["still", "nobody"]),
    "each unit looks up its own word", JSON.stringify(dashUnits.lookups));

  // heading treatment: small caps + hairline rule
  const headStyle = await page.evaluate(() => {
    const h = document.querySelector("#transcript .transcript-heading");
    if (!h) return null;
    const cs = getComputedStyle(h);
    const after = getComputedStyle(h, "::after");
    return {
      variant: cs.fontVariantCaps || cs.fontVariant,
      letterSpacing: cs.letterSpacing,
      afterContent: after.content,
      afterWidth: after.width
    };
  });
  check(headStyle && /small-caps/i.test(String(headStyle.variant)), "headings render in small caps", JSON.stringify(headStyle));
  check(headStyle && headStyle.afterContent !== "none" && parseFloat(headStyle.afterWidth) > 10,
    "heading hairline rule renders", JSON.stringify(headStyle));

  // Atomic identity: navy ink, Newsreader title, eyebrow + back link
  const identity = await page.evaluate(() => {
    const h1 = getComputedStyle(document.getElementById("page-title"));
    const back = document.querySelector(".reader-back");
    const eyebrow = document.querySelector(".reader-eyebrow");
    return {
      h1Color: h1.color,
      h1Font: h1.fontFamily,
      backHref: back ? back.getAttribute("href") : null,
      eyebrowText: eyebrow ? eyebrow.textContent : null
    };
  });
  check(/5, 0, 122/.test(identity.h1Color), "title is Atomic navy", JSON.stringify(identity.h1Color));
  check(/Newsreader/.test(identity.h1Font), "title uses Newsreader", JSON.stringify(identity.h1Font));
  check(identity.backHref === "https://atomic.community", "back link points to atomic.community", identity.backHref);
  check(/atomic/i.test(identity.eyebrowText || ""), "Atomic eyebrow present", JSON.stringify(identity.eyebrowText));

  // audio must be cache-versioned so re-records can never serve stale takes
  const audioSrc = await page.evaluate(() => document.getElementById("audio").src);
  check(/[?&]v=/.test(audioSrc), "audio URL is versioned against stale caches", audioSrc);

  // subline under the title. argv[4] = a word expected in the subline;
  // omitted → the page must show NO subline.
  if (EXPECT_SUBLINE) {
    const sub = await page.evaluate(() => {
      const el = document.getElementById("page-subline");
      return {
        hidden: el.hidden,
        text: el.textContent,
        italic: getComputedStyle(el).fontStyle,
        belowTitle: el.getBoundingClientRect().top > document.getElementById("page-title").getBoundingClientRect().top
      };
    });
    check(!sub.hidden && sub.text.includes(EXPECT_SUBLINE), "subline renders under the title", JSON.stringify(sub));
    check(sub.italic === "italic" && sub.belowTitle, "subline is italic and sits below the title", JSON.stringify(sub));
  } else {
    const hidden = await page.evaluate(() => document.getElementById("page-subline")?.hidden ?? true);
    check(hidden, "no subline element shows when the page has none", `hidden=${hidden}`);
  }

  // karaoke: press Play (trusted click) and watch the words ink in and track the voice
  await page.click("#play-button");
  const karaoke = await page.evaluate(async () => {
    const audio = document.getElementById("audio");
    const words = [...document.querySelectorAll("#transcript .word")];
    if (!audio || !words.length) return { ok: false, why: "no audio or words" };

    const samples = [];
    for (let i = 0; i < 36; i += 1) {
      await new Promise((r) => setTimeout(r, 100));
      const current = words.filter((w) => w.classList.contains("current"));
      samples.push({
        t: audio.currentTime,
        spoken: words.filter((w) => w.classList.contains("spoken")).length,
        current: current.map((w) => w.textContent),
        currentOk: current.length === 1
          ? audio.currentTime >= Number(current[0].dataset.start) - 0.35 &&
            audio.currentTime <= Number(current[0].dataset.end) + 0.6
          : current.length === 0
      });
    }

    const last = samples[samples.length - 1];
    const distinctCurrents = new Set(samples.flatMap((s) => s.current));
    const singleCurrentSamples = samples.filter((s) => s.currentOk && s.current.length === 1).length;
    const expectedSpoken = words.filter((w) => Number(w.dataset.start) <= last.t + 0.05).length;

    return {
      ok: last.t > 1.2 && !audio.paused &&
          Math.abs(last.spoken - expectedSpoken) <= 1 &&
          singleCurrentSamples >= 2 && distinctCurrents.size >= 2 &&
          samples.every((s) => s.currentOk),
      t: Number(last.t.toFixed(2)),
      paused: audio.paused,
      spokenFinal: last.spoken,
      expectedSpoken,
      spokenOk: Math.abs(last.spoken - expectedSpoken) <= 1,
      singleCurrentSamples,
      distinctCurrents: [...distinctCurrents],
      allWindowsOk: samples.every((s) => s.currentOk)
    };
  });
  check(karaoke.t > 1.2 && !karaoke.paused, "audio plays from the Play button", JSON.stringify(karaoke));
  check(karaoke.spokenOk, "words ink in exactly as their time arrives",
    `spoken=${karaoke.spokenFinal} expected=${karaoke.expectedSpoken}`);
  check(karaoke.singleCurrentSamples >= 2 && karaoke.distinctCurrents.length >= 2,
    "highlight advances word by word", JSON.stringify(karaoke));
  check(karaoke.allWindowsOk, "every current word sits inside its own time window", JSON.stringify(karaoke));

  // tap-a-word end to end: the dictionary must answer (guards model deprecations)
  await page.evaluate(() => {
    const w = [...document.querySelectorAll("#transcript .word")].find((el) => el.textContent === "clock");
    w.click();
  });
  const tap = await page.evaluate(() => new Promise((resolve) => {
    const started = Date.now();
    const tick = () => {
      const content = document.getElementById("sheet-content").textContent;
      const open = document.getElementById("word-sheet").classList.contains("is-open");
      const settled = !/Looking that up/.test(content) && content.trim().length > 10;
      if ((open && settled) || Date.now() - started > 20000) {
        resolve({
          open,
          hasCard: !!document.querySelector(".definition-line"),
          text: content.trim().slice(0, 140)
        });
        return;
      }
      setTimeout(tick, 150);
    };
    tick();
  }));
  check(tap.open && tap.hasCard, "tap-a-word shows a definition card", JSON.stringify(tap));
  check(!/deprecated|OpenAI|model_not_found/i.test(tap.text), "no raw API errors on tap", JSON.stringify(tap.text));

  // the close cross must sit on the language dropdown's row
  const sheetAlign = await page.evaluate(() => {
    const pill = document.querySelector(".language-pill");
    const close = document.querySelector(".sheet-close");
    const p = pill.getBoundingClientRect();
    const c = close.getBoundingClientRect();
    return {
      pillCenter: Math.round(p.top + p.height / 2),
      closeCenter: Math.round(c.top + c.height / 2),
      offset: Math.round((c.top + c.height / 2) - (p.top + p.height / 2))
    };
  });
  check(Math.abs(sheetAlign.offset) <= 6, "close cross aligns with the language dropdown row",
    JSON.stringify(sheetAlign));
  check(consoleErrors.length === 0, "still zero console errors after tapping", JSON.stringify(consoleErrors.slice(0, 3)));

  await browser.close();
  console.log(`\nRENDER ${failures ? failures + " FAILURES" : "PASS"}`);
  process.exit(failures ? 1 : 0);
})().catch((e) => {
  console.error("RENDER ERR", e.stack || e.message);
  process.exit(1);
});
