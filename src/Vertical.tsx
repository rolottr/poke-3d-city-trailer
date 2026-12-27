import React from 'react';
import { AbsoluteFill, Audio, staticFile, useCurrentFrame, interpolate } from 'remotion';
import { Scene, GitHubIcon } from './Trailer';
import { MONO, PIXEL, TITLE } from './fonts';

// 1080x1920 cut: the same landscape scene, fit to width, with a blurred copy behind it and
// the URL / repo held in the top and bottom bands for the whole video.
export const verticalOf = (Scene: React.FC): React.FC => () => {
  const f = useCurrentFrame();
  const s = 1080 / 1920;
  return (
    <AbsoluteFill style={{ background: '#0a1426' }}>
      <div style={{ position: 'absolute', left: -1340, top: 0, width: 1920, height: 1080, transform: 'scale(1.78)', transformOrigin: '0 0', filter: 'blur(28px) brightness(.4)' }}>
        <Scene />
      </div>
      <div style={{ position: 'absolute', left: 0, top: 656, width: 1920, height: 1080, transform: `scale(${s})`, transformOrigin: '0 0', boxShadow: '0 0 80px rgba(0,0,0,.6)' }}>
        <Scene />
      </div>
      <div style={{ position: 'absolute', top: 250, left: 0, right: 0, textAlign: 'center' }}>
        <div style={{ fontFamily: TITLE, fontSize: 112, color: '#fff', lineHeight: 1, textShadow: '6px 6px 0 #0b3b66, 0 20px 40px rgba(0,0,0,.6)' }}>POKE <span style={{ color: '#ffd23f' }}>3D</span> CITY</div>
        <div style={{ fontFamily: PIXEL, fontWeight: 700, fontSize: 44, color: '#fff', marginTop: 22, textShadow: '0 4px 0 #000' }}>4 ciudades en 3D, en tu navegador</div>
      </div>
      <div style={{ position: 'absolute', top: 1400, left: 0, right: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 24, opacity: interpolate(f, [0, 1], [1, 1]) }}>
        <div style={{ background: '#ffd23f', color: '#14233a', fontFamily: MONO, fontWeight: 600, fontSize: 50, padding: '16px 36px', borderRadius: 999, boxShadow: '0 8px 0 #c78f00' }}>poke-3d-city.vercel.app</div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 16, color: '#fff', fontFamily: MONO, fontWeight: 600, fontSize: 40, background: '#0d1117', border: '3px solid rgba(255,255,255,.85)', padding: '12px 30px', borderRadius: 999 }}>
          <GitHubIcon size={42} />
          rolottr/poke-3d-city
        </div>
      </div>
      <Audio src={staticFile('audio/cue.wav')} />
    </AbsoluteFill>
  );
};

export const Vertical = verticalOf(Scene);
