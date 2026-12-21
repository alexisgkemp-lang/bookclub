// Atomic Speak — the keep-up game.
//
// MECHANICS: the sentence shows its beat words LARGER (the aim). Press
// Speak and the pop leads — words bloom faded→bold at the MODEL take's own
// rhythm (preloaded timings, zero recognizer dependency). Read aloud to
// keep up. When the pop finishes, the take wraps and results land fast:
// the recolored sentence (words came through), how well you kept up, and
// the three marks (the Inked Line, the Two Waves, the ˈ). The recognizer
// works in the background — it is the
// grader, never the show.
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
    title: $("set-title"), subtitle: $("set-subtitle"),
    progress: $("progress-label"),
    sentence: $("drill-sentence"), hear: $("hear-button"),
    languagePoint: $("language-point"),
    speak: $("speak-button"), speakLabel: $("speak-label"), hint: $("stage-hint"),
    result: $("result-panel"),
    marks: $("marks"), markLineBars: $("mark-line-bars"),
    waveGhost: $("wave-ghost"), waveUser: $("wave-user"),
    markStress: $("mark-stress"),
    keepup: $("keepup"),
    replay: $("replay-button"), retry: $("retry-button"), next: $("next-button"),
    feedback: $("feedback-card"), feedbackChecks: $("feedback-checks"),
    feedbackPraise: $("feedback-praise"), feedbackRhythm: $("feedback-rhythm"),
    feedbackSounds: $("feedback-sounds"), feedbackTip: $("feedback-tip")
  };

  // ---- sentence: the aim is visible — beat words render LARGER ----
  function renderSentence() {
    els.sentence.textContent = "";
    const words = drill.sentence.split(/\s+/).filter(Boolean);
    words.forEach((w, i) => {
      const span = document.createElement("span");
      span.className = "drill-word";
      // NO per-word delay: the pop must land WITH the audio. (A ripple delay
      // made sense for recognizer bursts — for the paced pop it is pure lag.)
      if ((drill.beats || []).includes(i)) span.classList.add("beat");
      span.textContent = w;
      els.sentence.appendChild(span);
      els.sentence.appendChild(document.createTextNode(" "));
    });
  }

  const sentenceSpans = () => [...els.sentence.querySelectorAll(".drill-word")];

  // words return to FADED between sessions — the pop is the reward, and a
  // pre-bolded sentence would swallow the game's whole visual
  function resetWordStates() {
    sentenceSpans().forEach((s) => s.classList.remove(
      "popped", "is-speaking", "behind",
      "bloom-clean", "bloom-near", "bloom-substituted", "bloom-missed"
    ));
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
      // never freezes and follows. Falter and you see it in the keep-up.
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
  }

  function renderResult(score) {
    // THE MARKS — the glance layer stamps in first
    renderMarks(score.marks);

    // words came through — the recolored sentence IS the feedback
    const spans = sentenceSpans();
    spans.forEach((s) => s.classList.remove("is-speaking", "behind",
      "bloom-clean", "bloom-near", "bloom-substituted", "bloom-missed"));
    (score.tokens || []).forEach((t, i) => {
      spans[i]?.classList.add(`bloom-${t.status}`);
    });

    // THE GAME: how well you kept up with the pop
    const k = score.keepUp;
    els.keepup.textContent = k ? `Kept up with ${k.kept} of ${k.total}` : "";
    if (k) k.behind.forEach((i) => spans[i]?.classList.add("behind"));

    if (SHOW_COACHING) renderFeedback(score);
  }

  // ---- THE MARKS: three engraved semiotics drawn from markStates() ----
  const SVG_NS = "http://www.w3.org/2000/svg";

  function renderMarks(marks) {
    if (!marks) return;

    // 1. the Inked Line — one bar per word: solid through, hollow wrong, gap missing
    const g = els.markLineBars;
    g.textContent = "";
    const bars = marks.line || [];
    const totalW = bars.reduce((n, b) => n + b.width, 0) + Math.max(0, bars.length - 1) * 4;
    const scale = totalW > 168 ? 168 / totalW : 1;
    let x = Math.max(0, (180 - totalW * scale) / 2);
    for (const b of bars) {
      const w = Math.max(4, b.width * scale);
      if (b.state !== "gap") {
        const rect = document.createElementNS(SVG_NS, "rect");
        rect.setAttribute("x", x.toFixed(1));
        rect.setAttribute("y", "13");
        rect.setAttribute("width", w.toFixed(1));
        rect.setAttribute("height", "10");
        rect.setAttribute("rx", "5");
        rect.setAttribute("class", `mark-bar ${b.state}`);
        g.appendChild(rect);
      }
      x += w + 4;
    }

    // 2. the Two Waves — ghost = the model's beat, navy = the learner's;
    // matched, they read as ONE stroke
    const wavePath = (onsets) => {
      let d = "";
      onsets.forEach((t, i) => {
        const px = 6 + Math.min(1, Math.max(0, t)) * 120;
        const py = i % 2 === 0 ? 9 : 27;
        d += `${i === 0 ? "M" : " L"}${px.toFixed(1)},${py}`;
      });
      return d;
    };
    els.waveGhost.setAttribute("d", wavePath(marks.waves?.model || []));
    els.waveUser.setAttribute("d", wavePath(marks.waves?.user || []));

    // 3. the ˈ — filled = landed, hollow = flattened, amber + dot = over
    els.markStress.classList.remove("stress-landed", "stress-hollow", "stress-over", "stress-none");
    els.markStress.classList.add(`stress-${marks.stress || "none"}`);

    // the award moment: the marks stamp in, one after another
    for (const m of document.querySelectorAll(".mark")) {
      m.classList.remove("stamping");
      void m.offsetWidth; // restart the animation
      m.classList.add("stamping");
    }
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
    els.keepup.textContent = "";
    els.hint.textContent = "Press, then read the sentence aloud — keep up with the pop.";
    resetWordStates();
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
    els.title.textContent = "Loading…";
    els.result.hidden = true;
    els.feedback.hidden = true;
    els.keepup.textContent = "";
    const res = await fetch(`/api/drill/${setId}/${index}`).catch(() => null);
    if (!res || !res.ok) {
      els.title.textContent = "Drill unavailable";
      els.hint.textContent = "We couldn't load this drill — check the link.";
      return;
    }
    drill = await res.json();
    els.title.textContent = drill.title;
    els.subtitle.textContent = drill.subtitle;
    if (SHOW_COACHING) {
      $("point-label").textContent = drill.pointLabel;
      $("point-text").textContent = drill.point;
      $("point-trap").textContent = drill.trap;
    } else {
      els.languagePoint.hidden = true;
    }
    renderSentence();
    els.progress.textContent = `Sentence ${index + 1} of ${drill.count}`;
    // marks are per-take: never show the previous drill's results
    els.markLineBars.textContent = "";
    els.waveGhost.setAttribute("d", "");
    els.waveUser.setAttribute("d", "");
    els.markStress.classList.remove("stress-landed", "stress-hollow", "stress-over", "stress-none");
    ensureModelAudio();
  }

  loadDrill();
})();
