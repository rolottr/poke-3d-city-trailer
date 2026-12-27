import { launch, boot, go, setHud, startRec, orbit, zoomTo } from './lib.mjs';
const only = process.argv[2] ? process.argv[2].split(',') : null;
const wait = (page, ms) => page.waitForTimeout(ms);
const key = async (page, k, ms) => { await page.keyboard.down(k); await wait(page, ms); await page.keyboard.up(k); };
// Each shot: travel, frame, record ~5 s of real camera motion.
const SHOTS = [
  { name: 'intro-covadonga', char: 0, city: 'asturias-covadonga', lm: null, zoom: 1.0, act: async (p) => { await Promise.all([zoomTo(p, 1.0, 1.9, 4500), orbit(p, { dx: 200, dy: 0, ms: 4500 })]); } },
  { name: 'intro-musel', char: 1, city: 'asturias-musel', lm: null, zoom: 2.4, act: async (p) => { await orbit(p, { dx: -520, dy: 60, ms: 5000 }); } },
  { name: 'valencia-contest', char: 2, city: 'valencia-city', lm: 'contest', zoom: 1.7, pre: async (p) => { await orbit(p, { dx: 250, dy: 0, ms: 300 }); }, act: async (p) => { await orbit(p, { dx: -700, dy: -60, ms: 5000 }); } },
  { name: 'oviedo-rain', char: 3, city: 'asturias-uvieu', lm: 'catedral', zoom: 1.0, pre: async (p) => { await orbit(p, { dx: -150, dy: 0, ms: 300 }); }, act: async (p) => { await Promise.all([zoomTo(p, 1.0, 1.65, 5000), orbit(p, { dx: 180, dy: 0, ms: 5000 })]); } },
  { name: 'taichung-fengjia', char: 4, city: 'taichung', lm: 'fengjia', zoom: 1.5, pre: async (p) => { await orbit(p, { dx: -300, dy: 0, ms: 300 }); }, act: async (p) => { await orbit(p, { dx: 650, dy: -40, ms: 5000 }); } },
  { name: 'sf-goldengate', char: 5, city: 'sf-hills', lm: 'coast-bridge', zoom: 2.2, act: async (p) => { await Promise.all([zoomTo(p, 2.2, 4, 5000), orbit(p, { dx: -380, dy: 0, ms: 5000 })]); } },
  { name: 'gag-closeup', char: 0, city: 'valencia-city', lm: 'serranos', zoom: 1.0, act: async (p) => { await key(p, 'ArrowDown', 700); await wait(p, 4300); } },
  { name: 'grid-valencia', char: 1, city: 'valencia-city', lm: 'stadium', zoom: 1.7, act: async (p) => { await orbit(p, { dx: 500, dy: 0, ms: 5000 }); } },
  { name: 'grid-oviedo', char: 5, city: 'asturias-uvieu', lm: 'escandalera', zoom: 1.4, act: async (p) => { await orbit(p, { dx: -400, dy: 0, ms: 5000 }); } },
  { name: 'grid-taichung', char: 2, city: 'taichung', lm: 'rainbow', zoom: 1.6, act: async (p) => { await orbit(p, { dx: 420, dy: 0, ms: 5000 }); } },
  { name: 'grid-sf', char: 3, city: 'sf-hills', lm: 'houses', zoom: 3.0, act: async (p) => { await orbit(p, { dx: -420, dy: 0, ms: 5000 }); } },
  { name: 'end-arts', char: 4, city: 'valencia-city', lm: 'arts', zoom: 2.6, act: async (p) => { await orbit(p, { dx: 300, dy: 0, ms: 6000 }); } },
  { name: 'hud-walk', char: 1, city: 'taichung', lm: 'theater', zoom: 2.0, hud: true, act: async (p) => { await key(p, 'ArrowDown', 1500); await key(p, 'ArrowLeft', 1500); await key(p, 'ArrowDown', 1500); } },
];
const list = SHOTS.filter(s => !only || only.includes(s.name));
const { browser, page } = await launch();
await boot(page, list[0].city);
for (const s of list) {
  await go(page, s.city, s.lm);
  if (s.char !== undefined) {
    await page.evaluate(() => window.__showcase.openCharacterSelect()); await wait(page, 1200);
    await page.locator('.sc-char-card').nth(s.char).click(); await wait(page, 300);
    await page.locator('.sc-btn-primary').click(); await wait(page, 1500);
  }
  await page.evaluate(() => window.__showcase.resetCamera());
  await setHud(page, !!s.hud);
  await page.evaluate((z) => window.__showcase.setZoom(z), s.zoom);
  if (s.pre) await s.pre(page);
  await wait(page, 2200);
  const r = await startRec(page, s.name);
  await wait(page, 300);
  await s.act(page);
  await wait(page, 300);
  await r.stop(30);
}
await browser.close();
