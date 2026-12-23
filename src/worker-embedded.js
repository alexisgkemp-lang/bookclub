
const STATIC_ASSETS = {
  "/": {
    "contentType": "text/html; charset=utf-8",
    "revalidate": true,
    "body": "<!doctype html>\r\n<html lang=\"en\">\r\n  <head>\r\n    <meta charset=\"utf-8\" />\r\n    <meta name=\"viewport\" content=\"width=device-width, initial-scale=1\" />\r\n    <title>Synced Pages</title>\r\n    <link rel=\"stylesheet\" href=\"styles.css?v=4\" />\r\n  </head>\r\n  <body class=\"admin-body\">\r\n    <main class=\"admin-shell\">\r\n      <section class=\"admin-panel\">\r\n        <p class=\"admin-label\">Create synced audio</p>\r\n        <h1>Paste text, generate a private reading page.</h1>\r\n        <p class=\"admin-copy\">\r\n          Add a title and your text. The app will create a new audio-synced reading URL.\r\n        </p>\r\n\r\n        <form id=\"create-form\" class=\"create-form\">\r\n          <label for=\"title\">Title</label>\r\n          <input id=\"title\" name=\"title\" value=\"A Quiet Page\" />\r\n\r\n          <label for=\"text\">Text</label>\r\n          <textarea id=\"text\" name=\"text\" rows=\"12\">The page should feel calm and deliberate. Each word settles into focus as the voice reaches it, like ink warming on paper.</textarea>\r\n\r\n          <button id=\"submit-button\" type=\"submit\">Generate page</button>\r\n          <p id=\"form-status\" class=\"form-status\" role=\"status\"></p>\r\n        </form>\r\n      </section>\r\n    </main>\r\n\r\n    <script src=\"upload.js?v=4\"></script>\r\n  </body>\r\n</html>\r\n"
  },
  "/index.html": {
    "contentType": "text/html; charset=utf-8",
    "revalidate": true,
    "body": "<!doctype html>\r\n<html lang=\"en\">\r\n  <head>\r\n    <meta charset=\"utf-8\" />\r\n    <meta name=\"viewport\" content=\"width=device-width, initial-scale=1\" />\r\n    <title>Synced Pages</title>\r\n    <link rel=\"stylesheet\" href=\"styles.css?v=4\" />\r\n  </head>\r\n  <body class=\"admin-body\">\r\n    <main class=\"admin-shell\">\r\n      <section class=\"admin-panel\">\r\n        <p class=\"admin-label\">Create synced audio</p>\r\n        <h1>Paste text, generate a private reading page.</h1>\r\n        <p class=\"admin-copy\">\r\n          Add a title and your text. The app will create a new audio-synced reading URL.\r\n        </p>\r\n\r\n        <form id=\"create-form\" class=\"create-form\">\r\n          <label for=\"title\">Title</label>\r\n          <input id=\"title\" name=\"title\" value=\"A Quiet Page\" />\r\n\r\n          <label for=\"text\">Text</label>\r\n          <textarea id=\"text\" name=\"text\" rows=\"12\">The page should feel calm and deliberate. Each word settles into focus as the voice reaches it, like ink warming on paper.</textarea>\r\n\r\n          <button id=\"submit-button\" type=\"submit\">Generate page</button>\r\n          <p id=\"form-status\" class=\"form-status\" role=\"status\"></p>\r\n        </form>\r\n      </section>\r\n    </main>\r\n\r\n    <script src=\"upload.js?v=4\"></script>\r\n  </body>\r\n</html>\r\n"
  },
  "/admin.html": {
    "contentType": "text/html; charset=utf-8",
    "revalidate": true,
    "body": "<!doctype html>\n<html lang=\"en\">\n  <head>\n    <meta charset=\"utf-8\" />\n    <meta name=\"viewport\" content=\"width=device-width, initial-scale=1\" />\n    <title>Atomic Reading &mdash; Admin</title>\n    <link rel=\"icon\" href=\"favicon.svg\" type=\"image/svg+xml\" />\n    <link rel=\"stylesheet\" href=\"styles.css?v=10\" />\n  </head>\n  <body class=\"admin-body\">\n    <main class=\"admin-shell\">\n      <section class=\"admin-panel\">\n        <a class=\"admin-home\" href=\"https://atomic.community\">&larr; atomic.community</a>\n        <p class=\"admin-label\">Create synced audio</p>\n        <h1>Paste text, generate a private reading page.</h1>\n        <p class=\"admin-copy\">\n          Add a title and your text. The app will create a new audio-synced reading URL.\n        </p>\n\n        <form id=\"create-form\" class=\"create-form\">\n          <label for=\"title\">Title</label>\n          <input id=\"title\" name=\"title\" placeholder=\"Title (required)\" required />\n\n          <label for=\"subline\">Subline (optional)</label>\n          <input id=\"subline\" name=\"subline\" placeholder=\"A quiet line under the title\" />\n\n          <label for=\"voice\">Voice</label>\n          <select id=\"voice\" name=\"voice\"></select>\n\n          <label for=\"text\">Text</label>\n          <textarea id=\"text\" name=\"text\" rows=\"12\">The page should feel calm and deliberate. Each word settles into focus as the voice reaches it, like ink warming on paper.</textarea>\n          <p class=\"admin-hint\">\n            Blank line = new paragraph. Start a line with # for a section heading\n            (a short line with no ending punctuation becomes a heading automatically).\n            Times, numbers, dates and dashes are handled for the voice automatically &mdash;\n            press Preview to see exactly what will be shown and read.\n          </p>\n\n          <div class=\"admin-actions\">\n            <button id=\"preview-button\" type=\"button\">Preview</button>\n            <button id=\"submit-button\" type=\"submit\">Generate page</button>\n          </div>\n          <p id=\"form-status\" class=\"form-status\" role=\"status\"></p>\n        </form>\n\n        <section id=\"preview-panel\" class=\"qa-panel\" hidden></section>\n        <section id=\"result-panel\" class=\"qa-panel\" hidden></section>\n      </section>\n    </main>\n\n    <script src=\"upload.js?v=9\"></script>\n  </body>\n</html>\n"
  },
  "/library.html": {
    "contentType": "text/html; charset=utf-8",
    "revalidate": true,
    "body": "<!doctype html>\n<html lang=\"en\">\n  <head>\n    <meta charset=\"utf-8\" />\n    <meta name=\"viewport\" content=\"width=device-width, initial-scale=1\" />\n    <meta name=\"robots\" content=\"noindex\" />\n    <title>Atomic Reading &mdash; Library</title>\n    <link rel=\"icon\" href=\"favicon.svg\" type=\"image/svg+xml\" />\n    <link rel=\"stylesheet\" href=\"styles.css?v=10\" />\n    <link rel=\"stylesheet\" href=\"library.css?v=3\" />\n  </head>\n  <body class=\"lib-body\">\n    <main class=\"lib-shell\">\n      <header class=\"lib-header\">\n        <a class=\"admin-home\" href=\"https://atomic.community\">&larr; atomic.community</a>\n        <p class=\"lib-label\">Library</p>\n        <h1>Your synced stories</h1>\n        <p class=\"lib-copy\">\n          Every generated reading page, newest first. Tap one to open it.\n        </p>\n      </header>\n\n      <div class=\"lib-meta\">\n        <span id=\"lib-count\">Loading…</span>\n        <input id=\"lib-search\" type=\"search\" placeholder=\"Filter by title…\" autocomplete=\"off\" />\n      </div>\n\n      <section id=\"lib-editor\" class=\"lib-editor\" hidden>\n        <p class=\"lib-label\">Edit page</p>\n        <h2 id=\"lib-editor-title\"></h2>\n\n        <label for=\"lib-edit-title\">Title</label>\n        <input id=\"lib-edit-title\" />\n\n        <label for=\"lib-edit-subline\">Subline (optional)</label>\n        <input id=\"lib-edit-subline\" />\n\n        <div class=\"lib-edit-actions\">\n          <button id=\"lib-save-meta\" type=\"button\">Save title &amp; subline</button>\n          <a id=\"lib-open-link\" class=\"lib-open-link\" target=\"_blank\" rel=\"noopener\">Open page →</a>\n          <button id=\"lib-close\" type=\"button\" class=\"lib-btn-quiet\">Close</button>\n        </div>\n\n        <p class=\"lib-label lib-edit-section\">Text &amp; audio</p>\n        <p class=\"lib-edit-note\">\n          Saving here re-records the audio with the voice selected below and replaces\n          the current recording. The page URL stays the same.\n        </p>\n        <label for=\"lib-edit-voice\">Voice</label>\n        <select id=\"lib-edit-voice\"></select>\n        <textarea id=\"lib-edit-text\" rows=\"10\"></textarea>\n        <div class=\"lib-edit-actions\">\n          <button id=\"lib-rebuild\" type=\"button\">Re-record with edited text</button>\n        </div>\n        <p id=\"lib-edit-status\" class=\"lib-edit-status\" role=\"status\"></p>\n      </section>\n\n      <div id=\"lib-grid\" class=\"lib-grid\" role=\"list\"></div>\n      <p id=\"lib-empty\" class=\"lib-empty\" hidden>No stories match that filter.</p>\n      <p id=\"lib-error\" class=\"lib-error\" hidden></p>\n    </main>\n\n    <script src=\"library.js?v=3\"></script>\n  </body>\n</html>\n"
  },
  "/library.js": {
    "contentType": "text/javascript; charset=utf-8",
    "body": "const grid = document.getElementById(\"lib-grid\");\nconst countEl = document.getElementById(\"lib-count\");\nconst searchEl = document.getElementById(\"lib-search\");\nconst emptyEl = document.getElementById(\"lib-empty\");\nconst errorEl = document.getElementById(\"lib-error\");\n\nconst editor = document.getElementById(\"lib-editor\");\nconst editorTitle = document.getElementById(\"lib-editor-title\");\nconst editTitle = document.getElementById(\"lib-edit-title\");\nconst editSubline = document.getElementById(\"lib-edit-subline\");\nconst editText = document.getElementById(\"lib-edit-text\");\nconst editVoice = document.getElementById(\"lib-edit-voice\");\nconst editStatus = document.getElementById(\"lib-edit-status\");\nconst saveMetaBtn = document.getElementById(\"lib-save-meta\");\nconst rebuildBtn = document.getElementById(\"lib-rebuild\");\nconst closeBtn = document.getElementById(\"lib-close\");\nconst openLink = document.getElementById(\"lib-open-link\");\n\nlet items = [];\nlet editingId = null;\nlet voiceDefault = \"\";\n\nasync function loadVoices() {\n  try {\n    const res = await fetch(\"/api/voices\", { credentials: \"same-origin\" });\n    if (!res.ok) return;\n    const data = await res.json();\n    voiceDefault = data.default || \"\";\n    editVoice.innerHTML = (data.voices || [])\n      .map((v) => `<option value=\"${escapeHtml(v.id)}\">${escapeHtml(v.label)} · ${escapeHtml(v.detail)}</option>`)\n      .join(\"\");\n    if (voiceDefault) editVoice.value = voiceDefault;\n  } catch {\n    // catalog unavailable; the editor falls back to the page's own voice\n  }\n}\n\nfunction formatDate(iso) {\n  if (!iso) return \"\";\n  const d = new Date(iso);\n  if (Number.isNaN(d.getTime())) return \"\";\n  return d.toLocaleDateString(undefined, {\n    year: \"numeric\",\n    month: \"short\",\n    day: \"numeric\",\n  });\n}\n\nfunction render(filter = \"\") {\n  const q = filter.trim().toLowerCase();\n  const shown = q\n    ? items.filter((it) => (it.title || \"\").toLowerCase().includes(q))\n    : items;\n\n  grid.innerHTML = shown\n    .map(\n      (it) => `\n      <div class=\"lib-item\" role=\"listitem\">\n        <a class=\"lib-card\" href=\"/play?id=${encodeURIComponent(it.id)}\">\n          <span class=\"lib-card-title\">${escapeHtml(it.title)}</span>\n          <span class=\"lib-card-meta\">${formatDate(it.createdAt)}</span>\n          ${it.excerpt ? `<span class=\"lib-card-excerpt\">${escapeHtml(it.excerpt)}…</span>` : \"\"}\n        </a>\n        <button class=\"lib-edit-btn\" data-id=\"${escapeHtml(it.id)}\">Edit</button>\n      </div>`\n    )\n    .join(\"\");\n\n  emptyEl.hidden = shown.length !== 0;\n  countEl.textContent = q\n    ? `${shown.length} of ${items.length}`\n    : `${items.length} stories`;\n}\n\nfunction escapeHtml(str) {\n  return String(str)\n    .replace(/&/g, \"&amp;\")\n    .replace(/</g, \"&lt;\")\n    .replace(/>/g, \"&gt;\")\n    .replace(/\"/g, \"&quot;\");\n}\n\nasync function load() {\n  try {\n    const res = await fetch(\"/api/list\", { credentials: \"same-origin\" });\n    if (res.status === 401) {\n      errorEl.hidden = false;\n      errorEl.textContent = \"Password required — reload and enter the admin password.\";\n      countEl.textContent = \"Locked\";\n      return;\n    }\n    if (!res.ok) throw new Error(`HTTP ${res.status}`);\n    const data = await res.json();\n    items = data.items || [];\n    render(searchEl.value);\n  } catch (err) {\n    errorEl.hidden = false;\n    errorEl.textContent = `Could not load library: ${err.message}`;\n    countEl.textContent = \"Error\";\n  }\n}\n\nasync function readResponse(res) {\n  const text = await res.text();\n  try {\n    return JSON.parse(text);\n  } catch {\n    return { error: text.replace(/<[^>]*>/g, \" \").replace(/\\s+/g, \" \").trim() || \"Unreadable server response.\" };\n  }\n}\n\n// ── editor ──\n\nasync function openEditor(id) {\n  editor.hidden = false;\n  editStatus.textContent = \"Loading…\";\n  editingId = id;\n\n  try {\n    // fresh= busts the 5-minute page cache so we always edit the current version\n    const res = await fetch(`/api/pages/${encodeURIComponent(id)}?fresh=${Date.now()}`, { credentials: \"same-origin\" });\n    const page = await readResponse(res);\n    if (!res.ok) throw new Error(page.error || `HTTP ${res.status}`);\n\n    editorTitle.textContent = page.title || id;\n    editTitle.value = page.title || \"\";\n    editSubline.value = page.subline || \"\";\n    editText.value = page.text || \"\";\n    const wanted = page.voiceId || voiceDefault;\n    if (wanted && ![...editVoice.options].some((o) => o.value === wanted)) {\n      const opt = document.createElement(\"option\");\n      opt.value = wanted;\n      opt.textContent = `${page.voice || wanted} · current`;\n      editVoice.append(opt);\n    }\n    if (wanted) editVoice.value = wanted;\n    openLink.href = `/play?id=${encodeURIComponent(id)}&fresh=1`;\n    editStatus.textContent = \"\";\n  } catch (err) {\n    editStatus.textContent = `Could not load the page: ${err.message}`;\n  }\n}\n\nfunction closeEditor() {\n  editor.hidden = true;\n  editingId = null;\n  editStatus.textContent = \"\";\n}\n\nasync function saveMeta() {\n  if (!editingId) return;\n  const title = editTitle.value.trim();\n  if (!title) {\n    editStatus.textContent = \"A title is required.\";\n    return;\n  }\n  saveMetaBtn.disabled = true;\n  editStatus.textContent = \"Saving…\";\n\n  try {\n    const res = await fetch(\"/api/update\", {\n      method: \"POST\",\n      credentials: \"same-origin\",\n      headers: { \"content-type\": \"application/json\" },\n      body: JSON.stringify({ id: editingId, title, subline: editSubline.value.trim() })\n    });\n    const data = await readResponse(res);\n    if (!res.ok) throw new Error(data.error || `HTTP ${res.status}`);\n\n    editorTitle.textContent = title;\n    editStatus.textContent = \"Saved. Title and subline updated.\";\n    await load();\n  } catch (err) {\n    editStatus.textContent = `Save failed: ${err.message}`;\n  } finally {\n    saveMetaBtn.disabled = false;\n  }\n}\n\nasync function rebuild() {\n  if (!editingId) return;\n  const title = editTitle.value.trim();\n  if (!title) {\n    editStatus.textContent = \"A title is required.\";\n    return;\n  }\n  const text = editText.value.trim();\n  if (!text) {\n    editStatus.textContent = \"The text is empty.\";\n    return;\n  }\n  const ok = window.confirm(\n    \"This re-records the audio with the same voice and replaces the current recording. The page URL stays the same. Continue?\"\n  );\n  if (!ok) return;\n\n  rebuildBtn.disabled = true;\n  editStatus.textContent = \"Re-recording… this can take a while for long texts.\";\n\n  try {\n    const res = await fetch(\"/api/update\", {\n      method: \"POST\",\n      credentials: \"same-origin\",\n      headers: { \"content-type\": \"application/json\" },\n      body: JSON.stringify({ id: editingId, title, subline: editSubline.value.trim(), voice: editVoice.value, text })\n    });\n    const data = await readResponse(res);\n    if (!res.ok) throw new Error(data.error || `HTTP ${res.status}`);\n\n    const qa = data.qa || {};\n    editStatus.textContent = `Re-recorded with ${qa.voice || \"the selected voice\"}. Timings mapped for ${qa.timedTokens}/${qa.totalTokens} words.`;\n    openLink.href = `/play?id=${encodeURIComponent(editingId)}&fresh=1`;\n    await load();\n  } catch (err) {\n    editStatus.textContent = `Re-record failed: ${err.message}`;\n  } finally {\n    rebuildBtn.disabled = false;\n  }\n}\n\ngrid.addEventListener(\"click\", (event) => {\n  const btn = event.target.closest(\".lib-edit-btn\");\n  if (!btn) return;\n  event.preventDefault();\n  openEditor(btn.dataset.id);\n});\n\nsaveMetaBtn.addEventListener(\"click\", saveMeta);\nrebuildBtn.addEventListener(\"click\", rebuild);\ncloseBtn.addEventListener(\"click\", closeEditor);\n\nsearchEl.addEventListener(\"input\", () => render(searchEl.value));\n\nloadVoices();\nload();\n"
  },
  "/library.css": {
    "contentType": "text/css; charset=utf-8",
    "body": ".lib-body {\n  min-height: 100vh;\n  color: var(--ink);\n  background:\n    radial-gradient(circle at 50% -10%, rgba(255, 255, 255, 0.92), transparent 34rem),\n    linear-gradient(135deg, #f0f0ec 0%, #fbfaf6 45%, #e9e8e2 100%);\n}\n\n.lib-shell {\n  width: min(880px, calc(100vw - 32px));\n  margin: 0 auto;\n  padding: 48px 0 80px;\n}\n\n.lib-header {\n  margin-bottom: 28px;\n}\n\n.lib-label {\n  margin: 0 0 8px;\n  color: var(--muted);\n  font-size: 12px;\n  font-weight: 700;\n  letter-spacing: 0.08em;\n  text-transform: uppercase;\n}\n\n.lib-header h1 {\n  margin: 0;\n  font-size: clamp(28px, 4vw, 42px);\n  line-height: 1.05;\n}\n\n.lib-copy {\n  max-width: 560px;\n  margin: 12px 0 0;\n  color: #565f6a;\n  font-size: 16px;\n  line-height: 1.6;\n}\n\n.lib-meta {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 12px;\n  margin-bottom: 18px;\n  flex-wrap: wrap;\n}\n\n#lib-count {\n  color: var(--muted);\n  font-size: 14px;\n  font-weight: 600;\n}\n\n#lib-search {\n  flex: 1;\n  min-width: 200px;\n  max-width: 320px;\n  border: 1px solid #d1d5db;\n  border-radius: 8px;\n  padding: 10px 13px;\n  font: inherit;\n  font-size: 15px;\n  background: #fff;\n}\n\n.lib-grid {\n  display: grid;\n  grid-template-columns: repeat(auto-fill, minmax(240px, 1fr));\n  gap: 14px;\n}\n\n.lib-card {\n  display: flex;\n  flex-direction: column;\n  gap: 6px;\n  padding: 18px;\n  background: #fff;\n  border: 1px solid #e5e7eb;\n  border-radius: 10px;\n  text-decoration: none;\n  color: inherit;\n  transition: transform 120ms ease, box-shadow 120ms ease, border-color 120ms ease;\n}\n\n.lib-card:hover {\n  transform: translateY(-2px);\n  border-color: #c7cbd1;\n  box-shadow: 0 8px 20px rgba(33, 29, 24, 0.08);\n}\n\n.lib-card-title {\n  font-size: 18px;\n  font-weight: 700;\n  line-height: 1.25;\n}\n\n.lib-card-meta {\n  color: var(--muted);\n  font-size: 13px;\n}\n\n.lib-card-excerpt {\n  color: #6b7280;\n  font-size: 14px;\n  line-height: 1.5;\n  display: -webkit-box;\n  -webkit-line-clamp: 3;\n  -webkit-box-orient: vertical;\n  overflow: hidden;\n}\n\n.lib-empty,\n.lib-error {\n  margin: 24px 0 0;\n  color: #565f6a;\n  font-size: 15px;\n}\n\n.lib-error {\n  color: #b91c1c;\n}\n\n.lib-item {\n  display: flex;\n  flex-direction: column;\n  gap: 6px;\n}\n\n.lib-edit-btn {\n  align-self: flex-start;\n  padding: 4px 10px;\n  background: transparent;\n  border: 1px solid #d1d5db;\n  border-radius: 6px;\n  color: var(--muted);\n  font: inherit;\n  font-size: 12px;\n  font-weight: 600;\n  letter-spacing: 0.04em;\n  cursor: pointer;\n}\n\n.lib-edit-btn:hover {\n  background: #fff;\n  color: var(--ink);\n}\n\n.lib-editor {\n  margin: 0 0 22px;\n  padding: 18px;\n  background: #fff;\n  border: 1px solid #e5e7eb;\n  border-radius: 10px;\n}\n\n.lib-editor h2 {\n  margin: 0 0 14px;\n  font-size: 20px;\n}\n\n.lib-editor label {\n  display: block;\n  margin: 12px 0 6px;\n  color: #374151;\n  font-size: 13px;\n  font-weight: 700;\n}\n\n.lib-editor input,\n.lib-editor textarea,\n.lib-editor select {\n  width: 100%;\n  box-sizing: border-box;\n  border: 1px solid #d1d5db;\n  border-radius: 8px;\n  padding: 10px 13px;\n  font: inherit;\n  font-size: 15px;\n  background: #fff;\n}\n\n.lib-editor textarea {\n  resize: vertical;\n  line-height: 1.55;\n}\n\n.lib-edit-actions {\n  display: flex;\n  align-items: center;\n  gap: 10px;\n  margin-top: 14px;\n  flex-wrap: wrap;\n}\n\n.lib-edit-actions button {\n  padding: 10px 16px;\n  background: var(--ink);\n  border: 0;\n  border-radius: 8px;\n  color: #fff;\n  font: inherit;\n  font-size: 14px;\n  font-weight: 700;\n  cursor: pointer;\n}\n\n.lib-edit-actions button:disabled {\n  cursor: wait;\n  opacity: 0.65;\n}\n\n.lib-edit-actions button.lib-btn-quiet {\n  background: transparent;\n  color: var(--muted);\n  border: 1px solid #d1d5db;\n}\n\n.lib-open-link {\n  color: var(--ink);\n  font-size: 14px;\n  font-weight: 600;\n}\n\n.lib-edit-section {\n  margin-top: 22px;\n}\n\n.lib-edit-note {\n  margin: 0 0 10px;\n  color: var(--muted);\n  font-size: 13px;\n  line-height: 1.55;\n}\n\n.lib-edit-status {\n  min-height: 20px;\n  margin: 12px 0 0;\n  color: #565f6a;\n  font-size: 14px;\n}\n"
  },
  "/play.html": {
    "contentType": "text/html; charset=utf-8",
    "revalidate": true,
    "body": "<!doctype html>\r\n<html lang=\"en\">\r\n  <head>\r\n    <meta charset=\"utf-8\" />\r\n    <meta name=\"viewport\" content=\"width=device-width, initial-scale=1\" />\r\n    <title>Atomic Reading</title>\r\n    <link rel=\"icon\" href=\"favicon.svg\" type=\"image/svg+xml\" />\r\n    <link rel=\"preconnect\" href=\"https://fonts.googleapis.com\" />\r\n    <link rel=\"preconnect\" href=\"https://fonts.gstatic.com\" crossorigin />\r\n    <link rel=\"stylesheet\" href=\"https://fonts.googleapis.com/css2?family=Newsreader:ital,opsz,wght@0,6..72,400;0,6..72,500;0,6..72,600;1,6..72,400&display=swap\" />\r\n    <link rel=\"stylesheet\" href=\"styles.css?v=11\" />\r\n  </head>\r\n  <body class=\"reader-body\">\r\n    <main class=\"reader-shell\">\r\n      <section class=\"reader-page\">\r\n        <div id=\"marginalia-layer\" class=\"marginalia-layer\" aria-hidden=\"true\"></div>\r\n\r\n        <header class=\"reader-header\">\r\n          <div class=\"reader-top\">\r\n            <p class=\"reader-eyebrow\">Atomic &middot; Reading</p>\r\n            <a class=\"reader-back\" href=\"https://atomic.community\">&larr; atomic.community</a>\r\n          </div>\r\n          <div>\r\n            <h1 id=\"page-title\">Loading...</h1>\r\n            <p id=\"page-subline\" class=\"page-subline\" hidden></p>\r\n          </div>\r\n        </header>\r\n\r\n        <p class=\"reader-hint\">Tap a word to check its meaning.</p>\r\n\r\n        <div id=\"resume-bar\" class=\"resume-bar\" hidden></div>\r\n\r\n        <article id=\"transcript\" class=\"transcript\" aria-label=\"Synced transcript\"></article>\r\n\r\n        <footer class=\"player-bar\">\r\n          <div class=\"transport-controls\">\r\n            <button id=\"play-button\" class=\"play-button\" aria-label=\"Play\" disabled>\r\n              <span class=\"play-icon\" aria-hidden=\"true\"></span>\r\n            </button>\r\n            <button id=\"pause-button\" class=\"pause-button\" aria-label=\"Pause\" disabled>\r\n              <span class=\"pause-icon\" aria-hidden=\"true\"></span>\r\n            </button>\r\n          </div>\r\n          <div class=\"timeline\">\r\n            <div id=\"progress\" class=\"progress\"></div>\r\n          </div>\r\n          <span id=\"time-label\" class=\"time-label\">0:00</span>\r\n          <audio id=\"audio\" preload=\"auto\"></audio>\r\n        </footer>\r\n\r\n        <section id=\"word-sheet\" class=\"word-sheet\" aria-live=\"polite\">\r\n          <div class=\"word-sheet-handle\"></div>\r\n          <div class=\"word-sheet-top\">\r\n            <div class=\"word-sheet-heading\">\r\n              <div class=\"language-pill\">\r\n                <span aria-hidden=\"true\">Translation</span>\r\n                <select id=\"language-select\" class=\"language-select\" aria-label=\"Translation language\">\r\n                  <option>Turkish</option>\r\n                  <option>Spanish</option>\r\n                  <option>French</option>\r\n                  <option>Italian</option>\r\n                  <option>German</option>\r\n                  <option>Portuguese</option>\r\n                  <option>Arabic</option>\r\n                  <option>Chinese</option>\r\n                  <option>Japanese</option>\r\n                  <option>Korean</option>\r\n                  <option>Polish</option>\r\n                  <option>Russian</option>\r\n                </select>\r\n              </div>\r\n              <h2 id=\"sheet-word\">Choose a word</h2>\r\n            </div>\r\n            <button id=\"sheet-close\" class=\"sheet-close\" aria-label=\"Close word help\">&times;</button>\r\n          </div>\r\n\r\n          <div id=\"sheet-content\" class=\"sheet-content\">\r\n            <p>Select your language, then tap any word for a definition and translation.</p>\r\n          </div>\r\n        </section>\r\n      </section>\r\n    </main>\r\n\r\n    <script src=\"play.js?v=11\"></script>\r\n  </body>\r\n</html>\r\n"
  },
  "/daily.html": {
    "contentType": "text/html; charset=utf-8",
    "revalidate": true,
    "body": "<!doctype html>\r\n<html lang=\"en\">\r\n  <head>\r\n    <meta charset=\"utf-8\" />\r\n    <meta name=\"viewport\" content=\"width=device-width, initial-scale=1\" />\r\n    <title>Daily Bite</title>\r\n    <link rel=\"stylesheet\" href=\"daily.css?v=1\" />\r\n  </head>\r\n  <body class=\"daily-body\" data-mood=\"browse\">\r\n    <main class=\"daily-shell\">\r\n      <section class=\"daily-page\" aria-live=\"polite\">\r\n        <div id=\"sticker-stage\" class=\"sticker-stage\" aria-hidden=\"true\"></div>\r\n\r\n        <header class=\"daily-header\">\r\n          <p>Daily Bite</p>\r\n          <h1>Buying Clothes Online</h1>\r\n        </header>\r\n\r\n        <section id=\"story\" class=\"daily-story\"></section>\r\n\r\n        <footer class=\"daily-footer\">\r\n          <div class=\"daily-progress\" aria-hidden=\"true\">\r\n            <span id=\"progress-fill\"></span>\r\n          </div>\r\n          <p id=\"status\">Choose the best word to continue.</p>\r\n        </footer>\r\n      </section>\r\n    </main>\r\n\r\n    <script src=\"daily.js?v=1\"></script>\r\n  </body>\r\n</html>\r\n"
  },
  "/study.html": {
    "contentType": "text/html; charset=utf-8",
    "revalidate": true,
    "body": "<!doctype html>\r\n<html lang=\"en\">\r\n  <head>\r\n    <meta charset=\"utf-8\" />\r\n    <meta name=\"viewport\" content=\"width=device-width, initial-scale=1\" />\r\n    <title>Study Set</title>\r\n    <link rel=\"stylesheet\" href=\"study.css?v=19\" />\r\n  </head>\r\n  <body class=\"study-body\" data-mood=\"calm\">\r\n    <main class=\"study-shell\">\r\n      <section class=\"study-app\" aria-live=\"polite\">\r\n        <header class=\"study-top\">\r\n          <div></div>\r\n        </header>\r\n\r\n        <div id=\"completed-rail\" class=\"completed-rail\" aria-label=\"Completed cards\"></div>\r\n\r\n        <section class=\"deck-stage\" aria-label=\"Study card\">\r\n          <article id=\"study-card\" class=\"study-card\"></article>\r\n        </section>\r\n      </section>\r\n    </main>\r\n\r\n    <script src=\"study-speech-cache.js?v=19\"></script>\r\n    <script src=\"study.js?v=19\"></script>\r\n  </body>\r\n</html>\r\n"
  },
  "/styles.css": {
    "contentType": "text/css; charset=utf-8",
    "body": ":root {\r\n  --ink: #05007a;\r\n  --muted: #7c746b;\r\n  --line: rgba(5, 0, 122, 0.14);\r\n  --paper: #f7f6f2;\r\n  --admin-bg: #f3f4f6;\r\n  --admin-panel: #ffffff;\r\n}\r\n\r\n* {\r\n  box-sizing: border-box;\r\n}\r\n\r\nbody {\r\n  margin: 0;\r\n  font-family: Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, \"Segoe UI\", sans-serif;\r\n}\r\n\r\n.admin-body {\r\n  min-height: 100vh;\r\n  background: var(--admin-bg);\r\n  color: #171717;\r\n}\r\n\r\n.admin-shell {\r\n  width: min(860px, calc(100vw - 32px));\r\n  margin: 0 auto;\r\n  padding: 56px 0;\r\n}\r\n\r\n.admin-panel {\r\n  background: var(--admin-panel);\r\n  border: 1px solid #e5e7eb;\r\n  border-radius: 8px;\r\n  padding: 32px;\r\n}\r\n\r\n.admin-label {\r\n  margin: 0 0 10px;\r\n  color: var(--muted);\r\n  font-size: 12px;\r\n  font-weight: 700;\r\n  letter-spacing: 0.08em;\r\n  text-transform: uppercase;\r\n}\r\n\r\n.admin-panel h1 {\r\n  margin: 0;\r\n  font-size: clamp(30px, 4vw, 48px);\r\n  line-height: 1.05;\r\n}\r\n\r\n.admin-copy {\r\n  max-width: 620px;\r\n  margin: 18px 0 28px;\r\n  color: #565f6a;\r\n  font-size: 17px;\r\n  line-height: 1.6;\r\n}\r\n\r\n.create-form {\r\n  display: grid;\r\n  gap: 12px;\r\n}\r\n\r\n.create-form label {\r\n  margin-top: 8px;\r\n  color: #374151;\r\n  font-size: 14px;\r\n  font-weight: 700;\r\n}\r\n\r\n.create-form input,\r\n.create-form textarea,\r\n.create-form select {\r\n  width: 100%;\r\n  border: 1px solid #d1d5db;\r\n  border-radius: 6px;\r\n  padding: 12px 13px;\r\n  font: inherit;\r\n}\r\n\r\n.create-form textarea {\r\n  resize: vertical;\r\n  line-height: 1.5;\r\n}\r\n\r\n.create-form button {\r\n  margin-top: 12px;\r\n  border: 0;\r\n  border-radius: 6px;\r\n  background: #1f2937;\r\n  color: #ffffff;\r\n  cursor: pointer;\r\n  font: inherit;\r\n  font-weight: 700;\r\n  padding: 13px 18px;\r\n}\r\n\r\n.create-form button:disabled {\r\n  cursor: wait;\r\n  opacity: 0.65;\r\n}\r\n\r\n.form-status {\r\n  min-height: 24px;\r\n  margin: 4px 0 0;\r\n  color: #4b5563;\r\n  font-size: 14px;\r\n}\r\n\r\n.admin-home {\r\n  display: inline-block;\r\n  margin-bottom: 14px;\r\n  color: var(--muted);\r\n  font-size: 13px;\r\n  text-decoration: none;\r\n}\r\n\r\n.admin-home:hover {\r\n  color: var(--ink);\r\n  text-decoration: underline;\r\n}\r\n\r\n.admin-hint {\r\n  margin: 2px 0 0;\r\n  color: var(--muted);\r\n  font-size: 13px;\r\n  line-height: 1.55;\r\n}\r\n\r\n.admin-actions {\r\n  display: flex;\r\n  gap: 10px;\r\n}\r\n\r\n.create-form button[type=\"button\"] {\r\n  background: transparent;\r\n  border: 1px solid #d1d5db;\r\n  color: #374151;\r\n}\r\n\r\n.create-form button[type=\"button\"]:hover {\r\n  background: #f3f4f6;\r\n}\r\n\r\n.qa-panel {\r\n  margin-top: 22px;\r\n  padding: 16px 18px;\r\n  background: var(--admin-panel);\r\n  border: 1px solid #e5e7eb;\r\n  border-radius: 8px;\r\n}\r\n\r\n.qa-panel h2 {\r\n  margin: 0 0 10px;\r\n  font-size: 17px;\r\n}\r\n\r\n.qa-block {\r\n  margin: 8px 0 14px;\r\n  padding: 10px 12px;\r\n  background: var(--admin-bg);\r\n  border-radius: 6px;\r\n  font-size: 14px;\r\n  line-height: 1.55;\r\n  white-space: pre-wrap;\r\n}\r\n\r\n.qa-block.is-heading {\r\n  font-weight: 700;\r\n  font-size: 15px;\r\n}\r\n\r\n.qa-speech {\r\n  font-family: Georgia, \"Times New Roman\", serif;\r\n  color: #374151;\r\n}\r\n\r\n.qa-list {\r\n  margin: 6px 0 0;\r\n  padding-left: 18px;\r\n  color: #4b5563;\r\n  font-size: 13px;\r\n  line-height: 1.65;\r\n}\r\n\r\n.qa-quiet {\r\n  color: var(--muted);\r\n  font-size: 13px;\r\n}\r\n\r\n.qa-warn {\r\n  color: #9a3412;\r\n}\r\n\r\n.reader-body {\r\n  min-height: 100vh;\r\n  color: var(--ink);\r\n  background:\r\n    radial-gradient(circle at 50% -10%, rgba(255, 255, 255, 0.92), transparent 34rem),\r\n    linear-gradient(135deg, #f0f0ec 0%, #fbfaf6 45%, #e9e8e2 100%);\r\n}\r\n\r\n.reader-shell {\r\n  min-height: 100vh;\r\n  display: grid;\r\n  place-items: center;\r\n  padding: 40px 18px;\r\n}\r\n\r\n.reader-page {\r\n  position: relative;\r\n  overflow: hidden;\r\n  width: min(820px, 100%);\r\n  min-height: min(1040px, calc(100vh - 80px));\r\n  padding: clamp(28px, 5vw, 64px) clamp(26px, 5vw, 64px) 150px;\r\n  background:\r\n    linear-gradient(90deg, rgba(255, 255, 255, 0.46), transparent 18%, transparent 82%, rgba(61, 67, 72, 0.04)),\r\n    var(--paper);\r\n  border: 1px solid rgba(70, 76, 82, 0.12);\r\n  box-shadow: 0 30px 80px rgba(45, 48, 51, 0.14), inset 0 0 70px rgba(70, 76, 82, 0.035);\r\n}\r\n\r\n.marginalia-layer {\r\n  position: fixed;\r\n  inset: 0;\r\n  overflow: hidden;\r\n  pointer-events: none;\r\n  z-index: 20;\r\n}\r\n\r\n.marginalia {\r\n  position: absolute;\r\n  right: max(28px, calc((100vw - 820px) / 2 + 54px));\r\n  bottom: 96px;\r\n  width: clamp(54px, 9vw, 86px);\r\n  opacity: 0;\r\n  filter: drop-shadow(0 10px 12px rgba(5, 0, 122, 0.08));\r\n  animation: floatMarginalia 5.2s ease-out forwards;\r\n}\r\n\r\n.marginalia svg {\r\n  display: block;\r\n  width: 100%;\r\n  height: auto;\r\n}\r\n\r\n@keyframes floatMarginalia {\r\n  0% {\r\n    opacity: 0;\r\n    transform: translate3d(0, 18px, 0) rotate(-4deg) scale(0.95);\r\n  }\r\n  14% {\r\n    opacity: 0.72;\r\n  }\r\n  72% {\r\n    opacity: 0.64;\r\n  }\r\n  100% {\r\n    opacity: 0;\r\n    transform: translate3d(-26px, -210px, 0) rotate(3deg) scale(1.04);\r\n  }\r\n}\r\n\r\n.reader-header {\r\n  padding-bottom: 38px;\r\n  border-bottom: 1px solid var(--line);\r\n}\r\n\r\n.reader-top {\r\n  display: flex;\r\n  align-items: baseline;\r\n  justify-content: space-between;\r\n  gap: 12px;\r\n  margin-bottom: 20px;\r\n}\r\n\r\n.reader-eyebrow {\r\n  margin: 0;\r\n  color: var(--muted);\r\n  font-family: Inter, ui-sans-serif, system-ui, -apple-system, sans-serif;\r\n  font-size: 12px;\r\n  font-weight: 700;\r\n  letter-spacing: 0.14em;\r\n  text-transform: uppercase;\r\n}\r\n\r\n.reader-back {\r\n  color: rgba(5, 0, 122, 0.55);\r\n  font-family: Inter, ui-sans-serif, system-ui, -apple-system, sans-serif;\r\n  font-size: 13px;\r\n  text-decoration: none;\r\n  white-space: nowrap;\r\n}\r\n\r\n.reader-back:hover {\r\n  color: var(--ink);\r\n  text-decoration: underline;\r\n}\r\n\r\n.reader-header h1 {\r\n  margin: 0;\r\n  font-family: \"Newsreader\", Georgia, \"Times New Roman\", serif;\r\n  font-size: clamp(32px, 4vw, 50px);\r\n  font-weight: 500;\r\n  line-height: 1.05;\r\n}\r\n\r\n.page-subline {\r\n  margin: 12px 0 0;\r\n  font-family: \"Newsreader\", Georgia, \"Times New Roman\", serif;\r\n  font-style: italic;\r\n  font-size: clamp(17px, 1.7vw, 22px);\r\n  line-height: 1.45;\r\n  color: rgba(5, 0, 122, 0.6);\r\n}\r\n\r\n.reader-hint {\r\n  width: fit-content;\r\n  margin: 18px 0 0;\r\n  color: rgba(5, 0, 122, 0.5);\r\n  font-size: 14px;\r\n  line-height: 1.35;\r\n}\r\n\r\n.resume-bar {\r\n  margin: 12px 0 0;\r\n}\r\n\r\n.resume-btn {\r\n  display: inline-block;\r\n  padding: 10px 20px;\r\n  background: rgba(5, 0, 122, 0.06);\r\n  border: 1px solid rgba(5, 0, 122, 0.12);\r\n  border-radius: 8px;\r\n  color: rgba(5, 0, 122, 0.7);\r\n  font-size: 14px;\r\n  cursor: pointer;\r\n  transition: background 0.2s;\r\n}\r\n.resume-btn:hover {\r\n  background: rgba(5, 0, 122, 0.1);\r\n}\r\n\r\n.transcript {\r\n  max-width: 620px;\r\n  margin: clamp(34px, 5vw, 62px) auto 96px;\r\n  font-family: Georgia, \"Times New Roman\", serif;\r\n  font-size: clamp(23px, 2.25vw, 34px);\r\n  line-height: 1.68;\r\n}\r\n\r\n.transcript-block {\r\n  margin: 0;\r\n}\r\n\r\n.transcript-paragraph {\r\n  margin: 0 0 1.15em;\r\n  text-wrap: pretty;\r\n  hyphens: auto;\r\n}\r\n\r\n.transcript-heading {\r\n  margin: 2.4em 0 1em;\r\n  font-family: Georgia, \"Times New Roman\", serif;\r\n  font-size: 0.8em;\r\n  font-weight: 600;\r\n  font-variant: small-caps;\r\n  letter-spacing: 0.07em;\r\n  line-height: 1.4;\r\n  text-wrap: balance;\r\n}\r\n\r\n.transcript-heading::after {\r\n  content: \"\";\r\n  display: block;\r\n  width: min(33%, 180px);\r\n  height: 1px;\r\n  margin-top: 0.9em;\r\n  background: rgba(5, 0, 122, 0.22);\r\n}\r\n\r\n.transcript-heading:first-child {\r\n  margin-top: 0;\r\n}\r\n\r\n.word {\r\n  color: rgba(5, 0, 122, 0.24);\r\n  text-shadow: 0 1px 0 rgba(255, 255, 255, 0.35);\r\n  transition: color 180ms ease, text-shadow 180ms ease;\r\n  cursor: pointer;\r\n}\r\n\r\n.word.spoken,\r\n.word.current {\r\n  color: rgba(5, 0, 122, 0.95);\r\n  text-shadow: none;\r\n}\r\n\r\n.word:focus-visible {\r\n  outline: 2px solid rgba(31, 41, 55, 0.35);\r\n  outline-offset: 3px;\r\n  border-radius: 3px;\r\n}\r\n\r\n.player-bar {\r\n  position: fixed;\r\n  left: 50%;\r\n  bottom: max(18px, env(safe-area-inset-bottom));\r\n  z-index: 40;\r\n  display: grid;\r\n  grid-template-columns: auto 1fr auto;\r\n  align-items: center;\r\n  gap: 16px;\r\n  width: min(680px, calc(100vw - 32px));\r\n  margin: 0;\r\n  padding: 14px 16px;\r\n  transform: translateX(-50%);\r\n  background: rgba(255, 255, 255, 0.82);\r\n  border: 1px solid rgba(52, 59, 66, 0.13);\r\n  border-radius: 8px;\r\n  box-shadow: 0 18px 50px rgba(45, 48, 51, 0.11);\r\n  backdrop-filter: blur(18px);\r\n}\r\n\r\n.word-sheet {\r\n  position: fixed;\r\n  left: 50%;\r\n  bottom: 10px;\r\n  z-index: 60;\r\n  width: min(760px, calc(100vw - 20px));\r\n  max-height: min(72vh, 540px);\r\n  overflow: auto;\r\n  padding: 12px 18px 24px;\r\n  transform: translate(-50%, calc(100% + 18px));\r\n  transition: transform 260ms ease, opacity 260ms ease;\r\n  opacity: 0;\r\n  background: rgba(250, 250, 249, 0.96);\r\n  border: 1px solid rgba(29, 31, 36, 0.12);\r\n  border-radius: 24px;\r\n  box-shadow: 0 24px 80px rgba(22, 24, 29, 0.18);\r\n  backdrop-filter: blur(20px) saturate(1.04);\r\n}\r\n\r\n.word-sheet.is-open {\r\n  transform: translate(-50%, 0);\r\n  opacity: 1;\r\n}\r\n\r\n.word-sheet-handle {\r\n  width: 44px;\r\n  height: 4px;\r\n  margin: 2px auto 18px;\r\n  border-radius: 999px;\r\n  background: rgba(22, 24, 29, 0.14);\r\n}\r\n\r\n.word-sheet-top {\r\n  display: flex;\r\n  align-items: stretch;\r\n  justify-content: space-between;\r\n  gap: 14px;\r\n  margin-bottom: 18px;\r\n}\r\n\r\n.word-sheet-heading {\r\n  display: grid;\r\n  gap: 18px;\r\n  min-width: 0;\r\n  flex: 1;\r\n}\r\n\r\n.word-sheet h2 {\r\n  margin: 0;\r\n  font-family: Georgia, \"Times New Roman\", serif;\r\n  font-size: clamp(34px, 8vw, 52px);\r\n  font-weight: 500;\r\n  line-height: 0.98;\r\n  overflow-wrap: anywhere;\r\n}\r\n\r\n.sheet-close {\r\n  display: grid;\r\n  place-items: center;\r\n  flex: 0 0 auto;\r\n  width: 42px;\r\n  height: 42px;\r\n  /* centre the 42px cross on the language pill row (~33px tall) */\r\n  margin-top: -4px;\r\n  border: 1px solid rgba(22, 24, 29, 0.1);\r\n  border-radius: 12px;\r\n  background: rgba(255, 255, 255, 0.72);\r\n  color: #3a3d43;\r\n  cursor: pointer;\r\n  font: 300 24px/1 Arial, Helvetica, sans-serif;\r\n  padding: 0;\r\n  box-shadow: 0 4px 14px rgba(22, 24, 29, 0.06);\r\n}\r\n\r\n.language-pill {\r\n  display: inline-flex;\r\n  align-items: center;\r\n  width: fit-content;\r\n  max-width: 100%;\r\n  gap: 8px;\r\n  border: 1px solid rgba(22, 24, 29, 0.12);\r\n  border-radius: 14px;\r\n  background: rgba(255, 255, 255, 0.84);\r\n  padding: 8px 10px;\r\n  color: #60646c;\r\n  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.9);\r\n  font: 500 14px/1.1 system-ui, -apple-system, BlinkMacSystemFont, \"Segoe UI\", sans-serif;\r\n}\r\n\r\n.language-select {\r\n  min-width: 92px;\r\n  max-width: 150px;\r\n  border: 0;\r\n  background: transparent;\r\n  color: #191b20;\r\n  font: inherit;\r\n  padding: 0 18px 0 0;\r\n  cursor: pointer;\r\n}\r\n\r\n.sheet-content {\r\n  color: #2f2a24;\r\n  font-size: 16px;\r\n  line-height: 1.55;\r\n}\r\n\r\n.definition-card {\r\n  display: grid;\r\n  gap: 14px;\r\n  border-top: 1px solid rgba(22, 24, 29, 0.08);\r\n  padding-top: 18px;\r\n  font-size: 18px;\r\n  line-height: 1.5;\r\n}\r\n\r\n.definition-card p {\r\n  margin: 0;\r\n}\r\n\r\n.definition-line {\r\n  color: var(--ink);\r\n}\r\n\r\n.translation-line {\r\n  color: #41454d;\r\n  font-weight: 520;\r\n}\r\n\r\n.example-line {\r\n  color: #71757e;\r\n  font-style: italic;\r\n}\r\n\r\n.transport-controls {\r\n  display: flex;\r\n  align-items: center;\r\n  gap: 8px;\r\n}\r\n\r\n.play-button,\r\n.pause-button {\r\n  display: grid;\r\n  place-items: center;\r\n  width: 42px;\r\n  height: 42px;\r\n  padding: 0;\r\n  background: #ffffff;\r\n  border: 1px solid rgba(31, 41, 55, 0.14);\r\n  border-radius: 999px;\r\n  box-shadow: 0 8px 18px rgba(31, 41, 55, 0.12);\r\n  cursor: pointer;\r\n}\r\n\r\n.play-button:disabled,\r\n.pause-button:disabled {\r\n  cursor: wait;\r\n  opacity: 0.5;\r\n}\r\n\r\n.play-icon {\r\n  width: 0;\r\n  height: 0;\r\n  margin-left: 3px;\r\n  border-top: 8px solid transparent;\r\n  border-bottom: 8px solid transparent;\r\n  border-left: 12px solid #111827;\r\n}\r\n\r\n.pause-icon {\r\n  width: 12px;\r\n  height: 16px;\r\n  background: linear-gradient(90deg, #111827 0 34%, transparent 34% 66%, #111827 66% 100%);\r\n}\r\n\r\n.timeline {\r\n  height: 5px;\r\n  overflow: hidden;\r\n  background: rgba(5, 0, 122, 0.12);\r\n  border-radius: 999px;\r\n}\r\n\r\n.progress {\r\n  width: 0;\r\n  height: 100%;\r\n  background: var(--ink);\r\n}\r\n\r\n.time-label {\r\n  color: var(--muted);\r\n  font-size: 13px;\r\n  font-variant-numeric: tabular-nums;\r\n}\r\n\r\n@media (max-width: 640px) {\r\n  .admin-panel {\r\n    padding: 22px;\r\n  }\r\n\r\n  .reader-shell {\r\n    padding: 0;\r\n    place-items: stretch;\r\n  }\r\n\r\n  .reader-page {\r\n    min-height: 100vh;\r\n    padding: 28px 22px 132px;\r\n    border: 0;\r\n  }\r\n\r\n  .transcript {\r\n    max-width: 100%;\r\n    font-size: clamp(22px, 6.1vw, 30px);\r\n    line-height: 1.62;\r\n  }\r\n\r\n  .player-bar {\r\n    grid-template-columns: auto 1fr;\r\n    width: calc(100vw - 24px);\r\n    bottom: max(12px, env(safe-area-inset-bottom));\r\n    padding: 12px;\r\n    gap: 12px;\r\n  }\r\n\r\n  .word-sheet {\r\n    bottom: max(8px, env(safe-area-inset-bottom));\r\n    width: calc(100vw - 12px);\r\n    max-height: 78vh;\r\n    padding: 10px 16px 22px;\r\n    border-radius: 22px;\r\n  }\r\n\r\n  .time-label {\r\n    display: none;\r\n  }\r\n}\r\n"
  },
  "/daily.css": {
    "contentType": "text/css; charset=utf-8",
    "body": ":root {\r\n  --ink: #211d18;\r\n  --muted: #6f6a64;\r\n  --paper: #fbfaf6;\r\n  --line: rgba(31, 29, 26, 0.12);\r\n  --accent: #f7b8c8;\r\n}\r\n\r\n* {\r\n  box-sizing: border-box;\r\n}\r\n\r\nbody {\r\n  margin: 0;\r\n  min-height: 100vh;\r\n  color: var(--ink);\r\n  font-family: Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, \"Segoe UI\", sans-serif;\r\n  transition: background 700ms ease;\r\n}\r\n\r\n.daily-body[data-mood=\"browse\"] {\r\n  background: linear-gradient(135deg, #fbf6ef 0%, #f4d9e1 52%, #d9ebff 100%);\r\n}\r\n\r\n.daily-body[data-mood=\"tailor\"] {\r\n  background: linear-gradient(135deg, #f9f3df 0%, #dceee7 54%, #f1d7ff 100%);\r\n}\r\n\r\n.daily-body[data-mood=\"returns\"] {\r\n  background: linear-gradient(135deg, #fff2d6 0%, #d5f0f7 48%, #ece8ff 100%);\r\n}\r\n\r\n.daily-body[data-mood=\"shopper\"],\r\n.daily-body[data-mood=\"finish\"] {\r\n  background: linear-gradient(135deg, #f6edf5 0%, #e8f4dd 46%, #fbe7cc 100%);\r\n}\r\n\r\n.daily-shell {\r\n  min-height: 100vh;\r\n  display: grid;\r\n  place-items: center;\r\n  padding: 30px 16px;\r\n}\r\n\r\n.daily-page {\r\n  position: relative;\r\n  overflow: hidden;\r\n  width: min(760px, 100%);\r\n  min-height: min(920px, calc(100vh - 60px));\r\n  padding: clamp(28px, 6vw, 58px) clamp(24px, 6vw, 58px);\r\n  background:\r\n    linear-gradient(90deg, rgba(255, 255, 255, 0.55), transparent 18%, transparent 84%, rgba(33, 29, 24, 0.035)),\r\n    var(--paper);\r\n  border: 1px solid rgba(31, 29, 26, 0.12);\r\n  border-radius: 8px;\r\n  box-shadow: 0 28px 90px rgba(30, 32, 36, 0.18), inset 0 0 70px rgba(255, 255, 255, 0.42);\r\n}\r\n\r\n.daily-header {\r\n  padding-bottom: 28px;\r\n  border-bottom: 1px solid var(--line);\r\n}\r\n\r\n.daily-header p {\r\n  margin: 0 0 8px;\r\n  color: var(--muted);\r\n  font-size: 13px;\r\n  font-weight: 700;\r\n}\r\n\r\n.daily-header h1 {\r\n  margin: 0;\r\n  font-family: Georgia, \"Times New Roman\", serif;\r\n  font-size: clamp(36px, 7vw, 66px);\r\n  font-weight: 500;\r\n  line-height: 0.98;\r\n}\r\n\r\n.daily-story {\r\n  position: relative;\r\n  z-index: 2;\r\n  display: grid;\r\n  gap: 26px;\r\n  margin: clamp(36px, 6vw, 58px) 0 92px;\r\n}\r\n\r\n.bite-block {\r\n  opacity: 0.42;\r\n  transition: opacity 260ms ease, transform 260ms ease;\r\n}\r\n\r\n.bite-block.is-active {\r\n  opacity: 1;\r\n}\r\n\r\n.bite-block.is-complete,\r\n.bite-block.is-revealed {\r\n  opacity: 0.72;\r\n}\r\n\r\n.bite-block p {\r\n  margin: 0;\r\n  font-family: Georgia, \"Times New Roman\", serif;\r\n  font-size: clamp(28px, 5.5vw, 48px);\r\n  line-height: 1.24;\r\n}\r\n\r\n.blank {\r\n  display: inline-block;\r\n  min-width: 3.4em;\r\n  color: #151515;\r\n  border-bottom: 2px solid rgba(33, 29, 24, 0.28);\r\n  text-align: center;\r\n  animation: blankPulse 1.6s ease-in-out infinite;\r\n}\r\n\r\n.bite-block.is-complete .blank,\r\n.bite-block.is-revealed .blank {\r\n  min-width: auto;\r\n  border-bottom-color: transparent;\r\n  color: #111;\r\n  animation: answerPop 340ms ease both;\r\n}\r\n\r\n.choices {\r\n  display: flex;\r\n  flex-wrap: wrap;\r\n  gap: 10px;\r\n  margin-top: 18px;\r\n}\r\n\r\n.choices button {\r\n  border: 1px solid rgba(22, 24, 29, 0.12);\r\n  border-radius: 999px;\r\n  background: rgba(255, 255, 255, 0.78);\r\n  color: #1d1b19;\r\n  box-shadow: 0 8px 24px rgba(31, 29, 26, 0.07);\r\n  cursor: pointer;\r\n  font: 650 16px/1 system-ui, -apple-system, BlinkMacSystemFont, \"Segoe UI\", sans-serif;\r\n  padding: 12px 16px;\r\n}\r\n\r\n.choices button:disabled {\r\n  cursor: default;\r\n}\r\n\r\n.choices button.is-correct {\r\n  background: #17191d;\r\n  border-color: #17191d;\r\n  color: #fff;\r\n}\r\n\r\n.choices button.is-wrong {\r\n  opacity: 0.46;\r\n}\r\n\r\n.review-card {\r\n  border-top: 1px solid var(--line);\r\n  padding-top: 24px;\r\n}\r\n\r\n.review-card h2 {\r\n  margin: 0 0 16px;\r\n  font-family: Georgia, \"Times New Roman\", serif;\r\n  font-size: clamp(28px, 5vw, 44px);\r\n  font-weight: 500;\r\n}\r\n\r\n.review-card p {\r\n  margin: 9px 0;\r\n  color: #37322c;\r\n  font-size: 18px;\r\n}\r\n\r\n.daily-footer {\r\n  position: absolute;\r\n  left: clamp(24px, 6vw, 58px);\r\n  right: clamp(24px, 6vw, 58px);\r\n  bottom: 28px;\r\n  z-index: 4;\r\n}\r\n\r\n.daily-progress {\r\n  height: 6px;\r\n  overflow: hidden;\r\n  border-radius: 999px;\r\n  background: rgba(33, 29, 24, 0.1);\r\n}\r\n\r\n.daily-progress span {\r\n  display: block;\r\n  width: 0;\r\n  height: 100%;\r\n  background: #1d1b19;\r\n  transition: width 340ms ease;\r\n}\r\n\r\n.daily-footer p {\r\n  margin: 10px 0 0;\r\n  color: var(--muted);\r\n  font-size: 14px;\r\n}\r\n\r\n.sticker-stage {\r\n  position: absolute;\r\n  inset: 0;\r\n  pointer-events: none;\r\n  z-index: 1;\r\n}\r\n\r\n.sticker {\r\n  position: absolute;\r\n  right: clamp(12px, 5vw, 44px);\r\n  bottom: 12px;\r\n  width: clamp(98px, 20vw, 148px);\r\n  opacity: 0;\r\n  filter: drop-shadow(0 18px 18px rgba(31, 29, 26, 0.12));\r\n  animation: floatIntoPlace 900ms cubic-bezier(.2, .86, .18, 1) forwards;\r\n}\r\n\r\n.sticker-tape {\r\n  right: auto;\r\n  left: clamp(8px, 5vw, 34px);\r\n}\r\n\r\n.sticker-parcel {\r\n  right: clamp(10px, 4vw, 24px);\r\n}\r\n\r\n.sticker-bag {\r\n  right: auto;\r\n  left: clamp(18px, 8vw, 88px);\r\n}\r\n\r\n@keyframes floatIntoPlace {\r\n  0% {\r\n    opacity: 0;\r\n    transform: translate3d(0, 92px, 0) rotate(-8deg) scale(0.92);\r\n  }\r\n  70% {\r\n    opacity: 0.92;\r\n  }\r\n  100% {\r\n    opacity: 0.88;\r\n    transform: translate3d(-18px, -270px, 0) rotate(3deg) scale(1);\r\n  }\r\n}\r\n\r\n@keyframes blankPulse {\r\n  50% {\r\n    color: rgba(33, 29, 24, 0.42);\r\n  }\r\n}\r\n\r\n@keyframes answerPop {\r\n  0% {\r\n    transform: translateY(4px) scale(0.98);\r\n  }\r\n  100% {\r\n    transform: translateY(0) scale(1);\r\n  }\r\n}\r\n\r\n/* ── Finish screen ── */\r\n\r\n.finish-screen {\r\n  display: flex;\r\n  align-items: center;\r\n  justify-content: center;\r\n  min-height: calc(100vh - 200px);\r\n}\r\n\r\n.finish-inner {\r\n  text-align: center;\r\n  max-width: 480px;\r\n}\r\n\r\n.finish-streak {\r\n  margin-bottom: 40px;\r\n}\r\n\r\n.streak-ring {\r\n  display: inline-flex;\r\n  flex-direction: column;\r\n  align-items: center;\r\n  justify-content: center;\r\n  width: 140px;\r\n  height: 140px;\r\n  border-radius: 50%;\r\n  border: 2.5px solid rgba(33, 29, 24, 0.18);\r\n}\r\n\r\n.streak-number {\r\n  font-family: Georgia, \"Times New Roman\", serif;\r\n  font-size: 56px;\r\n  font-weight: 500;\r\n  line-height: 1;\r\n  color: var(--ink);\r\n}\r\n\r\n.streak-label {\r\n  font-size: 13px;\r\n  font-weight: 600;\r\n  text-transform: uppercase;\r\n  letter-spacing: 0.08em;\r\n  color: var(--muted);\r\n  margin-top: 2px;\r\n}\r\n\r\n.finish-text {\r\n  margin-bottom: 36px;\r\n}\r\n\r\n.finish-intro {\r\n  margin: 0 0 16px;\r\n  font-family: Georgia, \"Times New Roman\", serif;\r\n  font-size: clamp(24px, 5vw, 32px);\r\n  line-height: 1.3;\r\n  color: var(--ink);\r\n}\r\n\r\n.finish-cta {\r\n  margin: 0;\r\n  font-size: 18px;\r\n  color: var(--muted);\r\n  line-height: 1.5;\r\n}\r\n\r\n.finish-form {\r\n  display: flex;\r\n  gap: 0;\r\n  max-width: 420px;\r\n  margin: 0 auto;\r\n}\r\n\r\n.finish-form input {\r\n  flex: 1;\r\n  padding: 16px 18px;\r\n  border: 1px solid rgba(33, 29, 24, 0.15);\r\n  border-right: 0;\r\n  border-radius: 8px 0 0 8px;\r\n  font: inherit;\r\n  font-size: 16px;\r\n  background: rgba(255, 255, 255, 0.7);\r\n  color: var(--ink);\r\n  outline: none;\r\n}\r\n\r\n.finish-form input:focus {\r\n  border-color: rgba(33, 29, 24, 0.35);\r\n}\r\n\r\n.finish-form button {\r\n  padding: 16px 24px;\r\n  border: 0;\r\n  border-radius: 0 8px 8px 0;\r\n  background: var(--ink);\r\n  color: #fff;\r\n  font: inherit;\r\n  font-size: 16px;\r\n  font-weight: 600;\r\n  cursor: pointer;\r\n  white-space: nowrap;\r\n  transition: background 200ms ease;\r\n}\r\n\r\n.finish-form button:hover {\r\n  background: #2d2922;\r\n}\r\n\r\n.finish-form button:disabled {\r\n  opacity: 0.6;\r\n  cursor: default;\r\n}\r\n\r\n.finish-form button.is-done {\r\n  background: #1a7a4a;\r\n}\r\n\r\n.finish-status {\r\n  margin: 14px 0 0;\r\n  font-size: 14px;\r\n  color: var(--muted);\r\n  min-height: 20px;\r\n}\r\n\r\n@media (max-width: 640px) {\r\n  .daily-shell {\r\n    padding: 0;\r\n    place-items: stretch;\r\n  }\r\n\r\n  .daily-page {\r\n    min-height: 100vh;\r\n    border: 0;\r\n    border-radius: 0;\r\n    padding: 28px 22px 118px;\r\n  }\r\n\r\n  .daily-story {\r\n    margin-top: 36px;\r\n  }\r\n\r\n  .choices button {\r\n    padding: 11px 14px;\r\n  }\r\n\r\n  .sticker {\r\n    width: 96px;\r\n  }\r\n\r\n  .finish-form {\r\n    flex-direction: column;\r\n    gap: 10px;\r\n  }\r\n\r\n  .finish-form input {\r\n    border-right: 1px solid rgba(33, 29, 24, 0.15);\r\n    border-radius: 8px;\r\n  }\r\n\r\n  .finish-form button {\r\n    border-radius: 8px;\r\n  }\r\n\r\n  .streak-ring {\r\n    width: 120px;\r\n    height: 120px;\r\n  }\r\n\r\n  .streak-number {\r\n    font-size: 44px;\r\n  }\r\n}\r\n"
  },
  "/study.css": {
    "contentType": "text/css; charset=utf-8",
    "body": ":root {\r\n  --ink: #171819;\r\n  --muted: #6f737a;\r\n  --surface: rgba(252, 252, 250, 0.94);\r\n  --line: rgba(23, 24, 25, 0.12);\r\n  --wash-a: #f3f4f0;\r\n  --wash-b: #e8eef7;\r\n  --wash-c: #f7efe8;\r\n}\r\n\r\n* {\r\n  box-sizing: border-box;\r\n}\r\n\r\nbody {\r\n  position: relative;\r\n  margin: 0;\r\n  min-height: 100vh;\r\n  overflow-x: hidden;\r\n  color: var(--ink);\r\n  font-family: Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, \"Segoe UI\", sans-serif;\r\n  background: linear-gradient(135deg, var(--wash-a), var(--wash-b) 54%, var(--wash-c));\r\n  transition: background 1200ms ease;\r\n}\r\n\r\nbody::before {\r\n  content: \"\";\r\n  position: fixed;\r\n  inset: -18%;\r\n  z-index: 0;\r\n  pointer-events: none;\r\n  background:\r\n    radial-gradient(circle at 18% 32%, color-mix(in srgb, var(--wash-c) 72%, transparent), transparent 34%),\r\n    radial-gradient(circle at 82% 24%, color-mix(in srgb, var(--wash-b) 78%, transparent), transparent 36%),\r\n    radial-gradient(circle at 55% 88%, color-mix(in srgb, var(--wash-a) 76%, transparent), transparent 40%);\r\n  filter: blur(10px);\r\n  opacity: 0.86;\r\n  transform: translate3d(0, 0, 0);\r\n  animation: moodDrift 18s ease-in-out infinite alternate;\r\n}\r\n\r\n.study-body[data-mood=\"calm\"] {\r\n  --wash-a: #f3f4f0;\r\n  --wash-b: #e8eef7;\r\n  --wash-c: #f7efe8;\r\n}\r\n\r\n.study-body[data-mood=\"warm\"] {\r\n  --wash-a: #f7efe7;\r\n  --wash-b: #f0e9f8;\r\n  --wash-c: #e7f3ee;\r\n}\r\n\r\n.study-body[data-mood=\"bright\"] {\r\n  --wash-a: #f4f0ff;\r\n  --wash-b: #eaf5f2;\r\n  --wash-c: #fff0d8;\r\n}\r\n\r\n.study-body[data-mood=\"complete\"] {\r\n  --wash-a: #edf8f0;\r\n  --wash-b: #f7f1df;\r\n  --wash-c: #ecf0ff;\r\n}\r\n\r\n.study-shell {\r\n  position: relative;\r\n  z-index: 1;\r\n  min-height: 100vh;\r\n  padding: 18px 18px 28px;\r\n}\r\n\r\n.study-app {\r\n  min-height: calc(100vh - 46px);\r\n  display: grid;\r\n  grid-template-rows: auto auto 1fr;\r\n  width: min(1120px, 100%);\r\n  margin: 0 auto;\r\n}\r\n\r\n.study-top {\r\n  min-height: 14px;\r\n}\r\n\r\n.completed-rail {\r\n  min-height: 46px;\r\n  display: flex;\r\n  align-items: center;\r\n  justify-content: center;\r\n  gap: 10px;\r\n  margin: 0 auto 12px;\r\n}\r\n\r\n.rail-slot {\r\n  width: clamp(62px, 12vw, 98px);\r\n  height: 34px;\r\n  display: grid;\r\n  place-items: center;\r\n  overflow: hidden;\r\n  border: 1px solid rgba(23, 24, 25, 0.1);\r\n  border-radius: 10px;\r\n  background: rgba(255, 255, 255, 0.36);\r\n  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.6);\r\n  color: transparent;\r\n}\r\n\r\n.rail-slot.is-filled {\r\n  display: grid;\r\n  place-items: center;\r\n  background: rgba(255, 255, 255, 0.76);\r\n  color: #34363a;\r\n  box-shadow: 0 8px 20px rgba(23, 24, 25, 0.08);\r\n  font: 650 13px/1 system-ui, -apple-system, BlinkMacSystemFont, \"Segoe UI\", sans-serif;\r\n  padding: 0 10px;\r\n  text-overflow: ellipsis;\r\n  white-space: nowrap;\r\n  animation: railArrive 360ms ease both;\r\n}\r\n\r\n.rail-word {\r\n  display: block;\r\n  max-width: 100%;\r\n  overflow: hidden;\r\n  text-align: center;\r\n  text-overflow: ellipsis;\r\n}\r\n\r\n.deck-stage {\r\n  position: relative;\r\n  min-height: 0;\r\n  display: grid;\r\n  place-items: center;\r\n}\r\n\r\n.study-card {\r\n  position: relative;\r\n  z-index: 2;\r\n  width: min(980px, 100%);\r\n  min-height: min(680px, calc(100vh - 132px));\r\n  display: grid;\r\n  grid-template-rows: 1fr auto auto;\r\n  align-items: center;\r\n  padding: clamp(20px, 4vw, 44px);\r\n  border: 0;\r\n  background: transparent;\r\n  box-shadow: none;\r\n  backdrop-filter: none;\r\n  opacity: 1;\r\n  transition: opacity 280ms ease;\r\n}\r\n\r\n.study-card.is-entering {\r\n  opacity: 0;\r\n}\r\n\r\n.study-card.is-handover .choice-row,\r\n.study-card.is-handover .icon-row,\r\n.study-card.is-handover .meaning-panel {\r\n  opacity: 0;\r\n  pointer-events: none;\r\n  transition: opacity 120ms ease;\r\n}\r\n\r\n.sentence-wrap {\r\n  position: relative;\r\n  width: min(860px, 100%);\r\n  margin: 0 auto;\r\n}\r\n\r\n.icon-row {\r\n  position: absolute;\r\n  top: -42px;\r\n  right: 0;\r\n  display: flex;\r\n  justify-content: flex-end;\r\n  gap: 8px;\r\n  min-height: 30px;\r\n  z-index: 3;\r\n  opacity: 1;\r\n  animation: controlsFade 260ms ease both;\r\n}\r\n\r\n.icon-row[hidden] {\r\n  visibility: hidden;\r\n  display: flex;\r\n}\r\n\r\n.icon-row.is-muted-visible {\r\n  visibility: visible;\r\n}\r\n\r\n.icon-row.is-muted-visible [data-action=\"replay\"],\r\n.icon-row.is-muted-visible [data-action=\"meaning\"] {\r\n  display: none;\r\n}\r\n\r\n.icon-row button {\r\n  display: grid;\r\n  place-items: center;\r\n  width: 40px;\r\n  height: 40px;\r\n  border: 0;\r\n  border-radius: 999px;\r\n  background: transparent;\r\n  color: rgba(23, 24, 25, 0.58);\r\n  box-shadow: 0 6px 18px rgba(23, 24, 25, 0.06);\r\n  cursor: pointer;\r\n  transition: color 160ms ease, opacity 160ms ease, transform 160ms ease;\r\n}\r\n\r\n.icon-row button:hover {\r\n  color: rgba(23, 24, 25, 0.94);\r\n  transform: translateY(-1px);\r\n}\r\n\r\n.icon-row svg {\r\n  width: 19px;\r\n  height: 19px;\r\n  stroke-width: 1.85;\r\n}\r\n\r\n.icon-row button.is-muted {\r\n  color: rgba(23, 24, 25, 0.94);\r\n}\r\n\r\n.sentence {\r\n  max-width: 100%;\r\n  min-height: 0;\r\n  margin: 0 auto;\r\n  font-family: Georgia, \"Times New Roman\", serif;\r\n  font-size: clamp(30px, 5.2vw, 58px);\r\n  line-height: 1.22;\r\n  text-align: center;\r\n}\r\n\r\n.sentence.is-travelling {\r\n  animation: sentenceResolve 360ms cubic-bezier(.2,.72,.12,1) both;\r\n}\r\n\r\n.sentence.is-wrong {\r\n  animation: answerNudge 230ms ease both;\r\n}\r\n\r\n.sentence-word,\r\n.gap {\r\n  color: rgba(23, 24, 25, 0.32);\r\n  transition: color 180ms ease, background 220ms ease, transform 220ms ease, opacity 220ms ease;\r\n}\r\n\r\n.sentence-word[data-role=\"helper\"] {\r\n  color: transparent;\r\n  background:\r\n    radial-gradient(ellipse 150% 88% at 58% 56%, rgba(142, 111, 184, 0.48), rgba(116, 99, 145, 0.4) 56%, rgba(88, 84, 102, 0.34) 100%);\r\n  -webkit-background-clip: text;\r\n  background-clip: text;\r\n  text-shadow: none;\r\n}\r\n\r\n.study-card.is-answered .sentence-word[data-role=\"helper\"],\r\n.study-card.is-answered .sentence-word[data-role=\"helper\"].has-spoken,\r\n.study-card.is-answered .sentence-word[data-role=\"helper\"].is-speaking {\r\n  background:\r\n    radial-gradient(ellipse 150% 88% at 58% 56%, rgba(142, 111, 184, 0.48), rgba(116, 99, 145, 0.4) 56%, rgba(88, 84, 102, 0.34) 100%);\r\n  -webkit-background-clip: text;\r\n  background-clip: text;\r\n  text-shadow: none;\r\n}\r\n\r\n.study-card.is-answered .sentence-word[data-role=\"helper\"].has-spoken,\r\n.study-card.is-answered .sentence-word[data-role=\"helper\"].is-speaking {\r\n  color: transparent;\r\n  background:\r\n    radial-gradient(ellipse 145% 86% at 56% 54%, rgba(165, 112, 200, 0.98), rgba(126, 82, 168, 0.94) 54%, rgba(79, 61, 98, 0.9) 100%);\r\n  -webkit-background-clip: text;\r\n  background-clip: text;\r\n  text-shadow: 0 8px 22px rgba(101, 63, 150, 0.09);\r\n}\r\n\r\n.study-card.is-answered .gap[data-role=\"target\"] {\r\n  color: transparent;\r\n  background:\r\n    radial-gradient(ellipse 150% 88% at 58% 56%, rgba(142, 111, 184, 0.48), rgba(116, 99, 145, 0.4) 56%, rgba(88, 84, 102, 0.34) 100%);\r\n  -webkit-background-clip: text;\r\n  background-clip: text;\r\n  text-shadow: none;\r\n}\r\n\r\n.study-card.is-answered .gap[data-role=\"target\"].has-spoken,\r\n.study-card.is-answered .gap[data-role=\"target\"].is-speaking {\r\n  color: transparent;\r\n  background:\r\n    radial-gradient(ellipse 145% 86% at 56% 54%, rgba(165, 112, 200, 0.98), rgba(126, 82, 168, 0.94) 54%, rgba(79, 61, 98, 0.9) 100%);\r\n  -webkit-background-clip: text;\r\n  background-clip: text;\r\n  text-shadow: 0 8px 22px rgba(101, 63, 150, 0.1);\r\n}\r\n\r\n.sentence-word.has-spoken,\r\n.gap.has-spoken,\r\n.sentence-word.is-speaking,\r\n.gap.is-speaking {\r\n  color: rgba(23, 24, 25, 0.78);\r\n}\r\n\r\n.sentence-word.is-speaking,\r\n.gap.is-speaking {\r\n  text-shadow: 0 8px 22px rgba(23, 24, 25, 0.12);\r\n}\r\n\r\n.gap {\r\n  display: inline-block;\r\n  min-width: 2.65em;\r\n  height: 0.96em;\r\n  border: 0;\r\n  border-radius: 0.08em;\r\n  background:\r\n    linear-gradient(to top, rgba(23, 24, 25, 0.16) 0 0.08em, transparent 0.08em),\r\n    linear-gradient(to right, transparent, rgba(255, 255, 255, 0.42), transparent);\r\n  box-shadow: none;\r\n  text-align: center;\r\n  vertical-align: -0.02em;\r\n}\r\n\r\n.gap.is-filled {\r\n  min-width: auto;\r\n  height: auto;\r\n  border-color: transparent;\r\n  background: transparent;\r\n  box-shadow: none;\r\n  color: rgba(23, 24, 25, 0.96);\r\n  animation: fillPop 340ms ease both;\r\n}\r\n\r\n.choice-row {\r\n  display: flex;\r\n  flex-wrap: wrap;\r\n  justify-content: center;\r\n  gap: 10px;\r\n  min-height: 48px;\r\n  margin-top: clamp(30px, 6vh, 64px);\r\n  align-self: start;\r\n}\r\n\r\n.choice-row button,\r\n.restart-button {\r\n  border: 0;\r\n  border-radius: 0;\r\n  background: transparent;\r\n  color: #1f2226;\r\n  box-shadow: none;\r\n  cursor: pointer;\r\n  font: 600 clamp(18px, 2vw, 23px)/1.1 Georgia, \"Times New Roman\", serif;\r\n  padding: 8px 10px;\r\n  text-decoration: underline;\r\n  text-decoration-color: rgba(23, 24, 25, 0.18);\r\n  text-decoration-thickness: 1px;\r\n  text-underline-offset: 0.28em;\r\n  transition: color 160ms ease, opacity 160ms ease, text-decoration-color 160ms ease;\r\n}\r\n\r\n.choice-row button:disabled {\r\n  cursor: default;\r\n}\r\n\r\n.choice-row button.is-correct {\r\n  color: #171819;\r\n  text-decoration-color: transparent;\r\n}\r\n\r\n.choice-row button.is-wrong {\r\n  opacity: 0.44;\r\n  text-decoration-color: rgba(23, 24, 25, 0.06);\r\n}\r\n\r\n.meaning-panel[hidden] {\r\n  display: none;\r\n}\r\n\r\n.next-button {\r\n  min-width: 120px;\r\n  font-family: Georgia, \"Times New Roman\", serif !important;\r\n  font-weight: 600 !important;\r\n  border: 0 !important;\r\n  border-radius: 0 !important;\r\n  background: transparent !important;\r\n  color: #1f2226 !important;\r\n  text-decoration: underline !important;\r\n  text-decoration-color: rgba(23, 24, 25, 0.18) !important;\r\n  text-decoration-thickness: 1px !important;\r\n  text-underline-offset: 0.28em !important;\r\n  box-shadow: none !important;\r\n  backdrop-filter: none;\r\n}\r\n\r\n.meaning-panel {\r\n  position: fixed;\r\n  left: 50%;\r\n  bottom: max(10px, env(safe-area-inset-bottom));\r\n  z-index: 30;\r\n  display: grid;\r\n  gap: 18px;\r\n  width: min(760px, calc(100vw - 20px));\r\n  max-height: min(72vh, 540px);\r\n  overflow: auto;\r\n  border: 1px solid rgba(29, 31, 36, 0.12);\r\n  border-radius: 24px;\r\n  background: rgba(250, 250, 249, 0.96);\r\n  padding: 14px 26px 26px;\r\n  color: #43464d;\r\n  font-size: 17px;\r\n  line-height: 1.45;\r\n  box-shadow: 0 24px 80px rgba(22, 24, 29, 0.18);\r\n  backdrop-filter: blur(20px) saturate(1.04);\r\n  transform: translateX(-50%);\r\n  animation: sheetIn 220ms ease both;\r\n}\r\n\r\n.meaning-panel p {\r\n  margin: 0;\r\n}\r\n\r\n.meaning-panel-handle {\r\n  width: 44px;\r\n  height: 4px;\r\n  margin: 2px auto 0;\r\n  border-radius: 999px;\r\n  background: rgba(22, 24, 29, 0.14);\r\n}\r\n\r\n.meaning-panel-top {\r\n  display: flex;\r\n  align-items: center;\r\n  justify-content: flex-start;\r\n  gap: 14px;\r\n}\r\n\r\n.language-pill {\r\n  display: inline-flex;\r\n  align-items: center;\r\n  width: fit-content;\r\n  max-width: 100%;\r\n  gap: 8px;\r\n  border: 1px solid rgba(22, 24, 29, 0.12);\r\n  border-radius: 14px;\r\n  background: rgba(255, 255, 255, 0.84);\r\n  padding: 8px 10px;\r\n  color: #60646c;\r\n  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.9);\r\n  font: 500 14px/1.1 system-ui, -apple-system, BlinkMacSystemFont, \"Segoe UI\", sans-serif;\r\n}\r\n\r\n.language-select {\r\n  min-width: 92px;\r\n  max-width: 150px;\r\n  border: 0;\r\n  background: transparent;\r\n  color: #191b20;\r\n  font: inherit;\r\n  padding: 0 18px 0 0;\r\n  cursor: pointer;\r\n}\r\n\r\n.sheet-close {\r\n  position: absolute;\r\n  top: 46px;\r\n  right: 18px;\r\n  display: grid;\r\n  place-items: center;\r\n  flex: 0 0 auto;\r\n  width: 42px;\r\n  height: 42px;\r\n  border: 1px solid rgba(22, 24, 29, 0.1);\r\n  border-radius: 12px;\r\n  background: rgba(255, 255, 255, 0.72);\r\n  color: #3a3d43;\r\n  cursor: pointer;\r\n  font: 300 24px/1 Arial, Helvetica, sans-serif;\r\n  padding: 0;\r\n  box-shadow: 0 4px 14px rgba(22, 24, 29, 0.06);\r\n}\r\n\r\n.sheet-close:hover {\r\n  color: rgba(23, 24, 25, 0.94);\r\n}\r\n\r\n.study-help-content {\r\n  display: grid;\r\n  gap: 14px;\r\n  font-size: 18px;\r\n  line-height: 1.5;\r\n}\r\n\r\n.study-explanation {\r\n  color: rgba(23, 24, 25, 0.86);\r\n  max-width: calc(100% - 72px);\r\n  padding-top: 8px;\r\n}\r\n\r\n.study-explanation strong {\r\n  color: transparent;\r\n  background:\r\n    radial-gradient(ellipse 145% 86% at 56% 54%, rgba(175, 124, 214, 0.98), rgba(138, 91, 181, 0.94) 54%, rgba(88, 65, 110, 0.9) 100%);\r\n  -webkit-background-clip: text;\r\n  background-clip: text;\r\n  font-weight: 650;\r\n}\r\n\r\n.study-translation-content {\r\n  border-top: 1px solid rgba(22, 24, 29, 0.08);\r\n  padding-top: 2px;\r\n}\r\n\r\n.sentence-translation {\r\n  color: rgba(23, 24, 25, 0.68);\r\n  font-weight: 520;\r\n}\r\n\r\n.complete-card h2 {\r\n  margin: 0;\r\n  font-family: Georgia, \"Times New Roman\", serif;\r\n  font-size: clamp(38px, 7vw, 64px);\r\n  font-weight: 500;\r\n  line-height: 1;\r\n  text-align: center;\r\n}\r\n\r\n.complete-card p {\r\n  max-width: 520px;\r\n  margin: 0;\r\n  color: #4a4d52;\r\n  font-size: 20px;\r\n  line-height: 1.5;\r\n  text-align: center;\r\n}\r\n\r\n.restart-button {\r\n  margin-top: 22px;\r\n}\r\n\r\n.complete-card {\r\n  width: min(720px, 100%);\r\n  min-height: min(620px, calc(100vh - 132px));\r\n  grid-template-rows: auto auto auto;\r\n  align-content: center;\r\n  justify-items: center;\r\n  gap: clamp(18px, 4vh, 34px);\r\n  margin: 0 auto;\r\n  padding-top: clamp(36px, 8vh, 90px);\r\n  padding-bottom: clamp(36px, 8vh, 90px);\r\n  text-align: center;\r\n}\r\n\r\n.complete-card .restart-button {\r\n  margin-top: clamp(8px, 2vh, 20px);\r\n}\r\n\r\n@keyframes fillPop {\r\n  0% {\r\n    opacity: 0.18;\r\n    transform: scale(0.96);\r\n    filter: blur(2px);\r\n  }\r\n  58% {\r\n    opacity: 1;\r\n    transform: scale(1.028);\r\n    filter: blur(0);\r\n  }\r\n  100% {\r\n    opacity: 1;\r\n    transform: scale(1);\r\n    filter: blur(0);\r\n  }\r\n}\r\n\r\n@keyframes answerNudge {\r\n  0% {\r\n    transform: translateX(0);\r\n  }\r\n  24% {\r\n    transform: translateX(-8px);\r\n  }\r\n  48% {\r\n    transform: translateX(7px);\r\n  }\r\n  72% {\r\n    transform: translateX(-3px);\r\n  }\r\n  100% {\r\n    transform: translateX(0);\r\n  }\r\n}\r\n\r\n@keyframes railArrive {\r\n  0% {\r\n    opacity: 0;\r\n    transform: scale(0.86);\r\n  }\r\n  64% {\r\n    opacity: 1;\r\n    transform: scale(1.055);\r\n  }\r\n  100% {\r\n    opacity: 1;\r\n    transform: scale(1);\r\n  }\r\n}\r\n\r\n@keyframes sentenceResolve {\r\n  0% {\r\n    opacity: 1;\r\n    transform: translateY(0) scale(1);\r\n    filter: blur(0);\r\n  }\r\n  100% {\r\n    opacity: 0;\r\n    transform: translateY(-28px) scale(0.985);\r\n    filter: blur(0.2px);\r\n  }\r\n}\r\n\r\n@keyframes controlsFade {\r\n  0% {\r\n    opacity: 0;\r\n    transform: translateY(2px);\r\n  }\r\n  100% {\r\n    opacity: 1;\r\n    transform: translateY(0);\r\n  }\r\n}\r\n\r\n@keyframes moodDrift {\r\n  0% {\r\n    transform: translate3d(-1.2%, -0.8%, 0) scale(1.02) rotate(-0.6deg);\r\n  }\r\n  50% {\r\n    transform: translate3d(1.1%, 0.9%, 0) scale(1.04) rotate(0.4deg);\r\n  }\r\n  100% {\r\n    transform: translate3d(-0.4%, 1.2%, 0) scale(1.03) rotate(-0.2deg);\r\n  }\r\n}\r\n\r\n@keyframes sheetIn {\r\n  0% {\r\n    opacity: 0;\r\n    transform: translate(-50%, 18px);\r\n  }\r\n  100% {\r\n    opacity: 1;\r\n    transform: translate(-50%, 0);\r\n  }\r\n}\r\n\r\n@media (max-width: 640px) {\r\n  body {\r\n    height: 100vh;\r\n    height: 100dvh;\r\n    overflow: hidden;\r\n  }\r\n\r\n  .study-shell {\r\n    height: 100vh;\r\n    height: 100dvh;\r\n    min-height: 0;\r\n    padding: max(18px, env(safe-area-inset-top)) 12px max(20px, env(safe-area-inset-bottom));\r\n    overflow: hidden;\r\n  }\r\n\r\n  .study-app {\r\n    width: 100%;\r\n    height: 100%;\r\n    min-height: 0;\r\n    grid-template-rows: 0 auto minmax(0, 1fr);\r\n  }\r\n\r\n  .study-top {\r\n    min-height: 0;\r\n  }\r\n\r\n  .completed-rail {\r\n    width: min(356px, 100%);\r\n    min-height: 40px;\r\n    margin-bottom: 8px;\r\n    gap: 7px;\r\n  }\r\n\r\n  .deck-stage {\r\n    min-height: 0;\r\n    place-items: stretch;\r\n  }\r\n\r\n  .study-card {\r\n    width: 100%;\r\n    min-height: 0;\r\n    height: 100%;\r\n    grid-template-rows: minmax(0, 1fr) auto auto;\r\n    padding: 16px 4px 12px;\r\n  }\r\n\r\n  .study-body.is-complete .study-card {\r\n    padding: 22px 10px 24px;\r\n  }\r\n\r\n  .study-body.is-complete .complete-card {\r\n    min-height: 100%;\r\n    gap: 18px;\r\n  }\r\n\r\n  .complete-card h2 {\r\n    font-size: clamp(42px, 14vw, 62px);\r\n  }\r\n\r\n  .complete-card p {\r\n    font-size: 17px;\r\n    line-height: 1.5;\r\n  }\r\n\r\n  .sentence {\r\n    min-height: 0;\r\n    font-size: clamp(25px, 7.4vw, 37px);\r\n    line-height: 1.18;\r\n  }\r\n\r\n  .sentence-wrap {\r\n    width: calc(100% - 34px);\r\n  }\r\n\r\n  .icon-row {\r\n    top: -48px;\r\n    right: -4px;\r\n    gap: 2px;\r\n  }\r\n\r\n  .icon-row button {\r\n    width: 44px;\r\n    height: 44px;\r\n    box-shadow: 0 5px 14px rgba(23, 24, 25, 0.045);\r\n  }\r\n\r\n  .icon-row svg {\r\n    width: 20px;\r\n    height: 20px;\r\n  }\r\n\r\n  .rail-slot {\r\n    flex: 1;\r\n    min-width: 0;\r\n    height: 32px;\r\n  }\r\n\r\n  .rail-slot.is-filled {\r\n    padding: 0 7px;\r\n    font-size: 12px;\r\n  }\r\n\r\n  .choice-row {\r\n    min-height: 40px;\r\n    margin-top: clamp(16px, 4.2vh, 34px);\r\n    gap: 6px 12px;\r\n    padding-bottom: 2px;\r\n  }\r\n\r\n  .choice-row button,\r\n  .restart-button {\r\n    font-size: clamp(17px, 5vw, 21px);\r\n    padding: 6px 8px;\r\n  }\r\n\r\n  .next-button {\r\n    min-width: 112px;\r\n    padding: 6px 8px !important;\r\n    font-size: clamp(17px, 5vw, 21px) !important;\r\n  }\r\n\r\n  .meaning-panel {\r\n    max-height: min(48vh, 360px);\r\n    overflow: auto;\r\n    font-size: 16px;\r\n    padding: 14px 20px 22px;\r\n    border-radius: 22px;\r\n  }\r\n\r\n  .sheet-close {\r\n    top: 44px;\r\n    right: 12px;\r\n    width: 40px;\r\n    height: 40px;\r\n  }\r\n\r\n  .study-explanation {\r\n    max-width: calc(100% - 54px);\r\n  }\r\n}\r\n"
  },
  "/upload.js": {
    "contentType": "text/javascript; charset=utf-8",
    "body": "const form = document.querySelector(\"#create-form\");\nconst button = document.querySelector(\"#submit-button\");\nconst previewButton = document.querySelector(\"#preview-button\");\nconst status = document.querySelector(\"#form-status\");\nconst previewPanel = document.querySelector(\"#preview-panel\");\nconst resultPanel = document.querySelector(\"#result-panel\");\nconst voiceSelect = document.querySelector(\"#voice\");\n\nloadVoices();\n\nasync function loadVoices() {\n  try {\n    const res = await fetch(\"/api/voices\", { credentials: \"same-origin\" });\n    if (!res.ok) return;\n    const data = await res.json();\n    voiceSelect.innerHTML = (data.voices || [])\n      .map((v) => `<option value=\"${escapeHtml(v.id)}\">${escapeHtml(v.label)} &middot; ${escapeHtml(v.detail)}</option>`)\n      .join(\"\");\n    if (data.default) voiceSelect.value = data.default;\n  } catch {\n    // leave the selector empty; generate falls back to the default voice\n  }\n}\n\nform.addEventListener(\"submit\", async (event) => {\n  event.preventDefault();\n\n  const payload = {\n    title: document.querySelector(\"#title\").value.trim(),\n    subline: document.querySelector(\"#subline\").value.trim(),\n    voice: voiceSelect.value,\n    text: document.querySelector(\"#text\").value\n  };\n\n  if (!payload.title) {\n    status.textContent = \"A title is required.\";\n    return;\n  }\n\n  button.disabled = true;\n  button.textContent = \"Generating...\";\n  status.textContent = \"Calling ElevenLabs and creating the reading page.\";\n  resultPanel.hidden = true;\n\n  try {\n    const response = await fetch(\"/api/generate\", {\n      method: \"POST\",\n      headers: { \"content-type\": \"application/json\" },\n      body: JSON.stringify(payload)\n    });\n    const data = await readResponse(response);\n\n    if (!response.ok) {\n      renderResult({ error: data.error, qa: data.qa });\n      throw new Error(data.error || \"Something went wrong.\");\n    }\n\n    status.textContent = \"\";\n    renderResult(data);\n  } catch (error) {\n    status.textContent = error.message;\n  } finally {\n    button.disabled = false;\n    button.textContent = \"Generate page\";\n  }\n});\n\npreviewButton.addEventListener(\"click\", async () => {\n  previewPanel.hidden = false;\n  previewPanel.innerHTML = \"<p>Checking the text...</p>\";\n\n  try {\n    const response = await fetch(\"/api/prepare\", {\n      method: \"POST\",\n      headers: { \"content-type\": \"application/json\" },\n      body: JSON.stringify({ text: document.querySelector(\"#text\").value })\n    });\n    const data = await readResponse(response);\n\n    if (!response.ok) {\n      throw new Error(data.error || \"Preview failed.\");\n    }\n\n    renderPreview(data);\n  } catch (error) {\n    previewPanel.innerHTML = `<p class=\"qa-warn\">${escapeHtml(error.message)}</p>`;\n  }\n});\n\nfunction renderPreview(data) {\n  const blocks = data.blocks.length\n    ? data.blocks.map((block) => `\n        <div class=\"qa-block ${block.type === \"heading\" ? \"is-heading\" : \"\"}\">${escapeHtml(block.text)}</div>\n      `).join(\"\")\n    : \"<p>Nothing readable was found in the text.</p>\";\n\n  const notes = data.notes.length\n    ? `<ul class=\"qa-list\">${data.notes.map((note) => `<li>${escapeHtml(note)}</li>`).join(\"\")}</ul>`\n    : \"<p class=\\\"qa-quiet\\\">No changes needed &mdash; the voice reads the text as written.</p>\";\n\n  const warnings = data.warnings.length\n    ? `<ul class=\"qa-list qa-warn\">${data.warnings.map((warning) => `<li>${escapeHtml(warning)}</li>`).join(\"\")}</ul>`\n    : \"\";\n\n  previewPanel.innerHTML = `\n    <h2>Preview</h2>\n    <p class=\"admin-label\">The page will show</p>\n    ${blocks}\n    <p class=\"admin-label\">The voice will read</p>\n    <div class=\"qa-block qa-speech\">${escapeHtml(data.speechText)}</div>\n    <p class=\"admin-label\">Changes made for the voice</p>\n    ${notes}\n    ${warnings}\n  `;\n}\n\nfunction renderResult(data) {\n  const qa = data.qa || {};\n  resultPanel.hidden = false;\n\n  const warnings = (qa.warnings || []).length\n    ? `<ul class=\"qa-list qa-warn\">${qa.warnings.map((warning) => `<li>${escapeHtml(warning)}</li>`).join(\"\")}</ul>`\n    : \"\";\n\n  if (data.error) {\n    resultPanel.innerHTML = `\n      <h2 class=\"qa-warn\">No page was created</h2>\n      <p>${escapeHtml(data.error)}</p>\n      ${warnings}\n    `;\n    return;\n  }\n\n  resultPanel.innerHTML = `\n    <h2>Page ready</h2>\n    <p><a href=\"${escapeHtml(data.url)}\" target=\"_blank\" rel=\"noopener\">${escapeHtml(data.url)}</a></p>\n    <p class=\"admin-label\">Quality check</p>\n    <ul class=\"qa-list\">\n      <li>Voice: ${escapeHtml(qa.voice || \"unknown\")}${qa.model ? ` (${escapeHtml(qa.model)})` : \"\"}</li>\n      <li>Timings mapped for ${escapeHtml(String(qa.timedTokens))} of ${escapeHtml(String(qa.totalTokens))} words (${escapeHtml(qa.strategy || \"exact\")} match)</li>\n      <li>Timings in order: ${qa.monotonic ? \"yes\" : \"no &mdash; check the page\"}</li>\n    </ul>\n    ${warnings}\n  `;\n}\n\nasync function readResponse(response) {\n  const text = await response.text();\n\n  try {\n    return JSON.parse(text);\n  } catch {\n    return {\n      error: text.replace(/<[^>]*>/g, \" \").replace(/\\s+/g, \" \").trim() || \"The server returned an unreadable response.\"\n    };\n  }\n}\n\nfunction escapeHtml(value) {\n  return String(value ?? \"\").replace(/[&<>\"']/g, (char) => ({\n    \"&\": \"&amp;\",\n    \"<\": \"&lt;\",\n    \">\": \"&gt;\",\n    '\"': \"&quot;\",\n    \"'\": \"&#039;\"\n  })[char]);\n}\n"
  },
  "/play.js": {
    "contentType": "text/javascript; charset=utf-8",
    "body": "const params = new URLSearchParams(window.location.search);\r\nconst pageId = params.get(\"id\");\r\nconst fresh = params.get(\"fresh\");\r\n\r\nconst title = document.querySelector(\"#page-title\");\r\nconst sublineEl = document.querySelector(\"#page-subline\");\r\nconst transcript = document.querySelector(\"#transcript\");\r\nconst resumeBar = document.querySelector(\"#resume-bar\");\r\nconst audio = document.querySelector(\"#audio\");\r\nconst playButton = document.querySelector(\"#play-button\");\r\nconst pauseButton = document.querySelector(\"#pause-button\");\r\nconst progress = document.querySelector(\"#progress\");\r\nconst timeLabel = document.querySelector(\"#time-label\");\r\nconst marginaliaLayer = document.querySelector(\"#marginalia-layer\");\r\nconst wordSheet = document.querySelector(\"#word-sheet\");\r\nconst sheetWord = document.querySelector(\"#sheet-word\");\r\nconst sheetContent = document.querySelector(\"#sheet-content\");\r\nconst sheetClose = document.querySelector(\"#sheet-close\");\r\nconst languageSelect = document.querySelector(\"#language-select\");\r\n\r\nlet wordSpans = [];\r\nlet syncFrame = null;\r\nlet marginaliaTimer = null;\r\nlet marginaliaShown = false;\r\nlet lastAutoScrollAt = 0;\r\nlet lastSavedIndex = -1;\r\nconst definitionCache = new Map();\r\n\r\ninit();\r\n\r\nlanguageSelect.value = localStorage.getItem(\"readerTargetLanguage\") || \"Turkish\";\r\n\r\nasync function init() {\r\n  if (!pageId) {\r\n    title.textContent = \"Page not found\";\r\n    transcript.textContent = \"This reading page is missing its ID.\";\r\n    return;\r\n  }\r\n\r\n  // ?fresh=1 busts the 5-minute page cache right after an edit\r\n  const response = await fetch(`/api/pages/${encodeURIComponent(pageId)}${fresh ? `?fresh=${Date.now()}` : \"\"}`);\r\n  const page = await response.json();\r\n\r\n  if (!response.ok) {\r\n    title.textContent = \"Page not found\";\r\n    transcript.textContent = page.error || \"The reading page could not be loaded.\";\r\n    return;\r\n  }\r\n\r\n  title.textContent = page.title;\r\n  if (page.subline) {\r\n    sublineEl.textContent = page.subline;\r\n    sublineEl.hidden = false;\r\n  }\r\n  // re-records replace the audio under the same URL, and browsers cache that\r\n  // URL immutably for a year — version it so a page can never play a stale\r\n  // take against fresh timings\r\n  audio.src = page.updatedAt ? `${page.audioUrl}?v=${encodeURIComponent(page.updatedAt)}` : page.audioUrl;\r\n  renderTranscript(page);\r\n  playButton.disabled = false;\r\n  pauseButton.disabled = true;\r\n}\r\n\r\nfunction renderTranscript(page) {\r\n  transcript.textContent = \"\";\r\n  wordSpans = [];\r\n  const words = page.words || [];\r\n\r\n  if (page.blocks && page.blocks.length) {\r\n    // v2 pages: real structure — headings and paragraphs, words inside\r\n    let blockEl = null;\r\n    let currentBlock = -1;\r\n\r\n    words.forEach((item, index) => {\r\n      const blockIndex = Number.isInteger(item.block) ? item.block : 0;\r\n      if (blockIndex !== currentBlock) {\r\n        currentBlock = blockIndex;\r\n        const block = page.blocks[blockIndex] || { type: \"paragraph\" };\r\n        blockEl = document.createElement(block.type === \"heading\" ? \"h2\" : \"p\");\r\n        blockEl.className = block.type === \"heading\"\r\n          ? \"transcript-block transcript-heading\"\r\n          : \"transcript-block transcript-paragraph\";\r\n        transcript.append(blockEl);\r\n      }\r\n\r\n      blockEl.append(makeWordSpan(item, index));\r\n      const next = words[index + 1];\r\n      const nextBlock = next && Number.isInteger(next.block) ? next.block : currentBlock;\r\n      if (next && nextBlock === currentBlock && !next.glued) {\r\n        blockEl.append(document.createTextNode(\" \"));\r\n      }\r\n    });\r\n    return;\r\n  }\r\n\r\n  // legacy pages: one flat stream of words\r\n  words.forEach((item, index) => {\r\n    transcript.append(makeWordSpan(item, index));\r\n    if (index < words.length - 1) {\r\n      transcript.append(document.createTextNode(\" \"));\r\n    }\r\n  });\r\n}\r\n\r\nfunction makeWordSpan(item, index) {\r\n  const span = document.createElement(\"span\");\r\n  span.className = \"word\";\r\n  span.textContent = item.word;\r\n  span.dataset.start = item.start;\r\n  span.dataset.end = item.end;\r\n  span.dataset.index = index;\r\n  if (item.lookup) span.dataset.lookup = item.lookup;\r\n  if (item.glued) span.dataset.glued = \"1\";\r\n  span.tabIndex = 0;\r\n  span.setAttribute(\"role\", \"button\");\r\n  span.addEventListener(\"click\", () => openWordHelp(span));\r\n  span.addEventListener(\"keydown\", (event) => {\r\n    if (event.key === \"Enter\" || event.key === \" \") {\r\n      event.preventDefault();\r\n      openWordHelp(span);\r\n    }\r\n  });\r\n  wordSpans.push(span);\r\n  return span;\r\n}\r\n\r\nplayButton.addEventListener(\"click\", async () => {\r\n  await audio.play();\r\n});\r\n\r\nsheetClose.addEventListener(\"click\", () => {\r\n  wordSheet.classList.remove(\"is-open\");\r\n});\r\n\r\nlanguageSelect.addEventListener(\"change\", () => {\r\n  localStorage.setItem(\"readerTargetLanguage\", languageSelect.value);\r\n});\r\n\r\npauseButton.addEventListener(\"click\", () => {\r\n  audio.pause();\r\n});\r\n\r\naudio.addEventListener(\"play\", () => {\r\n  playButton.disabled = true;\r\n  pauseButton.disabled = false;\r\n  startSyncLoop();\r\n  scheduleMarginalia();\r\n});\r\n\r\naudio.addEventListener(\"pause\", () => {\r\n  playButton.disabled = false;\r\n  pauseButton.disabled = true;\r\n  stopSyncLoop();\r\n  clearMarginaliaTimer();\r\n});\r\n\r\naudio.addEventListener(\"timeupdate\", syncWords);\r\naudio.addEventListener(\"ended\", () => {\r\n  stopSyncLoop();\r\n  syncWords();\r\n});\r\n\r\nfunction startSyncLoop() {\r\n  stopSyncLoop();\r\n\r\n  const tick = () => {\r\n    syncWords();\r\n    syncFrame = requestAnimationFrame(tick);\r\n  };\r\n\r\n  syncFrame = requestAnimationFrame(tick);\r\n}\r\n\r\nfunction stopSyncLoop() {\r\n  if (syncFrame !== null) {\r\n    cancelAnimationFrame(syncFrame);\r\n    syncFrame = null;\r\n  }\r\n}\r\n\r\nfunction scheduleMarginalia() {\r\n  if (marginaliaShown) return;\r\n\r\n  clearMarginaliaTimer();\r\n  marginaliaTimer = window.setTimeout(() => {\r\n    marginaliaShown = true;\r\n    showMarginalia();\r\n  }, 1000);\r\n}\r\n\r\nfunction clearMarginaliaTimer() {\r\n  if (marginaliaTimer !== null) {\r\n    window.clearTimeout(marginaliaTimer);\r\n    marginaliaTimer = null;\r\n  }\r\n}\r\n\r\nfunction showMarginalia() {\r\n  if (!marginaliaLayer) return;\r\n\r\n  const item = document.createElement(\"div\");\r\n  item.className = \"marginalia marginalia-letter\";\r\n  item.innerHTML = letterDoodleSvg();\r\n  marginaliaLayer.append(item);\r\n  item.addEventListener(\"animationend\", () => item.remove(), { once: true });\r\n}\r\n\r\nfunction letterDoodleSvg() {\r\n  return `\r\n    <svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 128 128\" role=\"img\" aria-label=\"Ink doodle sealed letter\">\r\n      <g fill=\"none\" stroke=\"#1f1c18\" stroke-linecap=\"round\" stroke-linejoin=\"round\">\r\n        <path d=\"M24.5 42.5c12.5-2.2 63.2-2.1 79.6.4 1.8 10.8 1.4 35.4-.5 46.8-17.1 2.2-61.2 2.5-79.5-.3-1.5-12.6-1.9-34.8.4-46.9z\" stroke-width=\"1.75\"/>\r\n        <path d=\"M26.2 41.1c17.9.8 54.4-1.1 76.3 1.4\" stroke-width=\".75\" opacity=\".65\"/>\r\n        <path d=\"M23.1 45.6c-.9 11.1-1 27.8.7 41.1\" stroke-width=\".75\" opacity=\".55\"/>\r\n        <path d=\"M105.4 46.4c.8 12.1.3 27.6-1.4 40.8\" stroke-width=\".75\" opacity=\".55\"/>\r\n        <path d=\"M27.6 45.2c9.8 7.3 23.7 18.2 36.4 26.7 12.9-8.7 27.2-20.2 37.2-27.1\" stroke-width=\"1.45\"/>\r\n        <path d=\"M29.3 47.4c11.7 9.2 23.2 17.8 34.1 24.9\" stroke-width=\".7\" opacity=\".52\"/>\r\n        <path d=\"M98.8 48c-10.2 8.1-21.3 16.3-33.1 24\" stroke-width=\".7\" opacity=\".5\"/>\r\n        <path d=\"M27.9 86.5c7.5-6.7 16.8-14.7 27.1-24.2\" stroke-width=\"1.2\"/>\r\n        <path d=\"M100.7 86.9c-7.9-7.1-17.4-15.2-27.4-24.5\" stroke-width=\"1.2\"/>\r\n        <path d=\"M31.4 86.4c7-5.8 14.3-12 22.1-19.3\" stroke-width=\".65\" opacity=\".45\"/>\r\n        <path d=\"M97.1 86.1c-6.7-5.7-14.1-12-22.4-19.6\" stroke-width=\".65\" opacity=\".45\"/>\r\n        <path d=\"M57.8 70.2c.8-5.8 7.3-9.7 12.2-6.2 4.8 3.4 4.8 11.2-.3 14.6-5.1 3.5-12.7-1.2-11.9-8.4z\" fill=\"#b24a3c\" stroke=\"#1f1c18\" stroke-width=\"1.1\"/>\r\n        <path d=\"M59.2 69.3c1.6-3.9 6.6-6.2 10.1-3.8\" stroke-width=\".55\" opacity=\".55\"/>\r\n        <path d=\"M61.5 71.2c2.5 1.8 5.1 1.7 7.4-.2\" stroke=\"#783229\" stroke-width=\".85\"/>\r\n        <path d=\"M62.8 75.4c1.6.8 3.7.7 5.5-.3\" stroke=\"#783229\" stroke-width=\".65\"/>\r\n        <path d=\"M38.5 34.1c3.4-2.5 8.1-3.1 12.2-1.1\" stroke-width=\"1.05\"/>\r\n        <path d=\"M41.1 31.1c2.2-.7 4.8-.8 7.1-.1\" stroke-width=\".55\" opacity=\".62\"/>\r\n        <path d=\"M80.4 97.9c5.8 2.4 12.1 1.5 17.2-2.4\" stroke-width=\"1.05\"/>\r\n        <path d=\"M84.1 101.5c3.7.8 7.2.1 10.3-1.6\" stroke-width=\".55\" opacity=\".62\"/>\r\n        <path d=\"M35.8 55.1l4.1-2.5\" stroke-width=\".55\" opacity=\".42\"/>\r\n        <path d=\"M43.5 60.6l3.8-2.4\" stroke-width=\".55\" opacity=\".38\"/>\r\n        <path d=\"M88.7 58.7l3.7-2.5\" stroke-width=\".55\" opacity=\".36\"/>\r\n        <path d=\"M32.6 76.8l3.1-2.7\" stroke-width=\".5\" opacity=\".32\"/>\r\n        <path d=\"M94.2 76.7l-3.1-2.8\" stroke-width=\".5\" opacity=\".32\"/>\r\n      </g>\r\n    </svg>\r\n  `;\r\n}\r\n\r\nfunction syncWords() {\r\n  const time = audio.currentTime;\r\n  let currentSpan = null;\r\n\r\n  wordSpans.forEach((span) => {\r\n    const start = Number(span.dataset.start);\r\n    const end = Number(span.dataset.end);\r\n    const isCurrent = time >= start && time <= end;\r\n    span.classList.toggle(\"spoken\", time >= start);\r\n    span.classList.toggle(\"current\", isCurrent);\r\n\r\n    if (isCurrent) {\r\n      currentSpan = span;\r\n    }\r\n  });\r\n\r\n  if (currentSpan && !audio.paused) {\r\n    maybeAutoScroll(currentSpan);\r\n    saveProgress(Number(currentSpan.dataset.index));\r\n  }\r\n\r\n  progress.style.width = `${Math.min(100, (time / audio.duration) * 100 || 0)}%`;\r\n  timeLabel.textContent = formatTime(time);\r\n}\r\n\r\nfunction maybeAutoScroll(span) {\r\n  const now = performance.now();\r\n  if (now - lastAutoScrollAt < 900) return;\r\n\r\n  const rect = span.getBoundingClientRect();\r\n  const lowerFold = window.innerHeight * 0.68;\r\n  const upperComfort = window.innerHeight * 0.22;\r\n\r\n  if (rect.bottom > lowerFold || rect.top < upperComfort) {\r\n    lastAutoScrollAt = now;\r\n    const targetTop = window.scrollY + rect.top - window.innerHeight * 0.42;\r\n    window.scrollTo({\r\n      top: Math.max(0, targetTop),\r\n      behavior: \"smooth\"\r\n    });\r\n  }\r\n}\r\n\r\nasync function openWordHelp(span) {\r\n  const word = span.dataset.lookup || span.textContent.trim().replace(/^[^\\p{L}\\p{N}'’]+|[^\\p{L}\\p{N}'’]+$/gu, \"\");\r\n  const targetLanguage = languageSelect.value;\r\n  localStorage.setItem(\"readerTargetLanguage\", targetLanguage);\r\n  wordSheet.classList.add(\"is-open\");\r\n  sheetWord.textContent = word;\r\n  sheetContent.innerHTML = \"<p>Looking that up...</p>\";\r\n\r\n  const context = getWordContext(Number(span.dataset.index));\r\n  const cacheKey = `${targetLanguage}:${word}:${context}`;\r\n\r\n  if (definitionCache.has(cacheKey)) {\r\n    renderWordHelp(definitionCache.get(cacheKey));\r\n    return;\r\n  }\r\n\r\n  try {\r\n    const response = await fetch(\"/api/define\", {\r\n      method: \"POST\",\r\n      headers: { \"content-type\": \"application/json\" },\r\n      body: JSON.stringify({ word, context, targetLanguage })\r\n    });\r\n    const data = await response.json();\r\n\r\n    if (!response.ok) {\r\n      // never let raw API errors reach the reader\r\n      const raw = data.error || \"Could not load the definition.\";\r\n      throw new Error(/deprecated|OpenAI|model|\\{|<html/i.test(raw)\r\n        ? \"The dictionary is taking a moment. Please try again.\"\r\n        : raw);\r\n    }\r\n\r\n    definitionCache.set(cacheKey, data);\r\n    renderWordHelp(data);\r\n  } catch (error) {\r\n    console.error(\"word lookup failed:\", error);\r\n    sheetContent.innerHTML = \"<p>The dictionary is taking a moment. Please try again.</p>\";\r\n  }\r\n}\r\n\r\nfunction getWordContext(index) {\r\n  const start = Math.max(0, index - 8);\r\n  const end = Math.min(wordSpans.length, index + 9);\r\n  return wordSpans.slice(start, end)\r\n    .map((span, i) => (i && span.dataset.glued ? span.textContent : (i ? \" \" : \"\") + span.textContent))\r\n    .join(\"\");\r\n}\r\n\r\nfunction renderWordHelp(data) {\r\n  sheetContent.innerHTML = `\r\n    <div class=\"definition-card\">\r\n      <p class=\"definition-line\">${escapeHtml(data.definition)}</p>\r\n      <p class=\"translation-line\">${escapeHtml(data.translation)}</p>\r\n      <p class=\"example-line\">${escapeHtml(data.example)}</p>\r\n    </div>\r\n  `;\r\n}\r\n\r\nfunction escapeHtml(value) {\r\n  return String(value || \"\").replace(/[&<>\"']/g, (char) => ({\r\n    \"&\": \"&amp;\",\r\n    \"<\": \"&lt;\",\r\n    \">\": \"&gt;\",\r\n    '\"': \"&quot;\",\r\n    \"'\": \"&#039;\"\r\n  })[char]);\r\n}\r\n\r\nfunction formatTime(seconds) {\r\n  const safeSeconds = Number.isFinite(seconds) ? seconds : 0;\r\n  const mins = Math.floor(safeSeconds / 60);\r\n  const secs = Math.floor(safeSeconds % 60).toString().padStart(2, \"0\");\r\n  return `${mins}:${secs}`;\r\n}\r\n\r\n// ── Save / Restore progress ──\r\n\r\nfunction saveProgress(wordIndex) {\r\n  if (!pageId || wordIndex === lastSavedIndex) return;\r\n  if (wordIndex < 3) return; // don't save very start\r\n  lastSavedIndex = wordIndex;\r\n  localStorage.setItem(`reading_progress_${pageId}`, JSON.stringify({\r\n    wordIndex,\r\n    timestamp: Date.now()\r\n  }));\r\n}\r\n\r\nfunction getSavedProgress() {\r\n  if (!pageId) return null;\r\n  try {\r\n    const raw = localStorage.getItem(`reading_progress_${pageId}`);\r\n    if (!raw) return null;\r\n    const data = JSON.parse(raw);\r\n    if (!data.wordIndex || data.wordIndex < 1) return null;\r\n    return data;\r\n  } catch {\r\n    return null;\r\n  }\r\n}\r\n\r\nfunction resumeFromProgress(wordIndex) {\r\n  if (wordIndex < 1 || wordIndex >= wordSpans.length) return;\r\n  const target = wordSpans[wordIndex];\r\n  if (!target) return;\r\n\r\n  // Mark all previous words as spoken\r\n  for (let i = 0; i < wordIndex; i++) {\r\n    wordSpans[i].classList.add(\"spoken\");\r\n  }\r\n\r\n  // Seek audio to the target word's start time\r\n  const start = Number(target.dataset.start);\r\n  if (Number.isFinite(start)) {\r\n    audio.currentTime = start;\r\n  }\r\n\r\n  // Sync words immediately so the current word is highlighted\r\n  syncWords();\r\n\r\n  // Scroll to the word\r\n  setTimeout(() => {\r\n    target.scrollIntoView({ behavior: \"smooth\", block: \"center\" });\r\n  }, 100);\r\n}\r\n"
  },
  "/daily.js": {
    "contentType": "text/javascript; charset=utf-8",
    "body": "const story = document.querySelector(\"#story\");\r\nconst statusText = document.querySelector(\"#status\");\r\nconst progressFill = document.querySelector(\"#progress-fill\");\r\nconst stickerStage = document.querySelector(\"#sticker-stage\");\r\n\r\nconst beats = [\r\n  {\r\n    mood: \"browse\",\r\n    sticker: \"cards\",\r\n    before: \"Do you buy your clothes online? It is probably quicker than going around the shops, but you can still\",\r\n    after: \"a lot of time clicking through websites and comparing offers.\",\r\n    answer: \"spend\",\r\n    options: [\"spend\", \"pass\", \"use\"]\r\n  },\r\n  {\r\n    mood: \"tailor\",\r\n    sticker: \"tape\",\r\n    before: \"Some people are old school. I doubt many people actually go to a tailor these days, but I know people who prefer\",\r\n    after: \"buy clothes online because they cannot check the quality.\",\r\n    answer: \"not to\",\r\n    options: [\"not to\", \"doesn't\", \"don't\"]\r\n  },\r\n  {\r\n    mood: \"returns\",\r\n    sticker: \"parcel\",\r\n    before: \"Because returning things\",\r\n    after: \"even more of your precious time, doesn't it?\",\r\n    answer: \"takes\",\r\n    options: [\"takes\", \"uses\", \"wants\"]\r\n  },\r\n  {\r\n    mood: \"shopper\",\r\n    sticker: \"bag\",\r\n    before: \"Perhaps the answer to all this stress is a personal shopper. I wouldn't mind\",\r\n    after: \"a personal shopper to whisk me around the shops, give me style advice and of course carry my bags.\",\r\n    answer: \"having\",\r\n    options: [\"having\", \"have\", \"to have\"]\r\n  }\r\n];\r\n\r\nlet currentBeat = 0;\r\n\r\nrenderBeat(0);\r\nupdateProgress();\r\n\r\nfunction renderBeat(index) {\r\n  const beat = beats[index];\r\n  document.body.dataset.mood = beat.mood;\r\n\r\n  const block = document.createElement(\"section\");\r\n  block.className = \"bite-block is-active\";\r\n  block.innerHTML = `\r\n    <p>\r\n      ${escapeHtml(beat.before)}\r\n      <span class=\"blank\" aria-label=\"missing word\">____</span>\r\n      ${escapeHtml(beat.after)}\r\n    </p>\r\n    <div class=\"choices\" role=\"group\" aria-label=\"Choose the best word\">\r\n      ${beat.options.map((option) => `<button type=\"button\">${escapeHtml(option)}</button>`).join(\"\")}\r\n    </div>\r\n  `;\r\n\r\n  block.querySelectorAll(\"button\").forEach((button) => {\r\n    button.addEventListener(\"click\", () => chooseAnswer(button, block, beat));\r\n  });\r\n\r\n  story.append(block);\r\n  block.scrollIntoView({ behavior: \"smooth\", block: \"center\" });\r\n}\r\n\r\nfunction chooseAnswer(button, block, beat) {\r\n  const selected = button.textContent.trim();\r\n  const isCorrect = selected === beat.answer;\r\n\r\n  block.querySelectorAll(\"button\").forEach((item) => {\r\n    item.disabled = true;\r\n    item.classList.toggle(\"is-correct\", item.textContent.trim() === beat.answer);\r\n    item.classList.toggle(\"is-wrong\", item === button && !isCorrect);\r\n  });\r\n\r\n  if (!isCorrect) {\r\n    statusText.textContent = \"Almost. Watch the phrase and try the next one.\";\r\n  } else {\r\n    statusText.textContent = \"Nice. The story continues.\";\r\n  }\r\n\r\n  block.querySelector(\".blank\").textContent = beat.answer;\r\n  block.classList.remove(\"is-active\");\r\n  block.classList.add(isCorrect ? \"is-complete\" : \"is-revealed\");\r\n  floatSticker(beat.sticker);\r\n\r\n  window.setTimeout(() => {\r\n    currentBeat += 1;\r\n    updateProgress();\r\n\r\n    if (currentBeat < beats.length) {\r\n      renderBeat(currentBeat);\r\n      statusText.textContent = \"Choose the best word to continue.\";\r\n    } else {\r\n      renderFinish();\r\n    }\r\n  }, isCorrect ? 900 : 1250);\r\n}\r\n\r\nfunction renderFinish() {\r\n  document.body.dataset.mood = \"finish\";\r\n\r\n  const streak = getStreak();\r\n\r\n  const finish = document.createElement(\"section\");\r\n  finish.className = \"finish-screen\";\r\n  finish.innerHTML = `\r\n    <div class=\"finish-inner\">\r\n      <div class=\"finish-streak\">\r\n        <div class=\"streak-ring\">\r\n          <span class=\"streak-number\">${streak}</span>\r\n          <span class=\"streak-label\">day streak</span>\r\n        </div>\r\n      </div>\r\n\r\n      <div class=\"finish-text\">\r\n        <p class=\"finish-intro\">Hi, I&rsquo;m Alex. I make this daily quiz and run a book club for English learners.</p>\r\n        <p class=\"finish-cta\">Sign up to keep your streak and get it every day.</p>\r\n      </div>\r\n\r\n      <form class=\"finish-form\" id=\"finish-form\">\r\n        <input type=\"email\" id=\"finish-email\" placeholder=\"your@email.com\" required autocomplete=\"email\" />\r\n        <button type=\"submit\">Get the quiz</button>\r\n      </form>\r\n      <p id=\"finish-status\" class=\"finish-status\"></p>\r\n    </div>\r\n  `;\r\n\r\n  story.append(finish);\r\n\r\n  const footer = document.querySelector(\".daily-footer\");\r\n  if (footer) footer.style.display = \"none\";\r\n\r\n  finish.scrollIntoView({ behavior: \"smooth\", block: \"center\" });\r\n  statusText.textContent = \"Daily bite complete.\";\r\n\r\n  finish.querySelector(\"#finish-form\").addEventListener(\"submit\", async (e) => {\r\n    e.preventDefault();\r\n    const email = finish.querySelector(\"#finish-email\").value.trim();\r\n    const btn = finish.querySelector(\".finish-form button\");\r\n    const status = finish.querySelector(\"#finish-status\");\r\n\r\n    if (!email) return;\r\n\r\n    btn.disabled = true;\r\n    btn.textContent = \"Signing up\\u2026\";\r\n\r\n    try {\r\n      const res = await fetch(\"/api/subscribe\", {\r\n        method: \"POST\",\r\n        headers: { \"content-type\": \"application/json\" },\r\n        body: JSON.stringify({ email })\r\n      });\r\n      const data = await res.json();\r\n      if (data.ok) {\r\n        btn.textContent = \"You're in!\";\r\n        btn.classList.add(\"is-done\");\r\n        status.textContent = \"Check your inbox tomorrow for the next quiz.\";\r\n      } else {\r\n        btn.disabled = false;\r\n        btn.textContent = \"Get the quiz\";\r\n        status.textContent = data.error || \"Something went wrong. Try again.\";\r\n      }\r\n    } catch {\r\n      btn.disabled = false;\r\n      btn.textContent = \"Get the quiz\";\r\n      status.textContent = \"Network error. Try again.\";\r\n    }\r\n  });\r\n}\r\n\r\nfunction getStreak() {\r\n  try {\r\n    const data = JSON.parse(localStorage.getItem(\"english-habit-streak\") || \"{}\");\r\n    const today = new Date().toISOString().slice(0, 10);\r\n    const yesterday = new Date(Date.now() - 86400000).toISOString().slice(0, 10);\r\n\r\n    if (data.lastDate === today) {\r\n      return data.count || 1;\r\n    } else if (data.lastDate === yesterday) {\r\n      const newCount = (data.count || 0) + 1;\r\n      localStorage.setItem(\"english-habit-streak\", JSON.stringify({ lastDate: today, count: newCount }));\r\n      return newCount;\r\n    } else {\r\n      localStorage.setItem(\"english-habit-streak\", JSON.stringify({ lastDate: today, count: 1 }));\r\n      return 1;\r\n    }\r\n  } catch {\r\n    return 1;\r\n  }\r\n}\r\n\r\nfunction updateProgress() {\r\n  progressFill.style.width = `${Math.round((currentBeat / beats.length) * 100)}%`;\r\n}\r\n\r\nfunction floatSticker(type) {\r\n  const sticker = document.createElement(\"div\");\r\n  sticker.className = `sticker sticker-${type}`;\r\n  sticker.innerHTML = stickerSvg(type);\r\n  stickerStage.append(sticker);\r\n}\r\n\r\nfunction stickerSvg(type) {\r\n  const stickers = {\r\n    cards: `<svg viewBox=\"0 0 160 150\" role=\"img\" aria-label=\"shopping cards\">\r\n      <g fill=\"none\" stroke=\"#1d1b19\" stroke-width=\"2\" stroke-linejoin=\"round\">\r\n        <rect x=\"16\" y=\"34\" width=\"82\" height=\"104\" rx=\"4\" fill=\"#f7b8c8\" transform=\"rotate(-7 57 86)\"/>\r\n        <rect x=\"58\" y=\"14\" width=\"86\" height=\"112\" rx=\"4\" fill=\"#ffe16b\" transform=\"rotate(6 101 70)\"/>\r\n        <path d=\"M72 45h54M71 35h13m8 0h13m8 0h13\" />\r\n        <path d=\"M84 60h28v34H84z\" fill=\"#74b4ff\"/>\r\n        <path d=\"M51 60h26v45H51z\" fill=\"#31b86b\"/>\r\n        <path d=\"M35 126h18m48-12h28\" />\r\n      </g>\r\n    </svg>`,\r\n    tape: `<svg viewBox=\"0 0 160 150\" role=\"img\" aria-label=\"tailor tape\">\r\n      <g fill=\"none\" stroke=\"#191817\" stroke-width=\"2.2\" stroke-linecap=\"round\">\r\n        <path d=\"M24 104c34-70 80-84 102-48 22 37-50 65-76 36-20-22 17-48 43-37\" stroke=\"#f2c84b\" stroke-width=\"18\"/>\r\n        <path d=\"M24 104c34-70 80-84 102-48 22 37-50 65-76 36-20-22 17-48 43-37\"/>\r\n        <path d=\"M43 77l9 5m9-18l8 6m13-13l5 8m17 0l-4 9m-13 24l-8-4m-16-4l-8-4\"/>\r\n      </g>\r\n    </svg>`,\r\n    parcel: `<svg viewBox=\"0 0 160 150\" role=\"img\" aria-label=\"return parcel\">\r\n      <g stroke=\"#1b1a18\" stroke-linejoin=\"round\" stroke-width=\"2\">\r\n        <path d=\"M38 38l78-12 18 85-78 13z\" fill=\"#dfe8f0\"/>\r\n        <path d=\"M49 49l54-8 5 31-54 8z\" fill=\"#fff\"/>\r\n        <path d=\"M60 58h34M62 68h42M66 95h45\"/>\r\n        <path d=\"M114 83c-12-3-25 1-32 12\" fill=\"none\"/>\r\n        <path d=\"M81 95l13 3-6-12\" fill=\"none\"/>\r\n      </g>\r\n    </svg>`,\r\n    bag: `<svg viewBox=\"0 0 160 150\" role=\"img\" aria-label=\"shopping bag\">\r\n      <g stroke=\"#191817\" stroke-width=\"2\" stroke-linejoin=\"round\">\r\n        <path d=\"M40 49h76l-7 83H49z\" fill=\"#20b36a\"/>\r\n        <path d=\"M60 52c0-22 41-22 41 0\" fill=\"none\"/>\r\n        <path d=\"M55 76h49M58 96h42\" />\r\n        <path d=\"M111 63l16-10 10 18-19 8z\" fill=\"#ff8da1\"/>\r\n      </g>\r\n    </svg>`\r\n  };\r\n  return stickers[type] || stickers.cards;\r\n}\r\n\r\nfunction escapeHtml(value) {\r\n  return String(value).replace(/[&<>\"']/g, (char) => ({\r\n    \"&\": \"&amp;\",\r\n    \"<\": \"&lt;\",\r\n    \">\": \"&gt;\",\r\n    '\"': \"&quot;\",\r\n    \"'\": \"&#039;\"\r\n  })[char]);\r\n}\r\n"
  },
  "/study-speech-cache.js": {
    "contentType": "text/javascript; charset=utf-8",
    "body": "window.STUDY_SPEECH_CACHE = {\"I like the idea of therapy. I can talk about my feelings and untangle my thoughts.\":{\"audioUrl\":\"data:audio/mpeg;base64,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\",\"words\":[{\"word\":\"I\",\"start\":0.058,\"end\":0.093},{\"word\":\"like\",\"start\":0.186,\"end\":0.36},{\"word\":\"the\",\"start\":0.395,\"end\":0.464},{\"word\":\"idea\",\"start\":0.511,\"end\":0.789},{\"word\":\"of\",\"start\":0.848,\"end\":0.917},{\"word\":\"therapy.\",\"start\":0.975,\"end\":1.66},{\"word\":\"I\",\"start\":2.171,\"end\":2.218},{\"word\":\"can\",\"start\":2.299,\"end\":2.415},{\"word\":\"talk\",\"start\":2.473,\"end\":2.659},{\"word\":\"about\",\"start\":2.705,\"end\":2.902},{\"word\":\"my\",\"start\":2.949,\"end\":3.042},{\"word\":\"feelings\",\"start\":3.111,\"end\":3.576},{\"word\":\"and\",\"start\":3.622,\"end\":3.704},{\"word\":\"untangle\",\"start\":3.785,\"end\":4.331},{\"word\":\"my\",\"start\":4.365,\"end\":4.481},{\"word\":\"thoughts.\",\"start\":4.551,\"end\":5.166}]},\"She giggles when she's nervous. It isn't because she's being rude.\":{\"audioUrl\":\"data:audio/mpeg;base64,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YEgGnGatTg5BYIAAwQZ/bpn/cdItg7kK/VsU0eByH4ppQ3rX2mogs4lbpwLFYjDkDw27an2gQ+sfORtvDH0UbtxeH4fsyunp7lJP/InihuQwzMzUSjd6ly1S3MJDD+r+r0Up91MbcXI//0//ygAAFtBQAABrAFGaBuZzRRxQOGDCkYcJohBsnLNPO1pmxgcExFQYu6gfDL8LQbE+ymjxPyleqvI24lwYTBUCMWWgxYlCxaB2VJvTzD4fjQoJUwIhxjyhhDalKsC4XIa2WcBQhYRMZmpIYYCZEEBho6LMwWctrcMORLXaSvMcORxVcYUuAkxmzIKJGIMg1EZlUBQoKMKywPAqwO3KZcbpIdU6kOb/+5LE+AAppZcmmd2ABRFBplM5oAAkCZdOa1aaUKABZASCpUgAhAQHC2XMRX9BEDWH9kEF4S50TXFhIYysBIGuvcBh6D8iL5Jcp5lukjVFGZN3bI6T/17PM7N/Ot3XVRq2QIXvBQeXF82JyRWN93UdGOP/A0Uj8MzEbppbQXLXML9f+9//u81/wOxBxJY885K4ElF6nzpJfT4/////////////////////////////////////b5UASVIkFEAERQZnYOY2JG4jAGhBgBEl5CgxMKLYGQipkwssdoEGsCRUZhAAoPfaBE3CYgm838eaktqvKUBEPRNgKs77zkmdNgbQ4fh5ayVrXFbBkRlKT5cNFMeDjEOqtS0FhzJYUoUzLkrRCAS7qG7PF8iwKFqwy9B6Mv+rEvAKWoyChR37PMMCloQciOnpWpUgIh11joMmIUAVwNSHiMzQwWDTBdCUM6AJTOXVvtPavFFdva4CsEOUisCEsFPDQaE4iNVuL0g5NNJkySq7l3K6hluTjUMuWItNLtYR0KVckNz0UjbQi3ipAsIw//uSxHWAJ64NNpm8gANEMGfTsPABMGgyVlNleq03+vYP7HpfFfsymVU0axxp4DtVX8sdo8M5jDOxhfXG8ERisIjUWhipAlmJ444/////////////////////////////////////f6AKUUgFAhNxFQioigoAGGX3G6jQ4xAL7vu4MTiMdkUMB6yv2F7O4wo7nTFZbz6jYms3P4M1YGdMUSO1RVcrZGirUqWI3FccaeTjNOxm+rFPMqFY5jGVppLyHuZBi6EDJupRzjYXItYklD3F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8MJobwYw/iGAMFfTJnQ0VdNeOgitNhQDMFcw1aFF0CLRi6mZchGgk4+43DAKhE0lYMtCyASUDASAViYa3JordG5uA5cPzmW9bsu8oKWdBogsUVMSHHCBcYYQXMcFkbSWaGoYiyK2ALXMxONu1OsKO4rOXQNVfMfkFMoAxGbtm2jGjFhEJUxBTUUzLjEwMFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVV//uSxOmAFfGk9EwkyYs0GQZZvGsQVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVQ==\",\"words\":[{\"word\":\"She\",\"start\":0.07,\"end\":0.197},{\"word\":\"giggles\",\"start\":0.232,\"end\":0.557},{\"word\":\"when\",\"start\":0.592,\"end\":0.72},{\"word\":\"she's\",\"start\":0.755,\"end\":0.952},{\"word\":\"nervous.\",\"start\":0.998,\"end\":1.579},{\"word\":\"It\",\"start\":1.962,\"end\":2.09},{\"word\":\"isn't\",\"start\":2.136,\"end\":2.345},{\"word\":\"because\",\"start\":2.38,\"end\":2.624},{\"word\":\"she's\",\"start\":2.647,\"end\":2.833},{\"word\":\"being\",\"start\":2.868,\"end\":3.077},{\"word\":\"rude.\",\"start\":3.135,\"end\":3.599}]},\"Returning things takes even more of your precious time, doesn't it?\":{\"audioUrl\":\"data:audio/mpeg;base64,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\",\"words\":[{\"word\":\"Returning\",\"start\":0.081,\"end\":0.476},{\"word\":\"things\",\"start\":0.534,\"end\":0.766},{\"word\":\"takes\",\"start\":0.813,\"end\":1.057},{\"word\":\"even\",\"start\":1.103,\"end\":1.289},{\"word\":\"more\",\"start\":1.335,\"end\":1.509},{\"word\":\"of\",\"start\":1.544,\"end\":1.602},{\"word\":\"your\",\"start\":1.637,\"end\":1.741},{\"word\":\"precious\",\"start\":1.776,\"end\":2.09},{\"word\":\"time,\",\"start\":2.136,\"end\":2.426},{\"word\":\"doesn't\",\"start\":2.45,\"end\":2.705},{\"word\":\"it?\",\"start\":2.752,\"end\":2.972}]}};\r\n"
  },
  "/study.js": {
    "contentType": "text/javascript; charset=utf-8",
    "body": "const card = document.querySelector(\"#study-card\");\r\nconst rail = document.querySelector(\"#completed-rail\");\r\nconst POP_SOUND_URL = \"https://e49244684ffd034d2ec271223c658585.cdn.bubble.io/f1753721037111x794578362377195800/bom.mp3?_gl=1*1gpks1d*_gcl_au*MTI4NDIwMjMwNy4xNzc3NDY5NDQ1*_ga*NzIyNDM0ODQzLjE3MDc4MzE0MjA.*_ga_BFPVR2DEE2*czE3ODExMDA3MTAkbzUyNSRnMSR0MTc4MTEwMDc0NyRqMjMkbDAkaDA.\";\r\nconst WRONG_SOUND_URL = \"https://e49244684ffd034d2ec271223c658585.cdn.bubble.io/f1752833892392x611473553873437300/wrong%20vibrate.mp3?_gl=1*1ak2r8k*_gcl_au*MTI4NDIwMjMwNy4xNzc3NDY5NDQ1*_ga*NzIyNDM0ODQzLjE3MDc4MzE0MjA.*_ga_BFPVR2DEE2*czE3ODExMDA3MTAkbzUyNSRnMSR0MTc4MTEwMDg1NiRqNjAkbDAkaDA.\";\r\nconst RAIL_SOUND_URL = \"https://e49244684ffd034d2ec271223c658585.cdn.bubble.io/f1752833911059x497045793586862850/click.mp3?_gl=1*12rq75e*_gcl_au*MTI4NDIwMjMwNy4xNzc3NDY5NDQ1*_ga*NzIyNDM0ODQzLjE3MDc4MzE0MjA.*_ga_BFPVR2DEE2*czE3ODExMDA3MTAkbzUyNSRnMSR0MTc4MTEwMTgwMSRqNTIkbDAkaDA.\";\r\nconst languages = [\"Turkish\", \"Spanish\", \"French\", \"Italian\", \"German\", \"Portuguese\", \"Arabic\", \"Chinese\", \"Japanese\", \"Korean\", \"Polish\", \"Russian\"];\r\n\r\nconst items = [\r\n  {\r\n    mood: \"calm\",\r\n    before: \"I like the idea of therapy. I can talk about my feelings and\",\r\n    target: \"untangle\",\r\n    after: \"my thoughts.\",\r\n    keyPhrase: \"untangle\",\r\n    helperWords: [],\r\n    choices: [\"untangle\", \"distangle\"],\r\n    explanation: \"Untangle usually means separating threads or knots. We also use it for thoughts, feelings, and problems when they feel mixed together.\",\r\n    translations: {\r\n      Turkish: \"Terapi fikrini seviyorum. Duygularim hakkinda konusabilir ve dusuncelerimi netlestirebilirim.\",\r\n      Spanish: \"Me gusta la idea de la terapia. Puedo hablar de mis sentimientos y aclarar mis pensamientos.\",\r\n      French: \"J'aime l'idee de la therapie. Je peux parler de mes sentiments et clarifier mes pensees.\",\r\n      Italian: \"Mi piace l'idea della terapia. Posso parlare dei miei sentimenti e mettere ordine nei miei pensieri.\"\r\n    }\r\n  },\r\n  {\r\n    mood: \"warm\",\r\n    before: \"She\",\r\n    target: \"giggles\",\r\n    after: \"when she's nervous. It isn't because she's being rude.\",\r\n    keyPhrase: \"giggles\",\r\n    helperWords: [\"nervous\"],\r\n    choices: [\"giggles\", \"laughs loudly\", \"shouts\"],\r\n    explanation: \"Giggle is a small, light laugh. The clue is nervous: this is not a loud laugh, but a little laugh caused by emotion.\",\r\n    translations: {\r\n      Turkish: \"Gergin oldugunda kikirdar. Bu kaba davrandigi icin degil.\",\r\n      Spanish: \"Se rie bajito cuando esta nerviosa. No es porque este siendo maleducada.\",\r\n      French: \"Elle rit doucement quand elle est nerveuse. Ce n'est pas parce qu'elle est impolie.\",\r\n      Italian: \"Ridacchia quando e nervosa. Non e perche si comporta in modo scortese.\"\r\n    }\r\n  },\r\n  {\r\n    mood: \"bright\",\r\n    before: \"Returning things\",\r\n    target: \"takes\",\r\n    after: \"even more of your precious time, doesn't it?\",\r\n    keyPhrase: \"take time\",\r\n    helperWords: [\"time\"],\r\n    choices: [\"takes\", \"uses\", \"wants\"],\r\n    explanation: \"Take time is the natural collocation. We say returning things takes time, not uses time.\",\r\n    translations: {\r\n      Turkish: \"Bir seyleri iade etmek degerli zamanindan daha da fazla alir.\",\r\n      Spanish: \"Devolver cosas te quita aun mas de tu valioso tiempo.\",\r\n      French: \"Renvoyer des articles prend encore plus de ton temps precieux.\",\r\n      Italian: \"Restituire le cose richiede ancora piu del tuo tempo prezioso.\"\r\n    }\r\n  }\r\n];\r\n\r\nlet index = 0;\r\nlet selected = false;\r\nlet syncTimer = null;\r\nlet speech = null;\r\nlet muted = false;\r\nlet popSound = null;\r\nlet wrongSound = null;\r\nlet railSound = null;\r\nlet studyAudio = null;\r\nconst speechCache = new Map(Object.entries(window.STUDY_SPEECH_CACHE || {}));\r\nconst studyHelpCache = new Map();\r\n\r\nrenderRailSlots();\r\nrenderCard();\r\n\r\nfunction renderCard(delayMood = false) {\r\n  selected = false;\r\n  stopPlayback();\r\n  document.body.classList.remove(\"is-complete\");\r\n\r\n  const item = items[index];\r\n  if (delayMood) {\r\n    window.setTimeout(() => {\r\n      document.body.dataset.mood = item.mood;\r\n    }, 180);\r\n  } else {\r\n    document.body.dataset.mood = item.mood;\r\n  }\r\n\r\n  card.className = \"study-card is-entering\";\r\n  card.innerHTML = `\r\n    <div class=\"sentence-wrap\">\r\n      <div class=\"icon-row${muted ? \" is-muted-visible\" : \"\"}\"${muted ? \"\" : \" hidden\"}>\r\n        <button type=\"button\" data-action=\"replay\" aria-label=\"Replay sentence\" title=\"Replay\">\r\n          <svg aria-hidden=\"true\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\">\r\n            <path d=\"M3 12a9 9 0 1 0 3-6.7\" />\r\n            <path d=\"M3 4v6h6\" />\r\n          </svg>\r\n        </button>\r\n        <button type=\"button\" data-action=\"meaning\" aria-label=\"Check meaning\" title=\"Meaning\">\r\n          <svg aria-hidden=\"true\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\">\r\n            <path d=\"M9.3 9a2.7 2.7 0 1 1 4.9 1.6c-.8.8-2.2 1.1-2.2 2.5\" />\r\n            <path d=\"M12 17.2h.01\" />\r\n            <circle cx=\"12\" cy=\"12\" r=\"9\" />\r\n          </svg>\r\n        </button>\r\n        <button type=\"button\" data-action=\"mute\" class=\"${muted ? \"is-muted\" : \"\"}\" aria-label=\"${muted ? \"Unmute audio\" : \"Mute audio\"}\" title=\"${muted ? \"Unmute\" : \"Mute\"}\">\r\n          ${renderMuteIcon()}\r\n        </button>\r\n      </div>\r\n      <p class=\"sentence\" id=\"sentence\">\r\n        ${renderWords(item.before, item.helperWords)}\r\n        <span class=\"gap\" aria-label=\"missing phrase\"><span></span></span>\r\n        ${renderWords(item.after, item.helperWords)}\r\n      </p>\r\n    </div>\r\n    <div class=\"choice-row\" role=\"group\" aria-label=\"Choose the best answer\">\r\n      ${item.choices.map((choice) => `<button type=\"button\">${escapeHtml(choice)}</button>`).join(\"\")}\r\n    </div>\r\n    <section class=\"meaning-panel\" id=\"meaning-panel\" hidden>\r\n      <div class=\"meaning-panel-handle\"></div>\r\n      <button type=\"button\" class=\"sheet-close\" data-action=\"close-meaning\" aria-label=\"Close meaning\">&times;</button>\r\n      <div class=\"study-help-content\">\r\n        <p class=\"study-explanation\">${renderExplanation(item)}</p>\r\n      </div>\r\n      <div class=\"meaning-panel-top\">\r\n        <div class=\"language-pill\">\r\n          <span aria-hidden=\"true\">Translation</span>\r\n          <select class=\"language-select\" data-action=\"language\" aria-label=\"Translation language\">\r\n            ${languages.map((language) => `<option>${escapeHtml(language)}</option>`).join(\"\")}\r\n          </select>\r\n        </div>\r\n      </div>\r\n      <div class=\"study-help-content study-translation-content\">\r\n        <p class=\"sentence-translation\">${escapeHtml(getTranslation(item))}</p>\r\n      </div>\r\n    </section>\r\n  `;\r\n\r\n  card.querySelectorAll(\".choice-row button\").forEach((button) => {\r\n    button.addEventListener(\"click\", () => choose(button, item));\r\n  });\r\n\r\n  card.querySelector(\"[data-action='replay']\").addEventListener(\"click\", () => playSentence(item));\r\n  card.querySelector(\"[data-action='meaning']\").addEventListener(\"click\", () => {\r\n    const panel = card.querySelector(\"#meaning-panel\");\r\n    panel.hidden = !panel.hidden;\r\n    if (!panel.hidden) {\r\n      loadStudyHelp(item);\r\n    }\r\n  });\r\n  card.querySelector(\"[data-action='close-meaning']\").addEventListener(\"click\", () => {\r\n    card.querySelector(\"#meaning-panel\").hidden = true;\r\n  });\r\n  const languageSelect = card.querySelector(\"[data-action='language']\");\r\n  languageSelect.value = getTargetLanguage();\r\n  languageSelect.addEventListener(\"change\", () => {\r\n    localStorage.setItem(\"studyTargetLanguage\", languageSelect.value);\r\n    card.querySelector(\".sentence-translation\").textContent = getTranslation(item, languageSelect.value);\r\n    loadStudyHelp(item, { force: true });\r\n  });\r\n  card.querySelector(\"[data-action='mute']\").addEventListener(\"click\", (event) => {\r\n    muted = !muted;\r\n    updateMuteButton(event.currentTarget);\r\n    const controls = card.querySelector(\".icon-row\");\r\n    if (controls && !card.classList.contains(\"is-answered\")) {\r\n      controls.hidden = !muted;\r\n      controls.classList.toggle(\"is-muted-visible\", muted);\r\n    }\r\n  });\r\n\r\n  window.requestAnimationFrame(() => {\r\n    card.classList.remove(\"is-entering\");\r\n  });\r\n}\r\n\r\nfunction choose(button, item) {\r\n  if (selected) return;\r\n\r\n  const isCorrect = button.textContent.trim() === item.target;\r\n  const choices = card.querySelectorAll(\".choice-row button\");\r\n  const choiceRow = card.querySelector(\".choice-row\");\r\n\r\n  if (!isCorrect) {\r\n    button.disabled = true;\r\n    button.classList.add(\"is-wrong\");\r\n    wrongAnswerFeedback();\r\n    return;\r\n  }\r\n\r\n  selected = true;\r\n\r\n  choices.forEach((choice) => {\r\n    choice.disabled = true;\r\n    choice.classList.toggle(\"is-correct\", choice.textContent.trim() === item.target);\r\n  });\r\n\r\n  const gap = card.querySelector(\".gap\");\r\n  gap.innerHTML = `<span>${escapeHtml(item.target)}</span>`;\r\n  gap.classList.add(\"is-filled\");\r\n  gap.dataset.role = \"target\";\r\n  card.classList.add(\"is-answered\");\r\n  playPopSound();\r\n\r\n  choiceRow.innerHTML = `<button type=\"button\" class=\"next-button\" data-action=\"next\">Ok got it</button>`;\r\n  choiceRow.querySelector(\"[data-action='next']\").addEventListener(\"click\", nextCard);\r\n\r\n  window.setTimeout(() => playSentence(item, { revealControls: true }), 420);\r\n}\r\n\r\nasync function nextCard() {\r\n  stopPlayback();\r\n  hideCompletionControls();\r\n\r\n  const nextItem = items[index + 1];\r\n  document.body.dataset.mood = nextItem ? nextItem.mood : \"complete\";\r\n\r\n  card.classList.add(\"is-handover\");\r\n  await resolveSentenceToRail();\r\n  fillRailSlot(items[index]);\r\n  playRailSound();\r\n  await wait(430);\r\n  card.classList.add(\"is-entering\");\r\n\r\n  window.setTimeout(() => {\r\n    index += 1;\r\n\r\n    if (index >= items.length) {\r\n      renderComplete();\r\n    } else {\r\n      renderCard();\r\n    }\r\n  }, 190);\r\n}\r\n\r\nfunction renderComplete() {\r\n  stopPlayback();\r\n  document.body.dataset.mood = \"complete\";\r\n  document.body.classList.add(\"is-complete\");\r\n  card.className = \"study-card complete-card\";\r\n  card.innerHTML = `\r\n    <h2>Nice work</h2>\r\n    <p>You practised three language scenes. The useful chunks are waiting in the rail.</p>\r\n    <button type=\"button\" class=\"restart-button\">Practise again</button>\r\n  `;\r\n  card.querySelector(\".restart-button\").addEventListener(\"click\", () => {\r\n    index = 0;\r\n    renderRailSlots();\r\n    renderCard();\r\n  });\r\n}\r\n\r\nfunction renderRailSlots() {\r\n  rail.textContent = \"\";\r\n  items.forEach(() => {\r\n    const slot = document.createElement(\"div\");\r\n    slot.className = \"rail-slot\";\r\n    rail.append(slot);\r\n  });\r\n}\r\n\r\nfunction fillRailSlot(item) {\r\n  const slot = rail.children[index];\r\n  if (!slot) return;\r\n\r\n  slot.className = \"rail-slot is-filled\";\r\n  slot.innerHTML = `<span class=\"rail-word\">${escapeHtml(item.target)}</span>`;\r\n  slot.title = item.meaning;\r\n}\r\n\r\nasync function resolveSentenceToRail() {\r\n  const sentence = card.querySelector(\".sentence\");\r\n  if (!sentence) return;\r\n\r\n  sentence.classList.add(\"is-travelling\");\r\n  await wait(360);\r\n}\r\n\r\nfunction playSentence(item, options = {}) {\r\n  stopPlayback();\r\n\r\n  const sentence = `${item.before} ${item.target} ${item.after}`.replace(/\\s+/g, \" \").trim();\r\n\r\n  playElevenSentence(sentence, options).catch(() => {\r\n    playBrowserSentence(sentence, options);\r\n  });\r\n}\r\n\r\nasync function playElevenSentence(sentence, options = {}) {\r\n  const speech = await getStudySpeech(sentence);\r\n  if (!speech?.audioUrl || !Array.isArray(speech.words)) {\r\n    throw new Error(\"Study speech was not available.\");\r\n  }\r\n\r\n  const words = card.querySelectorAll(\".sentence-word, .gap\");\r\n  words.forEach((word) => word.classList.remove(\"is-speaking\", \"has-spoken\"));\r\n\r\n  if (!studyAudio) {\r\n    studyAudio = new Audio();\r\n  }\r\n\r\n  studyAudio.pause();\r\n  studyAudio.src = speech.audioUrl;\r\n  studyAudio.currentTime = 0;\r\n  studyAudio.muted = muted;\r\n\r\n  await studyAudio.play();\r\n\r\n  const tick = () => {\r\n    const time = studyAudio.currentTime;\r\n    let activeIndex = -1;\r\n\r\n    speech.words.forEach((word, wordIndex) => {\r\n      if (time >= Number(word.start) && time <= Number(word.end)) {\r\n        activeIndex = wordIndex;\r\n      }\r\n    });\r\n\r\n    words.forEach((word, wordIndex) => {\r\n      const timing = speech.words[wordIndex];\r\n      const start = timing ? Number(timing.start) : Number.POSITIVE_INFINITY;\r\n      word.classList.toggle(\"is-speaking\", wordIndex === activeIndex);\r\n      word.classList.toggle(\"has-spoken\", time >= start);\r\n    });\r\n\r\n    if (studyAudio.ended || studyAudio.paused) {\r\n      stopSyncOnly();\r\n      words.forEach((word) => word.classList.add(\"has-spoken\"));\r\n      if (options.revealControls) revealControls();\r\n      return;\r\n    }\r\n\r\n    syncTimer = window.setTimeout(tick, 45);\r\n  };\r\n\r\n  tick();\r\n}\r\n\r\nasync function getStudySpeech(sentence) {\r\n  if (speechCache.has(sentence)) {\r\n    return speechCache.get(sentence);\r\n  }\r\n\r\n  const response = await fetch(\"/api/study-speech\", {\r\n    method: \"POST\",\r\n    headers: { \"content-type\": \"application/json\" },\r\n    body: JSON.stringify({ text: sentence })\r\n  });\r\n\r\n  const data = await response.json();\r\n  if (!response.ok) {\r\n    throw new Error(data.error || \"Could not load study audio.\");\r\n  }\r\n\r\n  speechCache.set(sentence, data);\r\n  return data;\r\n}\r\n\r\nfunction playBrowserSentence(sentence, options = {}) {\r\n  const words = card.querySelectorAll(\".sentence-word, .gap\");\r\n\r\n  if (!muted && \"speechSynthesis\" in window) {\r\n    speech = new SpeechSynthesisUtterance(sentence);\r\n    speech.rate = 0.86;\r\n    speech.pitch = 1;\r\n    speechSynthesis.speak(speech);\r\n  }\r\n\r\n  words.forEach((word) => word.classList.remove(\"is-speaking\", \"has-spoken\"));\r\n\r\n  const interval = Math.max(190, Math.min(360, 4200 / Math.max(words.length, 1)));\r\n  let current = 0;\r\n\r\n  const tick = () => {\r\n    words.forEach((word, wordIndex) => {\r\n      word.classList.toggle(\"is-speaking\", wordIndex === current);\r\n      word.classList.toggle(\"has-spoken\", wordIndex < current);\r\n    });\r\n\r\n    current += 1;\r\n\r\n    if (current > words.length) {\r\n      stopSyncOnly();\r\n      words.forEach((word) => word.classList.add(\"has-spoken\"));\r\n      if (options.revealControls) {\r\n        revealControls();\r\n      }\r\n      return;\r\n    }\r\n\r\n    syncTimer = window.setTimeout(tick, interval);\r\n  };\r\n\r\n  tick();\r\n}\r\n\r\nfunction revealControls() {\r\n  const controls = card.querySelector(\".icon-row\");\r\n  if (!controls) return;\r\n\r\n  const muteButton = controls.querySelector(\"[data-action='mute']\");\r\n  if (muteButton) {\r\n    updateMuteButton(muteButton);\r\n  }\r\n  controls.classList.remove(\"is-muted-visible\");\r\n\r\n  window.setTimeout(() => {\r\n    if (controls.isConnected && card.classList.contains(\"is-answered\") && !card.classList.contains(\"is-handover\")) {\r\n      controls.hidden = false;\r\n    }\r\n  }, 420);\r\n}\r\n\r\nfunction hideCompletionControls() {\r\n  const controls = card.querySelector(\".icon-row\");\r\n  const panel = card.querySelector(\"#meaning-panel\");\r\n\r\n  if (controls) {\r\n    controls.hidden = true;\r\n  }\r\n\r\n  if (panel) {\r\n    panel.hidden = true;\r\n  }\r\n}\r\n\r\nfunction updateMuteButton(button) {\r\n  button.classList.toggle(\"is-muted\", muted);\r\n  button.setAttribute(\"aria-label\", muted ? \"Unmute audio\" : \"Mute audio\");\r\n  button.setAttribute(\"title\", muted ? \"Unmute\" : \"Mute\");\r\n  button.innerHTML = renderMuteIcon();\r\n}\r\n\r\nfunction stopPlayback() {\r\n  stopSyncOnly();\r\n\r\n  if (studyAudio) {\r\n    studyAudio.pause();\r\n  }\r\n\r\n  if (\"speechSynthesis\" in window) {\r\n    speechSynthesis.cancel();\r\n  }\r\n}\r\n\r\nfunction wrongAnswerFeedback() {\r\n  const sentence = card.querySelector(\".sentence\");\r\n  if (!sentence) return;\r\n\r\n  sentence.classList.remove(\"is-wrong\");\r\n  void sentence.offsetWidth;\r\n  sentence.classList.add(\"is-wrong\");\r\n\r\n  if (\"vibrate\" in navigator) {\r\n    navigator.vibrate([18, 26, 18]);\r\n  }\r\n\r\n  playWrongSound();\r\n}\r\n\r\nfunction playPopSound() {\r\n  popSound = playUiSound(popSound, POP_SOUND_URL, 0.38);\r\n}\r\n\r\nfunction playWrongSound() {\r\n  wrongSound = playUiSound(wrongSound, WRONG_SOUND_URL, 0.5);\r\n}\r\n\r\nfunction playRailSound() {\r\n  railSound = playUiSound(railSound, RAIL_SOUND_URL, 0.34);\r\n}\r\n\r\nfunction playUiSound(sound, url, volume) {\r\n  if (muted) return sound;\r\n\r\n  try {\r\n    const audio = sound || new Audio(url);\r\n    audio.preload = \"auto\";\r\n    audio.volume = volume;\r\n    audio.currentTime = 0;\r\n    audio.play().catch(() => {});\r\n    return audio;\r\n  } catch {\r\n    return sound;\r\n  }\r\n}\r\n\r\nfunction stopSyncOnly() {\r\n  if (syncTimer !== null) {\r\n    window.clearTimeout(syncTimer);\r\n    syncTimer = null;\r\n  }\r\n\r\n  card.querySelectorAll(\".sentence-word, .gap\").forEach((word) => {\r\n    word.classList.remove(\"is-speaking\");\r\n  });\r\n}\r\n\r\nfunction renderWords(text, helperWords = []) {\r\n  const helpers = new Set(helperWords.map(normaliseWord));\r\n\r\n  return text\r\n    .split(/(\\s+)/)\r\n    .map((part) => {\r\n      if (!part.trim()) return part;\r\n      const role = helpers.has(normaliseWord(part)) ? ' data-role=\"helper\"' : \"\";\r\n      return `<span class=\"sentence-word\"${role}>${escapeHtml(part)}</span>`;\r\n    })\r\n    .join(\"\");\r\n}\r\n\r\nfunction renderExplanation(item) {\r\n  const escaped = escapeHtml(item.explanation);\r\n  const target = escapeHtml(item.keyPhrase || item.target);\r\n  const pattern = new RegExp(`\\\\b${escapeRegExp(target)}\\\\b`, \"i\");\r\n\r\n  return escaped.replace(pattern, (match) => `<strong>${match}</strong>`);\r\n}\r\n\r\nasync function loadStudyHelp(item, options = {}) {\r\n  const language = getTargetLanguage();\r\n  const cacheKey = `${index}:${language}`;\r\n\r\n  if (!options.force && studyHelpCache.has(cacheKey)) {\r\n    renderStudyHelp(item, studyHelpCache.get(cacheKey));\r\n    return;\r\n  }\r\n\r\n  try {\r\n    const sentence = `${item.before} ${item.target} ${item.after}`.replace(/\\s+/g, \" \").trim();\r\n    const response = await fetch(\"/api/study-help\", {\r\n      method: \"POST\",\r\n      headers: { \"content-type\": \"application/json\" },\r\n      body: JSON.stringify({\r\n        sentence,\r\n        target: item.target,\r\n        keyPhrase: item.keyPhrase || item.target,\r\n        choices: item.choices,\r\n        helperWords: item.helperWords,\r\n        targetLanguage: language\r\n      })\r\n    });\r\n    const data = await response.json();\r\n\r\n    if (!response.ok) {\r\n      throw new Error(data.error || \"Study help failed.\");\r\n    }\r\n\r\n    studyHelpCache.set(cacheKey, data);\r\n    renderStudyHelp(item, data);\r\n  } catch {\r\n    renderStudyHelp(item, {\r\n      keyPhrase: item.keyPhrase || item.target,\r\n      whyItMatters: item.explanation,\r\n      translation: getTranslation(item, language)\r\n    });\r\n  }\r\n}\r\n\r\nfunction renderStudyHelp(item, help) {\r\n  const explanation = card.querySelector(\".study-explanation\");\r\n  const translation = card.querySelector(\".sentence-translation\");\r\n\r\n  if (explanation) {\r\n    explanation.innerHTML = renderHighlightedText(help.whyItMatters || item.explanation, help.keyPhrase || item.keyPhrase || item.target);\r\n  }\r\n\r\n  if (translation) {\r\n    translation.textContent = help.translation || getTranslation(item);\r\n  }\r\n}\r\n\r\nfunction renderHighlightedText(text, keyPhrase) {\r\n  const escaped = escapeHtml(text);\r\n  const phrase = String(keyPhrase || \"\").trim();\r\n\r\n  if (!phrase) {\r\n    return escaped;\r\n  }\r\n\r\n  const pattern = new RegExp(`\\\\b${escapeRegExp(escapeHtml(phrase))}\\\\b`, \"i\");\r\n  return escaped.replace(pattern, (match) => `<strong>${match}</strong>`);\r\n}\r\n\r\nfunction escapeRegExp(value) {\r\n  return value.replace(/[.*+?^${}()|[\\]\\\\]/g, \"\\\\$&\");\r\n}\r\n\r\nfunction normaliseWord(value) {\r\n  return String(value).toLowerCase().replace(/^[^a-z0-9]+|[^a-z0-9]+$/g, \"\");\r\n}\r\n\r\nfunction getTargetLanguage() {\r\n  return localStorage.getItem(\"studyTargetLanguage\") || localStorage.getItem(\"readerTargetLanguage\") || \"Turkish\";\r\n}\r\n\r\nfunction getTranslation(item, language = getTargetLanguage()) {\r\n  return item.translations?.[language] || item.translations?.Turkish || \"\";\r\n}\r\n\r\nfunction escapeHtml(value) {\r\n  return String(value).replace(/[&<>\"']/g, (char) => ({\r\n    \"&\": \"&amp;\",\r\n    \"<\": \"&lt;\",\r\n    \">\": \"&gt;\",\r\n    '\"': \"&quot;\",\r\n    \"'\": \"&#039;\"\r\n  })[char]);\r\n}\r\n\r\nfunction wait(ms) {\r\n  return new Promise((resolve) => window.setTimeout(resolve, ms));\r\n}\r\n\r\nfunction renderMuteIcon() {\r\n  if (muted) {\r\n    return `\r\n      <svg aria-hidden=\"true\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\">\r\n        <path d=\"M11 5 6 9H3v6h3l5 4V5Z\" />\r\n        <path d=\"m22 9-6 6\" />\r\n        <path d=\"m16 9 6 6\" />\r\n      </svg>\r\n    `;\r\n  }\r\n\r\n  return `\r\n    <svg aria-hidden=\"true\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\">\r\n      <path d=\"M11 5 6 9H3v6h3l5 4V5Z\" />\r\n      <path d=\"M15.5 8.5a5 5 0 0 1 0 7\" />\r\n      <path d=\"M18.5 6a9 9 0 0 1 0 12\" />\r\n    </svg>\r\n  `;\r\n}\r\n"
  },
  "/plumber-example.mp3": {
    "contentType": "audio/mpeg",
    "immutable": true,
    "base64": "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idM56qteq1zUWqv/6157z2qnIouC5HGigr+i6kxBTUUzLjEwMKqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqv/7ksScg9jJ6OoMJNWIAAA0gAAABKqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqo="
  },
  "/favicon.ico": {
    "contentType": "image/svg+xml",
    "immutable": true,
    "body": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 32 32\"><rect width=\"32\" height=\"32\" rx=\"7\" fill=\"#f7f6f2\"/><path d=\"M8 18c6-7 10-7 16 0\" fill=\"none\" stroke=\"#211d18\" stroke-width=\"2.6\" stroke-linecap=\"round\"/><path d=\"M10 23h12\" stroke=\"#211d18\" stroke-width=\"2.6\" stroke-linecap=\"round\"/></svg>"
  }
};

const STATIC_SHORT_CACHE_SECONDS = 300;
const STATIC_LONG_CACHE_SECONDS = 31536000;

async function serveStatic(request, pathname) {
  const asset = STATIC_ASSETS[pathname];

  if (!asset) {
    return new Response("Not found.", {
      status: 404,
      headers: {
        "content-type": "text/plain; charset=utf-8",
        "cache-control": "public, max-age=60",
        "expires": staticFutureDate(60)
      }
    });
  }

  const maxAge = asset.immutable ? STATIC_LONG_CACHE_SECONDS : STATIC_SHORT_CACHE_SECONDS;
  const headers = {
    "content-type": asset.contentType,
    "cache-control": asset.revalidate
      ? "no-cache"
      : asset.immutable
        ? `public, max-age=${maxAge}, immutable`
        : `public, max-age=${maxAge}`,
    "expires": asset.revalidate ? "0" : staticFutureDate(maxAge)
  }

  return new Response(asset.base64 ? staticBase64ToBytes(asset.base64) : asset.body, {
    headers
  });
}

function staticFutureDate(seconds) {
  return new Date(Date.now() + seconds * 1000).toUTCString();
}

function staticBase64ToBytes(base64) {
  const binary = atob(base64);
  const bytes = new Uint8Array(binary.length);

  for (let index = 0; index < binary.length; index += 1) {
    bytes[index] = binary.charCodeAt(index);
  }

  return bytes;
}

// text-pipeline.mjs — display text vs speech text vs mapping.
//
// The core idea: what the reader SHOWS and what the voice READS are two
// different strings, and we keep an explicit map between them.
//
//   parseBlocks(text)      → blocks (headings / paragraphs) with display text
//   typographize(text)     → ebook-quality display text (curly quotes, …, —)
//   buildSpeech(blocks)    → { speechText, tokens, notes, warnings }
//        tokens carry display word + the speech fragment(s) it is spoken as,
//        with exact char ranges inside speechText.
//   mapAlignment(...)      → per-token start/end seconds, mapped back from the
//        ElevenLabs alignment (exact char map when possible, word-level
//        alignment otherwise), plus a QA report. Never assumed 1:1.
//
// Speech rules are a priority-ordered table (SPEECH_RULES). A new bug becomes
// one new row + one test fixture.

// ───────────────────────────── number words ─────────────────────────────

const ONES = ["zero", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine", "ten",
  "eleven", "twelve", "thirteen", "fourteen", "fifteen", "sixteen", "seventeen", "eighteen", "nineteen"];
const TENS = ["", "", "twenty", "thirty", "forty", "fifty", "sixty", "seventy", "eighty", "ninety"];

function under100(n) {
  if (n < 20) return ONES[n];
  const t = TENS[Math.floor(n / 10)];
  const o = n % 10;
  return o ? `${t} ${ONES[o]}` : t;
}

function under1000(n) {
  if (n < 100) return under100(n);
  const h = ONES[Math.floor(n / 100)] + " hundred";
  const rest = n % 100;
  return rest ? `${h} ${under100(rest)}` : h;
}

function numberToWords(value) {
  let n = Math.trunc(Math.abs(Number(value)));
  if (!Number.isFinite(n)) return String(value);
  if (n === 0) return "zero";
  if (n > 999999999) return String(value); // out of range: leave for the voice
  const parts = [];
  const scales = [[1000000, "million"], [1000, "thousand"]];
  for (const [size, name] of scales) {
    if (n >= size) {
      const count = Math.floor(n / size);
      parts.push(`${under1000(count)} ${name}`);
      n %= size;
    }
  }
  if (n > 0 || parts.length === 0) parts.push(under1000(n));
  return parts.join(" ");
}

const ORDINAL_ONES = {
  zero: "zeroth", one: "first", two: "second", three: "third", four: "fourth", five: "fifth",
  six: "sixth", seven: "seventh", eight: "eighth", nine: "ninth", ten: "tenth",
  eleven: "eleventh", twelve: "twelfth", thirteen: "thirteenth", fourteen: "fourteenth",
  fifteen: "fifteenth", sixteen: "sixteenth", seventeen: "seventeenth", eighteen: "eighteenth",
  nineteen: "nineteenth"
};
const ORDINAL_TENS = {
  twenty: "twentieth", thirty: "thirtieth", forty: "fortieth", fifty: "fiftieth",
  sixty: "sixtieth", seventy: "seventieth", eighty: "eightieth", ninety: "ninetieth"
};

function ordinalToWords(value) {
  const n = Math.trunc(Math.abs(Number(value)));
  if (!Number.isFinite(n) || n > 9999) return `${value}th`;
  if (n === 0) return "zeroth";
  if (n < 20) return ORDINAL_ONES[ONES[n]];
  if (n < 100) {
    const t = TENS[Math.floor(n / 10)];
    const o = n % 10;
    return o ? `${t} ${ORDINAL_ONES[ONES[o]]}` : ORDINAL_TENS[t];
  }
  const head = under1000(n - (n % 10));
  const rest = n % 10;
  return rest ? `${head} ${ORDINAL_ONES[ONES[rest]]}` : `${head}th`;
}

function yearToWords(value) {
  const y = Math.trunc(Math.abs(Number(value)));
  if (!Number.isFinite(y)) return String(value);
  if (y >= 1000 && y <= 1999) {
    const high = Math.floor(y / 100);
    const low = y % 100;
    if (low === 0) return `${ONES[high]} hundred`;
    if (low < 10) return `${ONES[high]} oh ${ONES[low]}`;
    return `${ONES[high]} ${under100(low)}`;
  }
  if (y >= 2000 && y <= 2009) {
    return y === 2000 ? "two thousand" : `two thousand ${ONES[y - 2000]}`;
  }
  if (y >= 2010 && y <= 2099) {
    return `twenty ${under100(y - 2000)}`;
  }
  return numberToWords(y);
}

function minutesToWords(m) {
  if (m === 0) return "";
  if (m < 10) return `oh ${ONES[m]}`;
  return under100(m);
}

function meridiemWord(raw) {
  return /^a/i.test(raw) ? "a.m." : "p.m.";
}

function hourWord(h) {
  const hour = h % 12 === 0 ? 12 : h % 12;
  return ONES[hour];
}

// ───────────────────────────── speech rules ─────────────────────────────
// Priority order: first rule to claim a span of the display text wins.
// `toSpeech(match, text, start)` returns the spoken replacement, or null to
// decline (leaving the span for later rules / verbatim).

const SPEECH_RULES = [
  {
    name: "time with meridiem",
    re: /\b(\d{1,2}):([0-5]\d)\s*(a\.?\s?m\.?|p\.?\s?m\.?|am|pm)\b/gi,
    toSpeech(m) {
      const h = Number(m[1]);
      if (h > 23) return null;
      const mins = minutesToWords(Number(m[2]));
      return [hourWord(h), mins, meridiemWord(m[3])].filter(Boolean).join(" ");
    }
  },
  {
    name: "time with meridiem, no colon",
    re: /\b(\d{1,2})\s*(a\.?\s?m\.?|p\.?\s?m\.?|am|pm)\b/gi,
    toSpeech(m) {
      const h = Number(m[1]);
      if (h > 23) return null;
      return `${hourWord(h)} ${meridiemWord(m[2])}`;
    }
  },
  {
    name: "clock time",
    re: /\b(\d{1,2}):([0-5]\d)\b/g,
    toSpeech(m) {
      const h = Number(m[1]);
      if (h > 23) return null;
      const mins = minutesToWords(Number(m[2]));
      return mins ? `${hourWord(h)} ${mins}` : `${hourWord(h)} o'clock`;
    }
  },
  {
    name: "money",
    // "$9 billion" -> "nine billion dollars"; scale words (and their casual
    // forms bn/k/m) travel with the amount; unit is always plural with a scale
    re: /([£$€])\s?(\d{1,3}(?:,\d{3})+|\d+(?:[.]\d+)?)(?:\s?((?:hundred|thousand|million|billion|trillion)s?|bn|k|m))?\b/gi,
    toSpeech(m) {
      const unit = m[1] === "£" ? "pound" : m[1] === "€" ? "euro" : "dollar";
      const scale = m[3]
        ? { hundred: "hundred", thousand: "thousand", million: "million", billion: "billion", trillion: "trillion", bn: "billion", k: "thousand", m: "million" }[m[3].toLowerCase().replace(/s$/, "")]
        : null;
      const whole = m[2].split(".")[0].replace(/,/g, "");
      const frac = m[2].split(".")[1] || "";
      const amount = Number(whole);
      if (!Number.isFinite(amount)) return null;

      const wholeWords = numberToWords(whole);
      const decimalWords = frac ? `${wholeWords} point ${frac.split("").map((d) => ONES[Number(d)]).join(" ")}` : wholeWords;

      if (scale) return `${decimalWords} ${scale} ${unit}s`;
      if (frac.length === 2) return `${wholeWords} ${unit}${amount === 1 ? "" : "s"} ${under100(Number(frac))}`;
      return `${decimalWords} ${unit}${amount === 1 ? "" : "s"}`;
    }
  },
  {
    name: "percent",
    re: /(\d{1,3}(?:,\d{3})*|\d+)(?:[.](\d+))?\s?%/g,
    toSpeech(m) {
      const n = m[1].replace(/,/g, "");
      const spoken = m[2] ? `${numberToWords(n)} point ${m[2].split("").map((d) => ONES[Number(d)]).join(" ")}`
        : numberToWords(n);
      return `${spoken} percent`;
    }
  },
  {
    name: "ordinal",
    re: /\b(\d{1,4})(st|nd|rd|th)\b/gi,
    toSpeech(m) {
      return ordinalToWords(Number(m[1]));
    }
  },
  {
    name: "year",
    re: /\b(1[0-9]{3}|20[0-9]{2})\b/g,
    toSpeech(m) {
      return yearToWords(Number(m[1]));
    }
  },
  {
    name: "decimal number",
    re: /\b(\d{1,3}(?:,\d{3})*|\d+)\.(\d+)\b/g,
    toSpeech(m) {
      const whole = numberToWords(m[1].replace(/,/g, ""));
      const digits = m[2].split("").map((d) => ONES[Number(d)]).join(" ");
      return `${whole} point ${digits}`;
    }
  },
  {
    name: "whole number",
    re: /\b\d{1,3}(?:,\d{3})+\b|\b\d+\b/g,
    toSpeech(m) {
      return numberToWords(m[0].replace(/,/g, ""));
    }
  },
  {
    name: "abbreviation",
    re: /\b(Mr|Mrs|Ms|Dr|Prof|Sr|Jr)\.|\be\.?\s?g\.|\bi\.?\s?e\.|\betc\.|\bvs\.?|\bNo\.(?=\s?\d)/gi,
    toSpeech(m) {
      const key = m[0].toLowerCase().replace(/[.\s]/g, "");
      const map = {
        mr: "mister", mrs: "missus", ms: "miz", dr: "doctor", prof: "professor",
        sr: "senior", jr: "junior", eg: "for example", ie: "that is",
        etc: "et cetera", vs: "versus", no: "number"
      };
      return map[key] || null;
    }
  },
  {
    name: "symbols",
    re: /[&§°]/g,
    toSpeech(m) {
      return { "&": "and", "§": "section", "°": " degrees" }[m[0]] || null;
    }
  },
  {
    name: "ellipsis",
    re: /(\.\s?\.\s?\.|…)/g,
    toSpeech() {
      return "...";
    }
  },
  {
    name: "dash pause",
    // a standalone dash (spaced hyphen, 2+ hyphens, en or em dash) = a pause
    re: /(?<=\s)(?:-{1,}|[—–]+)(?=\s|$)|[—–]+|-{2,}/g,
    toSpeech() {
      return ",";
    }
  }
];

// ───────────────────────────── parse + typography ─────────────────────────────

function typographize(text) {
  let s = String(text ?? "").replace(/\r\n?/g, "\n");

  // stray combining marks (footnote markers like "̊" in web pastes) render as
  // floating junk and become meaningless tokens — strip any mark that is NOT
  // attached to a base letter (decomposed accents survive)
  s = s.replace(/(?<!\p{L})\p{M}/gu, "");

  // dashes: hyphen runs and spaced em dashes become a closed-up em dash (book style)
  s = s.replace(/(\S)\s*--+\s*(\S)/g, "$1—$2");
  s = s.replace(/--+/g, "—");
  s = s.replace(/(\S)\s*—\s*(\S)/g, "$1—$2");

  // ellipsis
  s = s.replace(/\.\s?\.\s?\./g, "…");

  // apostrophes inside words → ’
  s = s.replace(/([A-Za-z])'([A-Za-z])/g, "$1’$2");

  // straight double quotes → curly pairs (by open/close position)
  s = s.replace(/(^|[\s(\[{—–-])"/g, "$1“");
  s = s.replace(/"/g, "”");

  // remaining straight single quotes: opening at a boundary, closing otherwise
  s = s.replace(/(^|[\s(\[{“—–-])'/g, "$1‘");
  s = s.replace(/'/g, "’");

  // tidy spaces and blank lines
  s = s.replace(/[ \t]+/g, " ");
  s = s.replace(/[ \t]+\n/g, "\n");
  s = s.replace(/\n{3,}/g, "\n\n");
  return s.trim();
}

function looksLikeHeading(line) {
  return (
    line.length <= 70 &&
    !/[.!?:;…”’)]$/.test(line) &&
    /^[\p{L}\p{N}“‘"'(]/u.test(line)
  );
}

// Line-structured fiction: a line that OPENS speech begins a new block, and
// so does a line that FOLLOWS closed speech (narrative resumes). Everything
// else is a typographic wrap and merges — the standing rule for hard-wrapped
// prose. Possessives ending in bare ’ do NOT close speech (boys’\nreputation).
const OPEN_SPEECH = /^[“"‘'—–]/;
const CLOSE_SPEECH_DOUBLE = /[”"][.!?…]?$/;
const CLOSE_SPEECH_SINGLE = /[.!?…][’']$/;

function startsNewBlock(prevLine, line) {
  return OPEN_SPEECH.test(line)
    || CLOSE_SPEECH_DOUBLE.test(prevLine)
    || CLOSE_SPEECH_SINGLE.test(prevLine);
}

function parseBlocks(text) {
  const src = String(text ?? "").replace(/\r\n?/g, "\n").trim();
  if (!src) return [];

  const chunks = src.split(/\n{2,}/).map((c) => c.trim()).filter(Boolean);
  const blocks = [];

  for (const chunk of chunks) {
    const lines = chunk.split("\n").map((l) => l.trim()).filter(Boolean);
    let buffer = [];

    const flush = () => {
      if (!buffer.length) return;
      const merged = buffer.join(" ");
      if (buffer.length === 1 && looksLikeHeading(merged)) {
        blocks.push({ type: "heading", level: 2, text: merged });
      } else {
        blocks.push({ type: "paragraph", level: 0, text: merged });
      }
      buffer = [];
    };

    for (const line of lines) {
      const hash = line.match(/^#{1,6}\s+(.+)$/);
      if (hash) {
        flush();
        blocks.push({ type: "heading", level: 2, text: hash[1].trim() });
        continue;
      }
      if (buffer.length && startsNewBlock(buffer[buffer.length - 1], line)) flush();
      buffer.push(line);
    }
    flush();
  }

  return blocks;
}

// ───────────────────────────── tokens + speech build ─────────────────────────────

function lookupForm(word) {
  return String(word)
    .replace(/^[^\p{L}\p{N}'’]+|[^\p{L}\p{N}'’]+$/gu, "")
    .replace(/’/g, "'");
}

function isToken(word) {
  return /\p{L}|\p{N}/u.test(word);
}

// A display token may join separate words (closed-up em dashes: "still—nobody").
// Each word must be its own karaoke unit, so split after every dash; a part
// that is only punctuation (a leading "—Wait") merges into the next part.
function splitDisplayToken(word) {
  const parts = [];
  let buffer = "";
  for (const char of word) {
    buffer += char;
    if (char === "—" || char === "–") {
      parts.push(buffer);
      buffer = "";
    }
  }
  if (buffer) parts.push(buffer);

  const out = [];
  for (let i = 0; i < parts.length; i += 1) {
    let part = parts[i];
    while (!isToken(part) && i + 1 < parts.length) {
      i += 1;
      part += parts[i];
    }
    out.push(part);
  }
  return out;
}

function joinSpeechParts(parts) {
  let out = "";
  for (let p of parts) {
    if (!p) continue;
    if (!out) { out = p; continue; }
    // never double up the same punctuation ("a.m." + ".)" stays "a.m.)")
    while (p.length && /[.,;:!?…]/.test(p[0]) && out.endsWith(p[0])) {
      p = p.slice(1);
    }
    if (!p) continue;
    out += (/^[.,;:!?…)\]"”’]/.test(p) ? "" : " ") + p;
  }
  return out;
}

// A heading has no ending punctuation by definition, so the voice runs straight
// on into the body (measured: comma intonation + 0.3s silence). Every block's
// speech gets a sentence stop, and section boundaries get an explicit SSML
// break = falling closure + ~1.5s of silence (Scribe-measured). Display text
// is untouched. ElevenLabs' alignment covers the break tag characters exactly
// as sent, so the token mapping is unaffected.
const SPEECH_STOP = /[.!?…][^\p{L}\p{N}]*$/u;
const HEADING_BREAK = '<break time="1.2s" />';

function closeSentence(speech) {
  if (!speech || SPEECH_STOP.test(speech)) return speech;
  return `${speech}.`;
}

function applySpeechRules(text) {
  const taken = new Array(text.length).fill(false);
  const replacements = [];
  const notes = [];
  const seenNotes = new Set();

  for (const rule of SPEECH_RULES) {
    rule.re.lastIndex = 0;
    let m;
    while ((m = rule.re.exec(text))) {
      if (m[0].length === 0) { rule.re.lastIndex += 1; continue; }
      const start = m.index;
      const end = start + m[0].length;
      let overlaps = false;
      for (let i = start; i < end; i += 1) {
        if (taken[i]) { overlaps = true; break; }
      }
      if (overlaps) continue;

      const speech = rule.toSpeech(m, text, start);
      if (speech == null || speech === m[0]) {
        if (speech === m[0]) {
          for (let i = start; i < end; i += 1) taken[i] = true;
          replacements.push({ start, end, speech, rule: rule.name });
        }
        continue;
      }

      for (let i = start; i < end; i += 1) taken[i] = true;
      replacements.push({ start, end, speech, rule: rule.name });

      const note = `“${m[0].replace(/\s+/g, " ")}” → spoken as “${speech}”`;
      if (!seenNotes.has(note)) {
        seenNotes.add(note);
        notes.push(note);
      }
    }
  }

  replacements.sort((a, b) => a.start - b.start);

  // verbatim gaps
  const segments = [];
  let cursor = 0;
  for (const r of replacements) {
    if (r.start > cursor) segments.push({ start: cursor, end: r.start, speech: null });
    segments.push(r);
    cursor = r.end;
  }
  if (cursor < text.length) segments.push({ start: cursor, end: text.length, speech: null });

  return { segments, notes };
}

function buildSpeech(blocks) {
  const tokens = [];
  const notes = [];
  const warnings = [];
  const blockSpeech = [];

  blocks.forEach((block, blockIndex) => {
    const text = block.text;
    const { segments, notes: ruleNotes } = applySpeechRules(text);
    notes.push(...ruleNotes.filter((n) => !notes.includes(n)));

    // tokens with their char spans in the block text
    const blockTokens = [];
    const re = /\S+/g;
    let m;
    while ((m = re.exec(text))) {
      const parts = splitDisplayToken(m[0]);
      let offset = m.index;
      parts.forEach((part, partIndex) => {
        blockTokens.push({
          word: part,
          lookup: lookupForm(part),
          block: blockIndex,
          glued: partIndex > 0,
          start: offset,
          end: offset + part.length,
          pieces: []
        });
        offset += part.length;
      });
    }

    // distribute replacement speech across the tokens it covers
    for (const seg of segments) {
      if (seg.speech == null) {
        const slice = text.slice(seg.start, seg.end);
        if (!slice.trim()) continue; // whitespace gaps: the joiner provides spacing
        for (const tok of blockTokens) {
          const from = Math.max(seg.start, tok.start);
          const to = Math.min(seg.end, tok.end);
          if (from < to) tok.pieces.push(text.slice(from, to));
        }
        continue;
      }

      const covered = blockTokens.filter((tok) => tok.start < seg.end && tok.end > seg.start);
      if (covered.length === 0) continue;
      const speechWords = seg.speech.split(/\s+/).filter(Boolean);
      if (covered.length === 1) {
        covered[0].pieces.push(seg.speech);
        continue;
      }
      // spread the spoken words over the covered display tokens, in order
      covered.forEach((tok, i) => {
        const from = Math.floor((i * speechWords.length) / covered.length);
        const to = i === covered.length - 1
          ? speechWords.length
          : Math.floor(((i + 1) * speechWords.length) / covered.length);
        const chunk = speechWords.slice(from, to);
        if (chunk.length) tok.pieces.push(chunk.join(" "));
      });
    }

    for (const tok of blockTokens) {
      tok.speech = joinSpeechParts(tok.pieces);
      delete tok.pieces;
      delete tok.start;
      delete tok.end;
      if (!isToken(tok.word)) warnings.push(`non-word token “${tok.word}” has no meaning to look up`);
      tokens.push(tok);
    }

    blockSpeech.push(joinSpeechParts(blockTokens.map((t) => t.speech)));
  });

  // section boundaries (either side is a heading) get the explicit pause;
  // body paragraphs keep their natural sentence flow
  let speechText = "";
  blocks.forEach((block, i) => {
    const speech = closeSentence(blockSpeech[i]);
    if (i > 0) {
      const sectionBoundary = block.type === "heading" || blocks[i - 1].type === "heading";
      speechText += sectionBoundary ? `\n${HEADING_BREAK}\n\n` : "\n\n";
    }
    speechText += speech;
  });

  // exact char ranges inside speechText (strategy A)
  let pos = 0;
  tokens.forEach((tok) => {
    if (!tok.speech) { tok.speechStart = -1; tok.speechEnd = -1; return; }
    const idx = speechText.indexOf(tok.speech, pos);
    tok.speechStart = idx === -1 ? -1 : idx;
    tok.speechEnd = idx === -1 ? -1 : idx + tok.speech.length;
    if (idx !== -1) pos = idx + tok.speech.length;
  });

  return { speechText, tokens, notes, warnings };
}

// ───────────────────────────── alignment mapping ─────────────────────────────

function alignmentWords(alignment) {
  const characters = alignment?.characters || [];
  const starts = alignment?.character_start_times_seconds || [];
  const ends = alignment?.character_end_times_seconds || [];
  const words = [];
  let current = "";
  let wordStart = null;
  let lastEnd = null;

  characters.forEach((char, index) => {
    if (/\s/.test(char)) {
      if (current) {
        words.push({ word: current, start: wordStart, end: lastEnd });
        current = "";
        wordStart = null;
      }
      return;
    }
    if (wordStart === null) wordStart = starts[index];
    current += char;
    lastEnd = ends[index];
  });
  if (current) words.push({ word: current, start: wordStart, end: lastEnd });
  return words;
}

function normWord(w) {
  return String(w).toLowerCase().replace(/[^\p{L}\p{N}]/gu, "");
}

// Canonical units for a word: transcription services write digits ("2:00",
// "19th", "50%", "1984") where our speech text has words ("two", "nineteenth",
// "fifty percent", "nineteen eighty four"). Expanding both sides through the
// same canonical form lets the matcher recognise either spelling.
// Exported for the speak-drill matcher (src/drill.mjs) — one canonicalisation
// for every text↔speech matching in the app.
function canonUnits(raw) {
  const t = String(raw).trim().replace(/^[("“‘\[']+|[).,;:!?"”’\]']+$/g, "");
  if (!t) return [];

  // hyphen/space compounds: our "navy-blue" must match a transcription's
  // "navy blue" or its own "navy-blue" — both become [navy, blue]
  if (/[\s-]/.test(t) && !/^\d/.test(t)) {
    return t.split(/[\s-]+/).flatMap((p) => canonUnits(p));
  }

  const time = t.match(/^(\d{1,2}):([0-5]\d)\s*(a\.?\s?m\.?|p\.?\s?m\.?)?$/i);
  if (time) {
    const h = Number(time[1]);
    if (h <= 23) {
      const units = [hourWord(h)];
      const mm = Number(time[2]);
      if (mm) units.push(...minutesToWords(mm).split(" "));
      if (time[3]) units.push(meridiemWord(time[3]));
      return units.map(normWord).filter(Boolean);
    }
  }

  const ord = t.match(/^(\d{1,4})(st|nd|rd|th)$/i);
  if (ord) return ordinalToWords(Number(ord[1])).split(" ").map(normWord);

  const pct = t.match(/^(\d{1,3}(?:,\d{3})+|\d+)(?:\.(\d+))?\s*%$/);
  if (pct) {
    const units = pct[2]
      ? `${numberToWords(pct[1].replace(/,/g, ""))} point ${pct[2].split("").map((d) => ONES[Number(d)]).join(" ")}`
      : numberToWords(pct[1].replace(/,/g, ""));
    return [...units.split(" "), "percent"].map(normWord);
  }

  const dec = t.match(/^(\d{1,3}(?:,\d{3})+|\d+)\.(\d+)$/);
  if (dec) {
    return [
      ...numberToWords(dec[1].replace(/,/g, "")).split(" "),
      "point",
      ...dec[2].split("").map((d) => ONES[Number(d)])
    ].map(normWord);
  }

  const int = t.match(/^(\d{1,3}(?:,\d{3})+|\d+)$/);
  if (int) {
    const clean = int[1].replace(/,/g, "");
    // our own speech rules read 4-digit numbers as years — stay symmetric
    const words = /^\d{4}$/.test(clean) && Number(clean) >= 1000 && Number(clean) <= 2999
      ? yearToWords(Number(clean))
      : numberToWords(clean);
    return words.split(" ").map(normWord);
  }

  return [normWord(t)].filter(Boolean);
}

{ normWord };

// Word-level mapping: match expected speech words (from the token map) against
// measured word timings and hand each display token its window. Used for the
// alignment fallback AND for Scribe ground-truth timings (which measure the
// audio itself — synthesis alignments can compress pauses and drift).
function mapWordsToTokens(actualWords, speechText, tokens, via = "aligned") {
  const warnings = [];
  const report = { strategy: via, timedTokens: 0, totalTokens: tokens.length, monotonic: true };

  const expected = [];
  tokens.forEach((tok, tokenIndex) => {
    for (const w of tok.speech.split(/\s+/).filter(Boolean)) {
      for (const unit of canonUnits(w)) expected.push({ norm: unit, tokenIndex });
    }
  });

  const actual = [];
  actualWords.forEach((word, ai) => {
    for (const unit of canonUnits(word.word)) actual.push({ norm: unit, ai });
  });

  // greedy walk with a small lookahead window (both sequences are near-identical)
  const matched = [];
  let ei = 0;
  let ai = 0;
  while (ei < expected.length && ai < actual.length) {
    if (expected[ei].norm && expected[ei].norm === actual[ai].norm) {
      matched.push({ ei, ai });
      ei += 1;
      ai += 1;
      continue;
    }
    let resolved = false;
    for (let w = 1; w <= 8 && !resolved; w += 1) {
      if (ai + w < actual.length && expected[ei].norm === actual[ai + w].norm) {
        ai += w;
        resolved = true;
      } else if (ei + w < expected.length && expected[ei + w].norm === actual[ai].norm) {
        ei += w;
        resolved = true;
      }
    }
    if (!resolved) {
      ei += 1;
      ai += 1;
    }
  }

  const byToken = new Map();
  for (const { ei: e, ai: a } of matched) {
    const tokenIndex = expected[e].tokenIndex;
    const src = actualWords[actual[a].ai];
    const entry = byToken.get(tokenIndex) || { start: Infinity, end: -Infinity };
    entry.start = Math.min(entry.start, src.start);
    entry.end = Math.max(entry.end, src.end);
    byToken.set(tokenIndex, entry);
  }

  report.timedTokens = byToken.size;
  const coverage = expected.length ? matched.length / expected.length : 0;
  if (coverage < 0.6 || byToken.size === 0) {
    warnings.push(`only ${Math.round(coverage * 100)}% of the spoken words could be matched to timings`);
    return { ok: false, tokens, report, warnings };
  }

  // fill gaps by interpolation so every display token has a usable time
  let lastEnd = 0;
  tokens.forEach((tok, i) => {
    const hit = byToken.get(i);
    if (hit) {
      tok.start = hit.start;
      tok.end = hit.end;
      lastEnd = hit.end;
    } else {
      const next = byToken.get(i + 1);
      tok.start = lastEnd;
      tok.end = next ? next.start : lastEnd;
      warnings.push(`“${tok.word}” had no spoken match — timed by interpolation`);
    }
  });
  report.timedTokens = tokens.filter((t) => Number.isFinite(t.start)).length;

  // sanity: monotonic-ish, finite times
  let prevEnd = -Infinity;
  for (const tok of tokens) {
    if (!Number.isFinite(tok.start) || !Number.isFinite(tok.end)) {
      report.monotonic = false;
      tok.start = Number.isFinite(tok.start) ? tok.start : 0;
      tok.end = Number.isFinite(tok.end) ? tok.end : tok.start;
    }
    if (tok.start < prevEnd - 0.75) report.monotonic = false;
    prevEnd = Math.max(prevEnd, tok.end);
  }

  return { ok: report.timedTokens > 0, tokens, report, warnings };
}

function mapAlignment(alignment, speechText, tokens) {
  const warnings = [];
  const characters = alignment?.characters || [];
  const starts = alignment?.character_start_times_seconds || [];
  const ends = alignment?.character_end_times_seconds || [];
  const report = { strategy: null, timedTokens: 0, totalTokens: tokens.length, monotonic: true };

  if (!characters.length) {
    return { ok: false, tokens, report, warnings: ["the voice service returned no timing data"] };
  }

  // strategy A — the alignment covers our exact speech string
  const joined = characters.join("");
  if (joined === speechText && tokens.some((t) => t.speechStart >= 0)) {
    report.strategy = "exact";
    let lastEnd = 0;
    for (const tok of tokens) {
      if (tok.speechStart >= 0 && tok.speechEnd > tok.speechStart) {
        tok.start = starts[tok.speechStart];
        tok.end = ends[tok.speechEnd - 1];
        lastEnd = tok.end;
      } else {
        tok.start = lastEnd;
        tok.end = lastEnd;
      }
    }
    // tokens with no spoken fragment borrow a moment from their neighbours
    tokens.forEach((tok, i) => {
      if (tok.end > tok.start) return;
      const next = tokens.slice(i + 1).find((t) => t.end > t.start);
      tok.end = next ? Math.max(tok.start, next.start) : lastEnd;
    });
    report.timedTokens = tokens.filter((t) => t.end > t.start).length;
  } else {
    // strategy B — the alignment's words mapped onto the tokens (tolerates
    // whitespace / minor normalization drift)
    return mapWordsToTokens(alignmentWords(alignment), speechText, tokens, "aligned");
  }

  // sanity: monotonic-ish, finite times
  let prevEnd = -Infinity;
  for (const tok of tokens) {
    if (!Number.isFinite(tok.start) || !Number.isFinite(tok.end)) {
      report.monotonic = false;
      tok.start = Number.isFinite(tok.start) ? tok.start : 0;
      tok.end = Number.isFinite(tok.end) ? tok.end : tok.start;
    }
    if (tok.start < prevEnd - 0.75) report.monotonic = false;
    prevEnd = Math.max(prevEnd, tok.end);
  }

  const ok = report.timedTokens > 0;
  return { ok, tokens, report, warnings };
}

// convenience: the whole pipeline from pasted text to a mapped page
function buildPage(text) {
  const display = typographize(text);
  const blocks = parseBlocks(display);
  const { speechText, tokens, notes, warnings } = buildSpeech(blocks);
  return { display, blocks, speechText, tokens, notes, warnings };
}

// Speak-drill scoring: match what a learner said against the target sentence.
//
// Design rules (from the accuracy review):
// - ASR evidence and sound judgement are separate layers. This module ONLY
//   reports what the recognizer heard: per-word status + substitution pairs
//   ("think" was heard as "sink"). The LLM ear (worker layer) interprets.
// - Never punish recognizer noise: words are graded at UNIT level through the
//   same canonUnits canonicalisation the reader's karaoke trusts, so
//   "twenty-one"/"21", "don't"/"dont" and number spellings always match.
// - Feel-good comes from framing and progress elsewhere; the numbers here
//   stay honest.


// Filler words the recognizer may add or the learner may say — never scored.
const FILLERS = new Set(["um", "uh", "erm", "er", "hmm", "mm", "mhm", "hm"]);

// Function words weigh less than content words when scoring.
const STOPWORDS = new Set([
  "a", "an", "the", "of", "to", "in", "on", "at", "for", "and", "or", "but",
  "is", "are", "was", "were", "be", "been", "am", "do", "does", "did", "so",
  "as", "that", "this", "it", "its", "you", "your", "i", "me", "my", "we",
  "us", "our", "they", "them", "their", "he", "she", "his", "her", "with",
  "from", "by", "up", "down", "out", "off", "than", "then", "there", "here",
  "would", "will", "can", "could", "should", "shall", "may", "might", "have",
  "has", "had", "not", "no", "if", "when", "who", "what", "which", "how"
]);

const weight = (norm) => (STOPWORDS.has(norm) ? 1 : 1.6);

// Display tokens for a target sentence: keep the printed word (punctuation
// and all) alongside its canonical units for matching. Every whitespace
// token is kept (even punctuation-only ones) so token indexes line up 1:1
// with the spans the browser renders.
function targetTokens(sentence) {
  return String(sentence)
    .split(/\s+/)
    .filter(Boolean)
    .map((display) => {
      const units = canonUnits(display);
      return {
        display,
        units,
        norm: units.join(" "),
        // no spoken units = nothing to score (punctuation-only tokens)
        weight: units.length ? Math.max(...units.map(weight)) : 0
      };
    });
}

function levenshtein(a, b) {
  if (Math.abs(a.length - b.length) > 2) return 99;
  const prev = Array.from({ length: b.length + 1 }, (_, i) => i);
  for (let i = 1; i <= a.length; i += 1) {
    let diag = prev[0];
    prev[0] = i;
    for (let j = 1; j <= b.length; j += 1) {
      const tmp = prev[j];
      prev[j] = Math.min(
        prev[j] + 1,
        prev[j - 1] + 1,
        diag + (a[i - 1] === b[j - 1] ? 0 : 1)
      );
      diag = tmp;
    }
  }
  return prev[b.length];
}

// "Near" = recognisably attempted: same word family ("walked"/"walk",
// "sinks"/"sink") or a one-letter miss ("thre"/"three").
function nearMatch(a, b) {
  if (a === b) return true;
  if (a.length >= 4 && b.length >= 4 && (a.startsWith(b) || b.startsWith(a))) {
    return Math.abs(a.length - b.length) <= 3;
  }
  return a.length >= 3 && b.length >= 3 && levenshtein(a, b) <= 1;
}

// Unit-level alignment (Needleman-Wunsch). Sequences are tiny (≤30 units),
// so the full DP is cheap and gives true alignments in the presence of
// substitutions and dropped words — the greedy walk in mapWordsToTokens is
// tuned for near-identical sequences and learner speech isn't that.
function alignUnits(expected, heard) {
  const n = expected.length;
  const m = heard.length;
  const gap = 1;
  const cost = (e, h) => (e === h ? 0 : nearMatch(e, h) ? 0.4 : 1.1);

  const dp = Array.from({ length: n + 1 }, () => new Float64Array(m + 1));
  for (let i = 1; i <= n; i += 1) dp[i][0] = i * gap;
  for (let j = 1; j <= m; j += 1) dp[0][j] = j * gap;
  for (let i = 1; i <= n; i += 1) {
    for (let j = 1; j <= m; j += 1) {
      dp[i][j] = Math.min(
        dp[i - 1][j - 1] + cost(expected[i - 1], heard[j - 1]),
        dp[i - 1][j] + gap,
        dp[i][j - 1] + gap
      );
    }
  }

  const ops = [];
  let i = n;
  let j = m;
  while (i > 0 || j > 0) {
    // tie-break order matters: preferring "miss" on equal cost makes
    // matches land LEFTMOST (heard words light the earliest plausible
    // target words) instead of drifting to later repeats — "I think"
    // must light the first "think", not the second.
    if (i > 0 && dp[i][j] === dp[i - 1][j] + gap) {
      ops.push({ type: "miss", e: expected[i - 1], hi: null });
      i -= 1;
    } else if (i > 0 && j > 0 &&
        dp[i][j] === dp[i - 1][j - 1] + cost(expected[i - 1], heard[j - 1])) {
      const e = expected[i - 1];
      const h = heard[j - 1];
      ops.push({ type: e === h ? "match" : nearMatch(e, h) ? "near" : "sub", e, h, hi: j - 1 });
      i -= 1;
      j -= 1;
    } else {
      ops.push({ type: "extra", h: heard[j - 1], hi: j - 1 });
      j -= 1;
    }
  }
  return ops.reverse();
}

// Match a target sentence against what the recognizer heard.
//   heardWords: [{ word, start, end }]  (Scribe shape, fillers allowed)
// Returns per-token status + substitution pairs + extra words.
function matchAttempt(sentence, heardWords) {
  const tokens = targetTokens(sentence);

  // Flatten both sides to canonical units; remember which token/heard-word
  // each unit came from so timings and evidence survive the expansion.
  const expected = [];
  tokens.forEach((tok, ti) => {
    for (const u of tok.units) expected.push({ norm: u, ti });
  });

  const heard = [];
  const keptWords = [];
  for (const w of heardWords || []) {
    const raw = String(w.word || "").trim();
    if (!raw || /^[[({].*[\])}]$/.test(raw)) continue; // audio events like [laughter]
    const units = canonUnits(raw);
    if (!units.length) continue;
    const fillers = units.every((u) => FILLERS.has(u));
    const idx = keptWords.length;
    keptWords.push({ display: raw, start: w.start, end: w.end, fillers });
    if (fillers) continue;
    for (const u of units) heard.push({ norm: u, wi: idx });
  }

  const ops = alignUnits(expected.map((e) => e.norm), heard.map((h) => h.norm));

  const perToken = tokens.map((tok, ti) => ({
    display: tok.display,
    ti,
    weight: tok.weight,
    status: "missed",
    heard: null,
    start: null,
    end: null,
    units: []
  }));
  const extras = [];
  const unitStatus = tokens.map(() => []);

  // Walk the ops in expected-order with a moving token pointer: expected
  // units were emitted token by token, so sequential ops map 1:1 in order.
  let expPtr = 0;
  for (const op of ops) {
    if (op.type === "extra") {
      const w = keptWords[heard[op.hi].wi];
      extras.push({ word: w.display, start: w.start, end: w.end });
      continue;
    }
    // consume expected units in order; "miss"/"match"/"near"/"sub" all
    // consume exactly one expected unit
    const expectedUnit = expected[expPtr];
    expPtr += 1;
    unitStatus[expectedUnit.ti].push(op);
    if (op.hi !== null && op.hi !== undefined) {
      const w = keptWords[heard[op.hi].wi];
      const t = perToken[expectedUnit.ti];
      t.start = t.start === null ? w.start : Math.min(t.start, w.start);
      t.end = t.end === null ? w.end : Math.max(t.end, w.end);
    }
  }

  for (const t of perToken) {
    const opsFor = unitStatus[t.ti];
    const heardBits = opsFor.filter((o) => o.hi !== null && o.hi !== undefined)
      .map((o) => keptWords[heard[o.hi].wi].display);
    t.heard = heardBits.length ? heardBits.join(" ") : null;

    // punctuation-only tokens carry nothing to say — never "missed"
    if (!tokens[t.ti].units.length) {
      t.status = "clean";
      continue;
    }
    const kinds = new Set(opsFor.map((o) => o.type));
    if (kinds.has("match") && !kinds.has("sub") && !kinds.has("miss") && !kinds.has("near")) {
      t.status = "clean";
    } else if (kinds.has("match") || kinds.has("near")) {
      // partially right ("thirty-three" heard "thirty-free")
      t.status = "near";
    } else if (t.heard) {
      t.status = "substituted";
    } else {
      t.status = "missed";
    }
  }

  return { tokens: perToken, extras };
}

// Delivery metrics: pace and hesitations vs the model take's timings.
// Pure measurement — no LLM, no opinions.
function deliveryMetrics(modelWords, heardWords, perToken) {
  const heard = (heardWords || []).filter((w) => Number.isFinite(w.end));
  const model = (modelWords || []).filter((w) => Number.isFinite(w.end));
  const out = {
    heardDuration: null, modelDuration: null, paceRatio: null,
    hesitations: 0, longestGap: 0, rhythmScore: null
  };
  if (!heard.length || !model.length) return out;

  const span = (ws) => Math.max(...ws.map((w) => w.end)) - Math.min(...ws.map((w) => w.start));
  // pace is measured on the TARGET sentence's own delivery (its token
  // windows), not the whole recording — a repeated line or stray audio at
  // the edges must never read as "slow"
  const tokenTimes = (perToken || []).filter((t) => Number.isFinite(t.start) && Number.isFinite(t.end));
  const spoken = (perToken || []).filter((t) => t.status !== "missed").length;
  const target = (perToken || []).length || 1;
  const useTokens = tokenTimes.length >= 2 && tokenTimes.length >= Math.max(2, target * 0.5);
  out.heardDuration = round2(useTokens ? span(tokenTimes) : span(heard));
  out.modelDuration = round2(span(model));

  const modelRate = model.length / out.modelDuration;   // words/sec
  const heardRate = spoken / out.heardDuration;
  out.paceRatio = out.modelDuration ? round2(heardRate / modelRate) : null;

  // internal gaps (between consecutive spoken words) — hesitations
  const sorted = [...heard].sort((a, b) => a.start - b.start);
  for (let i = 1; i < sorted.length; i += 1) {
    const gap = sorted[i].start - sorted[i - 1].end;
    if (gap > 0.6) {
      out.hesitations += 1;
      out.longestGap = Math.max(out.longestGap, gap);
    }
  }
  out.longestGap = round2(out.longestGap);

  let score = 100;
  // tempo band: 0.75x–1.33x the model's speed is natural STYLE — only
  // deviation beyond the band costs anything. Speaking slower is not a flaw.
  if (out.paceRatio !== null) {
    const deviation = Math.max(0, Math.abs(out.paceRatio - 1) - 0.25);
    score -= Math.min(25, deviation * 60);
  }
  score -= out.hesitations * 25;
  if (out.longestGap > 1.2) score -= 20;
  if (heard.length < target * 0.6) score -= 25; // gave up mid-sentence
  out.rhythmScore = Math.max(0, Math.round(score));
  return out;
}

const round2 = (n) => Math.round(n * 100) / 100;

const UNIT_POINTS = { match: 1, near: 0.6, sub: 0.25, miss: 0 };
const TOKEN_POINTS = { clean: 1, near: 0.6, substituted: 0.25, missed: 0 };

// Full score for an attempt. Two axes stay separate (intelligibility from the
// recognizer evidence; delivery from timing measurement) — never merged into
// one vanity number, but stars use a blend for the reward.
function scoreAttempt({ sentence, modelWords, heardWords }) {
  const { tokens, extras } = matchAttempt(sentence, heardWords);
  const metrics = deliveryMetrics(modelWords, heardWords, tokens);

  let got = 0;
  let total = 0;
  for (const t of tokens) {
    total += t.weight;
    got += t.weight * TOKEN_POINTS[t.status];
  }
  const intelligibility = total ? Math.round((got / total) * 100) : 0;

  const substitutions = tokens
    .filter((t) => t.status === "substituted" || t.status === "near")
    .filter((t) => t.heard && t.heard.toLowerCase() !== t.display.toLowerCase())
    .map((t) => ({ target: t.display, heard: t.heard }));

  const combined = Math.round(intelligibility * 0.72 + (metrics.rhythmScore ?? 0) * 0.28);
  let stars = combined >= 85 ? 3 : combined >= 65 ? 2 : combined >= 40 ? 1 : 0;
  // "Perfect" must never coexist with a red word: if a word didn't come
  // through, the reward caps at 2 stars however good the rest was
  const hasRed = tokens.some((t) => t.status === "substituted" || t.status === "missed");
  if (hasRed) stars = Math.min(stars, 2);

  return {
    tokens,
    extras,
    substitutions,
    metrics,
    intelligibility,
    combined,
    stars
  };
}

// ---------------------------------------------------------------------------
// THE MARKS — the glance layer. Pure mapping from scores to the three
// engraved semiotics' states: the Inked Line (a bar per word), the Two Waves
// (onset arrays), the ˈ (stress verdict). The SVGs only draw what this says.
// ---------------------------------------------------------------------------

function markStates({ tokens, stress, rhythm } = {}) {
  // the Inked Line: one bar per word — solid=came through, light=nearly,
  // hollow=wrong word, gap=missing
  const line = (tokens || []).map((t) => ({
    width: Math.max(4, Math.min(26, stripPunct(t.display || "•").length * 5 + 4)),
    state: t.status === "clean" ? "solid"
      : t.status === "near" ? "light"
      : t.status === "substituted" ? "hollow"
      : "gap"
  }));

  // the Two Waves: onset patterns (already normalised 0..1) — the ghost is
  // the model's beat, the navy is the learner's; matched = one clean stroke
  const waves = {
    model: (rhythm?.model || []).filter((x) => Number.isFinite(x)),
    user: (rhythm?.user || []).filter((x) => Number.isFinite(x))
  };

  // the ˈ: filled = the beat landed, hollow = flattened, over = punched
  const inversions = stress?.inversions || [];
  const stressState = !stress ? "none"
    : inversions.some((i) => i.kind === "over") ? "over"
    : inversions.some((i) => i.kind === "missed")
      || (Number.isFinite(stress.agreement) && stress.agreement < 0.5) ? "hollow"
      : "landed";

  return { line, waves, stress: stressState };
}

// ---------------------------------------------------------------------------
// THE WORD MARK — the sentence IS the scoreboard (anti-Duolingo: one clean
// sentence per screen, no chrome). Three sizes carry the stress aim, an
// underline carries connectedness, washes carry the stress verdict, ink
// colour carries word accuracy. All pure — fixtures pin every mapping.
// ---------------------------------------------------------------------------

// sizes from the answer key: the sentence's silhouette IS the stress profile
function sizeTiers(keyScores) {
  return (keyScores || []).map((s) => (s >= 0.75 ? "large" : s >= 0.4 ? "mid" : "small"));
}

// which adjacent words the MODEL joins — the target line's segments
// (connected speech shows as one stroke; breaks land at pauses)
function linkSegments(modelWindows, threshold = 0.15) {
  const links = [];
  for (let i = 0; i < (modelWindows || []).length - 1; i += 1) {
    const a = modelWindows[i];
    const b = modelWindows[i + 1];
    const gap = Number.isFinite(a?.end) && Number.isFinite(b?.start) ? b.start - a.end : null;
    links.push(gap !== null && gap <= threshold);
  }
  return links;
}

// the LEARNER's line over those segments: solid where they linked, wavy
// where they hesitated, broken where they fell behind or lost a word
function learnerLine(modelLinks, userTokens, behind = [], gapLimit = 0.35) {
  return (modelLinks || []).map((linked, i) => {
    if (!linked) return "none";
    const a = userTokens[i];
    const b = userTokens[i + 1];
    const lost = behind.includes(i) || behind.includes(i + 1)
      || !Number.isFinite(a?.start) || !Number.isFinite(b?.start);
    if (lost) return "broken";
    const gap = b.start - a.end;
    if (gap <= gapLimit) return "solid";
    return gap <= gapLimit * 2 ? "wavy" : "broken";
  });
}

// the WASH behind the words: where the learner's beat landed (warm), where
// it was punched too hard (amber), nothing where it was flattened. The same
// noise discipline as inversions: "over" needs score AND rank extremes.
function stressWash(modelScores, userScores) {
  const n = Math.min((modelScores || []).length, (userScores || []).length);
  const u = (userScores || []).slice(0, n);
  const m = (modelScores || []).slice(0, n);
  const ru = ranks(u);
  return Array.from({ length: n }, (_, i) => {
    if (m[i] >= 0.55 && u[i] >= 0.45) return "landed";
    if (u[i] >= 0.85 && m[i] <= 0.2 && ru[i] >= n - 1) return "over";
    return "none";
  });
}

// KEEP-UP: the pacer (its realised pop windows) leads, the learner chases —
// the game that makes reading aloud the point. A word counts as kept-up if
// the learner had STARTED it before the pacer moved on (window end + grace).
// Missed words are behind; being early always counts as kept-up; words the
// pop never reached (a stalled take) are never counted against anyone.
function keepUp(pacerWindows, userTokens, grace = 0.6) {
  const total = (userTokens || []).length;
  const behind = [];
  let kept = 0;
  for (let i = 0; i < total; i += 1) {
    const p = (pacerWindows || [])[i];
    const u = userTokens[i];
    if (!u) continue;
    if (!p || !Number.isFinite(p.end)) {
      if (Number.isFinite(u.start)) kept += 1;
      continue;
    }
    const ok = Number.isFinite(u.start) && u.start <= p.end + grace;
    if (ok) kept += 1;
    else behind.push(i);
  }
  return { kept, total, behind };
}

// Split a recording into attempts at LONG silences (> minGap seconds).
// Hesitations inside a sentence stay part of the attempt (they are measured
// as hesitations); only genuine gaps between tries split.
function splitAttempts(heardWords, minGap = 2.5) {
  const words = (heardWords || []).filter((w) => Number.isFinite(w.start) && Number.isFinite(w.end));
  const out = [];
  let cur = [];
  for (const w of words) {
    if (cur.length && w.start - cur[cur.length - 1].end > minGap) {
      out.push(cur);
      cur = [];
    }
    cur.push(w);
  }
  if (cur.length) out.push(cur);
  return out.length ? out : [heardWords || []];
}

// BEST ATTEMPT WINS: a recording may hold repeats or babble around the take.
// Scoring a MIX across copies produced phantom substitutions and false
// stress inversions (the doubled-take artifact that nagged clean takes) —
// each attempt is scored alone and the best one stands. Every attempt
// contains its own honest try, and babble around it can never hurt.
function scoreBestAttempt({ sentence, modelWords, heardWords, minGap = 2.5 }) {
  const segments = splitAttempts(heardWords, minGap);
  let best = null;
  let bestHeard = [];
  for (const seg of segments) {
    const r = scoreAttempt({ sentence, modelWords, heardWords: seg });
    if (!best || r.combined > best.combined) {
      best = r;
      bestHeard = seg;
    }
  }
  return { score: best, heardWords: bestHeard };
}

// Live prefix matching for the streaming pop-in: which target words have we
// heard SO FAR. Partials revise themselves ("I think 13." -> "I think 33 of
// them…"), so results are monotonic — words only ever refine (pending ->
// near -> heard) and never jump back. Pass the previous states in.
const LIVE_RANK = { pending: 0, wrong: 0, near: 1, heard: 2 };

function matchPartial(sentence, heardWords, prevStates = []) {
  const { tokens } = matchAttempt(sentence, heardWords);
  return tokens.map((t, i) => {
    let live = t.status === "clean" ? "heard"
      : t.status === "near" ? "near"
      : t.status === "substituted" ? "wrong"
      : "pending";
    if (!t.weight) live = "heard"; // punctuation-only: nothing to hear
    const prev = prevStates[i]?.live;
    if (prev && LIVE_RANK[prev] > LIVE_RANK[live]) live = prev;
    return { display: t.display, live };
  });
}

// Two tiers of live evidence (the faded -> bold pop-in):
// - base states come from COMMITTED words (engine-committed early words and
//   final results): heard/near are bold and sticky
// - tentative states come from the interim hypothesis, which REVISES
//   ("I think" -> "I first" -> "I think 33"): words it supports are shown
//   faded ("early") and may be taken back at any moment
function mixLive(base, tentative) {
  return base.map((t, i) => {
    if (t.live === "heard" || t.live === "near" || t.live === "wrong") return t;
    const tent = tentative[i]?.live;
    if (tent === "heard" || tent === "near") return { display: t.display, live: "early" };
    return t;
  });
}

// ---------------------------------------------------------------------------
// Language-point checks: the meaningful coaching layer. Every drill's friction
// point is measurable (gaps, substitutions, compression, stress) — these
// FACTS are the feedback; the LLM only phrases them. Deterministic, so a
// perfect take can never be nagged with invented nitpicks.
// ---------------------------------------------------------------------------

const stripPunct = (s) => String(s).toLowerCase().replace(/^[^\p{L}\p{N}]+|[^\p{L}\p{N}]+$/gu, "");

// find phrase words in order (each search starts after the previous hit)
function sequentialFind(tokens, words) {
  const out = [];
  let cursor = 0;
  for (const word of words) {
    let hit = -1;
    for (let i = cursor; i < tokens.length; i += 1) {
      if (stripPunct(tokens[i].display) === stripPunct(word)) { hit = i; break; }
    }
    out.push(hit >= 0 ? tokens[hit] : null);
    if (hit >= 0) cursor = hit + 1;
  }
  return out;
}

const spanOf = (toks) => {
  const withTime = toks.filter((t) => t && Number.isFinite(t.start) && Number.isFinite(t.end));
  if (withTime.length < 2) return null;
  return Math.max(...withTime.map((t) => t.end)) - Math.min(...withTime.map((t) => t.start));
};

// checks: data from drills.mjs; score: the speak-score result (tokens with
// timings + extras + substitutions); modelWords: the model take's timings.
function runChecks(checks, sentence, score, modelWords) {
  const tokens = score?.tokens || [];
  const extras = score?.extras || [];
  const modelTokens = (modelWords && modelWords.length)
    ? matchAttempt(sentence, modelWords).tokens
    : [];
  const out = [];

  for (const check of checks || []) {
    const result = { id: check.id, label: check.label, pass: null, detail: "not enough data" };

    if (check.type === "phrase_gaps") {
      const toks = sequentialFind(tokens, check.words);
      if (toks.some((t) => !t || t.status === "missed")) {
        result.detail = "some of these words were missed";
      } else {
        const gaps = [];
        for (let i = 1; i < toks.length; i += 1) {
          if (Number.isFinite(toks[i].start) && Number.isFinite(toks[i - 1].end)) {
            gaps.push(Math.max(0, toks[i].start - toks[i - 1].end));
          }
        }
        if (!gaps.length) {
          result.detail = "no timings measured";
        } else {
          const worst = Math.max(...gaps);
          result.pass = worst <= check.maxGap;
          result.detail = `longest gap ${Math.round(worst * 1000)}ms (one beat = under ${Math.round(check.maxGap * 1000)}ms)`;
        }
      }
    } else if (check.type === "clean_words") {
      const toks = sequentialFind(tokens, check.words);
      if (toks.some((t) => !t)) {
        result.detail = "some of these words were missed";
      } else {
        const bad = toks.filter((t) => t.status !== "clean");
        result.pass = bad.length === 0;
        result.detail = bad.length
          ? `heard as ${bad.map((t) => `“${t.heard || t.status}”`).join(", ")}`
          : "every one came through clearly";
      }
    } else if (check.type === "no_extra") {
      // the trap word must not be heard at all — as an extra OR as the
      // recognizer's stand-in inside a target slot ("should OF" lands as a
      // substitution for "have", not an extra)
      const isHit = (w) => check.words.some((x) => stripPunct(w) === stripPunct(x));
      const hits = [
        ...extras.filter((e) => isHit(e.word)).map((e) => e.word),
        ...(score.substitutions || []).filter((s) => isHit(s.heard)).map((s) => s.heard)
      ];
      result.pass = hits.length === 0;
      result.detail = hits.length
        ? `“${hits[0]}” slipped in where it doesn't belong`
        : "no trap words in the take";
    } else if (check.type === "compression") {
      const userSpan = spanOf(sequentialFind(tokens, check.words));
      const modelSpan = spanOf(sequentialFind(modelTokens, check.words));
      if (userSpan === null || modelSpan === null) {
        result.detail = "no timings measured";
      } else {
        const ratio = check.ratio || 1.3;
        result.pass = userSpan <= modelSpan * ratio;
        result.detail = `your phrase ${Math.round(userSpan * 1000)}ms vs model ${Math.round(modelSpan * 1000)}ms`;
      }
    } else if (check.type === "stress") {
      const a = sequentialFind(tokens, [check.word])[0];
      const b = sequentialFind(tokens, [check.against])[0];
      const dur = (t) => (t && Number.isFinite(t.start) && Number.isFinite(t.end) ? t.end - t.start : null);
      const da = dur(a);
      const db = dur(b);
      if (da === null || db === null) {
        result.detail = "no timings measured";
      } else {
        result.pass = da >= db;
        result.detail = `“${check.word}” ${Math.round(da * 1000)}ms vs “${check.against}” ${Math.round(db * 1000)}ms`;
      }
    }

    out.push(result);
  }

  // Always-on system check: FLOW. The conversational band is 0.65–1.6x the
  // model's pace — within it, tempo is style; beyond it a super-slow (or
  // rushed) reading breaks connected speech. As named evidence it opens the
  // coaching gate, so a slow take is told — gently and specifically.
  const pace = score?.metrics?.paceRatio;
  if (Number.isFinite(pace)) {
    const ok = pace >= 0.65 && pace <= 1.6;
    out.push({
      id: "flow",
      label: "flows at conversational speed",
      pass: ok,
      detail: ok
        ? `pace ${pace}× the model — natural`
        : `pace ${pace}× the model — conversational is 0.65–1.6×`
    });
  }
  return out;
}

// ---------------------------------------------------------------------------
// The three measurable factors — profiles compared against the model take,
// which IS the answer key (no accent rules, no absolute thresholds).
//   stress:  prominence = z(word duration) + z(word loudness) per take.
//            Loudness (RMS) comes from the PCM we already hold; when either
//            side lacks PCM the comparison degrades to duration-only, and
//            BOTH sides downgrade together so the scales stay comparable.
//   rhythm:  word onsets vs the model's onsets (the beat lanes).
// ---------------------------------------------------------------------------

// Stress cues (the "Gemini method", implemented in pure JS so the math is
// fixture-able in one place): per word
//   pitch      = 90th-percentile voiced F0 in semitones vs the speaker's own
//                median (cancels voice identity; 90th pct rejects mic clicks)
//   duration   = seconds per SYLLABLE, relative to the sentence average
//                (a 4-syllable weak word must not outscore a punched "NO!")
//   loudness   = RMS -> dB, minus the sentence's average dB (cancels mic gain)
// blended 0.45 / 0.35 / 0.20 -> z-scores -> min-max to 0.0-1.0. The final
// word's duration cue is halved: English pre-boundary lengthening would
// otherwise fake high stress on every sentence's last word.

function syllableCount(word) {
  return String(word)
    .toLowerCase()
    .split(/[^a-z]+/)
    .filter(Boolean)
    .reduce((n, part) => {
      const groups = part
        .replace(/(?:[^laeiouy]es|[^laeiouy]e)$/, "")
        .match(/[aeiouy]{1,2}/g);
      return n + Math.max(1, groups ? groups.length : 1);
    }, 0) || 1;
}

// lightweight autocorrelation pitch detector: decimate to ~8kHz, 25ms
// frames / 20ms hop, voiced = enough energy + a clear periodicity peak.
// Everything runs in the DECIMATED time base so frame times are honest.
function pitchTrack(samples, sampleRate = 16000) {
  const dec = Math.max(1, Math.round(sampleRate / 8000));
  const sr = sampleRate / dec;
  const n = Math.floor(samples.length / dec);
  const sig = new Float32Array(n);
  for (let i = 0; i < n; i += 1) sig[i] = samples[i * dec] / 32768;

  const frame = Math.round(sr * 0.025);
  const hop = Math.round(sr * 0.02);
  const minLag = Math.floor(sr / 400); // 400 Hz ceiling
  const maxLag = Math.ceil(sr / 60);   // 60 Hz floor
  const out = [];
  const corr = (start, lag) => {
    let sum = 0;
    for (let i = 0; i < frame; i += 1) sum += sig[start + i] * sig[start + i + lag];
    return sum;
  };

  for (let start = 0; start + frame + maxLag < n; start += hop) {
    let energy = 0;
    for (let i = 0; i < frame; i += 1) energy += sig[start + i] * sig[start + i];
    const rms = Math.sqrt(energy / frame);
    if (rms < 0.012) continue; // silence / unvoiced murmur

    const norm0 = energy || 1e-9;
    const corrs = [];
    let maxCorr = 0;
    for (let lag = minLag; lag <= maxLag; lag += 1) {
      const normed = corr(start, lag) / norm0;
      corrs.push(normed);
      if (normed > maxCorr) maxCorr = normed;
    }
    if (maxCorr <= 0.34) continue; // no periodicity: unvoiced

    // octave errors are the plague of autocorrelation: a subharmonic (2x, 3x
    // the period) can score marginally HIGHER than the fundamental. Among
    // near-equal peaks, take the SHORTEST lag — the true fundamental.
    let bestLag = 0;
    for (let i = 0; i < corrs.length; i += 1) {
      if (corrs[i] >= maxCorr * 0.92) { bestLag = minLag + i; break; }
    }
    if (!bestLag) bestLag = minLag + corrs.indexOf(maxCorr);

    // parabolic interpolation around the peak for sub-lag precision
    let lag = bestLag;
    if (bestLag > minLag && bestLag < maxLag) {
      const y0 = corr(start, bestLag - 1) / norm0;
      const y2 = corr(start, bestLag + 1) / norm0;
      const denom = y0 - 2 * (corr(start, bestLag) / norm0) + y2;
      if (Math.abs(denom) > 1e-9) lag = bestLag - 0.5 * (y2 - y0) / denom;
    }
    out.push({ t: start / sr, f0: sr / lag });
  }
  return out;
}

const median = (vals) => {
  const s = [...vals].sort((a, b) => a - b);
  return s.length ? s[Math.floor(s.length / 2)] : 0;
};
const percentile = (vals, p) => {
  const s = [...vals].sort((a, b) => a - b);
  return s.length ? s[Math.min(s.length - 1, Math.floor(s.length * p))] : 0;
};

// per-word acoustic cues from raw PCM16 samples + word timings
function extractCues(samples, words, sampleRate = 16000) {
  const track = pitchTrack(samples, sampleRate);
  const allF0 = track.map((f) => f.f0);
  const fMedian = median(allF0) || 0;

  const rows = words.map((w) => {
    const syl = syllableCount(w.word);
    const dur = Math.max(0.02, w.end - w.start);
    const s0 = Math.max(0, Math.floor(w.start * sampleRate));
    const s1 = Math.min(samples.length, Math.floor(w.end * sampleRate));
    let sum = 0;
    let n = 0;
    for (let s = s0; s < s1; s += 1) {
      const v = samples[s] / 32768;
      sum += v * v;
      n += 1;
    }
    const rms = n ? Math.sqrt(sum / n) : 0;
    const voiced = track.filter((f) => f.t >= w.start - 0.01 && f.t <= w.end + 0.01).map((f) => f.f0);
    return {
      word: w.word,
      durSyl: dur / syl,
      f0: voiced.length ? percentile(voiced, 0.9) : 0,
      db: rms > 0 ? 20 * Math.log10(rms) : -90
    };
  });

  const meanDurSyl = rows.reduce((a, r) => a + r.durSyl, 0) / (rows.length || 1);
  const meanDb = rows.reduce((a, r) => a + r.db, 0) / (rows.length || 1);
  return rows.map((r) => ({
    word: r.word,
    pitchSemi: fMedian && r.f0 ? 12 * Math.log2(r.f0 / fMedian) : null,
    durNorm: meanDurSyl ? r.durSyl / meanDurSyl : 1,
    dbDelta: r.db - meanDb
  }));
}

// blend the three cues into one 0.0-1.0 score per word (the sentence's own
// relative stress pattern — no absolute thresholds, no accent rules)
function blendCues(cues) {
  if (!cues.length) return [];
  const z = (vals) => {
    const m = vals.reduce((a, b) => a + b, 0) / vals.length;
    const sd = Math.sqrt(vals.reduce((a, b) => a + (b - m) ** 2, 0) / vals.length) || 1;
    return vals.map((v) => (v - m) / sd);
  };
  const hasPitch = cues.every((c) => Number.isFinite(c.pitchSemi));
  const pz = hasPitch ? z(cues.map((c) => c.pitchSemi)) : cues.map(() => null);
  const dz = z(cues.map((c) => c.durNorm));
  const lz = z(cues.map((c) => c.dbDelta));

  const raw = cues.map((c, i) => {
    // pre-boundary lengthening: the final word's duration cue is halved
    const durW = i === cues.length - 1 ? 0.35 * 0.5 : 0.35;
    if (hasPitch) return 0.45 * pz[i] + durW * dz[i] + 0.2 * lz[i];
    // no pitch track (unvoiced or no PCM): re-normalise dur + loudness
    const wSum = durW + 0.2;
    return (durW * dz[i] + 0.2 * lz[i]) / wSum;
  });
  const lo = Math.min(...raw);
  const hi = Math.max(...raw);
  const range = hi - lo;
  const scores = raw.map((v) => round2(range ? (v - lo) / range : 0.5));

  // FLATNESS: z-scores always spread (they're standardized), so a monotone
  // take hides inside them. Measure flatness on the RAW cues instead.
  const std = (vals) => {
    const m = vals.reduce((a, b) => a + b, 0) / (vals.length || 1);
    return Math.sqrt(vals.reduce((a, b) => a + (b - m) ** 2, 0) / (vals.length || 1));
  };
  const spread = round2(Math.max(0, Math.min(1,
    0.6 * Math.min(1, std(cues.map((c) => c.durNorm)) / 0.22) +
    0.4 * Math.min(1, std(cues.map((c) => c.dbDelta)) / 2.2)
  )));
  return { scores, spread };
}

function stressProfile(samples, words, sampleRate = 16000) {
  return blendCues(extractCues(samples, words, sampleRate));
}

// The ANSWER KEY is the mean of several model generations. Word-level
// min-max scores swing ±0.3 between syntheses of the SAME voice, and a
// single-take key produced false "stress inversions" on perfectly good takes.
function averageProfiles(profiles) {
  const list = (profiles || []).filter((p) => p && Array.isArray(p.scores) && p.scores.length);
  if (!list.length) return null;
  const n = list[0].scores.length;
  const mean = [];
  for (let i = 0; i < n; i += 1) {
    mean.push(list.reduce((a, p) => a + (p.scores[i] ?? 0.5), 0) / list.length);
  }
  const lo = Math.min(...mean);
  const hi = Math.max(...mean);
  const range = hi - lo || 1;
  return {
    scores: mean.map((v) => round2((v - lo) / range)),
    spread: round2(list.reduce((a, p) => a + (p.spread ?? 1), 0) / list.length)
  };
}

// ranks with ties averaged (for Spearman)
function ranks(vals) {
  const idx = vals.map((v, i) => [v, i]).sort((a, b) => a[0] - b[0]);
  const r = new Array(vals.length);
  let i = 0;
  while (i < idx.length) {
    let j = i;
    while (j + 1 < idx.length && idx[j + 1][0] === idx[i][0]) j += 1;
    const avg = (i + j) / 2 + 1;
    for (let k = i; k <= j; k += 1) r[idx[k][1]] = avg;
    i = j + 1;
  }
  return r;
}

// compare a take's STRESS PATTERN against the model's: rank agreement (did
// the beat land on the same WORDS — not "match this exact curve"), a flatness
// guard for monotone takes, and the INVERSIONS — named words where the beat
// landed wrong (the coaching gold).
function compareStress(userProfile, modelProfile, words) {
  const u = (userProfile && userProfile.scores) || [];
  const m = (modelProfile && modelProfile.scores) || [];
  const n = Math.min(u.length, m.length);
  if (n < 2) return { agreement: null, inversions: [], user: u, model: m };

  const ru = ranks(u.slice(0, n));
  const rm = ranks(m.slice(0, n));
  const mean = (a) => a.reduce((x, y) => x + y, 0) / a.length;
  const mu = mean(ru);
  const mm = mean(rm);
  let num = 0; let du = 0; let dm = 0;
  for (let i = 0; i < n; i += 1) {
    num += (ru[i] - mu) * (rm[i] - mm);
    du += (ru[i] - mu) ** 2;
    dm += (rm[i] - mm) ** 2;
  }
  const spearman = du && dm ? num / Math.sqrt(du * dm) : 0;
  // generous curve: rank chaos reads "middle", strong agreement reads "full"
  const flatness = Number.isFinite(userProfile?.spread) ? userProfile.spread : 1;
  const agreement = round2(Math.max(0, Math.min(1, 0.5 + 0.5 * spearman)) * flatness);

  // inversion = the model puts the beat here and the learner flattened it
  // (or punched a word the model keeps light). The KEY is averaged across
  // generations (stable — its score is trustworthy); the USER side is a
  // single take whose min-max scores stretch the loudest word to 1.0, so
  // the user word must also genuinely RANK at the edge of its own take.
  const inversions = [];
  for (let i = 0; i < n; i += 1) {
    const word = (words && words[i]) || `word ${i + 1}`;
    const uTop = ru[i] >= n - 1;
    const uBottom = ru[i] <= 2;
    if (m[i] >= 0.75 && u[i] <= 0.25 && uBottom) {
      inversions.push({ word, kind: "missed", detail: `the beat should land on “${word}”` });
    } else if (u[i] >= 0.85 && m[i] <= 0.2 && uTop) {
      inversions.push({ word, kind: "over", detail: `“${word}” is punched too hard — keep it light` });
    }
  }
  return { agreement, inversions, user: u.slice(0, n), model: m.slice(0, n) };
}

// beat lanes: word onsets from both takes, normalised to 0..1 of the
// sentence span so the UI can overlay them as ticks. The SCORE is tempo-free:
// it compares the RELATIVE gap pattern (each gap as a fraction of its own
// take), because speaking faster or slower is STYLE, not error — only a
// different gap shape (choppiness) or stalls are rhythm problems.
function rhythmLanes(modelWords, userTokens) {
  const timed = (items) => (items || []).filter((t) => Number.isFinite(t.start));
  const model = timed(modelWords).map((t) => t.start);
  const user = timed(userTokens).map((t) => t.start);
  if (!model.length || !user.length) {
    return { agreement: null, meanOffset: null, model: [], user: [], span: null };
  }
  const ends = [...timed(modelWords), ...timed(userTokens)]
    .filter((t) => Number.isFinite(t.end))
    .map((t) => t.end);
  const span = Math.max(...ends) || 1;

  // raw onset offset (kept for the beat-lane visual's sake)
  const n = Math.min(model.length, user.length);
  let off = 0;
  for (let i = 0; i < n; i += 1) off += Math.abs(user[i] - model[i]);
  const meanOffset = round2(off / n);

  // tempo-free rhythm shape: relative inter-word gaps vs the model's
  const relGaps = (onsets) => {
    const total = onsets[onsets.length - 1] - onsets[0] || 1;
    const gaps = [];
    for (let i = 1; i < onsets.length; i += 1) gaps.push((onsets[i] - onsets[i - 1]) / total);
    return gaps;
  };
  const mg = relGaps(model);
  const ug = relGaps(user);
  const k = Math.min(mg.length, ug.length);
  let shapeDiff = 0;
  for (let i = 0; i < k; i += 1) shapeDiff += Math.abs(ug[i] - mg[i]);
  shapeDiff = k ? shapeDiff / k : 0;
  let agreement = 1 - shapeDiff * 2.2;

  // stalls are rhythm problems at ANY tempo (absolute gaps, generous)
  let stalls = 0;
  for (let i = 1; i < user.length; i += 1) {
    if (user[i] - user[i - 1] > 0.8) stalls += 1;
  }
  agreement -= stalls * 0.15;

  // TEMPO gate at the extremes: within 0.65x–1.4x the model's speaking rate,
  // tempo is STYLE (a relaxed slower read passes). Beyond the band a super
  // slow or rushed utterance is not flow — it degrades toward "rejected".
  const rate = (onsets) => (onsets.length > 1
    ? (onsets.length - 1) / ((onsets[onsets.length - 1] - onsets[0]) || 1)
    : 0);
  const mRate = rate(model);
  const uRate = rate(user);
  const tempo = mRate && uRate ? uRate / mRate : 1;
  let tempoFactor = 1;
  if (tempo < 0.65) tempoFactor = Math.pow(Math.max(0, tempo / 0.65), 1.2);
  else if (tempo > 1.4) tempoFactor = Math.pow(1.4 / tempo, 1.2);
  agreement *= tempoFactor;

  agreement = round2(Math.max(0, Math.min(1, agreement)));

  return {
    agreement,
    meanOffset,
    model: model.map((t) => round2(t / span)),
    user: user.map((t) => round2(t / span)),
    span: round2(span)
  };
}

// Speak-drill content: curated "super sentences" — each one is a single
// high-friction language point a learner can drill in one breath.
// Sentence authoring stays human (Alex edits these); the engine is generic.
//
// `checks` are the measurable form of the language point (src/drill.mjs
// runChecks): the deterministic coaching facts. Keep one per friction
// point — they are what "meaningful feedback" is built from.

const DRILL_SETS = {
  demo: {
    title: "Super sentences",
    subtitle: "Six British sentences that do the heavy lifting — one friction point each.",
    voiceId: "jfIS2w2yJi0grJZPyEsk", // Oliver Silk · British male
    drills: [
      {
        sentence: "What do you want to do about it?",
        pointLabel: "Catenation",
        point: "“What do you” runs together into one beat: /wɒdəjə/. Three words, one lump of sound — the secret of sounding natural.",
        trap: "Saying “what – do – you” as three separate, equally stressed words.",
        focus: ["What", "do", "you"],
        checks: [
          { id: "one-beat", label: "“What do you” runs as one beat",
            type: "phrase_gaps", words: ["What", "do", "you"], maxGap: 0.25 }
        ]
      },
      {
        sentence: "I should have told you earlier, but I didn't.",
        pointLabel: "Reduction: should've",
        point: "“Should have” is spoken /ʃʊdəv/ — a quick “should've”. And “told you” links: the /d/ flows straight into /tʃuː/.",
        trap: "Saying “should of”, or over-articulating “should… have” as two heavy words.",
        focus: ["should", "have", "told"],
        checks: [
          { id: "shouldve", label: "“should've”, not “should of”",
            type: "no_extra", words: ["of"] }
        ]
      },
      {
        sentence: "I think thirty-three of them think that way, don't you?",
        pointLabel: "The th sounds + tag question",
        point: "Four “th” sounds in one line — /θ/ in think & three, /ð/ in them & that. Then “don't you?” rises at the end, inviting agreement.",
        trap: "Turning th into /s/, /z/ or /f/, and finishing the tag flat instead of rising.",
        focus: ["think", "thirty-three", "them", "that"],
        checks: [
          { id: "th-sounds", label: "all four th sounds land",
            type: "clean_words", words: ["think", "thirty-three", "them", "that"] }
        ]
      },
      {
        sentence: "Would you mind waiting for a moment?",
        pointLabel: "Polite request intonation",
        point: "The politeness lives in the rhythm: keep “would” light, land the stress on “mind”, and let the whole sentence glide up gently.",
        trap: "Stressing “would” — it makes the request sound impatient.",
        focus: ["Would", "mind", "waiting"],
        checks: [
          { id: "stress-mind", label: "stress lands on “mind”, not “would”",
            type: "stress", word: "mind", against: "Would" }
        ]
      },
      {
        sentence: "There's nothing better than a cup of tea in the morning.",
        pointLabel: "“Cuppa” reduction",
        point: "“A cup of tea” collapses to “a cuppa tea” /ə ˈkʌpə tiː/ — two beats, not four. This is everyday British speech.",
        trap: "Over-articulating “cup. of. tea.” into three careful beats.",
        focus: ["cup", "of", "tea"],
        checks: [
          { id: "cuppa", label: "“a cup of tea” said in one sweep",
            type: "compression", words: ["cup", "of", "tea"], ratio: 1.3 }
        ]
      },
      {
        sentence: "He's the kind of person who'd help you out without being asked.",
        pointLabel: "Triple linking",
        point: "“Help you out” links all three words: /helpjəʊt/. Weak “who'd” and “of” stay tiny; the stress lands on “help” and “out”.",
        trap: "Chopping the phrase into three words and making every vowel full.",
        focus: ["help", "you", "out"],
        checks: [
          { id: "triple-link", label: "“help you out” links all three words",
            type: "phrase_gaps", words: ["help", "you", "out"], maxGap: 0.22 }
        ]
      }
    ]
  }
};

function findDrillSet(setId) {
  return DRILL_SETS[setId] || null;
}

function findDrill(setId, index) {
  const set = findDrillSet(setId);
  if (!set) return null;
  const drill = set.drills[index];
  if (!drill) return null;
  return { setId, index, set, drill };
}

const JSON_HEADERS = {
  "content-type": "application/json; charset=utf-8",
  "cache-control": "no-store"
};




const FIVE_MINUTES_SECONDS = 300;
const ONE_YEAR_SECONDS = 31536000;
const FEATURED_PAGE_ID = "abbbdcc3";
const ADMIN_PATHS = new Set(["/admin.html", "/upload.js", "/library.html", "/library.js"]);

// Voice catalog for the admin selector. Add entries here to offer more voices.
const VOICES = [
  { id: "jfIS2w2yJi0grJZPyEsk", label: "Oliver Silk", detail: "British male" },
  { id: "l44xfhOdhk7oOVblkI8l", label: "Jessica", detail: "British female" }
];

function findVoice(id) {
  return VOICES.find((v) => v.id === id) || null;
}

function defaultVoice(env) {
  return findVoice(String(env.ELEVENLABS_VOICE_ID || "").trim()) || VOICES[0];
}

// body.voice = catalog id (validated); legacy body.voiceId = raw override;
// fallbackVoiceId = the page's existing voice (re-records keep it).
function resolveVoice(env, body, fallbackVoiceId) {
  const requested = String(body?.voice || "").trim();
  if (requested) return findVoice(requested);
  const raw = String(body?.voiceId || "").trim();
  if (raw && raw !== "replace-with-your-voice-id") return { id: raw, label: raw, detail: "custom" };
  if (fallbackVoiceId) return findVoice(fallbackVoiceId) || { id: fallbackVoiceId, label: fallbackVoiceId, detail: "" };
  return defaultVoice(env);
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    if (url.pathname === "/" || url.pathname === "/index.html") {
      return Response.redirect(`${url.origin}/play.html?id=${encodeURIComponent(env.FEATURED_PAGE_ID || FEATURED_PAGE_ID)}`, 302);
    }

    if (url.pathname === "/admin") {
      return Response.redirect(`${url.origin}/admin.html`, 302);
    }

    if (url.pathname === "/library") {
      return Response.redirect(`${url.origin}/library.html`, 302);
    }

    if (url.pathname === "/speak") {
      return Response.redirect(`${url.origin}/speak.html`, 302);
    }

    if (ADMIN_PATHS.has(url.pathname)) {
      const guard = requireAdmin(request, env);
      if (guard) return guard;
    }

    if (request.method === "GET" && url.pathname === "/api/voices") {
      const guard = requireAdmin(request, env);
      if (guard) return guard;
      return json({ voices: VOICES, default: defaultVoice(env).id });
    }

    if (request.method === "GET" && url.pathname === "/api/list") {
      const guard = requireAdmin(request, env);
      if (guard) return guard;
      try {
        return await listPages(env);
      } catch (error) {
        return json({ error: error.message || "List failed." }, 500);
      }
    }

    if (url.pathname === "/api/generate") {
      const guard = requireAdmin(request, env);
      if (guard) return guard;

      if (request.method !== "POST") {
        return new Response("Method not allowed.", {
          status: 405,
          headers: {
            "allow": "POST",
            "content-type": "text/plain; charset=utf-8",
            "cache-control": "no-store"
          }
        });
      }

      try {
        return await generatePage(request, env, url.origin);
      } catch (error) {
        return json({ error: error.message || "Generation failed." }, 500);
      }
    }

    if (request.method === "POST" && url.pathname === "/api/prepare") {
      const guard = requireAdmin(request, env);
      if (guard) return guard;
      try {
        return await prepareText(request);
      } catch (error) {
        return json({ error: error.message || "Preview failed." }, 500);
      }
    }

    if (request.method === "POST" && url.pathname === "/api/update") {
      const guard = requireAdmin(request, env);
      if (guard) return guard;
      try {
        return await updatePage(request, env, url.origin);
      } catch (error) {
        return json({ error: error.message || "Update failed." }, 500);
      }
    }

    if (request.method === "POST" && url.pathname === "/api/define") {
      try {
        return await defineWord(request, env);
      } catch (error) {
        return json({ error: error.message || "Definition failed." }, 500);
      }
    }

    if (request.method === "POST" && url.pathname === "/api/study-speech") {
      try {
        return await generateStudySpeech(request, env);
      } catch (error) {
        return json({ error: error.message || "Study speech failed." }, 500);
      }
    }

    if (request.method === "POST" && url.pathname === "/api/study-help") {
      try {
        return await generateStudyHelp(request, env);
      } catch (error) {
        return json({ error: error.message || "Study help failed." }, 500);
      }
    }

    const pageMatch = url.pathname.match(/^\/api\/pages\/([^/]+)$/);
    if (request.method === "GET" && pageMatch) {
      return getPage(pageMatch[1], env);
    }

    if (request.method === "GET" && url.pathname === "/api/drills") {
      return drillsList();
    }

    const drillMatch = url.pathname.match(/^\/api\/drill\/([a-z0-9-]+)\/(\d+)$/);
    if (request.method === "GET" && drillMatch) {
      try {
        return await getDrill(drillMatch[1], Number(drillMatch[2]), env);
      } catch (error) {
        return json({ error: error.message || "Drill failed." }, 500);
      }
    }

    const drillAudioMatch = url.pathname.match(/^\/api\/drill-audio\/([a-z0-9-]+)\/(\d+)$/);
    if (request.method === "GET" && drillAudioMatch) {
      try {
        return await getDrillAudio(drillAudioMatch[1], Number(drillAudioMatch[2]), env);
      } catch (error) {
        return json({ error: error.message || "Model take failed." }, 500);
      }
    }

    if (request.method === "POST" && url.pathname === "/api/speak-score") {
      try {
        return await speakScore(request, env);
      } catch (error) {
        return json({ error: error.message || "Scoring failed." }, 500);
      }
    }

    if (request.method === "POST" && url.pathname === "/api/speak-feedback") {
      try {
        return await speakFeedback(request, env);
      } catch (error) {
        return json({ error: error.message || "Feedback failed." }, 500);
      }
    }

    if (request.method === "GET" && url.pathname === "/api/scribe-stream") {
      return handleScribeStream(request, env);
    }

    const audioMatch = url.pathname.match(/^\/api\/audio\/([^/]+)$/);
    if (request.method === "GET" && audioMatch) {
      return getAudio(audioMatch[1], env);
    }

    return env.ASSETS.fetch(request);
  }
};

async function prepareText(request) {
  const body = await request.json().catch(() => null);
  const rawText = String(body?.text || "");
  const { display, blocks, speechText, notes, warnings } = buildPage(rawText);

  return json({
    display,
    blocks,
    speechText,
    notes,
    warnings
  });
}

// Build the display/speech/map triple + audio for one text. Shared by
// /api/generate and the in-place re-record path of /api/update.
// Returns { audio, page } on success or { error, status, qa } on failure.
async function buildSpeechPage(env, rawText, title, subline, voice) {
  const { display, blocks, speechText, tokens, notes, warnings } = buildPage(rawText);
  if (!blocks.length || !tokens.length) {
    return { error: "Nothing readable was found in the text.", status: 400 };
  }

  const modelId = env.ELEVENLABS_MODEL_ID || "eleven_v4_turbo";
  const eleven = await createSpeechWithTimestamps({
    apiKey: env.ELEVENLABS_API_KEY,
    voiceId: voice.id,
    modelId,
    text: speechText // the voice reads the normalized text; the page shows `display`
  });

  const audio = base64ToBytes(eleven.audio_base64);

  // Timings come from the AUDIO itself (Scribe ground truth): synthesis
  // alignments can compress pauses and drift after section breaks (measured:
  // one voice highlighted up to 0.44s early per break). The synthesis
  // alignment is only the fallback when Scribe is unavailable.
  let mapped = await mapAudioTimings(env, audio, speechText, tokens);
  if (!mapped.ok) {
    mapped = mapAlignment(eleven.alignment, speechText, tokens);
    if (!mapped.ok && eleven.normalized_alignment) {
      mapped = mapAlignment(eleven.normalized_alignment, speechText, tokens);
    }
  }

  const qa = {
    model: modelId,
    voice: voice.label,
    voiceId: voice.id,
    strategy: mapped.report.strategy,
    timedTokens: mapped.report.timedTokens,
    totalTokens: mapped.report.totalTokens,
    monotonic: mapped.report.monotonic,
    notes: notes.slice(0, 60),
    warnings: [...warnings, ...mapped.warnings]
  };

  if (!mapped.ok) {
    // never silently ship a desynced page
    return {
      error: "The voice's timings could not be matched to the text, so nothing was saved. Send Alex this report.",
      status: 422,
      qa
    };
  }

  const words = tokens.map((tok) => ({
    word: tok.word,
    lookup: tok.lookup,
    start: Math.round(tok.start * 1000) / 1000,
    end: Math.round(tok.end * 1000) / 1000,
    block: tok.block,
    ...(tok.glued ? { glued: true } : {})
  }));

  return {
    audio,
    qa,
    page: {
      title,
      subline,
      voice: voice.label,
      voiceId: voice.id,
      schemaVersion: 2,
      text: display,
      blocks,
      words,
      speechText,
      qa
    }
  };
}

async function generatePage(request, env, origin) {
  const body = await request.json().catch(() => null);
  const rawText = String(body?.text || "").trim();
  const title = typographize(String(body?.title || "").trim());
  const subline = typographize(String(body?.subline || "").trim());

  if (!rawText) {
    return json({ error: "Text is required." }, 400);
  }

  if (!title) {
    return json({ error: "A title is required." }, 400);
  }

  const voice = resolveVoice(env, body);
  if (!voice || !voice.id) {
    return json({ error: "Unknown voice. Pick one from the voice list." }, 400);
  }

  const built = await buildSpeechPage(env, rawText, title, subline, voice);
  if (built.error) {
    return json({ error: built.error, qa: built.qa }, built.status);
  }

  const id = crypto.randomUUID().slice(0, 8);
  const now = new Date().toISOString();
  const page = {
    id,
    ...built.page,
    audioUrl: `/api/audio/${id}`,
    createdAt: now,
    updatedAt: now
  };

  await env.PAGES_BUCKET.put(`items/${id}/audio.mp3`, built.audio, {
    httpMetadata: { contentType: "audio/mpeg" }
  });
  await env.PAGES_BUCKET.put(`items/${id}/transcript.json`, JSON.stringify(page), {
    httpMetadata: { contentType: "application/json; charset=utf-8" }
  });

  return json({
    id,
    url: `${publicBaseUrl(env, origin)}/play.html?id=${encodeURIComponent(id)}`,
    qa: built.qa
  });
}

// Edit an existing page in place (same id, same share URL).
//   metadata mode: { id, title?, subline? }           — instant, no audio touched
//   text mode:     { id, text, ... }                   — re-records the audio
async function updatePage(request, env, origin) {
  const body = await request.json().catch(() => null);
  const id = String(body?.id || "");

  if (!/^[a-z0-9]{4,16}$/.test(id)) {
    return json({ error: "Invalid page id." }, 400);
  }

  const existingObj = await env.PAGES_BUCKET.get(`items/${id}/transcript.json`);
  if (!existingObj) {
    return json({ error: "Page not found." }, 404);
  }
  const existing = await existingObj.json();

  const rawText = typeof body?.text === "string" ? body.text.trim() : "";
  const title = typeof body?.title === "string" && body.title.trim()
    ? typographize(body.title.trim())
    : existing.title;
  const subline = typeof body?.subline === "string"
    ? typographize(body.subline.trim())
    : existing.subline;

  const now = new Date().toISOString();

  if (rawText) {
    // re-records keep the page's voice unless a different one is picked
    const voice = resolveVoice(env, body, existing.voiceId);
    if (!voice || !voice.id) {
      return json({ error: "Unknown voice. Pick one from the voice list." }, 400);
    }

    const built = await buildSpeechPage(env, rawText, title, subline, voice);
    if (built.error) {
      return json({ error: built.error, qa: built.qa }, built.status);
    }

    const page = {
      id,
      ...built.page,
      audioUrl: existing.audioUrl || `/api/audio/${id}`,
      createdAt: existing.createdAt || now,
      updatedAt: now
    };

    await env.PAGES_BUCKET.put(`items/${id}/audio.mp3`, built.audio, {
      httpMetadata: { contentType: "audio/mpeg" }
    });
    await env.PAGES_BUCKET.put(`items/${id}/transcript.json`, JSON.stringify(page), {
      httpMetadata: { contentType: "application/json; charset=utf-8" }
    });

    return json({
      id,
      url: `${publicBaseUrl(env, origin)}/play.html?id=${encodeURIComponent(id)}`,
      updated: "text",
      qa: built.qa
    });
  }

  const page = {
    ...existing,
    title,
    subline,
    updatedAt: now
  };
  await env.PAGES_BUCKET.put(`items/${id}/transcript.json`, JSON.stringify(page), {
    httpMetadata: { contentType: "application/json; charset=utf-8" }
  });

  return json({
    id,
    url: `${publicBaseUrl(env, origin)}/play.html?id=${encodeURIComponent(id)}`,
    updated: "meta"
  });
}

function publicBaseUrl(env, fallbackOrigin) {
  const configured = String(env.PUBLIC_BASE_URL || "").trim().replace(/\/+$/, "");
  return configured || fallbackOrigin;
}

function requireAdmin(request, env) {
  if (!env.ADMIN_PASSWORD) {
    return new Response("Admin password is not configured.", {
      status: 503,
      headers: {
        "content-type": "text/plain; charset=utf-8",
        "cache-control": "no-store"
      }
    });
  }

  const auth = request.headers.get("authorization") || "";
  const password = getBasicAuthPassword(auth);

  if (password === env.ADMIN_PASSWORD) {
    return null;
  }

  return new Response("Password required.", {
    status: 401,
    headers: {
      "www-authenticate": 'Basic realm="Synced Pages Admin", charset="UTF-8"',
      "content-type": "text/plain; charset=utf-8",
      "cache-control": "no-store"
    }
  });
}

function getBasicAuthPassword(authHeader) {
  if (!authHeader.startsWith("Basic ")) {
    return "";
  }

  try {
    const decoded = atob(authHeader.slice(6));
    const separator = decoded.indexOf(":");
    return separator === -1 ? "" : decoded.slice(separator + 1);
  } catch {
    return "";
  }
}

// OpenAI model resilience: models get retired (the gpt-5 family shut down
// 2026-12-11 and killed tap-a-word for a week), so fall back to documented
// successors instead of breaking. Only model-gone errors trigger the retry.
const OPENAI_MODEL_FALLBACKS = ["gpt-5.4-mini", "gpt-5.4-nano"];

function isModelGone(status, text) {
  if (status === 404) return true;
  try {
    const parsed = JSON.parse(text);
    const code = parsed?.error?.code;
    const message = parsed?.error?.message || "";
    return code === "model_not_found" || /deprecated|does not exist|not found/i.test(message);
  } catch {
    return false;
  }
}

async function openAIFetch(env, url, init) {
  const models = [env.OPENAI_MODEL, ...OPENAI_MODEL_FALLBACKS]
    .map((m) => String(m || "").trim())
    .filter(Boolean)
    .filter((m, i, all) => all.indexOf(m) === i);

  let last = null;
  for (const model of models) {
    const body = JSON.parse(init.body);
    body.model = model;
    const response = await fetch(url, { ...init, body: JSON.stringify(body) });
    const text = await response.text();
    const wrapped = new Response(text, {
      status: response.status,
      headers: { "content-type": "application/json; charset=utf-8" }
    });
    if (response.ok || !isModelGone(response.status, text)) return wrapped;
    last = wrapped;
  }
  return last || new Response(JSON.stringify({ error: { message: "No OpenAI model available." } }), {
    status: 500,
    headers: { "content-type": "application/json" }
  });
}

async function defineWord(request, env) {
  if (!env.OPENAI_API_KEY) {
    return json({ error: "OpenAI API key is missing. Add OPENAI_API_KEY as a Worker secret." }, 500);
  }

  const body = await request.json().catch(() => null);
  const word = String(body?.word || "").trim();
  const context = String(body?.context || "").trim().slice(0, 600);
  const targetLanguage = String(body?.targetLanguage || "Turkish").trim().slice(0, 60);

  if (!word) {
    return json({ error: "Word is required." }, 400);
  }

  const response = await openAIFetch(env, "https://api.openai.com/v1/responses", {
    method: "POST",
    headers: {
      "authorization": `Bearer ${env.OPENAI_API_KEY}`,
      "content-type": "application/json"
    },
    body: JSON.stringify({
      model: env.OPENAI_MODEL || "gpt-5.4-mini",
      input: [
        {
          role: "system",
          content: "You are a concise language-learning dictionary. Return only valid JSON."
        },
        {
          role: "user",
          content: [
            "Explain this word for an English language learner.",
            `Word: ${word}`,
            `Context: ${context || "No context supplied."}`,
            `Learner language: ${targetLanguage}`,
            "Write the definition in simple B1 conversational English, like a learner's dictionary.",
            "Use the context only to choose the right meaning.",
            "Write a new short example sentence in English that clearly demonstrates the meaning through the situation, cause, feeling, or contrast.",
            "The example must help the learner understand the target word, not merely place the word in a generic sentence.",
            "Do not quote or continue the story text in the example.",
            "Return JSON with keys: word, definition, translation, example."
          ].join("\n")
        }
      ],
      text: {
        verbosity: "low",
        format: {
          type: "json_schema",
          name: "word_help",
          schema: {
            type: "object",
            additionalProperties: false,
            properties: {
              word: { type: "string" },
              definition: { type: "string" },
              translation: { type: "string" },
              example: { type: "string" }
            },
            required: ["word", "definition", "translation", "example"]
          }
        }
      },
      reasoning: {
        effort: "none"
      },
      max_output_tokens: 1600
    })
  });

  const responseText = await response.text();

  if (!response.ok) {
    console.error("OpenAI model call failed:", response.status, String(responseText).slice(0, 500));
    return json({ error: "The dictionary is taking a moment. Please try again.", detail: String(responseText).slice(0, 300) }, 502);
  }

  return json(parseOpenAIJson(responseText));
}

async function generateStudySpeech(request, env) {
  const body = await request.json().catch(() => null);
  const text = String(body?.text || "").trim().slice(0, 900);
  const voiceId = String(body?.voiceId || env.ELEVENLABS_VOICE_ID || "").trim();

  if (!text) {
    return json({ error: "Text is required." }, 400);
  }

  if (!voiceId || voiceId === "replace-with-your-voice-id") {
    return json({ error: "A valid ElevenLabs voice ID is required." }, 400);
  }

  const eleven = await createSpeechWithTimestamps({
    apiKey: env.ELEVENLABS_API_KEY,
    voiceId,
    modelId: env.ELEVENLABS_MODEL_ID || "eleven_v4_turbo",
    text
  });

  const alignment = eleven.normalized_alignment || eleven.alignment;

  return json({
    audioUrl: `data:audio/mpeg;base64,${eleven.audio_base64}`,
    words: getWordTimestamps(alignment)
  });
}

async function generateStudyHelp(request, env) {
  const apiKey = env.STUDY_OPENAI_API_KEY || env.OPENAI_API_KEY;
  if (!apiKey) {
    return json({ error: "OpenAI API key is missing. Add STUDY_OPENAI_API_KEY or OPENAI_API_KEY as a Worker secret." }, 500);
  }

  const body = await request.json().catch(() => null);
  const sentence = String(body?.sentence || "").trim().slice(0, 900);
  const target = String(body?.target || "").trim().slice(0, 80);
  const keyPhrase = String(body?.keyPhrase || target).trim().slice(0, 120);
  const choices = Array.isArray(body?.choices)
    ? body.choices.map((choice) => String(choice).trim()).filter(Boolean).slice(0, 5)
    : [];
  const helperWords = Array.isArray(body?.helperWords)
    ? body.helperWords.map((word) => String(word).trim()).filter(Boolean).slice(0, 6)
    : [];
  const targetLanguage = String(body?.targetLanguage || "Turkish").trim().slice(0, 60);

  if (!sentence || !target) {
    return json({ error: "Sentence and target are required." }, 400);
  }

  const response = await openAIFetch(env, "https://api.openai.com/v1/responses", {
    method: "POST",
    headers: {
      "authorization": `Bearer ${apiKey}`,
      "content-type": "application/json"
    },
    body: JSON.stringify({
      model: env.OPENAI_MODEL || "gpt-5.4-mini",
      input: [
        {
          role: "system",
          content: [
            "You write tiny language-learning help cards for adult English learners.",
            "Return only valid JSON.",
            "Be clear, direct, and practical. No labels, no bullet points, no academic tone, no fluff."
          ].join(" ")
        },
        {
          role: "user",
          content: [
            "Create help for this gap-fill question.",
            `Full correct sentence: ${sentence}`,
            `Correct answer / target: ${target}`,
            `Key phrase to highlight: ${keyPhrase}`,
            `Answer choices: ${choices.join(", ") || "Not supplied"}`,
            `Clue/helper words: ${helperWords.join(", ") || "None"}`,
            `Learner language: ${targetLanguage}`,
            "",
            "Write exactly two useful outputs:",
            "1. whyItMatters: one short sentence in simple, learner-friendly English explaining why the answer sounds natural here.",
            "2. translation: a natural, colloquial translation of the whole correct sentence into the learner language. Translate the meaning, not word by word.",
            "",
            "For whyItMatters, get straight to the pith.",
            "Use direct second-person wording such as 'When you...' or 'You wouldn't say...' if it helps.",
            "Use learner-friendly wording. Do not use grammar/teacher terms like 'collocation'; say 'goes together', 'sounds natural', or 'we usually say'.",
            "Only contrast with the other answer choices if there is an actual learning point.",
            "Point out useful differences from the learner's language structure or literal translation when they help, e.g. 'In Italian you might say it more like...'.",
            "Notice likely L1 interference, literal-translation traps, and false friends for the learner language, but mention them only if they explain the mistake simply.",
            "If there is no useful learner-language contrast, do not invent one; just explain the natural English phrase.",
            "Mention the key phrase where helpful.",
            "Avoid long grammar terms unless necessary.",
            "Keep whyItMatters under 26 words.",
            "Keep translation natural for everyday speech.",
            "Return JSON with keys: keyPhrase, whyItMatters, translation."
          ].join("\n")
        }
      ],
      text: {
        verbosity: "low",
        format: {
          type: "json_schema",
          name: "study_help",
          schema: {
            type: "object",
            additionalProperties: false,
            properties: {
              keyPhrase: { type: "string" },
              whyItMatters: { type: "string" },
              translation: { type: "string" }
            },
            required: ["keyPhrase", "whyItMatters", "translation"]
          }
        }
      },
      reasoning: {
        effort: "none"
      },
      max_output_tokens: 900
    })
  });

  const responseText = await response.text();

  if (!response.ok) {
    console.error("OpenAI model call failed:", response.status, String(responseText).slice(0, 500));
    return json({ error: "The dictionary is taking a moment. Please try again.", detail: String(responseText).slice(0, 300) }, 502);
  }

  return json(parseOpenAIJson(responseText));
}

function parseOpenAIJson(responseText) {
  const data = JSON.parse(responseText);
  const text = data.output_text || findFirstText(data.output) || findFirstText(data.choices);

  if (!text) {
    throw new Error("OpenAI returned no definition text.");
  }

  try {
    return JSON.parse(extractJsonObject(text));
  } catch {
    throw new Error("OpenAI returned definition text in an unexpected format.");
  }
}

function findFirstText(value) {
  if (!value || typeof value !== "object") {
    return "";
  }

  if (typeof value.text === "string" && value.text.trim()) {
    return value.text;
  }

  if (typeof value.content === "string" && value.content.trim()) {
    return value.content;
  }

  if (Array.isArray(value)) {
    for (const item of value) {
      const text = findFirstText(item);
      if (text) return text;
    }
  } else {
    for (const item of Object.values(value)) {
      const text = findFirstText(item);
      if (text) return text;
    }
  }

  return "";
}

function extractJsonObject(text) {
  const trimmed = text.trim();
  const start = trimmed.indexOf("{");
  const end = trimmed.lastIndexOf("}");

  if (start === -1 || end === -1 || end <= start) {
    return trimmed;
  }

  return trimmed.slice(start, end + 1);
}

async function createSpeechWithTimestamps({ apiKey, voiceId, modelId, text }) {
  if (!apiKey) {
    throw new Error("ElevenLabs API key is missing.");
  }

  const response = await fetch(`https://api.elevenlabs.io/v1/text-to-speech/${voiceId}/with-timestamps`, {
    method: "POST",
    headers: {
      "accept": "application/json",
      "content-type": "application/json",
      "xi-api-key": apiKey
    },
    body: JSON.stringify({
      text,
      model_id: modelId
    })
  });

  if (!response.ok) {
    const message = await response.text();
    const requestId = response.headers.get("request-id") || response.headers.get("x-request-id");
    const detail = message || response.statusText || "No response body";
    throw new Error(`ElevenLabs failed (${response.status}${requestId ? `, request ${requestId}` : ""}): ${detail}`);
  }

  return response.json();
}

// Word timings measured from the generated audio itself via Scribe — what
// will actually play, so the karaoke can never drift from the sound.
async function mapAudioTimings(env, audio, speechText, tokens) {
  const words = await scribeWordTimings(env, audio);
  if (!words.length) {
    return {
      ok: false,
      tokens,
      report: { strategy: null, timedTokens: 0, totalTokens: tokens.length, monotonic: true },
      warnings: []
    };
  }
  return mapWordsToTokens(words, speechText, tokens, "audio");
}

async function scribeWordTimings(env, audio, mimeType = "audio/mpeg") {
  const key = env.ELEVENLABS_API_KEY;
  if (!key) return [];

  for (const model of ["scribe_v3", "scribe_v1"]) {
    try {
      const form = new FormData();
      form.append("model_id", model);
      form.append("file", new Blob([audio], { type: mimeType }), `audio.${mimeExtension(mimeType)}`);
      const res = await fetch("https://api.elevenlabs.io/v1/speech-to-text", {
        method: "POST",
        headers: { "xi-api-key": key },
        body: form
      });
      const data = await res.json();
      if (!res.ok) continue;
      return (data.words || [])
        .filter((w) => w.type !== "spacing" && Number.isFinite(w.start))
        .map((w) => ({ word: w.text, start: w.start, end: Number.isFinite(w.end) ? w.end : w.start + 0.2 }));
    } catch {
      // try the next model
    }
  }
  return [];
}

function mimeExtension(mimeType) {
  const t = String(mimeType || "").toLowerCase();
  if (t.includes("webm")) return "webm";
  if (t.includes("mp4") || t.includes("m4a")) return "m4a";
  if (t.includes("ogg")) return "ogg";
  if (t.includes("wav")) return "wav";
  return "mp3";
}

// ---------------------------------------------------------------------------
// Speak drills: sentence repetition with scoring (ASR evidence + timing
// measurement) and comparative LLM-ear feedback. Audio is scored and
// discarded — nothing a learner says is stored.
// ---------------------------------------------------------------------------

function shortHash(s) {
  let h = 5381;
  for (let i = 0; i < s.length; i += 1) h = ((h << 5) + h + s.charCodeAt(i)) | 0;
  return (h >>> 0).toString(36);
}

function drillsList() {
  return json({
    sets: Object.entries(DRILL_SETS).map(([id, s]) => ({
      id,
      title: s.title,
      subtitle: s.subtitle,
      count: s.drills.length,
      voiceId: s.voiceId
    }))
  });
}

// Model take: the British reference the learner copies — generated once per
// sentence (content-hashed so edits re-generate) and timed by Scribe.
async function ensureDrillModel(env, setId, index) {
  const found = findDrill(setId, index);
  if (!found) return null;
  const { set, drill } = found;

  const voiceId = set.voiceId || defaultVoice(env).id;
  const modelId = env.ELEVENLABS_MODEL_ID || "eleven_v4_turbo";
  // the cache key carries the profile version: stress maths changes must
  // regenerate the cached answer key, not silently reuse an old one
  const base = `drills/${setId}/${index}-${shortHash(`${drill.sentence}|${voiceId}|stress-v5`)}/model`;

  const cachedAudio = await env.PAGES_BUCKET.get(`${base}.mp3`);
  const cachedMeta = await env.PAGES_BUCKET.get(`${base}.json`);
  if (cachedAudio && cachedMeta) {
    const meta = JSON.parse(await cachedMeta.text());
    return {
      audio: await cachedAudio.arrayBuffer(),
      words: meta.words || [],
      windows: meta.windows || [],
      stressScores: meta.stressScores || null,
      ...found
    };
  }

  if (!env.ELEVENLABS_API_KEY) {
    throw new Error("ElevenLabs API key is missing.");
  }
  const res = await fetch(`https://api.elevenlabs.io/v1/text-to-speech/${voiceId}`, {
    method: "POST",
    headers: { "xi-api-key": env.ELEVENLABS_API_KEY, "content-type": "application/json" },
    body: JSON.stringify({ text: drill.sentence, model_id: modelId })
  });
  if (!res.ok) {
    throw new Error(`ElevenLabs model take failed (${res.status})`);
  }
  const audio = await res.arrayBuffer();
  const words = await scribeWordTimings(env, audio);
  if (!words.length) {
    throw new Error("Could not time the model take.");
  }

  // PCM twin(s) → the STRESS ANSWER KEY: the mean of three generations,
  // each timed against ITS OWN audio. (Applying one take's windows to
  // another's audio smears short words between their louder neighbours —
  // that corrupted "about" into a light word and fired false inversions.)
  let windows = [];
  let stressScores = null;
  try {
    windows = matchAttempt(drill.sentence, words).tokens.map((t) => ({
      word: t.display, start: t.start, end: t.end
    }));
    const profiles = [];
    for (let g = 0; g < 3; g += 1) {
      const twin = await fetch(`https://api.elevenlabs.io/v1/text-to-speech/${voiceId}?output_format=pcm_16000`, {
        method: "POST",
        headers: { "xi-api-key": env.ELEVENLABS_API_KEY, "content-type": "application/json" },
        body: JSON.stringify({ text: drill.sentence, model_id: modelId })
      });
      if (!twin.ok) continue;
      const pcmBytes = new Uint8Array(await twin.arrayBuffer());
      const genWords = await scribeWordTimings(env, pcmToWav(pcmBytes), "audio/wav");
      const genWindows = genWords.length
        ? matchAttempt(drill.sentence, genWords).tokens.map((t) => ({
          word: t.display, start: t.start, end: t.end
        }))
        : windows;
      profiles.push(stressProfile(
        new Int16Array(pcmBytes.buffer, pcmBytes.byteOffset, pcmBytes.byteLength / 2),
        genWindows,
        16000
      ));
    }
    stressScores = averageProfiles(profiles);
    if (!stressScores) console.log("model stress key EMPTY — profiles generated:", profiles.length);
  } catch (error) {
    console.log("model stress profile skipped:", error?.message || String(error));
  }

  await env.PAGES_BUCKET.put(`${base}.mp3`, audio);
  await env.PAGES_BUCKET.put(`${base}.json`, JSON.stringify({ words, voiceId, modelId, windows, stressScores }));
  return { audio, words, windows, stressScores, ...found };
}

async function getDrill(setId, index, env) {
  const model = await ensureDrillModel(env, setId, index);
  if (!model) return json({ error: "Drill not found." }, 404);
  const { set, drill } = model;
  return json({
    setId,
    index,
    title: set.title,
    subtitle: set.subtitle,
    count: set.drills.length,
    sentence: drill.sentence,
    pointLabel: drill.pointLabel,
    point: drill.point,
    trap: drill.trap,
    focus: drill.focus,
    beats: beatIndices(drill, model),
    // THE WORD MARK: the aim lives in the sentence itself — sizes from the
    // key's scores, the target line from the model's own gaps
    sizes: sizeTiers(model.stressScores?.scores),
    links: linkSegments(model.windows),
    modelWords: model.words,
    modelAudio: `/api/drill-audio/${setId}/${index}`
  });
}

// The words rendered LARGER — the beat to aim for. Explicit authoring wins
// (drill.beats = word list); otherwise the answer key's marked words.
function beatIndices(drill, model) {
  const spans = String(drill.sentence).split(/\s+/).filter(Boolean);
  const bare = (w) => String(w).toLowerCase().replace(/[^\p{L}\p{N}]/gu, "");
  if (Array.isArray(drill.beats) && drill.beats.length) {
    return drill.beats
      .map((w) => spans.findIndex((s) => bare(s) === bare(w)))
      .filter((i) => i >= 0);
  }
  const key = model.stressScores?.scores || [];
  return key.map((s, i) => (s >= 0.55 ? i : -1)).filter((i) => i >= 0);
}

async function getDrillAudio(setId, index, env) {
  const model = await ensureDrillModel(env, setId, index);
  if (!model) return json({ error: "Drill not found." }, 404);
  return new Response(model.audio, {
    headers: {
      "content-type": "audio/mpeg",
      "cache-control": "public, max-age=31536000, immutable"
    }
  });
}

async function readSpeakAttempt(request, env) {
  const body = await request.json().catch(() => null);
  const setId = String(body?.setId || "");
  const index = Number(body?.index);
  const mimeType = String(body?.mimeType || "audio/webm");
  const audio = base64ToBytes(String(body?.audio || ""));
  if (!audio.length) return { error: json({ error: "No audio received." }, 400) };
  const model = await ensureDrillModel(env, setId, index);
  if (!model) return { error: json({ error: "Drill not found." }, 404) };
  return { audio, mimeType, model, evidence: body?.evidence || null, pacerWindows: body?.pacerWindows || null };
}

// Scoring layer: what the recognizer heard + how it was delivered.
// Honest numbers only — interpretation happens in the feedback layer.
async function speakScore(request, env) {
  const attempt = await readSpeakAttempt(request, env);
  if (attempt.error) return attempt.error;
  const { audio, mimeType, model } = attempt;

  const heardWords = await scribeWordTimings(env, audio, mimeType);
  if (!heardWords.length) {
    // friendly, honest: nothing recognisable in the recording
    return json({
      empty: true,
      message: "We couldn't hear any words in that take — try again a little closer to the mic."
    });
  }

  // BEST ATTEMPT WINS: a recording may contain repeats or babble around the
  // take — each attempt is scored alone and the best stands (scoring across
  // copies produced phantom substitutions and false stress inversions)
  const best = scoreBestAttempt({
    sentence: model.drill.sentence,
    modelWords: model.words,
    heardWords
  });
  const result = best.score;
  const usedWords = best.heardWords;

  // THE GAME: how well the learner kept up with the pop (the pacer's
  // realised windows come from the client — the pacer can stall-wait)
  const keepUpResult = Array.isArray(attempt.pacerWindows)
    ? keepUp(attempt.pacerWindows, result.tokens)
    : null;

  // the two comparison profiles vs the model take (the answer key):
  // stress = prominence pattern, rhythm = word onsets (beat lanes)
  let stress = null;
  let rhythm = null;
  const pcm16 = /wav/.test(mimeType) ? wavPcm16(audio) : null;
  const modelWindows = (model.windows && model.windows.length)
    ? model.windows
    : matchAttempt(model.drill.sentence, model.words).tokens.map((t) => ({
      word: t.display, start: t.start, end: t.end
    }));
  const userWindows = fillWindows(result.tokens);

  if (pcm16 && pcm16.length && model.stressScores) {
    stress = compareStress(
      stressProfile(pcm16, userWindows, 16000),
      model.stressScores,
      userWindows.map((t) => t.word)
    );
    // word errors take priority: while the words are wrong, stress coaching
    // waits its turn (one lesson at a time) — the agreement number survives
    if (result.substitutions.length) stress = { ...stress, inversions: [] };
  }
  rhythm = rhythmLanes(modelWindows, userWindows);

  return json({
    heard: usedWords.map((w) => w.word).join(" "),
    tokens: result.tokens,
    extras: result.extras,
    substitutions: result.substitutions,
    metrics: result.metrics,
    stress,
    rhythm,
    keepUp: keepUpResult,
    // THE WORD MARK's results layer: the learner's line over the target
    // segments, and the wash behind each word
    wordmark: {
      line: learnerLine(
        linkSegments(model.windows),
        result.tokens,
        keepUpResult?.behind || []
      ),
      wash: stressWash(model.stressScores?.scores, stress?.user)
    },
    intelligibility: result.intelligibility,
    combined: result.combined,
    stars: result.stars
  });
}

// PCM16 samples -> WAV bytes (the twins need their own Scribe timing pass).
// Pure typed arrays: Workers have NO Buffer without the nodejs_compat flag.
function pcmToWav(pcmBytes) {
  const out = new Uint8Array(44 + pcmBytes.length);
  const view = new DataView(out.buffer);
  const str = (off, s) => { for (let i = 0; i < s.length; i += 1) view.setUint8(off + i, s.charCodeAt(i)); };
  str(0, "RIFF"); view.setUint32(4, 36 + pcmBytes.length, true); str(8, "WAVE");
  str(12, "fmt "); view.setUint32(16, 16, true); view.setUint16(20, 1, true);
  view.setUint16(22, 1, true); view.setUint32(24, 16000, true); view.setUint32(28, 32000, true);
  view.setUint16(32, 2, true); view.setUint16(34, 16, true); str(36, "data");
  view.setUint32(40, pcmBytes.length, true);
  out.set(pcmBytes, 44);
  return out;
}

// missed words get interpolated windows so profile indexes stay aligned
function fillWindows(tokens) {
  let last = 0;
  return tokens.map((t) => {
    const start = Number.isFinite(t.start) ? t.start : last;
    const end = Number.isFinite(t.end) ? t.end : start + 0.02;
    last = end;
    return { word: t.display, start, end };
  });
}

// PCM16 little-endian samples out of the standard 44-byte-header WAV our
// client emits (finds the "data" chunk rather than assuming the offset)
function wavPcm16(bytes) {
  const view = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);
  let off = -1;
  for (let i = 8; i + 8 < bytes.byteLength; i += 1) {
    if (view.getUint8(i) === 0x64 && view.getUint8(i + 1) === 0x61 &&
        view.getUint8(i + 2) === 0x74 && view.getUint8(i + 3) === 0x61) {
      off = i + 8;
      break;
    }
  }
  if (off < 0 || off + 4 >= bytes.byteLength) return null;
  const len = Math.min(view.getUint32(off - 4, true) || bytes.byteLength, bytes.byteLength - off);
  const count = Math.floor(len / 2);
  const out = new Int16Array(count);
  for (let i = 0; i < count; i += 1) out[i] = view.getInt16(off + i * 2, true);
  return out;
}

function bytesToBase64(bytes) {
  let binary = "";
  const CHUNK = 0x8000;
  for (let i = 0; i < bytes.length; i += CHUNK) {
    binary += String.fromCharCode(...bytes.subarray(i, i + CHUNK));
  }
  return btoa(binary);
}

// Feedback layer: measured facts first, LLM phrasing second. The bar is
// "educated British English + the drill's language point" — NOT the TTS
// model voice, which is a rhythm reference only. A good take gets its win
// named and nothing invented (one_tip is nullable, on purpose).
const EAR_MODELS = ["gpt-audio-mini", "gpt-audio", "gpt-audio-1.5"];

async function speakFeedback(request, env) {
  const attempt = await readSpeakAttempt(request, env);
  if (attempt.error) return attempt.error;
  const { audio, mimeType, model, evidence } = attempt;

  const sentence = model.drill.sentence;
  const drill = model.drill;
  const checks = runChecks(drill.checks, sentence, evidence, model.words);
  const facts = [
    ...checks.map((c) =>
      `check "${c.label}": ${c.pass === true ? "PASSED" : c.pass === false ? "FAILED" : "NOT MEASURED"} (${c.detail})`),
    `recognizer heard: "${evidence?.heard || ""}"`,
    ...(evidence?.substitutions || []).map((s) => `substitution: "${s.target}" was heard as "${s.heard}"`),
    // named-word evidence ONLY (stress inversions) — overall agreement scores
    // are shown to the learner on the dials and must never become advice
    ...(evidence?.stress?.inversions || []).map((s) => `stress: ${s.detail}`),
    ...(evidence?.metrics ? [
      `delivery: pace ratio vs model ${evidence.metrics.paceRatio}, hesitations ${evidence.metrics.hesitations}`
    ] : []),
    `intelligibility score: ${evidence?.intelligibility ?? "not measured"}`
  ].join("\n");

  if (!env.OPENAI_API_KEY) {
    return json({ checks, ...templateFeedback(checks), fallback: true });
  }

  const systemPrompt = [
    "You are a British English coach for sentence-repetition drills. The standard is",
    "natural educated British English (modern RP and its natural variants): that accent",
    "is the TARGET and must never be flagged as an error. The MODEL clip is a synthetic",
    "text-to-speech voice demonstrating rhythm only - never report differences that only",
    "reflect voice identity, timbre, or accent-level polish of educated British English.",
    "The MEASURED FACTS below are the primary feedback: each drill has exactly one",
    "language point and the checks say whether the learner executed it. Your job is to",
    "phrase those facts warmly and briefly. Rules:",
    "- Overall agreement scores and dials are shown to the learner elsewhere: NEVER",
    "  turn a score into advice or a warning. Only a fact naming a specific word may",
    "  produce feedback.",
    "- Report a sound issue ONLY when you can name the specific word and the specific",
    "  sound AND it affects intelligibility or the language point. Cross-check the facts:",
    "  if the recognizer heard the words correctly and the checks passed, the verdict",
    '  is "clean" — regardless of how the take sounds to you in general.',
    "- When the take is good: the praise must name what they nailed (from the checks),",
    "  and one_tip must be null. Never invent improvements or filler advice. Praise is",
    '  plain and warm ("That\'s it - ..."), never hedged ("Nice try").',
    "- one_tip is only for a specific, actionable issue actually present in this take.",
    "- Simple warm English (B1), concise. Respond with JSON only:",
    '{"verdict": "clean" | "needs_work", "praise": string | null,',
    '"sounds": [{"target": "...", "issue": "..."}], "rhythm_vs_model": string | null,',
    '"one_tip": string | null}'
  ].join(" ");

  // Browser takes are captured as PCM in the page and sent as WAV (the ear
  // only accepts wav/mp3; WAV is also the streaming capture format later).
  const studentFormat = mimeExtension(mimeType) === "wav" ? "wav" : "mp3";
  const userContent = [
    { type: "text", text:
      `Target sentence: "${sentence}"\n` +
      `Language point (${drill.pointLabel}): ${drill.point}\nTrap: ${drill.trap}` },
    { type: "text", text: `MEASURED FACTS:\n${facts}` },
    { type: "text", text: "MODEL take (synthetic voice — rhythm reference only):" },
    { type: "input_audio", input_audio: { data: bytesToBase64(new Uint8Array(model.audio)), format: "mp3" } },
    { type: "text", text: "Now the STUDENT's take:" },
    { type: "input_audio", input_audio: { data: bytesToBase64(new Uint8Array(audio)), format: studentFormat } },
    { type: "text", text: "Coach the student." }
  ];

  let lastError = null;
  for (const earModel of EAR_MODELS) {
    try {
      const res = await fetch("https://api.openai.com/v1/chat/completions", {
        method: "POST",
        headers: {
          "authorization": `Bearer ${env.OPENAI_API_KEY}`,
          "content-type": "application/json"
        },
        body: JSON.stringify({
          model: earModel,
          modalities: ["text"],
          messages: [
            { role: "system", content: systemPrompt },
            { role: "user", content: userContent }
          ]
        })
      });
      const text = await res.text();
      if (!res.ok) {
        lastError = text;
        if (isModelGone(res.status, text)) continue;
        break;
      }
      const data = JSON.parse(text);
      const content = data.choices?.[0]?.message?.content || "";
      const parsed = JSON.parse(extractJsonObject(content));
      // Deterministic gate: when the facts name NO problem — every word came
      // through, all checks passed, zero stress inversions — the take IS clean.
      // The LLM phrases the praise; it cannot invent the problems. (This is a
      // hard contract, not a prompt hope.)
      const cleanTake = checks.every((c) => c.pass !== false)
        && !(evidence?.substitutions || []).length
        && !(evidence?.stress?.inversions || []).length;
      const out = { ...parsed, checks, source: earModel };
      if (cleanTake) {
        out.verdict = "clean";
        out.sounds = [];
        out.one_tip = null;
        if (!out.praise) out.praise = "That's the sentence — well executed.";
      }
      return json(out);
    } catch (error) {
      lastError = error.message;
    }
  }
  console.log("speak-feedback ear failed:", String(lastError).slice(0, 300));
  return json({ checks, ...templateFeedback(checks), fallback: true });
}

// Template fallback: the measured checks speak even without the LLM. The
// reward never waits on the LLM, and the checks can't invent nitpicks.
function templateFeedback(checks) {
  const failed = checks.find((c) => c.pass === false);
  return {
    verdict: checks.length && checks.every((c) => c.pass !== false) ? "clean" : "needs_work",
    praise: checks.some((c) => c.pass === true)
      ? "Good take — the measured parts came through."
      : null,
    sounds: [],
    rhythm_vs_model: null,
    one_tip: failed ? `${failed.label}: ${failed.detail}.` : null
  };
}

// ---------------------------------------------------------------------------
// Streaming pop-in: the browser's mic chunks hop through this Worker to
// Saidwire's Wire-1 WebSocket (key stays server-side). Two tiers of live
// word states come back — the faded -> bold pop-in:
//   - interim results (which revise) light words "early": faded, revocable
//   - EarlyWord / final results (engine-committed) light "heard": bold, sticky
// Every Saidwire wire quirk lives here: binary PCM frames (not JSON), Token
// auth, Finalize as the reset boundary. The browser protocol is ours.
// Workers fetch() opens outbound websockets via the Upgrade header on an
// HTTPS url — a wss:// url is rejected ("Fetch API cannot load").
// Bake-off (2026-12-18): per-word lit lag median 264ms / worst 730ms vs
// Scribe's 321/826, 0% WER on all six drill sentences, en-GB > en.
// ---------------------------------------------------------------------------

function handleScribeStream(request, env) {
  const upgrade = request.headers.get("Upgrade") || "";
  if (upgrade.toLowerCase() !== "websocket") {
    return new Response("Expected a websocket request.", { status: 426 });
  }
  if (!env.SAIDWIRE_API_KEY) {
    return new Response("Streaming is not configured.", { status: 503 });
  }

  const url = new URL(request.url);
  const setId = String(url.searchParams.get("set") || "demo");
  const index = Number(url.searchParams.get("n") || 0);
  const found = findDrill(setId, index);
  if (!found) {
    return new Response("Drill not found.", { status: 404 });
  }

  const pair = new WebSocketPair();
  const client = pair[0];
  const server = pair[1];
  server.accept();
  runScribeSession(server, env, found.drill).catch(() => {
    try { server.close(1011, "stream failed"); } catch { /* already closed */ }
  });
  return new Response(null, { status: 101, webSocket: client });
}

async function runScribeSession(server, env, drill) {
  const sentence = drill.sentence;
  const keyterms = (drill.focus || [])
    .map((f) => `keyterm=${encodeURIComponent(f)}`)
    .join("&");
  const upstreamUrl =
    "https://api.saidwire.com/v1/listen" +
    "?encoding=linear16&sample_rate=16000&interim_results=true&early_words=true" +
    "&punctuate=true&language=en-GB&noise_guard=true" +
    (keyterms ? `&${keyterms}` : "");

  // live state: finalized utterances + the current utterance's committed
  // words (EarlyWord) vs its revising interim hypothesis
  const segments = [];
  let committed = [];
  let interim = "";
  let prevBase = [];
  let ignoreUntil = 0;
  const toWords = (t) => String(t || "").split(/\s+/).filter(Boolean).map((word) => ({ word }));
  const committedHeard = () => [...toWords(segments.join(" ")), ...committed];
  const tentativeHeard = () => [...toWords(segments.join(" ")), ...toWords(interim)];

  function pushLive(text) {
    const base = matchPartial(sentence, committedHeard(), prevBase);
    prevBase = base;
    const live = mixLive(base, matchPartial(sentence, tentativeHeard()));
    try {
      server.send(JSON.stringify({ message_type: "live_update", text, live }));
    } catch { /* client gone */ }
  }

  // The browser side is wired FIRST and chunks are queued until the upstream
  // socket is up: the browser starts sending the moment its socket opens,
  // while the upstream handshake is still in flight. Attaching the listener
  // after that await silently dropped the first ~300ms of every take — the
  // opening words never reached the engine at all.
  const queue = [];
  let upstream = null;

  server.addEventListener("message", (event) => {
    let data;
    try { data = JSON.parse(event.data); } catch { return; }

    // browser-side control message: never forwarded upstream. Finalize
    // flushes the in-flight utterance so words overheard BEFORE the take
    // can't light anything; the flushed result is dropped via ignoreUntil.
    if (data.message_type === "reset") {
      segments.length = 0;
      committed = [];
      interim = "";
      prevBase = [];
      ignoreUntil = Date.now() + 300;
      if (upstream) {
        try { upstream.send(JSON.stringify({ type: "Finalize" })); } catch { /* upstream gone */ }
      }
      try {
        server.send(JSON.stringify({
          message_type: "live_reset",
          live: matchPartial(sentence, [], [])
        }));
      } catch { /* client gone */ }
      return;
    }

    // browser chunk (JSON base64) -> Saidwire binary PCM frame
    if (data.message_type === "input_audio_chunk" && data.audio_base_64) {
      const bytes = base64ToBytes(data.audio_base_64);
      if (upstream) {
        try { upstream.send(bytes); } catch { /* upstream gone */ }
      } else {
        queue.push(bytes);
      }
    }
  });

  server.addEventListener("close", () => {
    queue.length = 0;
    if (upstream) {
      try {
        upstream.send(JSON.stringify({ type: "CloseStream" }));
        upstream.close();
      } catch { /* already closed */ }
    }
  });

  let upstreamRes;
  try {
    upstreamRes = await fetch(upstreamUrl, {
      headers: { Authorization: `Token ${env.SAIDWIRE_API_KEY}`, Upgrade: "websocket" }
    });
  } catch (error) {
    console.log("speak-stream upstream connect failed:", error?.message || String(error));
    try {
      server.send(JSON.stringify({ message_type: "error", error: String(error?.message || error) }));
      server.close(1011, "upstream connect failed");
    } catch { /* client gone */ }
    return;
  }
  if (!upstreamRes.webSocket) {
    console.log("speak-stream upstream returned no websocket:", upstreamRes.status);
    try {
      server.send(JSON.stringify({ message_type: "error", error: "stream unavailable" }));
    } catch { /* client gone */ }
    return;
  }
  upstream = upstreamRes.webSocket;
  upstream.accept();
  for (const bytes of queue) {
    try { upstream.send(bytes); } catch { /* upstream gone */ }
  }
  queue.length = 0;

  upstream.addEventListener("message", (event) => {
    let data;
    try { data = JSON.parse(event.data); } catch { return; }
    if (Date.now() < ignoreUntil) return; // post-reset flush window

    if (data.type === "EarlyWord") {
      // engine-committed word: from here on it shows bold and sticky
      if (data.word) committed.push({ word: data.word });
      pushLive(interim);
    } else if (data.type === "Results") {
      const alt = data.channel?.alternatives?.[0];
      const text = String(alt?.transcript || "").trim();
      if (data.is_final) {
        if (text) segments.push(text);
        committed = [];
        interim = "";
        pushLive(text);
      } else {
        interim = text;
        pushLive(text);
      }
    }
    // Metadata / SpeechStarted / UtteranceEnd: nothing for pop-in
  });

  upstream.addEventListener("close", () => {
    try { server.close(1000, "stream done"); } catch { /* already closed */ }
  });
  upstream.addEventListener("error", () => {
    try {
      server.send(JSON.stringify({ message_type: "error", error: "stream error" }));
      server.close(1011, "upstream error");
    } catch { /* already closed */ }
  });
}

async function listPages(env) {
  const prefix = "items/";
  const listed = await env.PAGES_BUCKET.list({ prefix, limit: 1000 });
  const items = [];

  for (const obj of listed.objects) {
    if (!obj.key.endsWith("/transcript.json")) continue;
    const id = obj.key.slice(prefix.length).replace(/\/transcript\.json$/, "");
    let title = null;
    let excerpt = null;
    try {
      // Range-read just the head of the JSON to grab title + the text opening,
      // without pulling the entire (potentially huge) words array.
      const rangeObj = await env.PAGES_BUCKET.get(obj.key, { range: { offset: 0, length: 2500 } });
      if (rangeObj) {
        const head = await rangeObj.text();
        const tm = head.match(/"title"\s*:\s*"((?:[^"\\]|\\.)*)"/);
        if (tm) {
          try { title = JSON.parse(`"${tm[1]}"`); } catch { title = tm[1]; }
        }
        const xm = head.match(/"text"\s*:\s*"((?:[^"\\]|\\.)*)/);
        if (xm) {
          excerpt = xm[1].slice(0, 200).replace(/\\n/g, " ");
        }
      }
    } catch {
      // fall through with nulls
    }
    // createdAt isn't in the head (it follows the words array) — use R2's upload time.
    const uploaded = obj.uploaded ? new Date(obj.uploaded).toISOString() : null;
    items.push({ id, title: title || "Untitled", createdAt: uploaded, excerpt });
  }

  items.sort((a, b) => {
    if (a.createdAt && b.createdAt) return b.createdAt.localeCompare(a.createdAt);
    if (a.createdAt) return -1;
    if (b.createdAt) return 1;
    return (b.id || "").localeCompare(a.id || "");
  });

  return json({ count: items.length, items });
}

async function getPage(id, env) {
  const object = await env.PAGES_BUCKET.get(`items/${id}/transcript.json`);

  if (!object) {
    return json({ error: "Page not found." }, 404);
  }

  return new Response(object.body, {
    headers: {
      "content-type": "application/json; charset=utf-8",
      "cache-control": `public, max-age=${FIVE_MINUTES_SECONDS}`,
      "expires": futureDate(FIVE_MINUTES_SECONDS)
    }
  });
}

async function getAudio(id, env) {
  const object = await env.PAGES_BUCKET.get(`items/${id}/audio.mp3`);

  if (!object) {
    return new Response("Audio not found.", { status: 404 });
  }

  return new Response(object.body, {
    headers: {
      "content-type": "audio/mpeg",
      "cache-control": `public, max-age=${ONE_YEAR_SECONDS}, immutable`,
      "expires": futureDate(ONE_YEAR_SECONDS)
    }
  });
}

function getWordTimestamps(alignment) {
  const words = [];
  let currentWord = "";
  let wordStart = null;
  let lastEnd = null;

  const characters = alignment?.characters || [];
  const startTimes = alignment?.character_start_times_seconds || [];
  const endTimes = alignment?.character_end_times_seconds || [];

  characters.forEach((char, index) => {
    const start = startTimes[index];
    const end = endTimes[index];

    if (/\s/.test(char)) {
      if (currentWord) {
        words.push({ word: currentWord, start: wordStart, end: lastEnd });
        currentWord = "";
        wordStart = null;
      }
      return;
    }

    if (wordStart === null) {
      wordStart = start;
    }

    currentWord += char;
    lastEnd = end;
  });

  if (currentWord) {
    words.push({ word: currentWord, start: wordStart, end: lastEnd });
  }

  return words;
}

function base64ToBytes(base64) {
  const binary = atob(base64);
  const bytes = new Uint8Array(binary.length);

  for (let index = 0; index < binary.length; index += 1) {
    bytes[index] = binary.charCodeAt(index);
  }

  return bytes;
}

function json(data, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: JSON_HEADERS
  });
}

function futureDate(seconds) {
  return new Date(Date.now() + seconds * 1000).toUTCString();
}
