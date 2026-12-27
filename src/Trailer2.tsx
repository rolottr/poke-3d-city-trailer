import React from 'react';
import { AbsoluteFill, Audio, Easing, OffthreadVideo, Sequence, interpolate, spring, staticFile, useCurrentFrame } from 'remotion';
import { MONO, PIXEL, ROUND, TITLE } from './fonts';
import {
  BobaCup, Bubble, RainCloud, RepoPill, SITE, Shade, Sub, TOTAL, UrlPill, Wordmark, io,
} from './Trailer';

// Cut 2. Same music, jokes and section timing as cut 1, but every city is two shots cut on the beat,
// and every shot has its own real game-camera move (see docs/cut2-shots.md). Footage: public/footage2,
// built by capture/shots2.mjs (raw capture) and capture/conform.mjs (speed / ramps).
export const T2 = {
  hero: 0, covadonga: 49, airport: 128,
  valArts: 178, valContest: 220, oviGascona: 276, oviCampo: 333,
  taiFengjia: 378, taiTheater: 435, sfBeach: 480, sfNob: 536,
  gag: 588, grid: 636, end: 744,
};
export { TOTAL };

const Clip: React.FC<{ name: string; from?: number; style?: React.CSSProperties }> = ({ name, from = 0, style }) => (
  <OffthreadVideo muted src={staticFile(`footage2/v2-${name}.mp4`)} trimBefore={from} style={{ width: 1920, height: 1080, ...style }} />
);

// ---------- 0: hero / social preview (frame 0) ----------
const HERO_PANELS: [string, number, string][] = [
  ['val-contest', 8, 'Valencia'], ['ovi-gascona', 0, 'Oviedo'], ['tai-fengjia', 10, 'Taichung'], ['sf-beach', 10, 'San Francisco'],
];
const Hero: React.FC = () => {
  const f = useCurrentFrame();
  const push = 1 + f * 0.0012;
  const exit = io(f, 41, 49, 0, 1, Easing.in(Easing.cubic));
  return (
    <AbsoluteFill style={{ background: '#0a1426', opacity: 1 - exit * 0.9, transform: `scale(${1 + exit * 0.6})` }}>
      {HERO_PANELS.map(([name, from, label], i) => {
        const w = i === 3 ? 700 : 560, x = -110 + i * 520;
        return (
          <div key={name} style={{ position: 'absolute', left: x, top: -60, width: w, height: 1200, overflow: 'hidden', transform: 'skewX(-12deg)', borderRight: '10px solid #0a1426' }}>
            <div style={{ position: 'absolute', left: -600, top: 0, width: 1920, height: 1200, transform: `skewX(12deg) scale(${push * 1.1})` }}>
              <Clip name={name} from={from} style={{ position: 'absolute', top: 60 }} />
            </div>
            <div style={{ position: 'absolute', bottom: 120, left: [150, 0, 0, -40][i], right: 0, textAlign: 'center', transform: 'skewX(12deg)', fontFamily: PIXEL, fontWeight: 700, fontSize: 34, color: '#fff', textShadow: '0 3px 0 #000' }}>{label}</div>
          </div>
        );
      })}
      <AbsoluteFill style={{ background: 'radial-gradient(ellipse 62% 58% at 50% 46%, rgba(6,14,32,.88) 0%, rgba(6,14,32,.55) 60%, rgba(6,14,32,.15) 100%)' }} />
      <AbsoluteFill style={{ alignItems: 'center', justifyContent: 'center', flexDirection: 'column', gap: 30, paddingBottom: 30 }}>
        <Wordmark size={190} />
        <div style={{ fontFamily: PIXEL, fontWeight: 700, fontSize: 52, color: '#fff', textShadow: '0 4px 0 #000' }}>Explora 4 ciudades en 3D desde el navegador</div>
        <div style={{ display: 'flex', gap: 28, alignItems: 'center', marginTop: 16 }}>
          <UrlPill /><RepoPill />
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

// ---------- intro ----------
// Shot 2, Covadonga: in-game CRANE DOWN (top-down -> low, yaw 90). Scaled 1.15 -> 1.34 so the map edge never shows.
const Covadonga: React.FC = () => {
  const f = useCurrentFrame() - 8; // -8..79: starts under the hero's zoom-through
  const tx = io(f, 4, 16, -900, 0);
  return (
    <AbsoluteFill>
      <AbsoluteFill style={{ transform: `scale(${io(f, 20, 60, 1.15, 1.34, Easing.inOut(Easing.quad))})` }}><Clip name="covadonga" /></AbsoluteFill>
      <Shade side="left" amount={0.75} />
      <div style={{ position: 'absolute', left: 110, top: 330, transform: `translateX(${tx}px)` }}>
        <div style={{ fontFamily: TITLE, fontSize: 210, color: '#ffd23f', lineHeight: 0.9, textShadow: '0 10px 0 #0b3b66, 0 20px 40px rgba(0,0,0,.6)' }}>4</div>
        <div style={{ fontFamily: TITLE, fontSize: 110, color: '#fff', lineHeight: 0.95, textShadow: '0 8px 0 #0b3b66, 0 16px 30px rgba(0,0,0,.6)' }}>CIUDADES</div>
        <Sub text="de verdad, en 3D" start={18} style={{ marginTop: 18 }} />
      </div>
    </AbsoluteFill>
  );
};
// Shot 3, SF airport: in-game SIDE-ON LATERAL TRACK, the runner sprints away from the terminal.
const Airport: React.FC = () => {
  const f = useCurrentFrame(); // 0..50
  const wipe = io(f, 0, 6, 100, 0, Easing.out(Easing.cubic));
  const stamp = spring({ frame: f - 6, fps: 30, config: { damping: 9, stiffness: 220 } });
  return (
    <AbsoluteFill style={{ clipPath: `inset(${wipe}% 0 0 0)` }}>
      <Clip name="sf-airport" />
      <Shade side="right" amount={0.8} />
      <div style={{ position: 'absolute', right: 110, top: 330, textAlign: 'right', transform: `scale(${interpolate(stamp, [0, 1], [2.4, 1])}) rotate(${interpolate(stamp, [0, 1], [-14, -4])}deg)`, opacity: stamp > 0.02 ? 1 : 0, transformOrigin: '100% 50%' }}>
        <div style={{ fontFamily: TITLE, fontSize: 210, color: '#ff5a5f', lineHeight: 0.9, textShadow: '0 10px 0 #5a0f14, 0 20px 40px rgba(0,0,0,.6)' }}>0</div>
        <div style={{ fontFamily: TITLE, fontSize: 92, color: '#fff', lineHeight: 0.98, textShadow: '0 8px 0 #5a0f14, 0 16px 30px rgba(0,0,0,.6)' }}>BILLETES<br />DE AVIÓN</div>
      </div>
    </AbsoluteFill>
  );
};

// ---------- Valencia: fly-through, then whip pan + push-in on the paella contest ----------
const VAL = T2.oviGascona - T2.valArts; // 98
// The contest shot is cropped (scale 1.22, left 340 px off) so a shop sign at the frame edge stays out.
const CONTEST_CROP = { scale: 1.22, x: 340, y: 90 };
const Valencia: React.FC = () => {
  const f = useCurrentFrame(); // 0..98
  const cut = T2.valContest - T2.valArts; // 42
  const out = io(f, VAL - 6, VAL, 0, -1920, Easing.in(Easing.cubic)); // whip pan out
  const slam = spring({ frame: f - 1, fps: 30, config: { damping: 10, stiffness: 200 } });
  const bx = (920 - CONTEST_CROP.x) * CONTEST_CROP.scale, by = (490 - CONTEST_CROP.y) * CONTEST_CROP.scale - 58;
  return (
    <AbsoluteFill style={{ transform: `translateX(${out}px)`, filter: f > VAL - 6 ? `blur(${(f - VAL + 6) * 3}px)` : undefined }}>
      <Sequence durationInFrames={cut}><Clip name="val-arts" /></Sequence>
      <Sequence from={cut}>
        <AbsoluteFill style={{ transform: `translate(${-CONTEST_CROP.x * CONTEST_CROP.scale}px, ${-CONTEST_CROP.y * CONTEST_CROP.scale}px) scale(${CONTEST_CROP.scale})`, transformOrigin: '0 0' }}>
          <Clip name="val-contest" />
        </AbsoluteFill>
      </Sequence>
      <Shade side="bottom" amount={0.85} />
      <div style={{ position: 'absolute', left: 90, bottom: 150, transform: `scale(${interpolate(slam, [0, 1], [1.9, 1])})`, opacity: Math.min(1, slam * 3), transformOrigin: '0% 100%' }}>
        <div style={{ fontFamily: TITLE, fontSize: 170, color: '#ff8a1f', lineHeight: 0.9, textShadow: '0 10px 0 #6b2600, 0 22px 40px rgba(0,0,0,.6)' }}>VALENCIA</div>
      </div>
      <Sub text="Si hay humo, es paella... o son las Fallas." start={10} style={{ position: 'absolute', left: 96, bottom: 84 }} />
      <Bubble text="¿Esto lleva chorizo? Es broma, ¡es broma!" start={cut + 3} dur={VAL} x={bx} y={by} hold />
    </AbsoluteFill>
  );
};

// ---------- Oviedo: crane up over the cider street, then a top-down spiral ----------
const OVI = T2.taiFengjia - T2.oviGascona; // 102
const Oviedo: React.FC = () => {
  const f = useCurrentFrame() - 6; // -6..102: starts under Valencia's whip pan
  const cut = T2.oviCampo - T2.oviGascona; // 57
  const enter = io(f, -6, 1, 1920, 0, Easing.out(Easing.cubic)); // whip pan in
  const drop = spring({ frame: f - 4, fps: 30, config: { damping: 12, stiffness: 160 } });
  const titleOut = io(f, cut - 4, cut + 2, 0, -340, Easing.in(Easing.cubic));
  const days = ['Hoy', 'Mañana', 'Siempre'];
  const c0 = cut + 2; // the forecast card arrives on the top-down shot
  return (
    <AbsoluteFill style={{ transform: `translateX(${enter}px)`, filter: f < 1 ? `blur(${(1 - f) * 3}px)` : undefined }}>
      <Sequence durationInFrames={cut + 6}><Clip name="ovi-gascona" /></Sequence>
      <Sequence from={cut + 6}><Clip name="ovi-campo" /></Sequence>
      <Shade side="top" amount={0.8} />
      <div style={{ position: 'absolute', top: 70, left: 0, right: 0, textAlign: 'center', transform: `translateY(${interpolate(drop, [0, 1], [-320, 0]) + titleOut}px)` }}>
        <div style={{ fontFamily: TITLE, fontSize: 160, color: '#8fd3ff', lineHeight: 0.9, textShadow: '0 10px 0 #0d3557, 0 22px 40px rgba(0,0,0,.6)' }}>OVIEDO</div>
      </div>
      <Sub text="Trae paraguas. Y ganas de sidra." start={14} style={{ position: 'absolute', top: 240, left: 0, right: 0, textAlign: 'center' }} />
      {/* weather forecast gag */}
      <div style={{ position: 'absolute', right: 80, bottom: 90, background: 'rgba(12,22,40,.88)', border: '5px solid #8fd3ff', borderRadius: 30, padding: '22px 28px',
        transform: `translateX(${io(f, c0, c0 + 8, 760, 0)}px) scale(1.45)`, transformOrigin: '100% 100%', fontFamily: PIXEL, color: '#fff' }}>
        <div style={{ fontSize: 30, fontWeight: 700, color: '#8fd3ff', marginBottom: 10 }}>Previsión · Oviedo</div>
        <div style={{ display: 'flex', gap: 26 }}>
          {days.map((d, i) => (
            <div key={d} style={{ textAlign: 'center', opacity: io(f, c0 + 5 + i * 5, c0 + 9 + i * 5), transform: `scale(${io(f, c0 + 5 + i * 5, c0 + 9 + i * 5, 0.4, 1)})` }}>
              <RainCloud size={92} t={f} />
              <div style={{ fontSize: i === 2 ? 34 : 30, fontWeight: 700, color: i === 2 ? '#ffd23f' : '#fff' }}>{d}</div>
            </div>
          ))}
        </div>
      </div>
    </AbsoluteFill>
  );
};

// ---------- Taichung: match cut into a low chase, then a head-on speed ramp ----------
const TAI = T2.sfBeach - T2.taiFengjia; // 102
const Taichung: React.FC = () => {
  const f = useCurrentFrame(); // 0..102
  const cut = T2.taiTheater - T2.taiFengjia; // 57
  const glow = 0.75 + 0.25 * Math.sin(f / 2.3);
  const count = Math.min(7, 1 + Math.floor(Math.max(0, f - 34) / 6));
  return (
    <AbsoluteFill>
      <Sequence durationInFrames={cut}><Clip name="tai-fengjia" /></Sequence>
      <Sequence from={cut}><Clip name="tai-theater" /></Sequence>
      <AbsoluteFill style={{ background: 'linear-gradient(to left, rgba(20,4,30,.82) 0%, rgba(20,4,30,0) 48%)' }} />
      <div style={{ position: 'absolute', right: 90, top: 300, textAlign: 'right', opacity: io(f, 2, 7) }}>
        <div style={{ fontFamily: TITLE, fontSize: 150, color: '#fff', lineHeight: 0.9,
          textShadow: `0 0 ${18 * glow}px #ff3fa4, 0 0 ${44 * glow}px #ff3fa4, 0 0 ${80 * glow}px #c21a78` }}>TAICHUNG</div>
        <Sub text="Se cena, se recena... y bubble tea." start={10} style={{ marginTop: 22 }} />
      </div>
      <div style={{ position: 'absolute', right: 96, bottom: 110, display: 'flex', alignItems: 'center', gap: 18, opacity: io(f, 30, 36),
        background: 'rgba(20,4,30,.8)', border: '4px solid #46e0ff', borderRadius: 24, padding: '14px 26px' }}>
        <BobaCup size={70} />
        <div style={{ fontFamily: ROUND, fontWeight: 600, color: '#fff', fontSize: 34, lineHeight: 1.1 }}>
          Bubble teas hoy<br /><span style={{ fontSize: 64, color: '#46e0ff', display: 'inline-block', transform: `scale(${1 + 0.25 * Math.max(0, 1 - ((f - 34) % 6) / 3) * (f > 34 && count < 7 ? 1 : 0)})` }}>× {count}</span>
        </div>
      </div>
    </AbsoluteFill>
  );
};

// ---------- San Francisco: pull-out reveal on the beach, then a chase swing up Nob Hill ----------
const SF = T2.gag - T2.sfBeach; // 108
const SanFrancisco: React.FC = () => {
  const f = useCurrentFrame(); // 0..108
  const cut = T2.sfNob - T2.sfBeach; // 56
  const letters = 'SAN FRANCISCO'.split('');
  return (
    <AbsoluteFill>
      <Sequence durationInFrames={cut}><Clip name="sf-beach" /></Sequence>
      <Sequence from={cut}><Clip name="sf-nob" /></Sequence>
      <AbsoluteFill style={{ background: 'linear-gradient(to bottom, rgba(5,10,25,.6) 0%, rgba(5,10,25,0) 30%, rgba(5,10,25,0) 62%, rgba(5,10,25,.8) 100%)' }} />
      <div style={{ position: 'absolute', top: 70, left: 0, right: 0, display: 'flex', justifyContent: 'center' }}>
        {letters.map((ch, i) => {
          const s = spring({ frame: f - 2 - i * 1.2, fps: 30, config: { damping: 10, stiffness: 190 } });
          return <span key={i} style={{ fontFamily: TITLE, fontSize: 150, color: '#ff6b3d', lineHeight: 1, display: 'inline-block', minWidth: ch === ' ' ? 60 : undefined,
            transform: `translateY(${interpolate(s, [0, 1], [-60, 0])}px) scale(${interpolate(s, [0, 1], [1.5, 1])})`, opacity: Math.min(1, s * 2), textShadow: '0 10px 0 #5e1a05, 0 22px 40px rgba(0,0,0,.6)' }}>{ch}</span>;
        })}
      </div>
      <Sub text="Niebla gratis. El alquiler, aparte." start={14} style={{ position: 'absolute', bottom: 90, left: 0, right: 0, textAlign: 'center' }} />
      <Bubble text="¿4.000 al mes? ¿Por un sofá?" start={cut + 3} dur={SF} x={950} y={432} color="#fff7d6" hold />
    </AbsoluteFill>
  );
};

// ---------- gag (music stop): locked-off game camera, Remotion push onto the runner ----------
const GX = 955, GY = 459;
const Gag: React.FC = () => {
  const f = useCurrentFrame(); // 0..48
  const bars = io(f, 0, 6, 0, 130);
  const push = io(f, 0, 48, 1.0, 1.14, Easing.inOut(Easing.quad));
  return (
    <AbsoluteFill style={{ background: '#000' }}>
      <AbsoluteFill style={{ transform: `scale(${push})`, transformOrigin: `${GX}px ${GY}px`, filter: 'saturate(.85)' }}><Clip name="gag" /></AbsoluteFill>
      <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: bars, background: '#000' }} />
      <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, height: bars, background: '#000' }} />
      <Bubble text="Vale... ¿y ahora cuál elijo?" start={3} dur={60} x={GX} y={GY - 60} size={58} hold />
    </AbsoluteFill>
  );
};

// ---------- grid: all four at once, each with its own camera move ----------
const GRID: [string, string, string][] = [['grid-val', 'Valencia', '#ff8a1f'], ['grid-ovi', 'Oviedo', '#8fd3ff'], ['grid-tai', 'Taichung', '#ff3fa4'], ['grid-sf', 'San Francisco', '#ff6b3d']];
const Grid: React.FC = () => {
  const f = useCurrentFrame(); // 0..108
  const zoom = io(f, 0, 108, 1.0, 0.9, Easing.inOut(Easing.quad));
  const tilt = io(f, 50, 108, 0, -3, Easing.inOut(Easing.quad));
  const textA = f < 55;
  const stamp = spring({ frame: textA ? f - 3 : f - 55, fps: 30, config: { damping: 9, stiffness: 230 } });
  return (
    <AbsoluteFill style={{ background: '#0a1426' }}>
      <AbsoluteFill style={{ transform: `scale(${zoom}) rotate(${tilt}deg)` }}>
        {GRID.map(([name, label, color], i) => {
          const col = i % 2, row = Math.floor(i / 2);
          const fly = io(f, i * 1.5, 7 + i * 1.5, 1, 0, Easing.out(Easing.cubic));
          const dx = (col ? 1 : -1) * 700 * fly, dy = (row ? 1 : -1) * 500 * fly;
          return (
            <div key={name} style={{ position: 'absolute', left: col * 960 + 8, top: row * 540 + 8, width: 944, height: 524, overflow: 'hidden', borderRadius: 18,
              border: `6px solid ${color}`, transform: `translate(${dx}px, ${dy}px)` }}>
              <Clip name={name} style={{ position: 'absolute', left: -488, top: -278, transform: 'scale(.5)' }} />
              <div style={{ position: 'absolute', left: 18, ...(row ? { bottom: 14 } : { top: 14 }), fontFamily: ROUND, fontWeight: 700, fontSize: 36, color: '#fff', background: 'rgba(0,0,0,.6)', padding: '4px 16px', borderRadius: 12 }}>{label}</div>
            </div>
          );
        })}
      </AbsoluteFill>
      <AbsoluteFill style={{ alignItems: 'center', justifyContent: 'center' }}>
        <div style={{ background: '#ffd23f', color: '#14233a', fontFamily: TITLE, fontSize: textA ? 96 : 104, padding: '20px 46px', borderRadius: 24, border: '6px solid #14233a',
          boxShadow: '0 12px 0 #14233a, 0 30px 60px rgba(0,0,0,.55)', transform: `scale(${interpolate(stamp, [0, 1], [2.2, 1])}) rotate(${textA ? -3 : 2}deg)`, opacity: stamp > 0.02 ? 1 : 0 }}>
          {textA ? '¿Y POR QUÉ ELEGIR?' : 'VISÍTALAS TODAS'}
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

// ---------- end card ----------
const EndCard: React.FC = () => {
  const f = useCurrentFrame(); // 0..129
  const flash = io(f, 0, 5, 0.85, 0);
  const pop = spring({ frame: f, fps: 30, config: { damping: 12, stiffness: 170 } });
  const win = spring({ frame: f - 8, fps: 30, config: { damping: 14, stiffness: 140 } });
  return (
    <AbsoluteFill style={{ background: '#0a1426' }}>
      {/* in-game aerial drift over Valencia, blurred behind the card */}
      <AbsoluteFill style={{ transform: 'scale(1.1)', filter: 'blur(14px) brightness(.45) saturate(1.2)' }}><Clip name="end-drift" /></AbsoluteFill>
      {/* the real game UI, uncropped, in a browser window */}
      <div style={{ position: 'absolute', left: 90, top: 250, width: 880, transform: `translateX(${interpolate(win, [0, 1], [-1100, 0])}px) rotate(-2deg)`,
        borderRadius: 18, overflow: 'hidden', boxShadow: '0 30px 80px rgba(0,0,0,.6)', border: '3px solid rgba(255,255,255,.25)' }}>
        <div style={{ height: 54, background: '#e9edf2', display: 'flex', alignItems: 'center', gap: 10, padding: '0 18px' }}>
          {['#ff5f57', '#febc2e', '#28c840'].map((c) => <div key={c} style={{ width: 16, height: 16, borderRadius: 8, background: c }} />)}
          <div style={{ marginLeft: 16, flex: 1, height: 34, borderRadius: 17, background: '#fff', fontFamily: MONO, fontSize: 21, color: '#333', display: 'flex', alignItems: 'center', padding: '0 18px' }}>{SITE}</div>
        </div>
        <div style={{ width: 880, height: 495, position: 'relative', overflow: 'hidden' }}>
          <Clip name="end-hud" style={{ position: 'absolute', left: 0, top: 0, width: 880, height: 495 }} />
        </div>
      </div>
      <div style={{ position: 'absolute', left: 1000, top: 240, width: 880, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 26, transform: `scale(${interpolate(pop, [0, 1], [1.5, 1])})`, opacity: Math.min(1, pop * 2) }}>
        <Wordmark size={104} />
        <div style={{ fontFamily: PIXEL, fontWeight: 700, fontSize: 44, color: '#fff', textAlign: 'center', textShadow: '0 4px 0 #000' }}>Gratis. En tu navegador.<br />Sin facturar maleta.</div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 20, alignItems: 'center', marginTop: 8, opacity: io(f, 12, 20) }}>
          <UrlPill scale={0.95} /><RepoPill scale={0.95} />
        </div>
        <div style={{ fontFamily: ROUND, fontWeight: 600, fontSize: 34, color: '#fff', textShadow: '0 3px 0 #000', marginTop: 6, opacity: io(f, 22, 30) }}>Valencia · Oviedo · Taichung · San Francisco</div>
      </div>
      <AbsoluteFill style={{ background: '#fff', opacity: flash }} />
    </AbsoluteFill>
  );
};

export const Scene2: React.FC = () => (
  <AbsoluteFill style={{ background: '#0a1426', overflow: 'hidden' }}>
    <Sequence from={T2.covadonga - 8} durationInFrames={T2.airport - T2.covadonga + 8}><Covadonga /></Sequence>
    <Sequence from={T2.airport} durationInFrames={T2.valArts - T2.airport}><Airport /></Sequence>
    <Sequence from={T2.hero} durationInFrames={T2.covadonga}><Hero /></Sequence>
    <Sequence from={T2.valArts} durationInFrames={VAL}><Valencia /></Sequence>
    <Sequence from={T2.taiFengjia} durationInFrames={TAI}><Taichung /></Sequence>
    <Sequence from={T2.oviGascona - 6} durationInFrames={OVI + 6}><Oviedo /></Sequence>
    <Sequence from={T2.sfBeach} durationInFrames={SF}><SanFrancisco /></Sequence>
    <Sequence from={T2.gag} durationInFrames={T2.grid - T2.gag}><Gag /></Sequence>
    <Sequence from={T2.grid} durationInFrames={T2.end - T2.grid}><Grid /></Sequence>
    <Sequence from={T2.end} durationInFrames={TOTAL - T2.end}><EndCard /></Sequence>
  </AbsoluteFill>
);

export const Trailer2: React.FC = () => (
  <AbsoluteFill>
    <Scene2 />
    <Audio src={staticFile('audio/cue.wav')} />
  </AbsoluteFill>
);
