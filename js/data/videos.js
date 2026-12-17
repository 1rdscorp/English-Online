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
  'kids/alphabet':  null,
  'kids/colors':    null,
  'kids/numbers':   null,
  'kids/animals':   null,
  'kids/hello':     null,
  'kids/family':    null,
  'kids/food':      null,
  'kids/shapes':    null,
  'kids/opposites': null,

  /* ---- Adults ---- */
  'adults/introductions':      null,
  'adults/my-your-whose':      null,
  'adults/to-be':              null,
  'adults/time-dates':         null,
  'adults/shopping':           null,
  'adults/restaurant':         null,
  'adults/daily-routine':      null,
  'adults/present-continuous': null,
  'adults/directions':         null,
  'adults/past-simple':        null,
  'adults/us-vs-uk':           null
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
