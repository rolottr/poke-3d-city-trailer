import { chromium } from 'playwright';
export const GAME = process.env.GAME_URL || 'https://poke-3d-city.vercel.app/';
export async function launch({ hideHud = false } = {}) {
  const browser = await chromium.launch({ headless: false, args: ['--enable-unsafe-webgpu','--window-size=1920,1200','--autoplay-policy=no-user-gesture-required','--disable-background-timer-throttling','--disable-renderer-backgrounding','--disable-backgrounding-occluded-windows'] });
  const ctx = await browser.newContext({ viewport: { width: 1920, height: 1080 }, deviceScaleFactor: 1, locale: 'es-ES' });
  await ctx.addInitScript(() => { try { localStorage.setItem('i18nextLng','es'); } catch {} });
  const page = await ctx.newPage();
  page.on('pageerror', e => console.log('pageerror', String(e).slice(0,200)));
  return { browser, ctx, page };
}
export async function boot(page, city = 'valencia-city') {
  await page.goto(GAME + `?skipwelcome=1&city=${city}`);
  await page.waitForFunction(() => document.body.dataset.entryState === 'ready' && (window.__stats?.presentedFps || 0) > 30, null, { timeout: 90000 });
  await page.evaluate(() => window.__showcase.tutorial.skip());
  await page.waitForTimeout(1500);
}
export async function go(page, city, landmark) {
  for (let attempt = 0; attempt < 3; attempt++) {
    const ok = await page.evaluate(([c, l]) => window.__showcase.travelTo(c, l), [city, landmark]);
    const arrived = await page.waitForFunction((c) => window.__showcase.currentCity() === c && document.body.dataset.entryState === 'ready'
      && !(window.__gameMap?.shell?.isTravelOverlayActive?.()) && (window.__stats?.presentedFps || 0) > 20, city, { timeout: 60000 }).then(() => true, () => false);
    if (ok !== false && arrived) break;
    await page.waitForTimeout(2000);
  }
  await page.waitForTimeout(2500);
  await page.evaluate(() => window.__showcase.tutorial.skip());
}
export async function setHud(page, visible) {
  await page.evaluate((v) => {
    let s = document.getElementById('__trailer_css');
    if (!s) { s = document.createElement('style'); s.id='__trailer_css'; document.head.appendChild(s); }
    s.textContent = v ? '' : '#showcase-hud, #hud-social, #status, .tutorial, [class*="tutorial"], #scene-title, #scene-back, [class*="toast"] { display:none !important; }';
  }, visible);
}
import fs from 'node:fs';
import { execFileSync } from 'node:child_process';
export async function startRec(page, name) {
  const dir = `capture/frames/${name}`;
  fs.rmSync(dir, { recursive: true, force: true }); fs.mkdirSync(dir, { recursive: true });
  const cdp = await page.context().newCDPSession(page);
  const frames = [];
  cdp.on('Page.screencastFrame', async (f) => {
    const i = frames.length;
    frames.push(f.metadata.timestamp);
    fs.writeFile(`${dir}/${String(i).padStart(5,'0')}.jpg`, Buffer.from(f.data, 'base64'), () => {});
    cdp.send('Page.screencastFrameAck', { sessionId: f.sessionId }).catch(()=>{});
  });
  await cdp.send('Page.startScreencast', { format: 'jpeg', quality: 92, maxWidth: 1920, maxHeight: 1080, everyNthFrame: 1 });
  return { dir, frames, async stop(fps = 30) {
    await cdp.send('Page.stopScreencast'); await new Promise(r => setTimeout(r, 800));
    const lines = [];
    for (let i = 0; i < frames.length; i++) {
      const d = i + 1 < frames.length ? frames[i+1] - frames[i] : 1/fps;
      lines.push(`file '${String(i).padStart(5,'0')}.jpg'`, `duration ${d.toFixed(4)}`);
    }
    lines.push(`file '${String(frames.length-1).padStart(5,'0')}.jpg'`);
    fs.writeFileSync(`${dir}/list.txt`, lines.join('\n'));
    const out = `public/footage/${name}.mp4`;
    fs.mkdirSync('public/footage', { recursive: true });
    execFileSync('ffmpeg', ['-v','error','-y','-f','concat','-safe','0','-i',`${dir}/list.txt`,'-vf',`fps=${fps},scale=1920:1080:flags=lanczos,format=yuv420p`,'-c:v','libx264','-crf','14','-preset','medium','-g',String(fps),out]);
    const span = frames[frames.length-1] - frames[0];
    console.log(`rec ${name}: ${frames.length} frames over ${span.toFixed(2)}s = ${(frames.length/span).toFixed(1)} fps -> ${out}`);
    return out;
  } };
}
export async function orbit(page, { dx = 0, dy = 0, ms = 3000, steps = 120, x = 960, y = 540, button = 'right' } = {}) {
  await page.mouse.move(x, y); await page.mouse.down({ button });
  const t0 = Date.now();
  for (let i = 1; i <= steps; i++) {
    const p = i / steps; const e = p < .5 ? 2*p*p : 1 - Math.pow(-2*p+2, 2)/2;
    await page.mouse.move(x + dx * e, y + dy * e);
    const wait = t0 + ms * p - Date.now(); if (wait > 0) await page.waitForTimeout(wait);
  }
  await page.mouse.up({ button });
}
export async function zoomTo(page, from, to, ms = 3000) {
  const t0 = Date.now();
  while (true) { const p = Math.min(1, (Date.now()-t0)/ms); const e = p<.5?2*p*p:1-Math.pow(-2*p+2,2)/2;
    await page.evaluate((z)=>window.__showcase.setZoom(z), from * Math.pow(to/from, e)); if (p>=1) break; await page.waitForTimeout(16); }
}
