/* Saves the lesson's eight pictures and the video's cover from the video scenes, without the lyric bar.
   Serve the repo root (python3 -m http.server 8124), then: node stills.js */
const { chromium } = require('playwright'); const path = require('path'), OUT = path.join(__dirname, '../../../images/kids/kitchen/');
const PICS = { spoon: ['spoonScene', 17.8], fork: ['forkScene', 23.7], knife: ['knifeScene', 44.75], plate: ['plateScene', 51.0], cup: ['cupScene', 69.2], pan: ['panScene', 72.3], whisk: ['whiskScene', 74.6], tongs: ['tongsScene', 78.2] };
(async () => {
  const b = await chromium.launch(), p = await b.newPage({ viewport: { width: 640, height: 360 } }); await p.goto('http://localhost:8124/videos/source/kitchen/video.html'); await p.waitForFunction('window.READY'); await p.addStyleTag({ content: 'canvas{width:100%}' });
  for (const [k, [f, t]] of Object.entries(PICS)) { await p.evaluate(([f, t]) => { ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = 1; window[f](t); }, [f, t]); await p.screenshot({ path: OUT + k + '.jpg', type: 'jpeg', quality: 84 }); }
  await p.setViewportSize({ width: 1280, height: 720 }); await p.evaluate(() => renderAt(2.05)); await p.screenshot({ path: OUT + 'poster.jpg', type: 'jpeg', quality: 84 }); await b.close();
})();
