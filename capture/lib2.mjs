// Cut 2 helpers: keyframed game-camera moves, a steered runner, raw-frame recording.
import fs from 'node:fs';
export { launch, boot, go, setHud } from './lib.mjs';

// kfs: [{t: ms, zoom, yaw: deg, pitch: units, panX: tiles, panZ: tiles, ease: 'io'|'in'|'out'|'lin'}]
export function camera(page, kfs) {
  return page.evaluate((kfs) => new Promise((resolve) => {
    const sh = window.__gameMap.shell, t0 = performance.now();
    const E = { io: (p) => (p < .5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2), in: (p) => p * p * p, out: (p) => 1 - Math.pow(1 - p, 3), lin: (p) => p };
    const keys = ['zoom', 'yaw', 'pitch', 'panX', 'panZ'];
    // carry values forward so every keyframe is complete
    for (let i = 1; i < kfs.length; i++) for (const k of keys) if (kfs[i][k] === undefined) kfs[i][k] = kfs[i - 1][k];
    const apply = (v) => sh.setView({
      zoom: v.zoom, wide: true,
      yaw: ((Math.round((v.yaw ?? 0) / 360 * 65536) % 65536) + 65536) % 65536,
      pitch: Math.round(v.pitch ?? 0), panX: Math.round((v.panX ?? 0) * 65536), panZ: Math.round((v.panZ ?? 0) * 65536),
    });
    const tick = () => {
      const t = performance.now() - t0;
      let i = 0; while (i < kfs.length - 1 && t > kfs[i + 1].t) i++;
      const a = kfs[i], b = kfs[Math.min(i + 1, kfs.length - 1)];
      const p = b === a ? 1 : Math.min(1, Math.max(0, (t - a.t) / (b.t - a.t)));
      const e = (E[b.ease] || E.io)(p), v = {};
      for (const k of keys) v[k] = (a[k] ?? 0) + ((b[k] ?? 0) - (a[k] ?? 0)) * e;
      apply(v);
      if (t < kfs[kfs.length - 1].t) requestAnimationFrame(tick); else resolve();
    };
    tick();
  }), kfs);
}

// route: [{at: ms, deg: world heading (0 = north/up at yaw 0, 90 = east), ms: duration, r: px}]
export async function run(page, route, t0 = Date.now()) {
  for (const seg of route) {
    const wait = t0 + seg.at - Date.now(); if (wait > 0) await page.waitForTimeout(wait);
    const end = t0 + seg.at + seg.ms;
    while (Date.now() < end) {
      const yaw = await page.evaluate(() => window.__showcase.getCamera().yaw / 65536 * 2 * Math.PI);
      const d = seg.deg * Math.PI / 180, wx = Math.sin(d), wz = -Math.cos(d);
      const r = wx * Math.cos(yaw) - wz * Math.sin(yaw), u = -wx * Math.sin(yaw) - wz * Math.cos(yaw);
      const R = seg.r || 300, cx = seg.cx || 960, cy = seg.cy || 500;
      await page.mouse.click(Math.round(cx + R * r), Math.round(cy - R * u * (seg.k || 0.8)));
      if (seg.once) break;
      await page.waitForTimeout(seg.every || 260);
    }
  }
}

// Raw recording: JPEG frames + capture timestamps, conformed later by conform.mjs.
export async function record(page, name) {
  const dir = `capture/frames2/${name}`;
  fs.rmSync(dir, { recursive: true, force: true }); fs.mkdirSync(dir, { recursive: true });
  const cdp = await page.context().newCDPSession(page);
  const ts = [];
  cdp.on('Page.screencastFrame', (f) => {
    const i = ts.length; ts.push(f.metadata.timestamp);
    fs.writeFile(`${dir}/${String(i).padStart(5, '0')}.jpg`, Buffer.from(f.data, 'base64'), () => {});
    cdp.send('Page.screencastFrameAck', { sessionId: f.sessionId }).catch(() => {});
  });
  await cdp.send('Page.startScreencast', { format: 'jpeg', quality: 92, maxWidth: 1920, maxHeight: 1080, everyNthFrame: 1 });
  return async () => {
    await cdp.send('Page.stopScreencast'); await new Promise((r) => setTimeout(r, 800));
    const t = ts.map((x) => x - ts[0]);
    fs.writeFileSync(`${dir}/times.json`, JSON.stringify(t));
    console.log(`rec ${name}: ${t.length} frames, ${t.at(-1).toFixed(2)} s, ${(t.length / t.at(-1)).toFixed(1)} fps`);
  };
}
