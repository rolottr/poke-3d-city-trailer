// Retime raw capture frames into 30 fps edit clips: public/footage2/<name>.mp4
// conform.json: { "<name>": { "src": "<raw name>", "start": s, "dur": s, "speed": n | [[outSec, speed], ...] } }
import fs from 'node:fs';
import { execFileSync } from 'node:child_process';
const cfg = JSON.parse(fs.readFileSync('capture/conform.json', 'utf8'));
const only = process.argv[2] ? process.argv[2].split(',') : null;
fs.mkdirSync('public/footage2', { recursive: true });
for (const [name, c] of Object.entries(cfg)) {
  if (only && !only.includes(name)) continue;
  const dir = `capture/frames2/${c.src || name}`;
  const t = JSON.parse(fs.readFileSync(`${dir}/times.json`, 'utf8'));
  const n = Math.round(c.dur * 30), out = [];
  const speedAt = (s) => {
    if (typeof c.speed === 'number' || !c.speed) return c.speed || 1;
    let v = c.speed[0][1];
    for (let i = 0; i < c.speed.length - 1; i++) {
      const [a, va] = c.speed[i], [b, vb] = c.speed[i + 1];
      if (s >= a && s <= b) { const p = (s - a) / (b - a); v = va + (vb - va) * (p < .5 ? 2 * p * p : 1 - Math.pow(-2 * p + 2, 2) / 2); break; }
      if (s > b) v = vb;
    }
    return v;
  };
  let src = c.start || 0;
  for (let k = 0; k < n; k++) {
    let j = 0; while (j < t.length - 1 && t[j + 1] <= src) j++;
    out.push(j);
    src += speedAt(k / 30) / 30;
  }
  if (src > t.at(-1) + 0.05) console.warn(`  ${name}: runs past the capture (${src.toFixed(2)} > ${t.at(-1).toFixed(2)})`);
  const list = out.map((j) => `file '${String(j).padStart(5, '0')}.jpg'\nduration 0.0333333`).join('\n') + `\nfile '${String(out.at(-1)).padStart(5, '0')}.jpg'\n`;
  fs.writeFileSync(`${dir}/conform.txt`, list);
  execFileSync('ffmpeg', ['-v', 'error', '-y', '-f', 'concat', '-safe', '0', '-i', `${dir}/conform.txt`, '-vf', 'fps=30,scale=1920:1080:flags=lanczos,format=yuv420p',
    '-c:v', 'libx264', '-crf', '14', '-preset', 'fast', '-g', '30', `public/footage2/${name}.mp4`]);
  const uniq = new Set(out).size;
  console.log(`${name}: ${n} frames from ${c.src || name} ${c.start}s..${src.toFixed(2)}s, ${uniq} unique source frames (${Math.round(100 * uniq / n)}%)`);
}
