// Atomic Speak — THE WORD MARK: one clean sentence per screen.
//
// MECHANICS: the sentence shows its stress aim in three type sizes. Press
// Speak and the pop leads — words bloom faded→bold at the MODEL take's own
// rhythm (preloaded timings, zero recognizer dependency), and the target
// line runs beneath the words as the pop passes (your chase target: keep
// the line whole). Read aloud to keep up. The take wraps at the sentence's
// schedule end; results annotate the SENTENCE ITSELF: ink colour = word
// accuracy, wash = where your beat landed, and your line over the target —
// solid where you linked, wavy where you hesitated, broken where you lost
// a word. The recognizer works in the background — it is the grader, never
// the show.
//
// Coaching machinery (checks, LLM ear, stars) is built and tested but
// switched off for the minimal design — SHOW_COACHING brings it back.
(() => {
  const params = new URLSearchParams(location.search);
  const setId = params.get("set") || "demo";
  let index = Math.max(0, Number(params.get("n") || 0));
  let drill = null;
  let lastScore = null;
  let recordedBlob = null;

  const SHOW_COACHING = false;

  // capture state — the mic opens at Speak and closes at the end. Never
  // before: no priming, no streaming, nothing listening out of turn.
  let audioCtx = null;
  let mediaStream = null;
  let processor = null;
  let captured = [];
  let sampleRate = 16000;
  let recording = false;
  let capturing = false; // audio is only captured during the TAKE phase
  let demoPhase = false;
  let skipDemo = null;
  let recTimer = null;
  let recordStart = 0;
  let lastVoiceAt = 0;
  let capturedSamples = 0; // the AUDIO clock — keep-up lives on this timeline

  // pacer state: the pop leads from the model take's timings; realised
  // windows (with stall-waits) are what "kept up" is measured against
  let pacerWindows = [];
  let pacerDone = false;
  let pacerDoneAt = 0;
  let pacerRAF = null;

  const $ = (id) => document.getElementById(id);
  const els = {
    stage: $("sentence-stage"),
    sentence: $("drill-sentence"),
    linkLayer: $("link-layer"),
    hint: $("stage-hint"),
    hear: $("hear-button"),
    speak: $("speak-button"), speakLabel: $("speak-label"),
    result: $("result-panel"),
    replay: $("replay-button"), retry: $("retry-button"), next: $("next-button"),
    feedback: $("feedback-card"), feedbackChecks: $("feedback-checks"),
    feedbackPraise: $("feedback-praise"), feedbackRhythm: $("feedback-rhythm"),
    feedbackSounds: $("feedback-sounds"), feedbackTip: $("feedback-tip")
  };

  // ---- sentence: the aim lives in the typography — three sizes carry the
  // answer key's stress profile (large = the beat, small = the light words) ----
  function renderSentence() {
    els.sentence.textContent = "";
    const words = drill.sentence.split(/\s+/).filter(Boolean);
    words.forEach((w, i) => {
      const span = document.createElement("span");
      span.className = `drill-word size-${(drill.sizes || [])[i] || "mid"}`;
      span.textContent = w;
      els.sentence.appendChild(span);
      els.sentence.appendChild(document.createTextNode(" "));
    });
    layoutLinks();
  }

  const sentenceSpans = () => [...els.sentence.querySelectorAll(".drill-word")];

  // words return to FADED between sessions — the pop is the reward, and a
  // pre-bolded sentence would swallow the game's whole visual
  function resetWordStates() {
    sentenceSpans().forEach((s) => s.classList.remove(
      "popped", "is-speaking", "behind",
      "ink-clean", "ink-near", "ink-substituted", "ink-missed",
      "wash-landed", "wash-over"
    ));
  }

  // ---- THE LINE: connectedness drawn under the words. The target follows
  // the MODEL's gaps (linked word groups share one stroke); the learner's
  // line overlays it at results. Geometry is measured from the rendered
  // words so the stroke sits exactly under each gap. ----
  const SVG_NS = "http://www.w3.org/2000/svg";
  let linkSegs = []; // [{el, i}] per linked edge i → i+1
  let linkState = {}; // edge index → seg class (survives re-layouts)

  function layoutLinks() {
    if (!drill) return;
    els.linkLayer.textContent = "";
    linkSegs = [];
    const links = drill.links || [];
    const base = els.stage.getBoundingClientRect();
    const spans = sentenceSpans();
    els.linkLayer.setAttribute("viewBox", `0 0 ${base.width} ${base.height}`);
    for (let i = 0; i < links.length && i + 1 < spans.length; i += 1) {
      if (!links[i]) continue;
      const a = spans[i].getBoundingClientRect();
      const b = spans[i + 1].getBoundingClientRect();
      // words may wrap: only draw when the pair shares a line
      if (Math.abs(b.top - a.top) > 8) continue;
      const y = Math.max(a.bottom, b.bottom) - base.top + 2;
      const path = document.createElementNS(SVG_NS, "path");
      // the stroke spans the gap AND tucks under both words — one unbroken
      // line under a linked group
      path.setAttribute("d",
        `M${(a.left - base.left + 3).toFixed(1)},${y.toFixed(1)} L${(b.right - base.left - 3).toFixed(1)},${y.toFixed(1)}`);
      path.setAttribute("class", `link-seg ${linkState[i] || "seg-hidden"}`);
      els.linkLayer.appendChild(path);
      linkSegs.push({ el: path, i });
    }
  }

  window.addEventListener("resize", layoutLinks);

  // the running line: each segment appears as the pop crosses the edge —
  // the learner chases an unbroken line
  function revealLink(i, cls = "seg-target") {
    linkState[i] = cls;
    const seg = linkSegs.find((s) => s.i === i);
    if (!seg) return;
    seg.el.classList.remove("seg-hidden");
    seg.el.classList.add(cls);
  }

  function resetLinks(hidden = true) {
    linkSegs.forEach((s) => {
      linkState[s.i] = hidden ? "seg-hidden" : "seg-target";
      s.el.setAttribute("class", `link-seg ${hidden ? "seg-hidden" : "seg-target"}`);
    });
  }

  // ---- the pacer's schedule: the model take's own word windows ----
  function modelWindows() {
    const spans = sentenceSpans();
    const words = drill.modelWords || [];
    const strip = (s) => String(s).toLowerCase().replace(/[^\p{L}\p{N}]/gu, "");
    const windows = new Array(spans.length).fill(null);
    let wi = 0;
    spans.forEach((span, si) => {
      const target = strip(span.textContent);
      for (let k = wi; k < words.length; k += 1) {
        if (strip(words[k].word) === target) {
          windows[si] = { start: words[k].start, end: words[k].end };
          wi = k + 1;
          break;
        }
      }
    });
    let lastEnd = 0;
    windows.forEach((w, i) => {
      if (!w) {
        const next = windows.slice(i + 1).find(Boolean);
        windows[i] = { start: lastEnd, end: next ? next.start : lastEnd + 0.25 };
      }
      lastEnd = Math.max(lastEnd, windows[i].end);
    });
    return windows;
  }

  // ---- model audio: the demo that shows the game ----
  const modelAudio = $("model-audio");
  // when the demo ends, the words FADE BACK after a beat — the learner's
  // own take must bloom from nothing (a bolded sentence shows no pop)
  modelAudio.addEventListener("ended", () => {
    setTimeout(() => {
      if (recording) return;
      sentenceSpans().forEach((s) => s.classList.remove("popped"));
      resetLinks(false); // the line is the aim — it stays
    }, 500);
  });

  function demoPop() {
    ensureModelAudio();
    const windows = modelWindows();
    const spans = sentenceSpans();
    modelAudio.currentTime = 0;
    return new Promise((resolve) => {
      modelAudio.addEventListener("ended", resolve, { once: true });
      modelAudio.play().then(() => {
        let i = 0;
        const tick = () => {
          const t = modelAudio.currentTime;
          // pop slightly AHEAD of each word so the fade lands AS it is spoken
          while (i < windows.length && t >= Math.max(0, windows[i].start - 0.09)) {
            spans[i]?.classList.add("popped");
            if (i > 0) revealLink(i - 1, "seg-target"); // the line runs too
            i += 1;
          }
          if (!modelAudio.paused && i < windows.length) requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
      }).catch(() => {
        els.hint.textContent = "Tap once more — the browser blocked the first play.";
        resolve();
      });
    });
  }

  let loadedModelId = null;
  function ensureModelAudio() {
    const id = `${setId}:${index}`;
    if (loadedModelId === id && modelAudio.getAttribute("src")) return;
    loadedModelId = id;
    modelAudio.pause();
    modelAudio.setAttribute("src", drill.modelAudio);
    modelAudio.load();
  }

  els.hear.addEventListener("click", () => {
    resetWordStates();
    resetLinks(true);
    demoPop();
  });

  // ---- capture: PCM at 16k (AGC off — it flattens the stress cues) ----
  async function ensureCapture() {
    if (mediaStream) return;
    mediaStream = await navigator.mediaDevices.getUserMedia({
      audio: { echoCancellation: true, noiseSuppression: true, autoGainControl: false }
    });
    audioCtx = new (window.AudioContext || window.webkitAudioContext)({ sampleRate: 16000 });
    sampleRate = audioCtx.sampleRate;
    const source = audioCtx.createMediaStreamSource(mediaStream);
    processor = audioCtx.createScriptProcessor(1024, 1, 1); // 64ms quanta
    processor.onaudioprocess = (e) => {
      const quant = new Float32Array(e.inputBuffer.getChannelData(0));
      if (capturing) {
        captured.push(quant);
        capturedSamples += quant.length;
      }
      noteVoice(quant);
    };
    source.connect(processor);
    processor.connect(audioCtx.destination);
  }

  function noteVoice(quant) {
    let sum = 0;
    for (let i = 0; i < quant.length; i += 1) sum += quant[i] * quant[i];
    if (Math.sqrt(sum / quant.length) > 0.012) lastVoiceAt = Date.now();
  }

  function buildWav(chunks, rate) {
    const total = chunks.reduce((n, c) => n + c.length, 0);
    const buffer = new ArrayBuffer(44 + total * 2);
    const view = new DataView(buffer);
    const str = (off, s) => { for (let i = 0; i < s.length; i += 1) view.setUint8(off + i, s.charCodeAt(i)); };
    str(0, "RIFF"); view.setUint32(4, 36 + total * 2, true); str(8, "WAVE");
    str(12, "fmt "); view.setUint32(16, 16, true); view.setUint16(20, 1, true);
    view.setUint16(22, 1, true); view.setUint32(24, rate, true);
    view.setUint32(28, rate * 2, true); view.setUint16(32, 2, true); view.setUint16(34, 16, true);
    str(36, "data"); view.setUint32(40, total * 2, true);
    let off = 44;
    for (const chunk of chunks) {
      for (let i = 0; i < chunk.length; i += 1) {
        const s = Math.max(-1, Math.min(1, chunk[i]));
        view.setInt16(off, s < 0 ? s * 0x8000 : s * 0x7fff, true);
        off += 2;
      }
    }
    return new Blob([buffer], { type: "audio/wav" });
  }

  // ---- THE PACER: the pop leads at the model's rhythm. It waits while
  // nobody speaks (it leads, it never abandons), and it NEVER depends on
  // the recognizer — that is the whole trick. ----
  function startPacer() {
    const windows = modelWindows();
    const spans = sentenceSpans();
    pacerWindows = windows.map(() => null);
    pacerDone = false;
    let elapsed = 0; // the pop's own clock (rate-scaled: waits, then leads)
    let lastFrame = performance.now();
    // keep-up lives on the AUDIO clock (what the recording sees)
    const audioNow = () => capturedSamples / sampleRate;

    const step = () => {
      const t = performance.now();
      // THE POP LEADS: it waits for your FIRST word, then runs at the model's
      // pace. Going quiet makes it creep (0.45x) — it slows for you, but it
      // never freezes and follows. Falter and you see it in the line.
      const silentMs = Date.now() - lastVoiceAt;
      const rate = lastVoiceAt === 0 ? 0 : (silentMs > 1000 ? 0.45 : 1);
      elapsed += Math.min(t - lastFrame, 100) * rate;
      lastFrame = t;
      const now = elapsed / 1000;

      windows.forEach((w, i) => {
        if (pacerWindows[i] === null && now >= Math.max(0, w.start - 0.09)) {
          const span = spans[i];
          if (span) {
            span.classList.remove("is-blooming");
            span.classList.add("popped");
          }
          if (i > 0) revealLink(i - 1, "seg-target"); // the running line
          pacerWindows[i] = { start: audioNow(), end: null };
          const prev = pacerWindows[i - 1];
          if (prev && prev.end === null) prev.end = audioNow(); // the ball moved on
        }
      });

      const last = windows[windows.length - 1];
      if (!pacerDone && now >= last.end + 0.15) {
        const tEnd = audioNow();
        pacerWindows.forEach((w) => { if (w && w.end === null) w.end = tEnd; });
        pacerDone = true;
        pacerDoneAt = Date.now();
      }
      if (recording) pacerRAF = requestAnimationFrame(step);
    };
    pacerRAF = requestAnimationFrame(step);
  }

  // ---- the take: hear the model → the pop waits for your voice → keep up
  // → wrap when the SENTENCE'S SCHEDULE ends (plus a breath of grace) ----
  async function startRecording() {
    try {
      await ensureCapture();
    } catch {
      els.hint.textContent = "We couldn't reach the microphone — check browser permission and try again.";
      els.speakLabel.textContent = "Speak";
      return;
    }
    recording = true;
    els.hear.disabled = true;
    els.speak.classList.add("is-recording");
    resetWordStates();
    resetLinks(true);

    // PHASE 1 — the automatic listen. The mic does NOT capture here (the
    // scorer must never hear the model's voice as the learner's). A tap on
    // Speak means "I'm ready" and skips ahead.
    els.speakLabel.textContent = "Listen…";
    els.hint.textContent = "Listen to the model — then your turn.";
    demoPhase = true;
    await Promise.race([demoPop(), new Promise((r) => { skipDemo = r; })]);
    demoPhase = false;
    skipDemo = null;
    modelAudio.pause();
    if (!recording) return;

    // PHASE 2 — the take. Voice-activated: the pop waits for ANY voice
    // (plain sound energy — no word matching), then leads at model pace.
    resetWordStates();
    resetLinks(true);
    els.speakLabel.textContent = "Your turn";
    els.hint.textContent = "Start when you're ready — the pop will lead you.";
    await new Promise((r) => setTimeout(r, 600));
    if (!recording) return;

    capturing = true;
    captured = [];
    capturedSamples = 0;
    lastVoiceAt = 0; // "is there a voice?" — the pop starts on your voice
    startPacer();

    const started = Date.now();
    recTimer = setInterval(() => {
      const secs = Math.round((Date.now() - started) / 1000);
      els.speakLabel.textContent = `Listening · ${secs}s`;
      if (secs >= 20) { stopRecording(); return; }
      // THE END IS KNOWN: the sentence has a schedule — wrap at its end plus
      // a short grace (a little longer only if the voice is mid-word)
      if (pacerDone) {
        const since = Date.now() - pacerDoneAt;
        const midWord = Date.now() - lastVoiceAt < 300;
        if (since > (midWord ? 2000 : 1000)) stopRecording();
      }
    }, 250);
  }

  async function stopRecording() {
    if (!recording) return;
    recording = false;
    capturing = false;
    clearInterval(recTimer);
    cancelAnimationFrame(pacerRAF);
    els.speak.classList.remove("is-recording");
    els.speakLabel.textContent = "Checking…";

    recordedBlob = buildWav(captured, sampleRate);
    captured = [];
    els.hear.disabled = false;
    await submitTake();
    els.speakLabel.textContent = "Speak";
  }

  els.speak.addEventListener("click", () => {
    if (demoPhase) {
      // a tap during the listen means "I'm ready"
      modelAudio.pause();
      const skip = skipDemo;
      skipDemo = null;
      skip?.();
      return;
    }
    if (recording) stopRecording();
    else startRecording();
  });

  // ---- results: fast. The recognizer graded in the background ----
  async function blobToBase64(blob) {
    const bytes = new Uint8Array(await blob.arrayBuffer());
    let binary = "";
    const CHUNK = 0x8000;
    for (let i = 0; i < bytes.length; i += CHUNK) {
      binary += String.fromCharCode(...bytes.subarray(i, i + CHUNK));
    }
    return btoa(binary);
  }

  async function submitTake() {
    els.result.hidden = false;
    els.feedback.hidden = true;

    let score;
    try {
      const res = await fetch("/api/speak-score", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          setId, index, mimeType: "audio/wav",
          audio: await blobToBase64(recordedBlob),
          pacerWindows
        })
      });
      score = await res.json();
      if (!res.ok || score.error) throw new Error(score.error || "scoring failed");
    } catch {
      els.hint.textContent = "Network hiccup — press Speak to try again.";
      return;
    }
    if (score.empty) {
      els.hint.textContent = score.message;
      return;
    }

    lastScore = score;
    els.hint.textContent = "Press Speak to go again.";
    renderResult(score);
    els.replay.hidden = false;
    els.retry.hidden = false;
    els.next.hidden = false;
  }

  // ---- THE WORD MARK's results layer: the sentence annotates ITSELF ----
  function renderResult(score) {
    const spans = sentenceSpans();
    spans.forEach((s) => s.classList.remove("is-speaking", "behind",
      "ink-clean", "ink-near", "ink-substituted", "ink-missed",
      "wash-landed", "wash-over"));

    // ink = word accuracy (quiet: navy clean, amber near, muted red wrong,
    // faint missed — never game colours)
    (score.tokens || []).forEach((t, i) => {
      spans[i]?.classList.add(`ink-${t.status}`);
    });

    // wash = where the learner's beat landed (double-anchored server-side)
    (score.wordmark?.wash || []).forEach((w, i) => {
      if (w === "landed") spans[i]?.classList.add("wash-landed");
      else if (w === "over") spans[i]?.classList.add("wash-over");
    });

    // the line: the learner's stroke over the target — solid linked, wavy
    // hesitant, broken lost. Keep-up is VISIBLE in the line, not counted.
    (score.wordmark?.line || []).forEach((state, i) => {
      if (state === "none") return;
      linkState[i] = `seg-${state}`;
      const seg = linkSegs.find((s) => s.i === i);
      if (seg) seg.el.setAttribute("class", `link-seg seg-${state}`);
    });

    if (SHOW_COACHING) renderFeedback(score);
  }

  // ---- coaching machinery (kept, switched off) ----
  async function renderFeedback(score) {
    try {
      const res = await fetch("/api/speak-feedback", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          setId, index, mimeType: "audio/wav",
          audio: await blobToBase64(recordedBlob),
          evidence: {
            heard: score.heard, tokens: score.tokens, extras: score.extras,
            substitutions: score.substitutions, metrics: score.metrics,
            stress: score.stress, rhythm: score.rhythm,
            intelligibility: score.intelligibility
          }
        })
      });
      const fb = await res.json();
      els.feedback.hidden = false;
      els.feedbackChecks.textContent = "";
      for (const c of fb.checks || []) {
        const li = document.createElement("li");
        li.className = c.pass === true ? "check-pass" : c.pass === false ? "check-fail" : "check-unknown";
        li.textContent = `${c.pass === true ? "✓" : c.pass === false ? "✗" : "–"} ${c.label} — ${c.detail}`;
        els.feedbackChecks.appendChild(li);
      }
      els.feedbackPraise.textContent = fb.praise || "";
      els.feedbackRhythm.textContent = fb.rhythm_vs_model || "";
      els.feedbackSounds.textContent = "";
      for (const s of (fb.sounds || []).slice(0, 3)) {
        const li = document.createElement("li");
        li.textContent = `“${s.target}” — ${s.issue}`;
        els.feedbackSounds.appendChild(li);
      }
      els.feedbackTip.textContent = fb.one_tip ? `Tip: ${fb.one_tip}` : "";
    } catch { /* coaching never blocks the game */ }
  }

  // ---- hear yourself / retry / next ----
  let replayAudio = null;
  els.replay.addEventListener("click", () => {
    if (!recordedBlob || !lastScore) return;
    if (!replayAudio) replayAudio = new Audio();
    if (replayAudio.src) { replayAudio.pause(); replayAudio.currentTime = 0; }
    replayAudio.src = URL.createObjectURL(recordedBlob);
    replayAudio.play().catch(() => {});
  });

  els.retry.addEventListener("click", () => {
    els.result.hidden = true;
    els.feedback.hidden = true;
    els.hint.textContent = "Press Speak, then read the sentence aloud — keep the line whole.";
    resetWordStates();
    resetLinks(false); // the target line stays as the aim
    els.speak.scrollIntoView({ behavior: "smooth", block: "center" });
  });

  els.next.addEventListener("click", () => {
    if (!drill || index >= drill.count - 1) {
      els.hint.textContent = "That's the last one — press Speak to polish a previous sentence (use ?n=).";
      return;
    }
    index += 1;
    const url = new URL(location.href);
    url.searchParams.set("n", String(index));
    history.replaceState(null, "", url);
    loadDrill();
    window.scrollTo({ top: 0, behavior: "smooth" });
  });

  // ---- load ----
  async function loadDrill() {
    els.result.hidden = true;
    els.feedback.hidden = true;
    els.replay.hidden = true;
    els.retry.hidden = true;
    els.next.hidden = true;
    els.hint.textContent = "Press Hear to listen — or Speak to play.";
    const res = await fetch(`/api/drill/${setId}/${index}`).catch(() => null);
    if (!res || !res.ok) {
      els.hint.textContent = "We couldn't load this drill — check the link.";
      return;
    }
    drill = await res.json();
    renderSentence();
    // the target line is the aim before you speak; annotations are per-take
    resetLinks(false);
    if (SHOW_COACHING) {
      els.feedback.hidden = true;
    }
    ensureModelAudio();
    // fonts shift the geometry — re-measure once they land
    if (document.fonts?.ready) document.fonts.ready.then(() => layoutLinks());
  }

  loadDrill();
})();
