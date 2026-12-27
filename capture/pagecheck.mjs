import { chromium } from 'playwright';
const b = await chromium.launch({ headless: false });
const p = await (await b.newContext({ viewport: { width: 1280, height: 900 } })).newPage();
await p.goto('https://poke-3d-city-trailer.vercel.app/');
await p.evaluate(() => { const v = document.querySelector('video'); v.muted = true; return v.play(); });
await p.waitForTimeout(3000);
console.log(JSON.stringify(await p.evaluate(() => { const v = document.querySelector('video'); return { t: v.currentTime, dur: v.duration, w: v.videoWidth, h: v.videoHeight, ready: v.readyState, err: v.error && v.error.code }; })));
await p.screenshot({ path: 'shots/page.png' });
await b.close();
