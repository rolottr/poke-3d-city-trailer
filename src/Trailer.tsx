import React from 'react';
import {
  AbsoluteFill, Audio, Easing, OffthreadVideo, Sequence, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig,
} from 'remotion';
import { MONO, PIXEL, ROUND, TITLE } from './fonts';

// Timeline (30 fps), cut on the music: see assets/music/edit.sh for the cue edit.
export const T = {
  hero: 0, intro1: 49, intro2: 128, valencia: 178, oviedo: 276, taichung: 375, sf: 480, gag: 588, grid: 636, end: 744,
};
export const TOTAL = 873;
export const SITE = 'poke-3d-city.vercel.app';
const REPO = 'rolottr/poke-3d-city';
// The player stands where the game camera looks: the middle of the frame, a little low.
export const PX = 960, PY = 500;

export const clamp = { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' } as const;
export const ease = Easing.bezier(0.22, 1, 0.36, 1);
export const io = (f: number, a: number, b: number, from = 0, to = 1, e = ease) => interpolate(f, [a, b], [from, to], { ...clamp, easing: e });

// ---------- shared pieces ----------
const Clip: React.FC<{ name: string; from?: number; style?: React.CSSProperties }> = ({ name, from = 0, style }) => (
  <OffthreadVideo muted src={staticFile(`footage/${name}.mp4`)} trimBefore={from} style={{ width: 1920, height: 1080, ...style }} />
);

export const GitHubIcon: React.FC<{ size: number; color?: string }> = ({ size, color = '#fff' }) => (
  <svg viewBox="0 0 16 16" width={size} height={size} fill={color} aria-hidden>
    <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27s1.36.09 2 .27c1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.01 8.01 0 0 0 16 8c0-4.42-3.58-8-8-8Z" />
  </svg>
);
export const GlobeIcon: React.FC<{ size: number }> = ({ size }) => (
  <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="#14233a" strokeWidth={2.2} aria-hidden>
    <circle cx="12" cy="12" r="9.5" /><path d="M2.5 12h19M12 2.5c3 3.2 3 15.8 0 19M12 2.5c-3 3.2-3 15.8 0 19" />
  </svg>
);

export const UrlPill: React.FC<{ scale?: number }> = ({ scale = 1 }) => (
  <div style={{ display: 'flex', alignItems: 'center', gap: 18 * scale, background: '#ffd23f', color: '#14233a', borderRadius: 999,
    padding: `${16 * scale}px ${34 * scale}px`, fontFamily: MONO, fontSize: 46 * scale, fontWeight: 600, boxShadow: `0 ${8 * scale}px 0 #c78f00, 0 ${18 * scale}px ${40 * scale}px rgba(0,0,0,.45)` }}>
    <GlobeIcon size={44 * scale} />{SITE}
  </div>
);
export const RepoPill: React.FC<{ scale?: number }> = ({ scale = 1 }) => (
  <div style={{ display: 'flex', alignItems: 'center', gap: 16 * scale, background: '#0d1117', color: '#fff', borderRadius: 999, border: `${3 * scale}px solid rgba(255,255,255,.85)`,
    padding: `${12 * scale}px ${30 * scale}px`, fontFamily: MONO, fontSize: 38 * scale, fontWeight: 600, boxShadow: `0 ${14 * scale}px ${34 * scale}px rgba(0,0,0,.45)` }}>
    <GitHubIcon size={42 * scale} />{REPO}
  </div>
);

// Our own wordmark (not the game's logo art): a chunky extruded title.
export const Wordmark: React.FC<{ size: number }> = ({ size }) => {
  const depth = Math.round(size * 0.07);
  const shadow = Array.from({ length: depth }, (_, i) => `${i + 1}px ${i + 1}px 0 #0b3b66`).join(',');
  return (
    <div style={{ fontFamily: TITLE, fontSize: size, lineHeight: 0.92, color: '#fff', textAlign: 'center', letterSpacing: size * 0.01, whiteSpace: 'nowrap',
      textShadow: `${shadow}, ${depth + 4}px ${depth + 10}px ${size * 0.25}px rgba(0,0,0,.55)` }}>
      POKE <span style={{ color: '#ffd23f' }}>3D</span> CITY
    </div>
  );
};

// A comic speech bubble pointing down at (x, y).
export const Bubble: React.FC<{ text: string; start: number; dur: number; x?: number; y?: number; size?: number; color?: string; type?: boolean; hold?: boolean }> = ({
  text, start, dur, x = PX, y = PY - 40, size = 48, color = '#fff', type = true, hold = false,
}) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = f - start;
  if (t < 0 || t > dur) return null;
  const pop = spring({ frame: t, fps, config: { damping: 11, stiffness: 180 } });
  const out = hold ? 1 : io(t, dur - 5, dur, 1, 0);
  const chars = type ? Math.floor(io(t, 2, 2 + text.length * 0.45, 0, text.length, Easing.linear)) : text.length;
  return (
    <div style={{ position: 'absolute', left: x, top: y, transform: `translate(-50%, -100%) scale(${pop * out})`, transformOrigin: '50% 100%' }}>
      <div style={{ position: 'relative', background: color, color: '#13202f', fontFamily: ROUND, fontWeight: 600, fontSize: size, padding: '18px 30px', borderRadius: 26,
        border: '5px solid #13202f', boxShadow: '0 10px 0 rgba(0,0,0,.35)', whiteSpace: 'nowrap', marginBottom: 34 }}>
        <span>{text.slice(0, chars)}</span><span style={{ opacity: 0 }}>{text.slice(chars)}</span>
        <div style={{ position: 'absolute', left: '50%', bottom: -34, width: 0, height: 0, transform: 'translateX(-50%)', borderLeft: '22px solid transparent', borderRight: '22px solid transparent', borderTop: '34px solid #13202f' }} />
        <div style={{ position: 'absolute', left: '50%', bottom: -24, width: 0, height: 0, transform: 'translateX(-50%)', borderLeft: '15px solid transparent', borderRight: '15px solid transparent', borderTop: '24px solid ' + color }} />
      </div>
    </div>
  );
};

export const Sub: React.FC<{ text: string; start: number; style?: React.CSSProperties }> = ({ text, start, style }) => {
  const f = useCurrentFrame();
  const o = io(f, start, start + 8);
  return (
    <div style={{ fontFamily: PIXEL, fontWeight: 700, fontSize: 54, color: '#fff', textShadow: '0 4px 0 #000, 0 0 22px rgba(0,0,0,.8)', opacity: o,
      transform: `translateY(${(1 - o) * 24}px)`, whiteSpace: 'nowrap', ...style }}>{text}</div>
  );
};

// Darkens the edge a title sits on so text reads over bright footage.
export const Shade: React.FC<{ side: 'top' | 'bottom' | 'left' | 'right'; amount?: number }> = ({ side, amount = 0.7 }) => {
  const dir = { top: 'to bottom', bottom: 'to top', left: 'to right', right: 'to left' }[side];
  return <AbsoluteFill style={{ background: `linear-gradient(${dir}, rgba(5,10,25,${amount}) 0%, rgba(5,10,25,0) 45%)` }} />;
};

// ---------- 0: hero / social preview ----------
const HERO_PANELS: [string, number, string][] = [
  ['valencia-contest', 140, 'Valencia'], ['oviedo-rain', 150, 'Oviedo'], ['taichung-fengjia', 140, 'Taichung'], ['sf-goldengate', 150, 'San Francisco'],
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
            <div style={{ position: 'absolute', left: -680 + 80, top: 0, width: 1920, height: 1200, transform: `skewX(12deg) scale(${push * 1.1})` }}>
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
const Intro1: React.FC = () => {
  const f = useCurrentFrame() - 8; // -8..79: starts under the hero's zoom-through
  const rot = io(f, -8, 79, -5, 0);
  const sc = io(f, -8, 79, 1.36, 1.24);
  const tx = io(f, 4, 16, -900, 0);
  return (
    <AbsoluteFill>
      <AbsoluteFill style={{ transform: `rotate(${rot}deg) scale(${sc})` }}><Clip name="intro-covadonga" from={0} /></AbsoluteFill>
      <Shade side="left" amount={0.75} />
      <div style={{ position: 'absolute', left: 110, top: 330, transform: `translateX(${tx}px)` }}>
        <div style={{ fontFamily: TITLE, fontSize: 210, color: '#ffd23f', lineHeight: 0.9, textShadow: '0 10px 0 #0b3b66, 0 20px 40px rgba(0,0,0,.6)' }}>4</div>
        <div style={{ fontFamily: TITLE, fontSize: 110, color: '#fff', lineHeight: 0.95, textShadow: '0 8px 0 #0b3b66, 0 16px 30px rgba(0,0,0,.6)' }}>CIUDADES</div>
        <Sub text="de verdad, en 3D" start={18} style={{ marginTop: 18 }} />
      </div>
    </AbsoluteFill>
  );
};
const Intro2: React.FC = () => {
  const f = useCurrentFrame(); // 0..50
  const wipe = io(f, 0, 6, 100, 0, Easing.out(Easing.cubic));
  const stamp = spring({ frame: f - 6, fps: 30, config: { damping: 9, stiffness: 220 } });
  const sc = io(f, 0, 50, 1.0, 1.18, Easing.inOut(Easing.quad));
  return (
    <AbsoluteFill style={{ clipPath: `inset(${wipe}% 0 0 0)` }}>
      <AbsoluteFill style={{ transform: `scale(${sc})` }}><Clip name="intro-musel" from={20} /></AbsoluteFill>
      <Shade side="right" amount={0.8} />
      <div style={{ position: 'absolute', right: 110, top: 330, textAlign: 'right', transform: `scale(${interpolate(stamp, [0, 1], [2.4, 1])}) rotate(${interpolate(stamp, [0, 1], [-14, -4])}deg)`, opacity: stamp > 0.02 ? 1 : 0, transformOrigin: '100% 50%' }}>
        <div style={{ fontFamily: TITLE, fontSize: 210, color: '#ff5a5f', lineHeight: 0.9, textShadow: '0 10px 0 #5a0f14, 0 20px 40px rgba(0,0,0,.6)' }}>0</div>
        <div style={{ fontFamily: TITLE, fontSize: 92, color: '#fff', lineHeight: 0.98, textShadow: '0 8px 0 #5a0f14, 0 16px 30px rgba(0,0,0,.6)' }}>BILLETES<br />DE AVIÓN</div>
      </div>
    </AbsoluteFill>
  );
};

// ---------- cities ----------
const Valencia: React.FC = () => {
  const f = useCurrentFrame(); // 0..98
  const punch = io(f, 0, 10, 1.24, 1.1, Easing.out(Easing.back(2)));
  const out = io(f, 92, 98, 0, -1920, Easing.in(Easing.cubic)); // whip pan out
  const slam = spring({ frame: f - 1, fps: 30, config: { damping: 10, stiffness: 200 } });
  return (
    <AbsoluteFill style={{ transform: `translateX(${out}px)`, filter: f > 92 ? `blur(${(f - 92) * 3}px)` : undefined }}>
      <AbsoluteFill style={{ transform: `scale(${punch})`, transformOrigin: `${PX}px ${PY}px` }}><Clip name="valencia-contest" from={10} /></AbsoluteFill>
      <Shade side="bottom" amount={0.85} />
      <div style={{ position: 'absolute', left: 90, bottom: 150, transform: `scale(${interpolate(slam, [0, 1], [3, 1])})`, opacity: Math.min(1, slam * 3), transformOrigin: '0% 100%' }}>
        <div style={{ fontFamily: TITLE, fontSize: 170, color: '#ff8a1f', lineHeight: 0.9, textShadow: '0 10px 0 #6b2600, 0 22px 40px rgba(0,0,0,.6)' }}>VALENCIA</div>
      </div>
      <Sub text="Si hay humo, es paella... o son las Fallas." start={10} style={{ position: 'absolute', left: 96, bottom: 84 }} />
      <Bubble text="¿Esto lleva chorizo? Es broma, ¡es broma!" start={30} dur={70} hold />
    </AbsoluteFill>
  );
};

export const RainCloud: React.FC<{ size: number; t: number }> = ({ size, t }) => (
  <svg viewBox="0 0 64 64" width={size} height={size} aria-hidden>
    <path d="M18 38h30a10 10 0 0 0 0-20 14 14 0 0 0-27-3A11 11 0 0 0 18 38z" fill="#cfd8e3" stroke="#5b6b80" strokeWidth={2.5} />
    {[0, 1, 2].map((i) => {
      const y = 44 + ((t * 2 + i * 7) % 16);
      return <line key={i} x1={24 + i * 9} y1={y} x2={21 + i * 9} y2={y + 6} stroke="#3fa0ff" strokeWidth={3.5} strokeLinecap="round" />;
    })}
  </svg>
);
const Oviedo: React.FC = () => {
  const f = useCurrentFrame() - 6; // -6..99: starts under Valencia's whip pan
  const enter = io(f, -6, 1, 1920, 0, Easing.out(Easing.cubic)); // whip pan in
  const drop = spring({ frame: f - 4, fps: 30, config: { damping: 12, stiffness: 160 } });
  const zoomOut = io(f, 90, 99, 1, 1.6, Easing.in(Easing.cubic));
  const days = ['Hoy', 'Mañana', 'Siempre'];
  return (
    <AbsoluteFill style={{ transform: `translateX(${enter}px) scale(${zoomOut})`, filter: f < 1 ? `blur(${(1 - f) * 3}px)` : undefined, opacity: 1 - io(f, 90, 99) }}>
      <Clip name="oviedo-rain" from={4} />
      <Shade side="top" amount={0.8} />
      <div style={{ position: 'absolute', top: 70, left: 0, right: 0, textAlign: 'center', transform: `translateY(${interpolate(drop, [0, 1], [-320, 0])}px)` }}>
        <div style={{ fontFamily: TITLE, fontSize: 160, color: '#8fd3ff', lineHeight: 0.9, textShadow: '0 10px 0 #0d3557, 0 22px 40px rgba(0,0,0,.6)' }}>OVIEDO</div>
      </div>
      <Sub text="Trae paraguas. Y ganas de sidra." start={14} style={{ position: 'absolute', top: 240, left: 0, right: 0, textAlign: 'center' }} />
      {/* weather forecast gag */}
      <div style={{ position: 'absolute', right: 80, bottom: 90, background: 'rgba(12,22,40,.88)', border: '5px solid #8fd3ff', borderRadius: 30, padding: '22px 28px',
        transform: `translateX(${io(f, 34, 44, 760, 0)}px) scale(1.45)`, transformOrigin: '100% 100%', fontFamily: PIXEL, color: '#fff' }}>
        <div style={{ fontSize: 30, fontWeight: 700, color: '#8fd3ff', marginBottom: 10 }}>Previsión · Oviedo</div>
        <div style={{ display: 'flex', gap: 26 }}>
          {days.map((d, i) => (
            <div key={d} style={{ textAlign: 'center', opacity: io(f, 42 + i * 8, 47 + i * 8), transform: `scale(${io(f, 42 + i * 8, 47 + i * 8, 0.4, 1)})` }}>
              <RainCloud size={92} t={f} />
              <div style={{ fontSize: i === 2 ? 34 : 30, fontWeight: 700, color: i === 2 ? '#ffd23f' : '#fff' }}>{d}</div>
            </div>
          ))}
        </div>
      </div>
    </AbsoluteFill>
  );
};

export const BobaCup: React.FC<{ size: number }> = ({ size }) => (
  <svg viewBox="0 0 48 64" width={size} height={size * 4 / 3} aria-hidden>
    <rect x="22" y="0" width="5" height="22" rx="2" fill="#ff5fa2" transform="rotate(12 24 10)" />
    <path d="M6 16h36l-5 44a4 4 0 0 1-4 4H15a4 4 0 0 1-4-4z" fill="#f3d9b1" stroke="#3a2416" strokeWidth={2.5} />
    <rect x="4" y="12" width="40" height="7" rx="3" fill="#fff" stroke="#3a2416" strokeWidth={2.5} />
    {[[16, 52], [24, 55], [32, 51], [20, 46], [29, 45]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r={3.6} fill="#3a2416" />)}
  </svg>
);
const Taichung: React.FC = () => {
  const f = useCurrentFrame() - 9; // -9..105: shows through Oviedo's zoom-out
  const roll = io(f, -9, 6, 10, 0, Easing.out(Easing.cubic));
  const sc = io(f, -9, 6, 0.78, 1, Easing.out(Easing.cubic));
  const glow = 0.75 + 0.25 * Math.sin(f / 2.3);
  const count = Math.min(7, 1 + Math.floor(Math.max(0, f - 40) / 7));
  const exitWipe = io(f, 99, 105, 0, 100, Easing.in(Easing.quad));
  return (
    <AbsoluteFill style={{ clipPath: `polygon(${exitWipe}% 0, 100% 0, 100% 100%, ${exitWipe - 20}% 100%)` }}>
      <AbsoluteFill style={{ transform: `rotate(${roll}deg) scale(${sc * 1.08})` }}><Clip name="taichung-fengjia" from={1} /></AbsoluteFill>
      <AbsoluteFill style={{ background: 'linear-gradient(to left, rgba(20,4,30,.82) 0%, rgba(20,4,30,0) 48%)' }} />
      <div style={{ position: 'absolute', right: 90, top: 300, textAlign: 'right', opacity: io(f, 3, 9) }}>
        <div style={{ fontFamily: TITLE, fontSize: 150, color: '#fff', lineHeight: 0.9,
          textShadow: `0 0 ${18 * glow}px #ff3fa4, 0 0 ${44 * glow}px #ff3fa4, 0 0 ${80 * glow}px #c21a78` }}>TAICHUNG</div>
        <Sub text="Se cena, se recena... y bubble tea." start={14} style={{ marginTop: 22 }} />
      </div>
      <div style={{ position: 'absolute', right: 96, bottom: 110, display: 'flex', alignItems: 'center', gap: 18, opacity: io(f, 36, 42),
        background: 'rgba(20,4,30,.8)', border: '4px solid #46e0ff', borderRadius: 24, padding: '14px 26px' }}>
        <BobaCup size={70} />
        <div style={{ fontFamily: ROUND, fontWeight: 600, color: '#fff', fontSize: 34, lineHeight: 1.1 }}>
          Bubble teas hoy<br /><span style={{ fontSize: 64, color: '#46e0ff', display: 'inline-block', transform: `scale(${1 + 0.25 * Math.max(0, 1 - ((f - 40) % 7) / 3) * (f > 40 && count < 7 ? 1 : 0)})` }}>× {count}</span>
        </div>
      </div>
    </AbsoluteFill>
  );
};

const SanFrancisco: React.FC = () => {
  const f = useCurrentFrame() - 6; // -6..108: revealed by Taichung's wipe
  const sc = io(f, 0, 108, 1.22, 1.0, Easing.inOut(Easing.quad));
  const letters = 'SAN FRANCISCO'.split('');
  return (
    <AbsoluteFill>
      <AbsoluteFill style={{ transform: `scale(${sc}) rotate(${io(f, 0, 108, 2, -2)}deg)` }}><Clip name="sf-goldengate" from={4} /></AbsoluteFill>
      <AbsoluteFill style={{ background: 'linear-gradient(to bottom, rgba(5,10,25,.6) 0%, rgba(5,10,25,0) 30%, rgba(5,10,25,0) 62%, rgba(5,10,25,.8) 100%)' }} />
      <div style={{ position: 'absolute', top: 70, left: 0, right: 0, display: 'flex', justifyContent: 'center' }}>
        {letters.map((ch, i) => {
          const s = spring({ frame: f - 2 - i * 1.2, fps: 30, config: { damping: 10, stiffness: 190 } });
          return <span key={i} style={{ fontFamily: TITLE, fontSize: 150, color: '#ff6b3d', lineHeight: 1, display: 'inline-block', minWidth: ch === ' ' ? 60 : undefined,
            transform: `translateY(${interpolate(s, [0, 1], [-60, 0])}px) scale(${interpolate(s, [0, 1], [1.5, 1])})`, opacity: Math.min(1, s * 2), textShadow: '0 10px 0 #5e1a05, 0 22px 40px rgba(0,0,0,.6)' }}>{ch}</span>;
        })}
      </div>
      <Sub text="Niebla gratis. El alquiler, aparte." start={18} style={{ position: 'absolute', bottom: 90, left: 0, right: 0, textAlign: 'center' }} />
      <Bubble text="¿4.000 al mes? ¿Por un sofá?" start={40} dur={70} color="#fff7d6" hold />
    </AbsoluteFill>
  );
};

// ---------- gag (music stop) ----------
const Gag: React.FC = () => {
  const f = useCurrentFrame(); // 0..48
  const bars = io(f, 0, 6, 0, 130);
  const push = io(f, 0, 48, 1.0, 1.14, Easing.inOut(Easing.quad));
  return (
    <AbsoluteFill style={{ background: '#000' }}>
      <AbsoluteFill style={{ transform: `scale(${push})`, transformOrigin: `${PX}px ${PY}px`, filter: 'saturate(.85)' }}><Clip name="gag-closeup" from={6} /></AbsoluteFill>
      <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: bars, background: '#000' }} />
      <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, height: bars, background: '#000' }} />
      <Bubble text="Vale... ¿y ahora cuál elijo?" start={3} dur={60} y={PY - 70} size={58} hold />
    </AbsoluteFill>
  );
};

// ---------- grid: all four at once ----------
const GRID: [string, string, string][] = [['grid-valencia', 'Valencia', '#ff8a1f'], ['grid-oviedo', 'Oviedo', '#8fd3ff'], ['grid-taichung', 'Taichung', '#ff3fa4'], ['grid-sf', 'San Francisco', '#ff6b3d']];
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
              <Clip name={name} from={30} style={{ position: 'absolute', left: -488, top: -278, transform: 'scale(.5)' }} />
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
      <AbsoluteFill style={{ transform: `scale(${io(f, 0, 129, 1.2, 1.04)})`, filter: 'blur(14px) brightness(.45) saturate(1.2)' }}><Clip name="end-arts" from={10} /></AbsoluteFill>
      {/* the real game UI, uncropped, in a browser window */}
      <div style={{ position: 'absolute', left: 90, top: 250, width: 880, transform: `translateX(${interpolate(win, [0, 1], [-1100, 0])}px) rotate(-2deg)`,
        borderRadius: 18, overflow: 'hidden', boxShadow: '0 30px 80px rgba(0,0,0,.6)', border: '3px solid rgba(255,255,255,.25)' }}>
        <div style={{ height: 54, background: '#e9edf2', display: 'flex', alignItems: 'center', gap: 10, padding: '0 18px' }}>
          {['#ff5f57', '#febc2e', '#28c840'].map((c) => <div key={c} style={{ width: 16, height: 16, borderRadius: 8, background: c }} />)}
          <div style={{ marginLeft: 16, flex: 1, height: 34, borderRadius: 17, background: '#fff', fontFamily: MONO, fontSize: 21, color: '#333', display: 'flex', alignItems: 'center', padding: '0 18px' }}>{SITE}</div>
        </div>
        <div style={{ width: 880, height: 495, position: 'relative', overflow: 'hidden' }}>
          <Clip name="hud-walk" from={0} style={{ position: 'absolute', left: 0, top: 0, width: 880, height: 495 }} />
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

export const Scene: React.FC = () => (
  <AbsoluteFill style={{ background: '#0a1426', overflow: 'hidden' }}>
    <Sequence from={T.intro1 - 8} durationInFrames={T.intro2 - T.intro1 + 8}><Intro1 /></Sequence>
    <Sequence from={T.intro2} durationInFrames={T.valencia - T.intro2}><Intro2 /></Sequence>
    <Sequence from={T.hero} durationInFrames={T.intro1}><Hero /></Sequence>
    <Sequence from={T.valencia} durationInFrames={T.oviedo - T.valencia}><Valencia /></Sequence>
    {/* each scene starts a few frames early, under the outgoing scene's transition */}
    <Sequence from={T.sf - 6} durationInFrames={T.gag - T.sf + 6}><SanFrancisco /></Sequence>
    <Sequence from={T.taichung - 9} durationInFrames={T.sf - T.taichung + 9}><Taichung /></Sequence>
    <Sequence from={T.oviedo - 6} durationInFrames={T.taichung - T.oviedo + 6}><Oviedo /></Sequence>
    <Sequence from={T.gag} durationInFrames={T.grid - T.gag}><Gag /></Sequence>
    <Sequence from={T.grid} durationInFrames={T.end - T.grid}><Grid /></Sequence>
    <Sequence from={T.end} durationInFrames={TOTAL - T.end}><EndCard /></Sequence>
  </AbsoluteFill>
);

export const Trailer: React.FC = () => (
  <AbsoluteFill>
    <Scene />
    <Audio src={staticFile('audio/cue.wav')} />
  </AbsoluteFill>
);
