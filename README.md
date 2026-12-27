# Poke 3D City trailer

Remotion trailer for https://poke-3d-city.vercel.app (game repo: https://github.com/rolottr/poke-3d-city).
Review page: https://poke-3d-city-trailer.vercel.app · Downloads: see the GitHub Releases of this repo.

Two cuts live side by side:
- **Cut 2** (current): compositions `Trailer2` and `Trailer2Vertical` in `src/Trailer2.tsx`. Every city is two
  shots, the runner sprints between places, and every shot has its own game-camera move (crane, track, fly-through,
  whip + push-in, top-down spiral, chase, head-on ramp, pull-out, ...). Shot table: `docs/cut2-shots.md`.
- **Cut 1**: compositions `Trailer` and `TrailerVertical` in `src/Trailer.tsx` (kept as delivered).

## Pieces
- `capture/` — Playwright scripts that drive the live game in headed Chromium (WebGPU).
  - Cut 2: `shots2.mjs` holds every shot (city, landmark, character, camera keyframes, runner route).
    `lib2.mjs` drives the game camera with `__gameMap.shell.setView` (zoom / yaw / pitch / pan keyframes) and steers
    the runner with ground clicks; frames come from the CDP screencast into `capture/frames2/` (gitignored).
    `conform.mjs` retimes them (speed-ups and ramps from `conform.json`) into `public/footage2/` (gitignored).
    `strips.py` makes contact sheets for review.
  - Cut 1: `shots.mjs` → `public/footage/` (gitignored).
  - Captured from the live game at commit cf08035 or newer.
- `assets/music/` — two Lyria cues made with `gemini-api music`; `edit.sh` cuts `track1.mp3` into the 29.1 s cue
  (`public/audio/cue.wav`, -14 LUFS) with the opening hit on frame 0, a comedy stop and the final button.
- `site/` — the static review page deployed to the `poke-3d-city-trailer` Vercel project.

## Rebuild cut 2
```sh
npm install
node capture/shots2.mjs           # needs a GPU and a visible Chromium window
node capture/conform.mjs
assets/music/edit.sh
npx remotion render Trailer2 out/trailer2.mp4 --crf=16
npx remotion render Trailer2Vertical out/trailer2-vertical.mp4 --crf=16 --timeout=180000 --concurrency=4
```

Fonts: Bungee, Pixelify Sans, Fredoka (Google Fonts, OFL) and IBM Plex Mono (OFL, from the game repo); licences in
`public/fonts/`. The game's own logo is not used (it contains third-party trademark art); the wordmark is set in Bungee.
Shots are framed or cropped so in-game ball emblems (shop signs, a ferry funnel, plane tails) stay out of the picture.
