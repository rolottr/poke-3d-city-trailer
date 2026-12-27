// Cut 2 capture: one entry per row of docs/cut2-shots.md. cam = game-camera keyframes, route = runner steering.
import { launch, boot, go, setHud, camera, run, record } from './lib2.mjs';
const only = process.argv[2] ? process.argv[2].split(',') : null;
const LOW = 0x1400, TOP = -0x1600;
const beatPumps = (n, period, a, b) => Array.from({ length: n }, (_, i) => ({ t: i * period, zoom: i % 2 ? b : a, ease: i % 2 ? 'out' : 'in' }));
export const SHOTS = [
  { name: 'c2-covadonga', city: 'asturias-covadonga', char: 0, ms: 4600,
    cam: [{ t: 0, zoom: 2.0, yaw: 0, pitch: TOP }, { t: 300, zoom: 2.0 }, { t: 4200, zoom: 1.15, yaw: 90, pitch: 0x0A00 }],
    route: [{ at: 200, deg: 270, ms: 4000, r: 240 }] },
  { name: 'c2-musel', city: 'asturias-musel', char: 0, ms: 4200,
    cam: [{ t: 0, zoom: 1.5, yaw: 0, pitch: 0x1000 }, { t: 4200, zoom: 1.5, yaw: 6, pitch: 0x1000, ease: 'lin' }],
    route: [{ at: 0, deg: 0, ms: 900, r: 240, cy: 520 }, { at: 900, deg: 90, ms: 3200, r: 240, cy: 520 }] },
  { name: 'c2-sf-airport', city: 'sf-hills', lm: 'airport', char: 0, ms: 4200,
    cam: [{ t: 0, zoom: 1.25, yaw: 8, pitch: 0x0E00 }, { t: 4200, zoom: 1.4, yaw: -6, pitch: 0x0C00, ease: 'lin' }],
    route: [{ at: 0, deg: 270, ms: 4000, r: 320, k: 1 }] },
  { name: 'c2-ovi-gascona', city: 'asturias-uvieu', lm: 'gascona', char: 0, ms: 3900,
    cam: [{ t: 0, zoom: 1.1, yaw: 0, pitch: LOW }, { t: 3700, zoom: 1.8, yaw: -30, pitch: -0x0300 }],
    route: [{ at: 0, deg: 90, ms: 3700, r: 320, k: 1, cy: 540 }] },
  { name: 'c2-val-contest-b', city: 'valencia-city', lm: 'contest', char: 0, ms: 3800,
    cam: [{ t: 0, zoom: 2.0, yaw: -110, pitch: 0x0500 }, { t: 350, yaw: 0, ease: 'out' }, { t: 3200, zoom: 1.2, pitch: 0x0700 }],
    route: [{ at: 0, deg: 180, ms: 1300, r: 260 }] },
  { name: 'c2-val-contest-c', city: 'valencia-city', lm: 'contest', char: 0, ms: 3800,
    cam: [{ t: 0, zoom: 1.8, yaw: 110, pitch: 0x0600 }, { t: 350, yaw: 0, ease: 'out' }, { t: 3200, zoom: 1.2, pitch: 0x0700 }],
    route: [{ at: 0, deg: 180, ms: 1300, r: 260 }] },
  { name: 'c2-val-contest-d', city: 'valencia-city', lm: 'contest', char: 0, ms: 3800,
    cam: [{ t: 0, zoom: 1.8, yaw: 110, pitch: 0x0600 }, { t: 350, yaw: 0, ease: 'out' }, { t: 3200, zoom: 0.95, pitch: 0x0700 }],
    route: [{ at: 0, deg: 180, ms: 1300, r: 260 }] },
  { name: 'c2-ovi-gascona-b', city: 'asturias-uvieu', lm: 'gascona', char: 0, ms: 3900,
    cam: [{ t: 0, zoom: 1.1, yaw: 0, pitch: LOW }, { t: 3700, zoom: 1.6, yaw: 35, pitch: -0x0200 }],
    route: [{ at: 0, deg: 270, ms: 3700, r: 320, k: 1, cy: 540 }] },
  { name: 'c2-ovi-uria-b', city: 'asturias-uvieu', lm: 'uria', char: 0, ms: 3900,
    cam: [{ t: 0, zoom: 1.1, yaw: 0, pitch: LOW }, { t: 3700, zoom: 2.0, yaw: -30, pitch: -0x0400 }],
    route: [{ at: 0, deg: 270, ms: 3700, r: 320, k: 1, cy: 540 }] },
  { name: 'c2-val-contest-e', city: 'valencia-city', lm: 'contest', char: 0, ms: 3800,
    cam: [{ t: 0, zoom: 1.8, yaw: 110, pitch: 0x0600, panX: 0 }, { t: 350, yaw: 0, ease: 'out' }, { t: 3200, zoom: 1.05, pitch: 0x0700, panX: 1.2 }],
    route: [{ at: 0, deg: 115, ms: 100, r: 520, once: true }] },
  { name: 'c2-ovi-gascona-c', city: 'asturias-uvieu', lm: 'gascona', char: 0, ms: 3900,
    cam: [{ t: 0, zoom: 1.1, yaw: 0, pitch: LOW }, { t: 3700, zoom: 1.6, yaw: 35, pitch: -0x0200 }],
    route: [{ at: 0, deg: 270, ms: 100, r: 760, k: 1, cy: 540, once: true }] },
  { name: 'c2-ovi-uria-c', city: 'asturias-uvieu', lm: 'uria', char: 0, ms: 3900,
    cam: [{ t: 0, zoom: 1.1, yaw: 0, pitch: LOW }, { t: 3700, zoom: 2.0, yaw: -30, pitch: -0x0400 }],
    route: [{ at: 0, deg: 90, ms: 100, r: 760, k: 1, cy: 540, once: true }] },
  { name: 'c2-grid-val-b', city: 'valencia-city', lm: 'stadium', char: 1, ms: 5600,
    cam: [{ t: 0, zoom: 1.6, yaw: 10, pitch: TOP }, { t: 5400, zoom: 1.6, yaw: 10, pitch: 0x0800 }],
    route: [{ at: 0, deg: 210, ms: 5300 }] },
  { name: 'c2-grid-val-c', city: 'valencia-city', lm: 'market', char: 1, ms: 5600,
    cam: [{ t: 0, zoom: 1.9, yaw: 0, pitch: TOP }, { t: 5400, zoom: 1.9, yaw: 0, pitch: 0x0800 }],
    route: [{ at: 0, deg: 150, ms: 5300 }] },
  { name: 'c2-val-arts', city: 'valencia-city', lm: 'arts', char: 0, ms: 4200,
    cam: [{ t: 0, zoom: 2.2, yaw: 0, pitch: 0x0200, panX: 0 }, { t: 1900, panX: -6, yaw: 12, zoom: 2.0 }, { t: 4000, panX: -1.5, yaw: 25, zoom: 1.6 }],
    route: [{ at: 100, deg: 270, ms: 3900 }] },
  { name: 'c2-val-contest', city: 'valencia-city', lm: 'contest', char: 0, ms: 3800,
    cam: [{ t: 0, zoom: 2.6, yaw: 120, pitch: 0x0400 }, { t: 350, yaw: 0, ease: 'out' }, { t: 3200, zoom: 1.25, pitch: 0x0600 }],
    route: [{ at: 0, deg: 180, ms: 1300, r: 260 }] },
  { name: 'c2-ovi-uria', city: 'asturias-uvieu', lm: 'uria', char: 0, ms: 3900,
    cam: [{ t: 0, zoom: 1.1, yaw: 0, pitch: LOW }, { t: 3700, zoom: 2.0, yaw: -30, pitch: -0x0400 }],
    route: [{ at: 0, deg: 90, ms: 3700, r: 200, k: 1 }] },
  { name: 'c2-ovi-catedral', city: 'asturias-uvieu', lm: 'campo', char: 0, ms: 3900,
    cam: [{ t: 0, zoom: 1.4, yaw: 0, pitch: TOP }, { t: 3800, zoom: 1.9, yaw: 70, pitch: TOP, ease: 'lin' }],
    route: [{ at: 0, deg: 45, ms: 1200 }, { at: 1200, deg: 315, ms: 1200 }, { at: 2400, deg: 0, ms: 1400 }] },
  { name: 'c2-tai-fengjia', city: 'taichung', lm: 'fengjia', char: 0, ms: 4000,
    cam: [{ t: 0, zoom: 1.3, yaw: 0, pitch: 0x0C00 }, { t: 4000, zoom: 1.4, yaw: 20, pitch: 0x0C00, ease: 'lin' }],
    route: [{ at: 0, deg: 0, ms: 3900, r: 200, k: 1 }] },
  { name: 'c2-tai-theater', city: 'taichung', lm: 'theater', char: 0, ms: 4200,
    cam: [{ t: 0, zoom: 1.7, yaw: 0, pitch: 0x0800 }, { t: 4000, zoom: 1.35, yaw: -12, pitch: 0x0900 }],
    route: [{ at: 0, deg: 180, ms: 4000 }] },
  { name: 'c2-sf-beach', city: 'sf-hills', lm: 'coast-bridge', char: 0, ms: 4200,
    cam: [{ t: 0, zoom: 1.0, yaw: 0, pitch: 0 }, { t: 4000, zoom: 6.0, yaw: 60, pitch: -0x0800 }],
    route: [{ at: 0, deg: 135, ms: 4000 }] },
  { name: 'c2-sf-nob', city: 'sf-hills', lm: 'nob-hill', char: 0, ms: 4000,
    cam: [{ t: 0, zoom: 1.6, yaw: 180, pitch: 0x0800 }, { t: 2700, zoom: 1.3, yaw: 90, pitch: 0x0A00 }, { t: 4000, zoom: 1.25 }],
    route: [{ at: 0, deg: 270, ms: 2600 }] },
  { name: 'c2-gag', city: 'valencia-city', lm: 'serranos', char: 0, ms: 3600,
    cam: [{ t: 0, zoom: 1.0, yaw: 0, pitch: 0 }, { t: 3600, zoom: 1.0 }],
    route: [{ at: 300, deg: 180, ms: 800, r: 220 }] },
  { name: 'c2-grid-val', city: 'valencia-city', lm: 'stadium', char: 1, ms: 5600,
    cam: [{ t: 0, zoom: 2.2, yaw: -20, pitch: TOP }, { t: 5400, zoom: 2.2, yaw: -20, pitch: 0x0800 }],
    route: [{ at: 0, deg: 160, ms: 5300 }] },
  { name: 'c2-grid-ovi', city: 'asturias-uvieu', lm: 'escandalera', char: 5, ms: 5600,
    cam: [...beatPumps(10, 560, 1.7, 1.15).map((k) => ({ ...k, yaw: 0, pitch: 0x0600 }))],
    route: [{ at: 0, deg: 270, ms: 2600 }, { at: 2600, deg: 180, ms: 2700 }] },
  { name: 'c2-grid-tai', city: 'taichung', lm: 'rainbow', char: 2, ms: 5600,
    cam: [{ t: 0, zoom: 1.8, yaw: 90, pitch: 0x0400, panX: 0 }, { t: 5400, zoom: 2.0, panX: 6, ease: 'lin' }],
    route: [{ at: 0, deg: 90, ms: 5300 }] },
  { name: 'c2-grid-sf', city: 'sf-hills', lm: 'houses', char: 3, ms: 5600,
    cam: [{ t: 0, zoom: 2.6, yaw: 0, pitch: 0x0400 }, { t: 5400, zoom: 3.0, yaw: 120, pitch: -0x0800 }],
    route: [{ at: 0, deg: 90, ms: 5300 }] },
  { name: 'c2-end-drift', city: 'valencia-city', lm: 'arts', char: 0, ms: 6500,
    cam: [{ t: 0, zoom: 2.8, yaw: 15, pitch: -0x0C00, panX: -8, panZ: 0 }, { t: 6400, panX: -2, panZ: 2, yaw: 15, ease: 'lin' }],
    route: [] },
  { name: 'c2-end-hud', city: 'taichung', lm: 'theater', char: 4, ms: 5200, hud: true,
    cam: [{ t: 0, zoom: 2.0, yaw: 0, pitch: 0 }, { t: 5000, zoom: 2.0 }],
    route: [{ at: 300, deg: 180, ms: 1500 }, { at: 1800, deg: 90, ms: 1500 }, { at: 3300, deg: 0, ms: 1500 }] },
];
const list = SHOTS.filter((s) => !only || only.includes(s.name));
const { browser, page } = await launch();
await boot(page, list[0].city);
let curChar = 0;
for (const s of list) {
  await go(page, s.city, s.lm || null);
  if (s.char !== curChar) {
    await page.evaluate(() => window.__showcase.openCharacterSelect()); await page.waitForTimeout(1200);
    await page.locator('.sc-char-card').nth(s.char).click(); await page.waitForTimeout(300);
    await page.locator('.sc-btn-primary').click(); await page.waitForTimeout(1500);
    curChar = s.char;
  }
  await setHud(page, !!s.hud);
  await camera(page, [s.cam[0]]);
  await page.waitForTimeout(2200);
  const stop = await record(page, s.name);
  await page.waitForTimeout(200);
  const t0 = Date.now();
  await Promise.all([camera(page, s.cam.map((k) => ({ ...k }))), run(page, s.route, t0), page.waitForTimeout(s.ms)]);
  await page.waitForTimeout(250);
  await stop();
}
await browser.close();
