import { launch, boot, go, setHud } from './lib.mjs';
const list = JSON.parse(process.argv[2]);
const { browser, page } = await launch();
await boot(page, list[0][0]);
for (const [city, lm, zoom] of list) {
  await go(page, city, lm);
  if (zoom) { await page.evaluate((z)=>window.__showcase.setZoom(z), zoom); await page.waitForTimeout(1200); }
  const info = await page.evaluate(()=>({c:window.__showcase.currentCity(), cam:window.__showcase.getCamera(), z:window.__showcase.getZoom(), fps: window.__stats.presentedFps}));
  console.log(city, lm, JSON.stringify(info));
  await page.screenshot({ path: `shots/s-${city}-${lm}-${zoom||'d'}.png` });
}
await browser.close();
