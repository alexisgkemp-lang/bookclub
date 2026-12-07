const form = document.querySelector("#create-form");
const button = document.querySelector("#submit-button");
const previewButton = document.querySelector("#preview-button");
const status = document.querySelector("#form-status");
const previewPanel = document.querySelector("#preview-panel");
const resultPanel = document.querySelector("#result-panel");
const voiceSelect = document.querySelector("#voice");

loadVoices();

async function loadVoices() {
  try {
    const res = await fetch("/api/voices", { credentials: "same-origin" });
    if (!res.ok) return;
    const data = await res.json();
    voiceSelect.innerHTML = (data.voices || [])
      .map((v) => `<option value="${escapeHtml(v.id)}">${escapeHtml(v.label)} &middot; ${escapeHtml(v.detail)}</option>`)
      .join("");
    if (data.default) voiceSelect.value = data.default;
  } catch {
    // leave the selector empty; generate falls back to the default voice
  }
}

form.addEventListener("submit", async (event) => {
  event.preventDefault();

  const payload = {
    title: document.querySelector("#title").value.trim(),
    subline: document.querySelector("#subline").value.trim(),
    voice: voiceSelect.value,
    text: document.querySelector("#text").value
  };

  if (!payload.title) {
    status.textContent = "A title is required.";
    return;
  }

  button.disabled = true;
  button.textContent = "Generating...";
  status.textContent = "Calling ElevenLabs and creating the reading page.";
  resultPanel.hidden = true;

  try {
    const response = await fetch("/api/generate", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify(payload)
    });
    const data = await readResponse(response);

    if (!response.ok) {
      renderResult({ error: data.error, qa: data.qa });
      throw new Error(data.error || "Something went wrong.");
    }

    status.textContent = "";
    renderResult(data);
  } catch (error) {
    status.textContent = error.message;
  } finally {
    button.disabled = false;
    button.textContent = "Generate page";
  }
});

previewButton.addEventListener("click", async () => {
  previewPanel.hidden = false;
  previewPanel.innerHTML = "<p>Checking the text...</p>";

  try {
    const response = await fetch("/api/prepare", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ text: document.querySelector("#text").value })
    });
    const data = await readResponse(response);

    if (!response.ok) {
      throw new Error(data.error || "Preview failed.");
    }

    renderPreview(data);
  } catch (error) {
    previewPanel.innerHTML = `<p class="qa-warn">${escapeHtml(error.message)}</p>`;
  }
});

function renderPreview(data) {
  const blocks = data.blocks.length
    ? data.blocks.map((block) => `
        <div class="qa-block ${block.type === "heading" ? "is-heading" : ""}">${escapeHtml(block.text)}</div>
      `).join("")
    : "<p>Nothing readable was found in the text.</p>";

  const notes = data.notes.length
    ? `<ul class="qa-list">${data.notes.map((note) => `<li>${escapeHtml(note)}</li>`).join("")}</ul>`
    : "<p class=\"qa-quiet\">No changes needed &mdash; the voice reads the text as written.</p>";

  const warnings = data.warnings.length
    ? `<ul class="qa-list qa-warn">${data.warnings.map((warning) => `<li>${escapeHtml(warning)}</li>`).join("")}</ul>`
    : "";

  previewPanel.innerHTML = `
    <h2>Preview</h2>
    <p class="admin-label">The page will show</p>
    ${blocks}
    <p class="admin-label">The voice will read</p>
    <div class="qa-block qa-speech">${escapeHtml(data.speechText)}</div>
    <p class="admin-label">Changes made for the voice</p>
    ${notes}
    ${warnings}
  `;
}

function renderResult(data) {
  const qa = data.qa || {};
  resultPanel.hidden = false;

  const warnings = (qa.warnings || []).length
    ? `<ul class="qa-list qa-warn">${qa.warnings.map((warning) => `<li>${escapeHtml(warning)}</li>`).join("")}</ul>`
    : "";

  if (data.error) {
    resultPanel.innerHTML = `
      <h2 class="qa-warn">No page was created</h2>
      <p>${escapeHtml(data.error)}</p>
      ${warnings}
    `;
    return;
  }

  resultPanel.innerHTML = `
    <h2>Page ready</h2>
    <p><a href="${escapeHtml(data.url)}" target="_blank" rel="noopener">${escapeHtml(data.url)}</a></p>
    <p class="admin-label">Quality check</p>
    <ul class="qa-list">
      <li>Voice: ${escapeHtml(qa.voice || "unknown")}${qa.model ? ` (${escapeHtml(qa.model)})` : ""}</li>
      <li>Timings mapped for ${escapeHtml(String(qa.timedTokens))} of ${escapeHtml(String(qa.totalTokens))} words (${escapeHtml(qa.strategy || "exact")} match)</li>
      <li>Timings in order: ${qa.monotonic ? "yes" : "no &mdash; check the page"}</li>
    </ul>
    ${warnings}
  `;
}

async function readResponse(response) {
  const text = await response.text();

  try {
    return JSON.parse(text);
  } catch {
    return {
      error: text.replace(/<[^>]*>/g, " ").replace(/\s+/g, " ").trim() || "The server returned an unreadable response."
    };
  }
}

function escapeHtml(value) {
  return String(value ?? "").replace(/[&<>"']/g, (char) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#039;"
  })[char]);
}
