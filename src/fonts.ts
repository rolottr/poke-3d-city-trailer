import { continueRender, delayRender, staticFile } from 'remotion';
const fonts: [string, string, string?][] = [
  ['Bungee', 'fonts/Bungee-Regular.ttf'],
  ['Pixelify', 'fonts/PixelifySans.ttf', '400 700'],
  ['PlexMono', 'fonts/ibm-plex-mono-latin-600.woff2'],
  ['Fredoka', 'fonts/Fredoka.ttf', '300 700'],
];
if (typeof document !== 'undefined') {
  const handle = delayRender('fonts');
  Promise.all(fonts.map(([family, file, weight]) => {
    const f = new FontFace(family, `url(${staticFile(file)})`, weight ? { weight } : {});
    return f.load().then((loaded) => { document.fonts.add(loaded); });
  })).then(() => continueRender(handle)).catch((e) => { console.error(e); continueRender(handle); });
}
export const TITLE = 'Bungee, sans-serif';
export const PIXEL = 'Pixelify, sans-serif';
export const MONO = 'PlexMono, monospace';
export const ROUND = 'Fredoka, sans-serif';
