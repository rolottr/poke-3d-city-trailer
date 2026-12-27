import { chromium } from 'playwright';
const url = process.argv[2] || 'https://poke-3d-city.vercel.app/?skipwelcome=1';
const browser = await chromium.launch({ headless: false, args: ['--enable-unsafe-webgpu','--enable-features=Vulkan','--window-size=1920,1160','--autoplay-policy=no-user-gesture-required'] });
const ctx = await browser.newContext({ viewport: { width: 1920, height: 1080 }, deviceScaleFactor: 1, locale: 'es-ES' });
const page = await ctx.newPage();
page.on('console', m => { if (m.type()==='error') console.log('console.error', m.text().slice(0,200)); });
await page.goto(url);
for (let i=0;i<12;i++){ await page.waitForTimeout(5000); const st = await page.evaluate(()=>({state:document.body.dataset.entryState, city: window.__showcase?.currentCity?.(), stats: {r: window.__stats?.renderer, fps: window.__stats?.presentedFps}})); console.log(i, JSON.stringify(st)); await page.screenshot({path:`shots/probe-${i}.png`}); if (st.state==='ready' && i>3) break; }
await browser.close();
