/*
 * SERVICE WORKER — keeps a copy of the site so it works offline (installable app).
 *
 * How it works:
 *   - On install it saves every file in FILES below.
 *   - Pages and files are served from the saved copy right away, and updated in the background,
 *     so changes you publish show up the next time the app is opened.
 *   - Videos are NOT saved (too big); they need the internet.
 *
 * When you ADD a new file (a new game script, an image…), add it to FILES and change VERSION.
 */
const VERSION = 'eo-v9.21';
const FONTS = 'eo-fonts';
const FILES = [
  './',
  'index.html',
  'manifest.webmanifest',
  'css/styles.css',
  'icons/icon.svg', 'icons/icon-192.png', 'icons/icon-512.png', 'icons/icon-maskable-512.png', 'icons/apple-touch-icon.png',
  'js/characters.js', 'js/core.js',
  'js/data/alphabet.js', 'js/data/kids-lessons.js', 'js/data/adult-lessons.js', 'js/data/quizzes.js',
  'js/data/videos.js', 'js/data/verbs.js', 'js/data/writing.js', 'js/data/exams.js', 'js/data/audio.js',
  'js/exercises.js', 'js/worksheets.js', 'js/certificates.js', 'js/level-tests.js', 'js/exam-page.js', 'js/verb-lab.js',
  'js/writing.js', 'js/profiles.js',
  'js/teacher.js',
  'js/games/registry.js', 'js/games/dino-catch.js', 'js/games/memory-match.js', 'js/games/spelling-bee.js', 'js/games/verb-lab.js',
  'js/games/word-search.js',
  'js/games/sentence-builder.js',
  'js/games/bubble-pop.js', 'js/games/sort-it.js',
  // recorded audio (js/data/audio.js)
  'audio/adults/introductions/hi-how-are-you.mp3', 'audio/adults/introductions/hows-it-going.mp3', 'audio/adults/introductions/whats-up.mp3', 'audio/adults/introductions/nice-to-meet-you.mp3',
  'audio/adults/introductions/what-do-you-do.mp3', 'audio/adults/introductions/where-are-you-from.mp3', 'audio/adults/introductions/have-a-good-one.mp3', 'audio/adults/introductions/take-care.mp3',
  'audio/adults/introductions/dialogue-1-emily.mp3', 'audio/adults/introductions/dialogue-2.mp3', 'audio/adults/introductions/dialogue-3-emily.mp3', 'audio/adults/introductions/dialogue-4.mp3',
  'audio/adults/introductions/dialogue-5-emily.mp3', 'audio/adults/introductions/dialogue-6.mp3', 'audio/adults/introductions/dialogue-7-emily.mp3', 'audio/adults/introductions/q-best-answer.mp3',
  'audio/adults/introductions/q-what-do-you-do.mp3', 'audio/adults/introductions/q-nice-to-meet-you-blank.mp3', 'audio/adults/introductions/q-have-a-good-blank.mp3',
  'audio/adults/my-your-whose/whats-your-name.mp3', 'audio/adults/my-your-whose/this-is-my-car.mp3', 'audio/adults/my-your-whose/is-this-your-phone.mp3', 'audio/adults/my-your-whose/thats-his-wallet.mp3',
  'audio/adults/my-your-whose/this-is-her-laptop.mp3', 'audio/adults/my-your-whose/this-is-our-house.mp3', 'audio/adults/my-your-whose/thats-their-dog.mp3', 'audio/adults/my-your-whose/whose-keys-are-these.mp3',
  'audio/adults/my-your-whose/dialogue-1-mia.mp3', 'audio/adults/my-your-whose/dialogue-2.mp3', 'audio/adults/my-your-whose/dialogue-3-mia.mp3', 'audio/adults/my-your-whose/dialogue-4.mp3',
  'audio/adults/my-your-whose/dialogue-5-mia.mp3', 'audio/adults/my-your-whose/dialogue-6.mp3', 'audio/adults/my-your-whose/q-her-blank.mp3', 'audio/adults/my-your-whose/q-their-blank.mp3',
  'audio/adults/my-your-whose/q-whose-blank.mp3', 'audio/adults/my-your-whose/q-choose.mp3', 'audio/adults/my-your-whose/q-short-form.mp3', 'audio/adults/my-your-whose/is-this-your-camera.mp3',
  'audio/adults/time-dates/seven-oclock.mp3', 'audio/adults/time-dates/seven-thirty.mp3', 'audio/adults/time-dates/quarter-after-eight.mp3', 'audio/adults/time-dates/quarter-to-nine.mp3',
  'audio/adults/time-dates/noon.mp3', 'audio/adults/time-dates/midnight.mp3', 'audio/adults/time-dates/q-date-means.mp3', 'audio/adults/time-dates/q-eight-fifteen.mp3',
  'audio/adults/time-dates/q-two-afternoon.mp3', 'audio/adults/time-dates/q-birthday-blank.mp3', 'audio/adults/time-dates/q-class-blank.mp3', 'audio/adults/time-dates/q-ordinal-three.mp3',
  'audio/adults/time-dates/dialogue-1-anna.mp3', 'audio/adults/time-dates/dialogue-3-anna.mp3', 'audio/adults/time-dates/dialogue-4.mp3', 'audio/adults/time-dates/dialogue-5-anna.mp3', 'audio/adults/time-dates/dialogue-6.mp3', 'audio/adults/time-dates/dialogue-7-anna.mp3', 'audio/adults/time-dates/dialogue-8.mp3', 'audio/adults/time-dates/dialogue-9-anna.mp3', 'audio/adults/time-dates/dialogue-10.mp3',
  'audio/adults/to-be/im-a-student.mp3', 'audio/adults/to-be/shes-a-doctor.mp3', 'audio/adults/to-be/theyre-from-texas.mp3', 'audio/adults/to-be/its-cold-today.mp3',
  'audio/adults/to-be/im-not-tired.mp3', 'audio/adults/to-be/are-you-ready.mp3', 'audio/adults/to-be/q-she-blank.mp3', 'audio/adults/to-be/q-we-blank.mp3',
  'audio/adults/to-be/q-i-blank.mp3', 'audio/adults/to-be/q-are-you-busy.mp3', 'audio/adults/to-be/is-he-your-brother.mp3', 'audio/adults/to-be/q-contraction-they-are.mp3',
  'audio/adults/to-be/dialogue-1-sarah.mp3', 'audio/adults/to-be/dialogue-2.mp3', 'audio/adults/to-be/dialogue-3-sarah.mp3', 'audio/adults/to-be/dialogue-4.mp3',
  'audio/adults/to-be/dialogue-5-sarah.mp3', 'audio/adults/to-be/dialogue-6.mp3', 'audio/adults/to-be/dialogue-7-sarah.mp3', 'audio/adults/to-be/dialogue-8.mp3',
  'audio/adults/shopping/a-penny.mp3', 'audio/adults/shopping/a-nickel.mp3', 'audio/adults/shopping/a-dime.mp3', 'audio/adults/shopping/a-quarter.mp3',
  'audio/adults/shopping/a-dollar-bill.mp3', 'audio/adults/shopping/four-ninety-nine.mp3', 'audio/adults/shopping/how-much-is-this.mp3', 'audio/adults/shopping/in-a-medium.mp3',
  'audio/adults/shopping/can-i-try-this-on.mp3', 'audio/adults/shopping/its-on-sale.mp3', 'audio/adults/shopping/cash-or-card.mp3', 'audio/adults/shopping/can-i-get-a-receipt.mp3',
  'audio/adults/shopping/q-quarter-worth.mp3', 'audio/adults/shopping/q-which-coin-10.mp3', 'audio/adults/shopping/q-try-blank.mp3', 'audio/adults/shopping/how-much-is-this-jacket.mp3',
  'audio/adults/shopping/1-cent.mp3', 'audio/adults/shopping/5-cents.mp3', 'audio/adults/shopping/10-cents.mp3', 'audio/adults/shopping/25-cents.mp3',
  'audio/adults/shopping/dialogue-1-lisa.mp3', 'audio/adults/shopping/dialogue-2.mp3', 'audio/adults/shopping/dialogue-3-lisa.mp3', 'audio/adults/shopping/dialogue-4.mp3',
  'audio/adults/shopping/dialogue-5-lisa.mp3', 'audio/adults/shopping/dialogue-6.mp3', 'audio/adults/shopping/dialogue-7-lisa.mp3', 'audio/adults/shopping/dialogue-8.mp3',
  'audio/adults/shopping/dialogue-9-lisa.mp3', 'audio/adults/shopping/dialogue-10.mp3',
  'audio/adults/invitations/would-you-like-dinner.mp3', 'audio/adults/invitations/grab-coffee.mp3', 'audio/adults/invitations/are-you-free-saturday.mp3', 'audio/adults/invitations/lets-go-movies.mp3',
  'audio/adults/invitations/how-about-friday.mp3', 'audio/adults/invitations/thatd-be-great.mp3', 'audio/adults/invitations/id-love-to.mp3', 'audio/adults/invitations/sounds-good.mp3',
  'audio/adults/invitations/sorry-i-cant.mp3', 'audio/adults/invitations/maybe-another-time.mp3', 'audio/adults/invitations/rain-check.mp3', 'audio/adults/invitations/q-would-you-like-blank.mp3',
  'audio/adults/invitations/q-lets-blank-movie.mp3', 'audio/adults/invitations/q-most-polite-no.mp3', 'audio/adults/invitations/q-rain-check-means.mp3', 'audio/adults/invitations/q-short-form.mp3',
  'audio/adults/invitations/plans-1-lauren.mp3', 'audio/adults/invitations/plans-2.mp3', 'audio/adults/invitations/plans-3-lauren.mp3', 'audio/adults/invitations/plans-4.mp3',
  'audio/adults/invitations/plans-5-lauren.mp3', 'audio/adults/invitations/plans-6.mp3', 'audio/adults/invitations/rain-1-jessica.mp3', 'audio/adults/invitations/rain-2.mp3',
  'audio/adults/invitations/rain-3-jessica.mp3', 'audio/adults/invitations/rain-4.mp3', 'audio/adults/invitations/rain-5-jessica.mp3', 'audio/adults/invitations/rain-6.mp3',
  'audio/adults/invitations/rain-7-jessica.mp3', 'audio/adults/invitations/rain-8.mp3',
  'audio/adults/food-offers/a-dozen-eggs.mp3', 'audio/adults/food-offers/a-gallon-of-milk.mp3', 'audio/adults/food-offers/a-loaf-of-bread.mp3', 'audio/adults/food-offers/a-pound-of-cheese.mp3',
  'audio/adults/food-offers/a-bunch-of-bananas.mp3', 'audio/adults/food-offers/a-bottle-of-water.mp3', 'audio/adults/food-offers/a-can-of-soup.mp3', 'audio/adults/food-offers/a-bag-of-chips.mp3',
  'audio/adults/food-offers/q-how-blank-eggs.mp3', 'audio/adults/food-offers/q-how-blank-milk.mp3', 'audio/adults/food-offers/q-is-there-blank-bread.mp3', 'audio/adults/food-offers/q-would-you-like-blank-coffee.mp3',
  'audio/adults/food-offers/q-dozen-eggs-is.mp3', 'audio/adults/food-offers/q-which-uncountable.mp3', 'audio/adults/food-offers/visit-1-host.mp3', 'audio/adults/food-offers/visit-2.mp3',
  'audio/adults/food-offers/visit-3-host.mp3', 'audio/adults/food-offers/visit-4.mp3', 'audio/adults/food-offers/visit-5-host.mp3', 'audio/adults/food-offers/visit-6.mp3',
  'audio/adults/food-offers/list-1-emma.mp3', 'audio/adults/food-offers/list-2.mp3', 'audio/adults/food-offers/list-3-emma.mp3', 'audio/adults/food-offers/list-4.mp3',
  'audio/adults/food-offers/list-5-emma.mp3', 'audio/adults/food-offers/list-6.mp3', 'audio/adults/food-offers/list-7-emma.mp3', 'audio/adults/food-offers/list-8.mp3',
  'audio/adults/jobs/a-nurse.mp3', 'audio/adults/jobs/a-teacher.mp3', 'audio/adults/jobs/a-cashier.mp3', 'audio/adults/jobs/a-server.mp3',
  'audio/adults/jobs/a-cook.mp3', 'audio/adults/jobs/a-mechanic.mp3', 'audio/adults/jobs/an-engineer.mp3', 'audio/adults/jobs/an-accountant.mp3',
  'audio/adults/jobs/a-police-officer.mp3', 'audio/adults/jobs/a-firefighter.mp3', 'audio/adults/jobs/a-mail-carrier.mp3', 'audio/adults/jobs/a-software-developer.mp3',
  'audio/adults/jobs/q-shes-blank-engineer.mp3', 'audio/adults/jobs/q-work-blank-hospital.mp3', 'audio/adults/jobs/q-who-fixes-cars.mp3', 'audio/adults/jobs/q-postman.mp3',
  'audio/adults/jobs/school.mp3', 'audio/adults/jobs/hospital.mp3', 'audio/adults/jobs/restaurant.mp3', 'audio/adults/jobs/store.mp3',
  'audio/adults/jobs/talk-1.mp3', 'audio/adults/jobs/talk-2-priya.mp3', 'audio/adults/jobs/talk-3.mp3', 'audio/adults/jobs/talk-4-priya.mp3',
  'audio/adults/jobs/talk-5.mp3', 'audio/adults/jobs/interview-1-carter.mp3', 'audio/adults/jobs/interview-2.mp3', 'audio/adults/jobs/interview-3-carter.mp3',
  'audio/adults/jobs/interview-4.mp3', 'audio/adults/jobs/interview-5-carter.mp3', 'audio/adults/jobs/interview-6.mp3', 'audio/adults/jobs/interview-7-carter.mp3',
  'audio/adults/jobs/interview-8.mp3', 'audio/adults/jobs/interview-9-carter.mp3', 'audio/adults/jobs/interview-10.mp3',
  'audio/adults/comparing/texas-bigger.mp3', 'audio/adults/comparing/alaska-biggest.mp3', 'audio/adults/comparing/train-cheaper.mp3', 'audio/adults/comparing/phone-more-expensive.mp3',
  'audio/adults/comparing/most-beautiful-park.mp3', 'audio/adults/comparing/pizza-better.mp3', 'audio/adults/comparing/traffic-worse.mp3', 'audio/adults/comparing/as-fast-as.mp3',
  'audio/adults/comparing/q-new-york-blank.mp3', 'audio/adults/comparing/q-blank-restaurant.mp3', 'audio/adults/comparing/q-flying-blank.mp3', 'audio/adults/comparing/q-test-easy-blank.mp3',
  'audio/adults/comparing/q-comparative-bad.mp3', 'audio/adults/comparing/apartment-1-rachel.mp3', 'audio/adults/comparing/apartment-2.mp3', 'audio/adults/comparing/apartment-3-rachel.mp3',
  'audio/adults/comparing/apartment-4.mp3', 'audio/adults/comparing/apartment-5-rachel.mp3', 'audio/adults/comparing/apartment-6.mp3', 'audio/adults/comparing/apartment-7-rachel.mp3',
  'audio/adults/comparing/apartment-8.mp3', 'audio/adults/comparing/apartment-9-rachel.mp3', 'audio/adults/comparing/apartment-10.mp3',
  'audio/adults/restaurant/table-for-two.mp3', 'audio/adults/restaurant/can-i-get-a-coffee.mp3', 'audio/adults/restaurant/ill-have-the-burger.mp3', 'audio/adults/restaurant/for-here-or-to-go.mp3',
  'audio/adults/restaurant/get-the-check.mp3', 'audio/adults/restaurant/can-i-get-a-refill.mp3', 'audio/adults/restaurant/q-ask-for-the.mp3', 'audio/adults/restaurant/q-take-it-home.mp3',
  'audio/adults/restaurant/q-usual-tip.mp3', 'audio/adults/restaurant/q-blank-chicken-salad.mp3', 'audio/adults/restaurant/coffee-1-barista.mp3', 'audio/adults/restaurant/coffee-2.mp3',
  'audio/adults/restaurant/coffee-3-barista.mp3', 'audio/adults/restaurant/coffee-4.mp3', 'audio/adults/restaurant/coffee-5-barista.mp3', 'audio/adults/restaurant/coffee-6.mp3',
  'audio/adults/restaurant/coffee-7-barista.mp3', 'audio/adults/restaurant/dinner-1-server.mp3', 'audio/adults/restaurant/dinner-2.mp3', 'audio/adults/restaurant/dinner-3-server.mp3',
  'audio/adults/restaurant/dinner-4.mp3', 'audio/adults/restaurant/dinner-5-server.mp3', 'audio/adults/restaurant/dinner-6.mp3', 'audio/adults/restaurant/dinner-7-server.mp3',
  'audio/adults/restaurant/dinner-8.mp3', 'audio/adults/restaurant/dinner-9-server.mp3', 'audio/adults/restaurant/dinner-10.mp3',
  'audio/adults/daily-routine/wake-up.mp3', 'audio/adults/daily-routine/take-a-shower.mp3', 'audio/adults/daily-routine/eat-breakfast.mp3', 'audio/adults/daily-routine/commute.mp3',
  'audio/adults/daily-routine/work.mp3', 'audio/adults/daily-routine/cook-dinner.mp3', 'audio/adults/daily-routine/go-to-bed.mp3', 'audio/adults/daily-routine/q-she-blank-up.mp3',
  'audio/adults/daily-routine/q-they-blank-like-coffee.mp3', 'audio/adults/daily-routine/q-blank-he-work.mp3', 'audio/adults/daily-routine/q-he-she-form-go.mp3', 'audio/adults/daily-routine/i-always-drink-coffee.mp3',
  'audio/adults/daily-routine/day-1-sarah.mp3', 'audio/adults/daily-routine/day-2.mp3', 'audio/adults/daily-routine/day-3-sarah.mp3', 'audio/adults/daily-routine/day-4.mp3',
  'audio/adults/daily-routine/day-5-sarah.mp3', 'audio/adults/daily-routine/day-6.mp3', 'audio/adults/daily-routine/day-7-sarah.mp3', 'audio/adults/daily-routine/day-8.mp3',
  'audio/adults/daily-routine/day-9-sarah.mp3', 'audio/adults/daily-routine/day-10.mp3',
  'audio/adults/present-continuous/im-cooking-dinner.mp3', 'audio/adults/present-continuous/shes-talking-on-the-phone.mp3', 'audio/adults/present-continuous/theyre-working-in-the-yard.mp3', 'audio/adults/present-continuous/hes-driving-to-work.mp3',
  'audio/adults/present-continuous/were-watching-a-movie.mp3', 'audio/adults/present-continuous/its-raining.mp3', 'audio/adults/present-continuous/the-kids-are-swimming.mp3', 'audio/adults/present-continuous/q-baby-blank.mp3',
  'audio/adults/present-continuous/q-usually-blank-bus.mp3', 'audio/adults/present-continuous/q-look-it-blank.mp3', 'audio/adults/present-continuous/q-which-correct.mp3', 'audio/adults/present-continuous/q-ing-form-swim.mp3',
  'audio/adults/present-continuous/what-are-you-doing-right-now.mp3', 'audio/adults/present-continuous/phone-1-sarah.mp3', 'audio/adults/present-continuous/phone-2.mp3', 'audio/adults/present-continuous/phone-3-sarah.mp3',
  'audio/adults/present-continuous/phone-4.mp3', 'audio/adults/present-continuous/phone-5-sarah.mp3', 'audio/adults/present-continuous/airport-1-kate.mp3', 'audio/adults/present-continuous/airport-2.mp3',
  'audio/adults/present-continuous/airport-3-kate.mp3', 'audio/adults/present-continuous/airport-4.mp3', 'audio/adults/present-continuous/airport-5-kate.mp3', 'audio/adults/present-continuous/airport-6.mp3',
  'audio/adults/present-continuous/airport-7-kate.mp3', 'audio/adults/present-continuous/airport-8.mp3', 'audio/adults/present-continuous/airport-9-kate.mp3', 'audio/adults/present-continuous/airport-10.mp3',
  'audio/adults/directions/go-straight.mp3', 'audio/adults/directions/turn-left-take-a-left.mp3', 'audio/adults/directions/turn-right-take-a-right.mp3', 'audio/adults/directions/a-block.mp3',
  'audio/adults/directions/an-intersection.mp3', 'audio/adults/directions/on-the-corner.mp3', 'audio/adults/directions/across-from.mp3', 'audio/adults/directions/downtown.mp3',
  'audio/adults/directions/turn-left.mp3', 'audio/adults/directions/turn-right.mp3', 'audio/adults/directions/intersection.mp3', 'audio/adults/directions/q-three-blocks-away.mp3',
  'audio/adults/directions/q-take-a-left-means.mp3', 'audio/adults/directions/q-across-blank-park.mp3', 'audio/adults/directions/how-do-i-get-to-the-museum.mp3', 'audio/adults/directions/excuse-1.mp3',
  'audio/adults/directions/excuse-2-local.mp3', 'audio/adults/directions/excuse-3.mp3', 'audio/adults/directions/excuse-4-local.mp3', 'audio/adults/directions/excuse-5.mp3',
  'audio/adults/directions/excuse-6-local.mp3', 'audio/adults/directions/excuse-7.mp3', 'audio/adults/directions/pharmacy-1-lucy.mp3', 'audio/adults/directions/pharmacy-2.mp3',
  'audio/adults/directions/pharmacy-3-lucy.mp3', 'audio/adults/directions/pharmacy-4.mp3', 'audio/adults/directions/pharmacy-5-lucy.mp3', 'audio/adults/directions/pharmacy-6.mp3',
  'audio/adults/directions/pharmacy-7-lucy.mp3', 'audio/adults/directions/pharmacy-8.mp3', 'audio/adults/directions/pharmacy-9-lucy.mp3', 'audio/adults/directions/pharmacy-10.mp3',
  'audio/adults/health/i-have-a-headache.mp3', 'audio/adults/health/i-have-a-sore-throat.mp3', 'audio/adults/health/i-have-a-fever.mp3', 'audio/adults/health/i-have-a-cold.mp3',
  'audio/adults/health/i-have-a-cough.mp3', 'audio/adults/health/i-have-a-stomachache.mp3', 'audio/adults/health/my-back-hurts.mp3', 'audio/adults/health/i-feel-dizzy.mp3',
  'audio/adults/health/q-whats-the-matter.mp3', 'audio/adults/health/q-fever-blank-stay-home.mp3', 'audio/adults/health/q-my-back-blank.mp3', 'audio/adults/health/q-emergency-number.mp3',
  'audio/adults/health/q-pick-up-prescription.mp3', 'audio/adults/health/q-sore-blank.mp3', 'audio/adults/health/office-1-doctor.mp3', 'audio/adults/health/office-2.mp3',
  'audio/adults/health/office-3-doctor.mp3', 'audio/adults/health/office-4.mp3', 'audio/adults/health/office-5-doctor.mp3', 'audio/adults/health/office-6.mp3',
  'audio/adults/health/office-7-doctor.mp3', 'audio/adults/health/pharmacy-1-megan.mp3', 'audio/adults/health/pharmacy-2.mp3', 'audio/adults/health/pharmacy-3-megan.mp3',
  'audio/adults/health/pharmacy-4.mp3', 'audio/adults/health/pharmacy-5-megan.mp3', 'audio/adults/health/pharmacy-6.mp3', 'audio/adults/health/pharmacy-7-megan.mp3',
  'audio/adults/health/pharmacy-8.mp3', 'audio/adults/health/pharmacy-9-megan.mp3', 'audio/adults/health/pharmacy-10.mp3',
  'audio/adults/home/the-living-room.mp3', 'audio/adults/home/the-kitchen.mp3', 'audio/adults/home/the-bedroom.mp3', 'audio/adults/home/the-bathroom.mp3',
  'audio/adults/home/the-yard.mp3', 'audio/adults/home/the-garage.mp3', 'audio/adults/home/the-first-floor.mp3', 'audio/adults/home/in.mp3',
  'audio/adults/home/on.mp3', 'audio/adults/home/under.mp3', 'audio/adults/home/next-to.mp3', 'audio/adults/home/between.mp3',
  'audio/adults/home/behind.mp3', 'audio/adults/home/in-front-of.mp3', 'audio/adults/home/q-live-blank-oak-street.mp3', 'audio/adults/home/q-live-blank-125-oak.mp3',
  'audio/adults/home/q-cat-blank-bed.mp3', 'audio/adults/home/q-zip-62704.mp3', 'audio/adults/home/q-first-floor.mp3', 'audio/adults/home/the-keys-are-on-the-table.mp3',
  'audio/adults/home/moved-1-hannah.mp3', 'audio/adults/home/moved-2.mp3', 'audio/adults/home/moved-3-hannah.mp3', 'audio/adults/home/moved-4.mp3',
  'audio/adults/home/moved-5-hannah.mp3', 'audio/adults/home/moved-6.mp3', 'audio/adults/home/moved-7-hannah.mp3', 'audio/adults/home/moved-8.mp3',
  'audio/adults/home/moved-9-hannah.mp3', 'audio/adults/home/moved-10.mp3',
  'audio/adults/phone/hi-this-is-anna.mp3', 'audio/adults/phone/can-i-speak-to-mr-brown.mp3', 'audio/adults/phone/hold-on-a-second.mp3', 'audio/adults/phone/can-i-leave-a-message.mp3',
  'audio/adults/phone/could-you-spell-that.mp3', 'audio/adults/phone/sorry-youre-breaking-up.mp3', 'audio/adults/phone/ill-call-you-back.mp3', 'audio/adults/phone/id-like-to-make-an-appointment.mp3',
  'audio/adults/phone/does-tuesday-at-3-work.mp3', 'audio/adults/phone/i-need-to-reschedule.mp3', 'audio/adults/phone/i-need-to-cancel.mp3', 'audio/adults/phone/q-on-the-phone-you-say.mp3',
  'audio/adults/phone/q-cant-go-monday.mp3', 'audio/adults/phone/q-say-zero.mp3', 'audio/adults/phone/q-blank-a-message.mp3', 'audio/adults/phone/q-3pm-blank-for-you.mp3',
  'audio/adults/phone/dentist-1-kim.mp3', 'audio/adults/phone/dentist-2.mp3', 'audio/adults/phone/dentist-3-kim.mp3', 'audio/adults/phone/dentist-4.mp3',
  'audio/adults/phone/dentist-5-kim.mp3', 'audio/adults/phone/dentist-6.mp3', 'audio/adults/phone/message-1-julia.mp3', 'audio/adults/phone/message-2.mp3',
  'audio/adults/phone/message-3-julia.mp3', 'audio/adults/phone/message-4.mp3', 'audio/adults/phone/message-5-julia.mp3', 'audio/adults/phone/message-6.mp3',
  'audio/adults/phone/message-7-julia.mp3', 'audio/adults/phone/message-8.mp3', 'audio/adults/phone/message-9-julia.mp3', 'audio/adults/phone/message-10.mp3',
  'audio/adults/transport/which-bus-goes-downtown.mp3', 'audio/adults/transport/how-much-is-the-fare.mp3', 'audio/adults/transport/wheres-the-subway-station.mp3', 'audio/adults/transport/a-round-trip-ticket.mp3',
  'audio/adults/transport/a-one-way-ticket.mp3', 'audio/adults/transport/is-this-my-stop.mp3', 'audio/adults/transport/get-on-get-off-the-bus.mp3', 'audio/adults/transport/a-ride-share-a-cab.mp3',
  'audio/adults/transport/stop.mp3', 'audio/adults/transport/yield.mp3', 'audio/adults/transport/no-parking.mp3', 'audio/adults/transport/one-way.mp3',
  'audio/adults/transport/dont-walk.mp3', 'audio/adults/transport/q-blank-park-here.mp3', 'audio/adults/transport/q-blank-buy-a-ticket.mp3', 'audio/adults/transport/q-kids-under-5-blank-pay.mp3',
  'audio/adults/transport/q-yield-sign-means.mp3', 'audio/adults/transport/q-boston-and-back.mp3', 'audio/adults/transport/subway.mp3', 'audio/adults/transport/round-trip-ticket.mp3',
  'audio/adults/transport/cab.mp3', 'audio/adults/transport/bus-1.mp3', 'audio/adults/transport/bus-2-grace.mp3', 'audio/adults/transport/bus-3.mp3',
  'audio/adults/transport/bus-4-grace.mp3', 'audio/adults/transport/bus-5.mp3', 'audio/adults/transport/bus-6-grace.mp3', 'audio/adults/transport/bus-7.mp3',
  'audio/adults/transport/bus-8-grace.mp3', 'audio/adults/transport/bus-9.mp3', 'audio/adults/transport/bus-10-grace.mp3',
  'audio/adults/past-simple/i-watched-a-movie.mp3', 'audio/adults/past-simple/we-played-basketball.mp3', 'audio/adults/past-simple/she-went-to-the-beach.mp3', 'audio/adults/past-simple/he-bought-a-new-phone.mp3',
  'audio/adults/past-simple/they-ate-pizza.mp3', 'audio/adults/past-simple/i-saw-my-friends.mp3', 'audio/adults/past-simple/we-had-a-great-time.mp3', 'audio/adults/past-simple/i-got-home-late.mp3',
  'audio/adults/past-simple/q-yesterday-blank-store.mp3', 'audio/adults/past-simple/q-didnt-blank-email.mp3', 'audio/adults/past-simple/q-blank-you-see-game.mp3', 'audio/adults/past-simple/q-past-form-of-get.mp3',
  'audio/adults/past-simple/what-did-you-do-on-the-weekend.mp3', 'audio/adults/past-simple/bought.mp3', 'audio/adults/past-simple/ate.mp3', 'audio/adults/past-simple/saw.mp3',
  'audio/adults/past-simple/had.mp3', 'audio/adults/past-simple/monday-1-jessica.mp3', 'audio/adults/past-simple/monday-2.mp3', 'audio/adults/past-simple/monday-3-jessica.mp3',
  'audio/adults/past-simple/monday-4.mp3', 'audio/adults/past-simple/monday-5-jessica.mp3', 'audio/adults/past-simple/chicago-1-natalie.mp3', 'audio/adults/past-simple/chicago-2.mp3',
  'audio/adults/past-simple/chicago-3-natalie.mp3', 'audio/adults/past-simple/chicago-4.mp3', 'audio/adults/past-simple/chicago-5-natalie.mp3', 'audio/adults/past-simple/chicago-6.mp3',
  'audio/adults/past-simple/chicago-7-natalie.mp3', 'audio/adults/past-simple/chicago-8.mp3', 'audio/adults/past-simple/chicago-9-natalie.mp3', 'audio/adults/past-simple/chicago-10.mp3',
  'audio/adults/us-vs-uk/apartment.mp3', 'audio/adults/us-vs-uk/elevator.mp3', 'audio/adults/us-vs-uk/truck.mp3', 'audio/adults/us-vs-uk/gas.mp3',
  'audio/adults/us-vs-uk/cookie.mp3', 'audio/adults/us-vs-uk/french-fries.mp3', 'audio/adults/us-vs-uk/chips.mp3', 'audio/adults/us-vs-uk/vacation.mp3',
  'audio/adults/us-vs-uk/fall.mp3', 'audio/adults/us-vs-uk/trash.mp3', 'audio/adults/us-vs-uk/sidewalk.mp3', 'audio/adults/us-vs-uk/q-american-spelling.mp3',
  'audio/adults/us-vs-uk/q-bag-of-chips.mp3', 'audio/adults/us-vs-uk/q-most-natural.mp3', 'audio/adults/us-vs-uk/q-rubbish-blank.mp3', 'audio/adults/us-vs-uk/visit-1-brooke.mp3',
  'audio/adults/us-vs-uk/visit-2.mp3', 'audio/adults/us-vs-uk/visit-3-brooke.mp3', 'audio/adults/us-vs-uk/visit-4.mp3', 'audio/adults/us-vs-uk/visit-5-brooke.mp3',
  'audio/adults/us-vs-uk/visit-6.mp3', 'audio/adults/us-vs-uk/visit-7-brooke.mp3', 'audio/adults/us-vs-uk/visit-8.mp3', 'audio/adults/us-vs-uk/visit-9-brooke.mp3',
  'audio/adults/us-vs-uk/visit-10.mp3',
  'audio/adults/travel/can-i-see-your-id.mp3', 'audio/adults/travel/boarding-pass.mp3', 'audio/adults/travel/carry-on.mp3', 'audio/adults/travel/checked-bag.mp3',
  'audio/adults/travel/security.mp3', 'audio/adults/travel/gate.mp3', 'audio/adults/travel/layover.mp3', 'audio/adults/travel/delayed.mp3',
  'audio/adults/travel/baggage-claim.mp3', 'audio/adults/travel/customs.mp3', 'audio/adults/travel/q-small-bag.mp3', 'audio/adults/travel/q-pick-up-bags.mp3',
  'audio/adults/travel/q-flight-is-blank.mp3', 'audio/adults/travel/q-liquids.mp3', 'audio/adults/travel/is-the-flight-on-time.mp3', 'audio/adults/travel/line.mp3',
  'audio/adults/travel/checkin-1-agent.mp3', 'audio/adults/travel/checkin-2.mp3', 'audio/adults/travel/checkin-3-agent.mp3', 'audio/adults/travel/checkin-4.mp3',
  'audio/adults/travel/checkin-5-agent.mp3', 'audio/adults/travel/checkin-6.mp3', 'audio/adults/travel/checkin-7-agent.mp3', 'audio/adults/travel/checkin-8.mp3',
  'audio/adults/travel/checkin-9-agent.mp3', 'audio/adults/travel/gate-1.mp3', 'audio/adults/travel/gate-2-sofia.mp3', 'audio/adults/travel/gate-3.mp3',
  'audio/adults/travel/gate-4-sofia.mp3', 'audio/adults/travel/gate-5.mp3', 'audio/adults/travel/gate-6-sofia.mp3', 'audio/adults/travel/gate-7.mp3',
  'audio/adults/travel/gate-8-sofia.mp3', 'audio/adults/travel/gate-9.mp3', 'audio/adults/travel/gate-10-sofia.mp3',
  'audio/adults/clothes-shopping/exchange.mp3', 'audio/adults/clothes-shopping/fit-1-chloe.mp3', 'audio/adults/clothes-shopping/fit-10.mp3', 'audio/adults/clothes-shopping/fit-2.mp3',
  'audio/adults/clothes-shopping/fit-3-chloe.mp3', 'audio/adults/clothes-shopping/fit-4.mp3', 'audio/adults/clothes-shopping/fit-5-chloe.mp3', 'audio/adults/clothes-shopping/fit-6.mp3',
  'audio/adults/clothes-shopping/fit-7-chloe.mp3', 'audio/adults/clothes-shopping/fit-8.mp3', 'audio/adults/clothes-shopping/fit-9-chloe.mp3', 'audio/adults/clothes-shopping/fitting-room.mp3',
  'audio/adults/clothes-shopping/its-too-tight.mp3', 'audio/adults/clothes-shopping/pants.mp3', 'audio/adults/clothes-shopping/q-final-sale.mp3', 'audio/adults/clothes-shopping/q-jeans-too-blank.mp3',
  'audio/adults/clothes-shopping/q-paper-you-paid.mp3', 'audio/adults/clothes-shopping/q-price-tag.mp3', 'audio/adults/clothes-shopping/q-wear-a-shirt.mp3', 'audio/adults/clothes-shopping/receipt.mp3',
  'audio/adults/clothes-shopping/refund.mp3', 'audio/adults/clothes-shopping/register.mp3', 'audio/adults/clothes-shopping/return.mp3', 'audio/adults/clothes-shopping/service-1-clerk.mp3',
  'audio/adults/clothes-shopping/service-2.mp3', 'audio/adults/clothes-shopping/service-3-clerk.mp3', 'audio/adults/clothes-shopping/service-4.mp3', 'audio/adults/clothes-shopping/service-5-clerk.mp3',
  'audio/adults/clothes-shopping/service-6.mp3', 'audio/adults/clothes-shopping/service-7-clerk.mp3', 'audio/adults/clothes-shopping/store-credit.mp3', 'audio/adults/clothes-shopping/sweater.mp3',
  'audio/adults/clothes-shopping/what-size-are-you.mp3',
  'audio/adults/past-continuous/having-breakfast.mp3', 'audio/adults/past-continuous/power-went-out.mp3', 'audio/adults/past-continuous/q-blank-dinner.mp3', 'audio/adults/past-continuous/q-blank-you-sleeping.mp3',
  'audio/adults/past-continuous/q-jogging-blank.mp3', 'audio/adults/past-continuous/q-make-it-negative.mp3', 'audio/adults/past-continuous/q-they-blank-tv.mp3', 'audio/adults/past-continuous/raining-all-morning.mp3',
  'audio/adults/past-continuous/she-wasnt-listening.mp3', 'audio/adults/past-continuous/storm-1-paige.mp3', 'audio/adults/past-continuous/storm-10.mp3', 'audio/adults/past-continuous/storm-2.mp3',
  'audio/adults/past-continuous/storm-3-paige.mp3', 'audio/adults/past-continuous/storm-4.mp3', 'audio/adults/past-continuous/storm-5-paige.mp3', 'audio/adults/past-continuous/storm-6.mp3',
  'audio/adults/past-continuous/storm-7-paige.mp3', 'audio/adults/past-continuous/storm-8.mp3', 'audio/adults/past-continuous/storm-9-paige.mp3', 'audio/adults/past-continuous/watching-tv-at-9.mp3',
  'audio/adults/past-continuous/what-were-you-doing-at-8.mp3', 'audio/adults/past-continuous/what-were-you-doing-last-night.mp3', 'audio/adults/past-continuous/where-1-ashley.mp3', 'audio/adults/past-continuous/where-2.mp3',
  'audio/adults/past-continuous/where-3-ashley.mp3', 'audio/adults/past-continuous/where-4.mp3', 'audio/adults/past-continuous/where-5-ashley.mp3', 'audio/adults/past-continuous/while-i-was-driving.mp3',
  'audio/adults/agreeing/lunch-1-rachel.mp3', 'audio/adults/agreeing/lunch-2.mp3', 'audio/adults/agreeing/lunch-3-rachel.mp3', 'audio/adults/agreeing/lunch-4.mp3',
  'audio/adults/agreeing/lunch-5-rachel.mp3', 'audio/adults/agreeing/lunch-6.mp3', 'audio/adults/agreeing/me-neither.mp3', 'audio/adults/agreeing/me-too.mp3',
  'audio/adults/agreeing/neither-can-i.mp3', 'audio/adults/agreeing/neither-do-i.mp3', 'audio/adults/agreeing/party-1-jenna.mp3', 'audio/adults/agreeing/party-10.mp3',
  'audio/adults/agreeing/party-2.mp3', 'audio/adults/agreeing/party-3-jenna.mp3', 'audio/adults/agreeing/party-4.mp3', 'audio/adults/agreeing/party-5-jenna.mp3',
  'audio/adults/agreeing/party-6.mp3', 'audio/adults/agreeing/party-7-jenna.mp3', 'audio/adults/agreeing/party-8.mp3', 'audio/adults/agreeing/party-9-jenna.mp3',
  'audio/adults/agreeing/q-cant-swim.mp3', 'audio/adults/agreeing/q-concert.mp3', 'audio/adults/agreeing/q-have-a-dog.mp3', 'audio/adults/agreeing/q-love-coffee.mp3',
  'audio/adults/agreeing/q-mushrooms.mp3', 'audio/adults/agreeing/q-tired.mp3', 'audio/adults/agreeing/really-i-dont.mp3', 'audio/adults/agreeing/so-am-i.mp3',
  'audio/adults/agreeing/so-can-i.mp3', 'audio/adults/agreeing/so-did-i.mp3', 'audio/adults/agreeing/so-do-i.mp3',
  'audio/adults/advice/friend-1-nina.mp3', 'audio/adults/advice/friend-2.mp3', 'audio/adults/advice/friend-3-nina.mp3', 'audio/adults/advice/friend-4.mp3',
  'audio/adults/advice/friend-5-nina.mp3', 'audio/adults/advice/if-i-were-you.mp3', 'audio/adults/advice/job-1.mp3', 'audio/adults/advice/job-10-hailey.mp3',
  'audio/adults/advice/job-2-hailey.mp3', 'audio/adults/advice/job-3.mp3', 'audio/adults/advice/job-4-hailey.mp3', 'audio/adults/advice/job-5.mp3',
  'audio/adults/advice/job-6-hailey.mp3', 'audio/adults/advice/job-7.mp3', 'audio/adults/advice/job-8-hailey.mp3', 'audio/adults/advice/job-9.mp3',
  'audio/adults/advice/maybe-you-could-ask.mp3', 'audio/adults/advice/q-better-blank.mp3', 'audio/adults/advice/q-buy-this-car.mp3', 'audio/adults/advice/q-look-tired.mp3',
  'audio/adults/advice/q-strongest-warning.mp3', 'audio/adults/advice/q-sugar.mp3', 'audio/adults/advice/should-i-take-the-job.mp3', 'audio/adults/advice/why-dont-you-take-a-break.mp3',
  'audio/adults/advice/you-ought-to-save.mp3', 'audio/adults/advice/you-should-see-a-doctor.mp3', 'audio/adults/advice/you-shouldnt-stay-up.mp3', 'audio/adults/advice/youd-better-hurry.mp3',
  'audio/adults/present-perfect/catch-1-ava.mp3', 'audio/adults/present-perfect/catch-10.mp3', 'audio/adults/present-perfect/catch-2.mp3', 'audio/adults/present-perfect/catch-3-ava.mp3',
  'audio/adults/present-perfect/catch-4.mp3', 'audio/adults/present-perfect/catch-5-ava.mp3', 'audio/adults/present-perfect/catch-6.mp3', 'audio/adults/present-perfect/catch-7-ava.mp3',
  'audio/adults/present-perfect/catch-8.mp3', 'audio/adults/present-perfect/catch-9-ava.mp3', 'audio/adults/present-perfect/did-you-eat-yet.mp3', 'audio/adults/present-perfect/eaten.mp3',
  'audio/adults/present-perfect/gone.mp3', 'audio/adults/present-perfect/have-you-ever-been-ny.mp3', 'audio/adults/present-perfect/hes-just-left.mp3', 'audio/adults/present-perfect/i-havent-finished-yet.mp3',
  'audio/adults/present-perfect/ive-lived-here.mp3', 'audio/adults/present-perfect/ive-never-tried-sushi.mp3', 'audio/adults/present-perfect/q-i-just-ate.mp3', 'audio/adults/present-perfect/q-miami.mp3',
  'audio/adults/present-perfect/q-not-correct.mp3', 'audio/adults/present-perfect/q-participle-be.mp3', 'audio/adults/present-perfect/q-texas.mp3', 'audio/adults/present-perfect/q-thai-food.mp3',
  'audio/adults/present-perfect/q-three-years.mp3', 'audio/adults/present-perfect/seen.mp3', 'audio/adults/present-perfect/shes-worked-here-since.mp3', 'audio/adults/present-perfect/travel-1-lisa.mp3',
  'audio/adults/present-perfect/travel-2.mp3', 'audio/adults/present-perfect/travel-3-lisa.mp3', 'audio/adults/present-perfect/travel-4.mp3', 'audio/adults/present-perfect/travel-5-lisa.mp3',
  'audio/adults/present-perfect/travel-6.mp3', 'audio/adults/present-perfect/weve-already-eaten.mp3', 'audio/adults/present-perfect/written.mp3',
  // the alphabet in Roger's voice: "A! A is for apple." and the letter name alone
  'audio/kids/alphabet/a.mp3', 'audio/kids/alphabet/letter-a.mp3', 'audio/kids/alphabet/b.mp3', 'audio/kids/alphabet/letter-b.mp3',
  'audio/kids/alphabet/c.mp3', 'audio/kids/alphabet/letter-c.mp3', 'audio/kids/alphabet/d.mp3', 'audio/kids/alphabet/letter-d.mp3',
  'audio/kids/alphabet/e.mp3', 'audio/kids/alphabet/letter-e.mp3', 'audio/kids/alphabet/f.mp3', 'audio/kids/alphabet/letter-f.mp3',
  'audio/kids/alphabet/g.mp3', 'audio/kids/alphabet/letter-g.mp3', 'audio/kids/alphabet/h.mp3', 'audio/kids/alphabet/letter-h.mp3',
  'audio/kids/alphabet/i.mp3', 'audio/kids/alphabet/letter-i.mp3', 'audio/kids/alphabet/j.mp3', 'audio/kids/alphabet/letter-j.mp3',
  'audio/kids/alphabet/k.mp3', 'audio/kids/alphabet/letter-k.mp3', 'audio/kids/alphabet/l.mp3', 'audio/kids/alphabet/letter-l.mp3',
  'audio/kids/alphabet/m.mp3', 'audio/kids/alphabet/letter-m.mp3', 'audio/kids/alphabet/n.mp3', 'audio/kids/alphabet/letter-n.mp3',
  'audio/kids/alphabet/o.mp3', 'audio/kids/alphabet/letter-o.mp3', 'audio/kids/alphabet/p.mp3', 'audio/kids/alphabet/letter-p.mp3',
  'audio/kids/alphabet/q.mp3', 'audio/kids/alphabet/letter-q.mp3', 'audio/kids/alphabet/r.mp3', 'audio/kids/alphabet/letter-r.mp3',
  'audio/kids/alphabet/s.mp3', 'audio/kids/alphabet/letter-s.mp3', 'audio/kids/alphabet/t.mp3', 'audio/kids/alphabet/letter-t.mp3',
  'audio/kids/alphabet/u.mp3', 'audio/kids/alphabet/letter-u.mp3', 'audio/kids/alphabet/v.mp3', 'audio/kids/alphabet/letter-v.mp3',
  'audio/kids/alphabet/w.mp3', 'audio/kids/alphabet/letter-w.mp3', 'audio/kids/alphabet/x.mp3', 'audio/kids/alphabet/letter-x.mp3',
  'audio/kids/alphabet/y.mp3', 'audio/kids/alphabet/letter-y.mp3', 'audio/kids/alphabet/z.mp3', 'audio/kids/alphabet/letter-z.mp3',
  // Colors lesson in Roger's voice
  'audio/kids/colors/black.mp3', 'audio/kids/colors/blue.mp3', 'audio/kids/colors/brown.mp3', 'audio/kids/colors/card-black.mp3',
  'audio/kids/colors/card-blue.mp3', 'audio/kids/colors/card-brown.mp3', 'audio/kids/colors/card-green.mp3', 'audio/kids/colors/card-orange.mp3',
  'audio/kids/colors/card-purple.mp3', 'audio/kids/colors/card-red.mp3', 'audio/kids/colors/card-white.mp3', 'audio/kids/colors/card-yellow.mp3',
  'audio/kids/colors/green.mp3', 'audio/kids/colors/my-favorite-color.mp3', 'audio/kids/colors/orange.mp3', 'audio/kids/colors/purple.mp3',
  'audio/kids/colors/q-banana-blank.mp3', 'audio/kids/colors/q-frog-blank.mp3', 'audio/kids/colors/red.mp3', 'audio/kids/colors/song-1.mp3',
  'audio/kids/colors/song-2.mp3', 'audio/kids/colors/song-3.mp3', 'audio/kids/colors/song-4.mp3', 'audio/kids/colors/white.mp3',
  'audio/kids/colors/yellow.mp3',
  'js/app.js'
];

self.addEventListener('install', event => {
  event.waitUntil(caches.open(VERSION).then(c => c.addAll(FILES)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', event => {
  event.waitUntil(caches.keys()
    .then(keys => Promise.all(keys.filter(k => k !== VERSION && k !== FONTS).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});

/* serve the saved copy now, refresh it in the background */
function staleWhileRevalidate(event, cacheName, fallbackUrl) {
  const req = event.request;
  return caches.open(cacheName).then(cache => cache.match(req, { ignoreSearch: true }).then(hit => {
    const net = fetch(req).then(res => {
      if (res && (res.ok || res.type === 'opaque')) cache.put(req, res.clone());
      return res;
    }).catch(() => null);
    event.waitUntil(net);
    if (hit) return hit;
    return net.then(res => res || (fallbackUrl ? cache.match(fallbackUrl) : Response.error()));
  }));
}

self.addEventListener('fetch', event => {
  const req = event.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin === self.location.origin) {
    if (/\/videos\//.test(url.pathname) || req.headers.get('range')) return; // videos: always from the network
    const page = req.mode === 'navigate';
    event.respondWith(staleWhileRevalidate(event, VERSION, page ? 'index.html' : null));
  } else if (url.hostname === 'fonts.googleapis.com' || url.hostname === 'fonts.gstatic.com') {
    event.respondWith(staleWhileRevalidate(event, FONTS));
  }
});
