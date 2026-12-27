// Quick stills of candidate spots for cut-2 re-shoots.
import { launch, boot, go, setHud, camera } from './lib2.mjs';
const spots = process.argv.slice(2).map((s) => s.split(':'));
const { browser, page } = await launch();
await boot(page, spots[0][0]);
for (const [city, lm] of spots) {
  await go(page, city, lm);
  await setHud(page, false);
  for (const [tag, v] of [['wide', { zoom: 2.2, yaw: 0, pitch: 0x0600 }], ['low', { zoom: 1.2, yaw: 0, pitch: 0x1000 }]]) {
    await camera(page, [{ t: 0, ...v }]); await page.waitForTimeout(900);
    await page.screenshot({ path: `shots2/survey-${city}-${lm}-${tag}.jpg`, quality: 70, type: 'jpeg' });
  }
  console.log(city, lm, await page.evaluate(() => window.__showcase.currentCity()));
}
await browser.close();
