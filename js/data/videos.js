/*
 * VIDEOS — one place to add your videos.
 *
 * The video files are on Cloudflare (R2 bucket "english-videos"), not on GitHub. To add one:
 *   1. In the Cloudflare dashboard, upload the file to the folder kids/ (or adults/) of the bucket,
 *      named like the lesson: kids/toys.mp4
 *   2. Put it next to the lesson below:  'kids/toys': EO.videoHome + 'kids/toys.mp4',
 * A YouTube or Vimeo link works too:
 *   'kids/toys': 'https://www.youtube.com/watch?v=XXXXXXXXXXX',
 *
 * If you replace a video under the same name, browsers may show the old one for up to a day.
 * Leave a lesson as null to show the "Video coming soon" box.
 * A video set here replaces the `video` field inside the lesson file.
 */
window.EO = window.EO || {};

/* Where the video files are: the Cloudflare Worker in docs/cloudflare-video-worker.js */
EO.videoHome = 'https://english-videos.1rdscorp.workers.dev/';

EO.videos = {
  /* ---- Kids ---- */
  'kids/alphabet':  EO.videoHome + 'kids/alphabet.mp4',
  'kids/colors':    EO.videoHome + 'kids/colors.mp4',
  'kids/numbers':   EO.videoHome + 'kids/numbers.mp4',
  'kids/animals':   EO.videoHome + 'kids/animals.mp4',
  'kids/hello':     EO.videoHome + 'kids/hello.mp4',
  'kids/family':    EO.videoHome + 'kids/family.mp4',
  'kids/food':      EO.videoHome + 'kids/food.mp4',
  'kids/kitchen':   EO.videoHome + 'kids/kitchen.mp4',
  'kids/shapes':    EO.videoHome + 'kids/shapes.mp4',
  'kids/opposites': EO.videoHome + 'kids/opposites.mp4',
  'kids/short-vowels':  null,
  'kids/word-families': null,
  'kids/magic-e':       null,
  'kids/blends':        null,
  'kids/digraphs':      null,
  'kids/vowel-teams':   null,
  'kids/bossy-r':       null,
  'kids/syllables':     null,
  'kids/sight-words':   null,
  'kids/body':          EO.videoHome + 'kids/body.mp4',
  'kids/clothes':       EO.videoHome + 'kids/clothes.mp4',
  'kids/weather':       EO.videoHome + 'kids/weather.mp4',
  'kids/months':    EO.videoHome + 'kids/months.mp4',
  'kids/feelings':      EO.videoHome + 'kids/feelings.mp4',
  'kids/school':        EO.videoHome + 'kids/school.mp4',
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
  [EO.videoHome + 'kids/kitchen.mp4']: 'images/kids/kitchen/poster.jpg',
  [EO.videoHome + 'kids/months.mp4']: 'images/kids/months/poster.jpg'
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
