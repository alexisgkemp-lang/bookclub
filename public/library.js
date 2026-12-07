const grid = document.getElementById("lib-grid");
const countEl = document.getElementById("lib-count");
const searchEl = document.getElementById("lib-search");
const emptyEl = document.getElementById("lib-empty");
const errorEl = document.getElementById("lib-error");

const editor = document.getElementById("lib-editor");
const editorTitle = document.getElementById("lib-editor-title");
const editTitle = document.getElementById("lib-edit-title");
const editSubline = document.getElementById("lib-edit-subline");
const editText = document.getElementById("lib-edit-text");
const editVoice = document.getElementById("lib-edit-voice");
const editStatus = document.getElementById("lib-edit-status");
const saveMetaBtn = document.getElementById("lib-save-meta");
const rebuildBtn = document.getElementById("lib-rebuild");
const closeBtn = document.getElementById("lib-close");
const openLink = document.getElementById("lib-open-link");

let items = [];
let editingId = null;
let voiceDefault = "";

async function loadVoices() {
  try {
    const res = await fetch("/api/voices", { credentials: "same-origin" });
    if (!res.ok) return;
    const data = await res.json();
    voiceDefault = data.default || "";
    editVoice.innerHTML = (data.voices || [])
      .map((v) => `<option value="${escapeHtml(v.id)}">${escapeHtml(v.label)} · ${escapeHtml(v.detail)}</option>`)
      .join("");
    if (voiceDefault) editVoice.value = voiceDefault;
  } catch {
    // catalog unavailable; the editor falls back to the page's own voice
  }
}

function formatDate(iso) {
  if (!iso) return "";
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return "";
  return d.toLocaleDateString(undefined, {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
}

function render(filter = "") {
  const q = filter.trim().toLowerCase();
  const shown = q
    ? items.filter((it) => (it.title || "").toLowerCase().includes(q))
    : items;

  grid.innerHTML = shown
    .map(
      (it) => `
      <div class="lib-item" role="listitem">
        <a class="lib-card" href="/play?id=${encodeURIComponent(it.id)}">
          <span class="lib-card-title">${escapeHtml(it.title)}</span>
          <span class="lib-card-meta">${formatDate(it.createdAt)}</span>
          ${it.excerpt ? `<span class="lib-card-excerpt">${escapeHtml(it.excerpt)}…</span>` : ""}
        </a>
        <button class="lib-edit-btn" data-id="${escapeHtml(it.id)}">Edit</button>
      </div>`
    )
    .join("");

  emptyEl.hidden = shown.length !== 0;
  countEl.textContent = q
    ? `${shown.length} of ${items.length}`
    : `${items.length} stories`;
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

async function load() {
  try {
    const res = await fetch("/api/list", { credentials: "same-origin" });
    if (res.status === 401) {
      errorEl.hidden = false;
      errorEl.textContent = "Password required — reload and enter the admin password.";
      countEl.textContent = "Locked";
      return;
    }
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const data = await res.json();
    items = data.items || [];
    render(searchEl.value);
  } catch (err) {
    errorEl.hidden = false;
    errorEl.textContent = `Could not load library: ${err.message}`;
    countEl.textContent = "Error";
  }
}

async function readResponse(res) {
  const text = await res.text();
  try {
    return JSON.parse(text);
  } catch {
    return { error: text.replace(/<[^>]*>/g, " ").replace(/\s+/g, " ").trim() || "Unreadable server response." };
  }
}

// ── editor ──

async function openEditor(id) {
  editor.hidden = false;
  editStatus.textContent = "Loading…";
  editingId = id;

  try {
    // fresh= busts the 5-minute page cache so we always edit the current version
    const res = await fetch(`/api/pages/${encodeURIComponent(id)}?fresh=${Date.now()}`, { credentials: "same-origin" });
    const page = await readResponse(res);
    if (!res.ok) throw new Error(page.error || `HTTP ${res.status}`);

    editorTitle.textContent = page.title || id;
    editTitle.value = page.title || "";
    editSubline.value = page.subline || "";
    editText.value = page.text || "";
    const wanted = page.voiceId || voiceDefault;
    if (wanted && ![...editVoice.options].some((o) => o.value === wanted)) {
      const opt = document.createElement("option");
      opt.value = wanted;
      opt.textContent = `${page.voice || wanted} · current`;
      editVoice.append(opt);
    }
    if (wanted) editVoice.value = wanted;
    openLink.href = `/play?id=${encodeURIComponent(id)}&fresh=1`;
    editStatus.textContent = "";
  } catch (err) {
    editStatus.textContent = `Could not load the page: ${err.message}`;
  }
}

function closeEditor() {
  editor.hidden = true;
  editingId = null;
  editStatus.textContent = "";
}

async function saveMeta() {
  if (!editingId) return;
  const title = editTitle.value.trim();
  if (!title) {
    editStatus.textContent = "A title is required.";
    return;
  }
  saveMetaBtn.disabled = true;
  editStatus.textContent = "Saving…";

  try {
    const res = await fetch("/api/update", {
      method: "POST",
      credentials: "same-origin",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ id: editingId, title, subline: editSubline.value.trim() })
    });
    const data = await readResponse(res);
    if (!res.ok) throw new Error(data.error || `HTTP ${res.status}`);

    editorTitle.textContent = title;
    editStatus.textContent = "Saved. Title and subline updated.";
    await load();
  } catch (err) {
    editStatus.textContent = `Save failed: ${err.message}`;
  } finally {
    saveMetaBtn.disabled = false;
  }
}

async function rebuild() {
  if (!editingId) return;
  const title = editTitle.value.trim();
  if (!title) {
    editStatus.textContent = "A title is required.";
    return;
  }
  const text = editText.value.trim();
  if (!text) {
    editStatus.textContent = "The text is empty.";
    return;
  }
  const ok = window.confirm(
    "This re-records the audio with the same voice and replaces the current recording. The page URL stays the same. Continue?"
  );
  if (!ok) return;

  rebuildBtn.disabled = true;
  editStatus.textContent = "Re-recording… this can take a while for long texts.";

  try {
    const res = await fetch("/api/update", {
      method: "POST",
      credentials: "same-origin",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ id: editingId, title, subline: editSubline.value.trim(), voice: editVoice.value, text })
    });
    const data = await readResponse(res);
    if (!res.ok) throw new Error(data.error || `HTTP ${res.status}`);

    const qa = data.qa || {};
    editStatus.textContent = `Re-recorded with ${qa.voice || "the selected voice"}. Timings mapped for ${qa.timedTokens}/${qa.totalTokens} words.`;
    openLink.href = `/play?id=${encodeURIComponent(editingId)}&fresh=1`;
    await load();
  } catch (err) {
    editStatus.textContent = `Re-record failed: ${err.message}`;
  } finally {
    rebuildBtn.disabled = false;
  }
}

grid.addEventListener("click", (event) => {
  const btn = event.target.closest(".lib-edit-btn");
  if (!btn) return;
  event.preventDefault();
  openEditor(btn.dataset.id);
});

saveMetaBtn.addEventListener("click", saveMeta);
rebuildBtn.addEventListener("click", rebuild);
closeBtn.addEventListener("click", closeEditor);

searchEl.addEventListener("input", () => render(searchEl.value));

loadVoices();
load();
