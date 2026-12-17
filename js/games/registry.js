/*
 * GAMES REGISTRY — add new games here.
 *
 * To add a game:
 *   1. Create js/games/<your-game>.js
 *   2. In it, call EO.registerGame({
 *        id: 'my-game',                    // used in the URL: #/games/my-game
 *        title: 'My Game', icon: '🎯',
 *        audience: 'kids' | 'adults' | 'all',
 *        description: 'One sentence about the game.',
 *        character: 'rory',                // optional mascot shown on the card
 *        mount(container) {                // build the game inside `container`
 *          ...
 *          return function destroy() {...} // stop timers/listeners when leaving
 *        }
 *      });
 *   3. Add <script src="js/games/<your-game>.js"></script> to index.html
 *
 * Games listed in EO.comingSoonGames show as "coming soon" cards.
 */
window.EO = window.EO || {};

EO.gameList = [];
EO.registerGame = function (game) { EO.gameList.push(game); };

EO.comingSoonGames = [
  { title: 'Word Search', icon: '🔎', description: 'Find hidden words in a grid of letters.' },
  { title: 'Sentence Builder', icon: '🧱', description: 'Stack word blocks to build a sentence before time runs out.' },
  { title: 'Verb Lab', icon: '🧪', description: 'Mix verbs into the right tense and catch the irregular ones.' }
];
