// Speak-drill content: curated "super sentences" — each one is a single
// high-friction language point a learner can drill in one breath.
// Sentence authoring stays human (Alex edits these); the engine is generic.
//
// `checks` are the measurable form of the language point (src/drill.mjs
// runChecks): the deterministic coaching facts. Keep one per friction
// point — they are what "meaningful feedback" is built from.

export const DRILL_SETS = {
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

export function findDrillSet(setId) {
  return DRILL_SETS[setId] || null;
}

export function findDrill(setId, index) {
  const set = findDrillSet(setId);
  if (!set) return null;
  const drill = set.drills[index];
  if (!drill) return null;
  return { setId, index, set, drill };
}
