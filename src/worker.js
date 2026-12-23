const JSON_HEADERS = {
  "content-type": "application/json; charset=utf-8",
  "cache-control": "no-store"
};

import { buildPage, typographize, mapAlignment, mapWordsToTokens } from "./text-pipeline.mjs";
import { scoreAttempt, scoreBestAttempt, matchAttempt, matchPartial, mixLive, runChecks, stressProfile, averageProfiles, compareStress, rhythmLanes, keepUp, sizeTiers, linkSegments, learnerLine, stressWash } from "./drill.mjs";
import { DRILL_SETS, findDrill } from "./drills.mjs";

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
