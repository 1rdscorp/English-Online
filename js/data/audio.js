/*
 * English Online — recorded audio clips.
 *
 * When EO.speech.say() is asked to speak one of these phrases, it plays the
 * recorded mp3 instead of the browser's speech voice. Any phrase that is not
 * listed here still uses the browser voice, so clips can be added lesson by lesson.
 *
 * To add a clip: put the mp3 in audio/<audience>/<lesson-id>/, add a line below
 * with the phrase exactly as the lesson shows it, and add the file to sw.js FILES.
 * Matching ignores case, punctuation, curly/straight quotes and emoji, and a
 * blank "___" in a sentence matches the word "blank".
 */
window.EO = window.EO || {};

(function () {
  const clips = {};
  function add(folder, list) {
    list.forEach(([text, file]) => { clips[EO.audioKey(text)] = folder + file + '.mp3'; });
  }

  /** Normalize a phrase to its lookup key: lowercase words only. */
  EO.audioKey = function (text) {
    return String(text || '')
      .replace(/_+/g, ' blank ')
      .replace(/[’‘'`]/g, '')
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, ' ')
      .trim();
  };

  /** Path of the recorded clip for a phrase, or null. */
  EO.audioClip = function (text) {
    return clips[EO.audioKey(text)] || null;
  };

  /* Adults · Greetings & Introductions — ElevenLabs voices (American English):
     Emily's dialogue lines (*-emily) are "Bella"; everything else is "Roger". */
  add('audio/adults/introductions/', [
    // key phrases
    ['Hi, how are you?', 'hi-how-are-you'],
    ['How’s it going?', 'hows-it-going'],
    ['What’s up?', 'whats-up'],
    ['Nice to meet you.', 'nice-to-meet-you'],
    ['What do you do?', 'what-do-you-do'],
    ['Where are you from?', 'where-are-you-from'],
    ['Have a good one!', 'have-a-good-one'],
    ['Take care!', 'take-care'],
    // dialogue "At a Party"
    ['Hi! I don’t think we’ve met. I’m Emily.', 'dialogue-1-emily'],
    ['Hi, Emily. I’m Carlos. Nice to meet you.', 'dialogue-2'],
    ['Nice to meet you, too. So, where are you from?', 'dialogue-3-emily'],
    ['I’m from Colombia, but I live in Denver now.', 'dialogue-4'],
    ['Oh, cool! What do you do?', 'dialogue-5-emily'],
    ['I’m a software engineer. How about you?', 'dialogue-6'],
    ['I’m a teacher. I teach third grade.', 'dialogue-7-emily'],
    // practice questions
    ['Someone says “How’s it going?” The best answer is…', 'q-best-answer'],
    ['“What do you do?” asks about your…', 'q-what-do-you-do'],
    ['Nice to meet you, ___.', 'q-nice-to-meet-you-blank'],
    ['Complete the goodbye: “Have a good ___!”', 'q-have-a-good-blank'],
  ]);

  EO.audioClipList = function () { return Object.values(clips); };
})();
