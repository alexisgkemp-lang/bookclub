// Edit smoke: the editing system round trip — metadata edits never touch
// audio/words, text edits re-record in place under the same id, and the
// voice memory/switch behaviour.
// Usage: node tests/smoke-edit.js [baseUrl]
const BASE = process.argv[2] || "http://127.0.0.1:8787";
const AUTH = "Basic " + Buffer.from("admin:" + (process.env.ADMIN_PW || "local-smoke-admin")).toString("base64");
const headers = { "content-type": "application/json", authorization: AUTH };

const TEXT = [
  "The Hour",
  "",
  "The clock struck 2:00 AM and the house was still--nobody moved."
].join("\n");

const TEXT_V2 = [
  "The Hour",
  "",
  "The clock struck 2:00 AM and the house was still--nobody moved. Then a door closed."
].join("\n");

let failures = 0;
const check = (ok, label, detail) => {
  console.log((ok ? "PASS " : "FAIL ") + label + (detail ? ` — ${detail}` : ""));
  if (!ok) failures += 1;
};

(async () => {
  // 0. guards
  const unauth = await fetch(`${BASE}/api/update`, { method: "POST", headers: { "content-type": "application/json" }, body: "{}" });
  check(unauth.status === 401, "update is admin-gated", `status ${unauth.status}`);

  const badId = await fetch(`${BASE}/api/update`, { method: "POST", headers, body: JSON.stringify({ id: "../evil" }) });
  check(badId.status === 400, "path-shaped ids are rejected", `status ${badId.status}`);

  const missing = await fetch(`${BASE}/api/update`, { method: "POST", headers, body: JSON.stringify({ id: "zzzz9999", title: "x" }) });
  check(missing.status === 404, "unknown ids 404", `status ${missing.status}`);

  // 1. generate a page with title + subline
  const genRes = await fetch(`${BASE}/api/generate`, {
    method: "POST", headers,
    body: JSON.stringify({ title: "Edit Smoke", subline: "A story about a clock", text: TEXT })
  });
  const gen = await genRes.json();
  check(genRes.ok, "generate with subline", gen.error);
  const id = new URL(gen.url).searchParams.get("id");
  const origVoice = gen.qa?.voiceId;

  const page1 = (await (await fetch(`${BASE}/api/pages/${id}`)).json());
  check(page1.subline === "A story about a clock", "subline stored", JSON.stringify(page1.subline));
  const wordsBefore = JSON.stringify(page1.words);
  const audioBefore = Buffer.from(await (await fetch(`${BASE}/api/audio/${id}`)).arrayBuffer());

  // 2. metadata edit: title + subline change, words/audio untouched
  const metaRes = await fetch(`${BASE}/api/update`, {
    method: "POST", headers,
    body: JSON.stringify({ id, title: "Edit Smoke Renamed", subline: "Now with a better subline" })
  });
  const meta = await metaRes.json();
  check(metaRes.ok && meta.updated === "meta", "metadata edit saves", meta.error || meta.updated);

  const page2 = (await (await fetch(`${BASE}/api/pages/${id}?fresh=${Date.now()}`)).json());
  check(page2.title === "Edit Smoke Renamed", "title updated in place", JSON.stringify(page2.title));
  check(page2.subline === "Now with a better subline", "subline updated in place", JSON.stringify(page2.subline));
  check(JSON.stringify(page2.words) === wordsBefore, "metadata edit never touches words/timings");
  check(page2.createdAt === page1.createdAt, "createdAt preserved");
  const audioAfterMeta = Buffer.from(await (await fetch(`${BASE}/api/audio/${id}`)).arrayBuffer());
  check(audioAfterMeta.equals(audioBefore), "metadata edit never touches the audio");

  // 3. text edit: same id, fresh audio, sane timings, voice kept
  const textRes = await fetch(`${BASE}/api/update`, {
    method: "POST", headers,
    body: JSON.stringify({ id, text: TEXT_V2, title: "Edit Smoke Rerecorded" })
  });
  const textUpd = await textRes.json();
  check(textRes.ok && textUpd.updated === "text", "text edit re-records", textUpd.error || textUpd.updated);
  check(textUpd.qa?.timedTokens === textUpd.qa?.totalTokens && textUpd.qa?.monotonic,
    "fresh timings mapped and monotonic", `${textUpd.qa?.timedTokens}/${textUpd.qa?.totalTokens}`);

  const page3 = (await (await fetch(`${BASE}/api/pages/${id}?fresh=${Date.now()}`)).json());
  check(page3.id === id && page3.title === "Edit Smoke Rerecorded", "same id and URL after re-record",
    `id=${page3.id} title=${JSON.stringify(page3.title)}`);
  check(JSON.stringify(page3.words) !== wordsBefore, "words replaced with the new text");
  check(page3.text.includes("Then a door closed."), "new text stored", JSON.stringify(page3.text.slice(-40)));
  check(page3.createdAt === page1.createdAt, "createdAt still preserved");
  const audioAfterText = Buffer.from(await (await fetch(`${BASE}/api/audio/${id}`)).arrayBuffer());
  check(!audioAfterText.equals(audioBefore), "audio re-recorded");
  check(page3.words.every((w) => Number.isFinite(w.start) && Number.isFinite(w.end) && w.end >= w.start),
    "new timings are sane");
  check(textUpd.qa?.voiceId === origVoice, "re-record keeps the page's voice by default",
    `${textUpd.qa?.voice} / ${textUpd.qa?.voiceId}`);

  // 4. voice switch on re-record
  const swapRes = await fetch(`${BASE}/api/update`, {
    method: "POST", headers,
    body: JSON.stringify({ id, voice: "l44xfhOdhk7oOVblkI8l", text: TEXT_V2 })
  });
  const swap = await swapRes.json();
  check(swapRes.ok && swap.qa?.voiceId === "l44xfhOdhk7oOVblkI8l", "re-record can switch voices",
    `${swap.qa?.voice} / ${swap.qa?.voiceId}`);
  const afterSwap = (await (await fetch(`${BASE}/api/pages/${id}?fresh=${Date.now()}`)).json());
  check(afterSwap.voiceId === "l44xfhOdhk7oOVblkI8l", "new voice stored on the page", afterSwap.voiceId);

  console.log(`\nEDIT SMOKE ${failures ? failures + " FAILURES" : "PASS"}`);
  process.exit(failures ? 1 : 0);
})().catch((e) => {
  console.error("EDIT SMOKE ERR", e.stack || e.message);
  process.exit(1);
});
