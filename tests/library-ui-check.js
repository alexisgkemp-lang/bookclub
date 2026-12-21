// Library edit-panel UI check: open the editor, verify the voice selector,
// edit metadata, save, and confirm persistence on re-open.
// Usage: node tests/library-ui-check.js <baseUrl> [adminPassword]
const { chromium } = require("playwright-core");

const BASE = process.argv[2] || "http://127.0.0.1:8787";
const PW = process.argv[3] || process.env.ADMIN_PW || "local-smoke-admin";

let failures = 0;
const check = (ok, label, detail) => {
  console.log((ok ? "PASS " : "FAIL ") + label + (detail ? ` — ${detail}` : ""));
  if (!ok) failures += 1;
};

(async () => {
  const browser = await chromium.launch({ channel: "chrome", headless: true });
  const context = await browser.newContext({ httpCredentials: { username: "admin", password: PW } });
  const page = await context.newPage();
  const consoleErrors = [];
  page.on("pageerror", (e) => consoleErrors.push(e.message));
  page.on("console", (m) => { if (m.type() === "error") consoleErrors.push(m.text()); });

  await page.goto(`${BASE}/library`, { waitUntil: "networkidle" });
  await page.waitForSelector(".lib-card", { timeout: 15000 });

  const count = await page.evaluate(() => document.querySelectorAll(".lib-edit-btn").length);
  check(count > 0, "every card shows an Edit button", `buttons=${count}`);

  await page.click(".lib-edit-btn");
  await page.waitForSelector("#lib-editor:not([hidden])", { timeout: 10000 });
  // the editor fills after an async page fetch — wait for the load itself
  await page.waitForFunction(
    () => document.getElementById("lib-edit-title").value.length > 0
      && document.getElementById("lib-edit-text").value.length > 0,
    null, { timeout: 15000 }
  );

  const loaded = await page.evaluate(() => ({
    title: document.getElementById("lib-edit-title").value,
    text: document.getElementById("lib-edit-text").value.slice(0, 40),
    open: document.getElementById("lib-open-link").getAttribute("href")
  }));
  check(loaded.title.length > 0, "editor loads the current title", JSON.stringify(loaded.title));
  check(loaded.text.length > 0, "editor loads the current text", JSON.stringify(loaded.text));
  check(loaded.open.includes("fresh=1"), "open link busts the cache", loaded.open);

  const voiceState = await page.evaluate(() => {
    const sel = document.getElementById("lib-edit-voice");
    return { options: [...sel.options].map((o) => `${o.value}|${o.textContent}`), value: sel.value };
  });
  check(voiceState.options.length >= 2 && voiceState.value, "voice selector populated and prefilled",
    JSON.stringify(voiceState.options));

  await page.fill("#lib-edit-subline", "UI test subline");
  await page.click("#lib-save-meta");
  await page.waitForFunction(
    () => document.getElementById("lib-edit-status").textContent.includes("Saved"),
    null, { timeout: 15000 }
  );
  const saved = await page.evaluate(() => ({
    status: document.getElementById("lib-edit-status").textContent
  }));
  check(saved.status.includes("Saved"), "metadata save reports success", JSON.stringify(saved));

  // the saved subline must come back on re-open
  await page.click(".lib-edit-btn");
  await page.waitForFunction(
    () => document.getElementById("lib-edit-subline").value === "UI test subline",
    null, { timeout: 15000 }
  );
  check(true, "saved subline persists on re-open");

  check(consoleErrors.length === 0, "zero console errors", JSON.stringify(consoleErrors.slice(0, 3)));

  await browser.close();
  console.log(`\nLIBRARY UI ${failures ? failures + " FAILURES" : "PASS"}`);
  process.exit(failures ? 1 : 0);
})().catch((e) => {
  console.error("LIBRARY UI ERR", e.stack || e.message);
  process.exit(1);
});
