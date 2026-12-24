/*
 * VIDEOS — one place to add your videos.
 *
 * When a video is ready, put its link (or file path) next to the lesson:
 *   'kids/colors': 'videos/kids/colors.mp4',
 *   'kids/colors': 'https://www.youtube.com/watch?v=XXXXXXXXXXX',
 *   'adults/to-be': 'https://vimeo.com/123456789',
 *
 * Leave it as null to show the "Video coming soon" box.
 * A video set here replaces the `video` field inside the lesson file.
 */
window.EO = window.EO || {};

EO.videos = {
  /* ---- Kids ---- */
  'kids/alphabet':  'videos/kids/alphabet.mp4',
  'kids/colors':    'videos/kids/colors.mp4',
  'kids/numbers':   'videos/kids/numbers.mp4',
  'kids/animals':   'videos/kids/animals.mp4',
  'kids/hello':     'videos/kids/hello.mp4',
  'kids/family':    'videos/kids/family.mp4',
  'kids/food':      'videos/kids/food.mp4',
  'kids/kitchen':   'videos/kids/kitchen.mp4',
  'kids/shapes':    'videos/kids/shapes.mp4',
  'kids/opposites': 'videos/kids/opposites.mp4',
  'kids/short-vowels':  null,
  'kids/word-families': null,
  'kids/magic-e':       null,
  'kids/blends':        null,
  'kids/digraphs':      null,
  'kids/vowel-teams':   null,
  'kids/bossy-r':       null,
  'kids/syllables':     null,
  'kids/sight-words':   null,
  'kids/body':          'videos/kids/body.mp4',
  'kids/clothes':       'videos/kids/clothes.mp4',
  'kids/weather':       'videos/kids/weather.mp4',
  'kids/months':    'videos/kids/months.mp4',
  'kids/feelings':      'videos/kids/feelings.mp4',
  'kids/school':        'videos/kids/school.mp4',
  'kids/numbers-100':   null,
  'kids/toys':          null,
  'kids/house':         null,
  'kids/actions':       null,
  'kids/where-is-it':   null,
  'kids/calendar':      null,
  'kids/stories':       null,
  'kids/read-it':       null,
  'kids/read-it-2':     null,
  'kids/read-it-3':     null,

  /* ---- Adults ---- */
  'adults/introductions':      null,
  'adults/my-your-whose':      null,
  'adults/to-be':              null,
  'adults/time-dates':         null,
  'adults/shopping':           null,
  'adults/invitations':        null,
  'adults/food-offers':        null,
  'adults/jobs':               null,
  'adults/comparing':          null,
  'adults/restaurant':         null,
  'adults/daily-routine':      null,
  'adults/present-continuous': null,
  'adults/directions':         null,
  'adults/health':             null,
  'adults/home':               null,
  'adults/phone':              null,
  'adults/transport':          null,
  'adults/past-simple':        null,
  'adults/us-vs-uk':           null,
  'adults/travel':             null,
  'adults/clothes-shopping':   null,
  'adults/past-continuous':    null,
  'adults/agreeing':           null,
  'adults/advice':             null,
  /* Intermediate (Stage 4) */
  'adults/present-perfect':     null,
  'adults/future':              null,
  'adults/modals':              null,
  'adults/conditionals':        null,
  'adults/passive':             null,
  'adults/reported-speech':     null,
  'adults/questions':           null,
  'adults/ing-or-to':           null,
  'adults/articles':            null,
  'adults/phrasal-verbs':       null,
  /* Advanced (Stage 5) */
  'adults/relative-clauses':    null,
  'adults/linking-ideas':       null,
  'adults/past-modals':         null,
  'adults/formal-informal':     null,
  'adults/emails':              null,
  'adults/paragraphs-essays':   null,
  'adults/stress-rhythm':       null,
  'adults/idioms':              null,
  'adults/job-interviews': null,
  'adults/small-talk-meetings': null,
  'adults/work-calls': null,
  'adults/presentations': null,
  'adults/polite-negotiating': null,
};

/* Optional: a picture to show before a video plays (default: the video's first frame). */
EO.videoPosters = {
  'videos/kids/kitchen.mp4': 'images/kids/kitchen/poster.jpg',
  'videos/kids/months.mp4': 'images/kids/months/poster.jpg'
};

/* Apply the table above to the lessons. */
(function () {
  EO.alphabetVideo = EO.videos['kids/alphabet'] || null;
  [['kids', EO.kidsLessons], ['adults', EO.adultLessons]].forEach(([aud, list]) => {
    (list || []).forEach(l => {
      const v = EO.videos[`${aud}/${l.id}`];
      if (v) l.video = v;
    });
  });
})();
