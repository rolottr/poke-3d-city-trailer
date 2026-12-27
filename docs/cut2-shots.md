# Cut 2 shot table

## Plan (written before capture)

Music and section timing are kept from cut 1 (30 fps). Every city is now two shots cut on beats, the runner
(the same character throughout the city run) sprints between places, and every shot has its own camera move.
Game camera = `gameMap.shell.setView` keyframes (zoom / yaw / pitch / pan), so rotation, translation and zoom
are real game-camera moves. City footage plays 1.35x (some shots ramp) so the run reads fast.

| # | Time (s) | Len | Place | Camera move (unique) | Runner |
|---|---|---|---|---|---|
| 1 | 0.00-1.63 | 1.6 | Title card (frame 0), panels from cut-2 footage | static mosaic + Remotion push | - |
| 2 | 1.63-4.27 | 2.6 | Covadonga (Asturias) | CRANE DOWN: top-down wide -> low angle close, yaw +40 deg | sprints west down the path |
| 3 | 4.27-5.93 | 1.7 | El Musel pier | SIDE-ON LATERAL TRACK: yaw 90 deg, low pitch, constant zoom | sprints along the pier, crosses frame |
| 4 | 5.93-7.79 | 1.9 | Valencia, Ciutat de les Arts | FLY-THROUGH: camera pan leads ahead along the pools, yaw drifts -25 deg, zoom in | sprints east along the promenade |
| 5 | 7.79-9.20 | 1.4 | Valencia, paella contest | WHIP PAN (120 deg in 0.3 s) into PUSH-IN on the runner | arrives at the paella crowd, stops (chorizo bubble) |
| 6 | 9.20-10.87 | 1.7 | Oviedo, calle Uria in the rain | CRANE UP: street level -> high wide, yaw -30 deg | sprints east up the street |
| 7 | 10.87-12.50 | 1.6 | Oviedo, cathedral square | TOP-DOWN SPIRAL: straight down, rotating 70 deg, slow zoom out | zig-zags across the square (forecast card) |
| 8 | 12.50-14.37 | 1.9 | Taichung, Fengjia night market | LOW-ANGLE CHASE: near street level behind the runner, small yaw drift | match cut: keeps sprinting north into the market |
| 9 | 14.37-16.00 | 1.6 | Taichung, theater plaza | HEAD-ON + SPEED RAMP (2.4x -> 1x): runner charges at the camera, slight dutch roll | sprints south toward camera |
| 10 | 16.00-17.87 | 1.9 | San Francisco, beach under the Golden Gate | PULL-OUT REVEAL: close -> very wide, yaw +60 deg, tilt down | sprints across the beach |
| 11 | 17.87-19.60 | 1.7 | San Francisco, Nob Hill street | CHASE SWING: camera swings from side-on to behind the runner, push in | sprints west uphill, stops (rent bubble) |
| 12 | 19.60-21.20 | 1.6 | Valencia, Torres de Serranos fountain | LOCKED-OFF game camera (music stop) + Remotion slow push | skids to a stop ("¿y ahora cuál elijo?") |
| 13a | 21.20-24.80 | 3.6 | grid: Valencia bullring | TILT-UP REVEAL: top-down -> low angle, fixed zoom | another character sprints south |
| 13b | | | grid: Oviedo, Escandalera | ZOOM BOUNCE on the beat (in/out pumps) | another character sprints east |
| 13c | | | grid: Taichung, Rainbow Village | DOLLY-BACK: camera pans backward ahead of a runner coming at it | another character sprints south |
| 13d | | | grid: San Francisco, Painted Ladies | ORBIT (the one allowed): fast 120 deg orbit while rising | another character sprints east |
| 14 | 24.80-29.12 | 4.3 | End card: blurred background | AERIAL DRIFT: high wide diagonal pan over Valencia | - |
| 14b | | | End card: browser window with the real HUD | DEFAULT FOLLOW camera (the game's own) | runner clicks around the theater plaza |

Move check: crane down, lateral track, fly-through, whip+push-in, crane up, top-down spiral, low-angle chase,
head-on+ramp, pull-out reveal, chase swing, locked-off, tilt-up, zoom bounce, dolly-back, orbit (once), aerial drift,
default follow: 17 different moves, no repeats. Orbit appears once (13d).

Transitions: 1->2 zoom-through, 2->3 wipe up, 3->4 hard cut on the drop, 5->6 whip blur, 7->8 match cut on the runner,
9->10 speed-ramp cut, 11->12 hard cut on the music stop, 12->13 tiles fly in, 13->14 single flash on the final hit.

## As delivered (after capture)

Three places changed after review of the raw footage, each keeping its planned camera move:
- El Musel was dropped: the ferry funnel there carries a ball emblem. The lateral track moved to the SF airport
  (fits "0 BILLETES DE AVIÓN").
- Calle Uría was dropped: the runner kept bumping into NPCs and signs, which opened half-typed dialogue boxes.
  The crane up moved to calle Gascona (the cider street, "Y ganas de sidra.").
- The paella-contest shot is cropped in the edit (scale 1.22, left 340 px off) so a shop sign with a ball emblem
  at the frame edge never shows. The bullring tile starts 1.45 s into its take for the same reason.

Speeds are retimed from the raw frames by `capture/conform.mjs` (`capture/conform.json`).

| # | Time (s) | Len | Place | Camera move (game camera unless noted) | Runner | Speed |
|---|---|---|---|---|---|---|
| 1 | 0.00-1.63 | 1.6 | Title card (frame 0): cut-2 panels, URL, repo | static mosaic + Remotion push, zoom-through out | - | - |
| 2 | 1.37-4.27 | 2.9 | Covadonga | CRANE DOWN: top-down wide -> low close, yaw +90 deg | sprints down the path | 1.35x |
| 3 | 4.27-5.93 | 1.7 | SF airport terminal | SIDE-ON LATERAL TRACK, slight yaw drift | sprints away from the terminal, across the road | 1.35x |
| 4 | 5.93-7.33 | 1.4 | Valencia, Ciutat de les Arts | FLY-THROUGH: camera pans 6 tiles ahead along the pools, yaw +12, zoom in | sprints west, left behind by the camera | 1.5x |
| 5 | 7.33-9.20 | 1.9 | Valencia, paella contest | WHIP PAN 110 deg in 0.35 s into PUSH-IN (zoom 1.8 -> 1.05) | sprints into the paella crowd, stops (chorizo bubble) | ramp 1.5x -> 1x |
| 6 | 9.20-11.10 | 1.9 | Oviedo, calle Gascona (cider bars) | CRANE UP: street level -> high, yaw +35 deg | sprints west past the sidrerías | 1.65x |
| 7 | 11.10-12.60 | 1.5 | Oviedo, Campo San Francisco | TOP-DOWN SPIRAL: straight down, rotating 70 deg, zooming out | zig-zags across the square (forecast card) | 1.6x |
| 8 | 12.60-14.50 | 1.9 | Taichung, Fengjia night market | LOW-ANGLE CHASE behind the runner, yaw drift | match cut on the runner: keeps sprinting north | 1.4x |
| 9 | 14.50-16.00 | 1.5 | Taichung, theater plaza -> park | HEAD-ON with yaw roll | sprints at the camera | ramp 2.4x -> 1x -> 2.4x |
| 10 | 16.00-17.87 | 1.9 | SF, beach under the Golden Gate | PULL-OUT REVEAL: zoom 1 -> 6, yaw +60, tilt down | sprints across the beach | 1.9x |
| 11 | 17.87-19.60 | 1.7 | SF, Nob Hill | CHASE SWING: side-on -> behind, push in | sprints west uphill, stops (rent bubble) | 1.5x |
| 12 | 19.60-21.20 | 1.6 | Valencia, Torres de Serranos | LOCKED-OFF (music stop) + Remotion push | skids to a stop ("¿y ahora cuál elijo?") | 1x |
| 13a | 21.20-24.80 | 3.6 | grid: Valencia, by the bullring | TILT-UP REVEAL: top-down -> low angle | another character sprints south-east | 1.25x |
| 13b | | | grid: Oviedo, Escandalera | ZOOM BOUNCE on the beat | another character sprints west, then south | 1.2x |
| 13c | | | grid: Taichung, Rainbow Village | DOLLY: camera slides 6 tiles with the runner | another character sprints east | 1.35x |
| 13d | | | grid: SF, Painted Ladies | ORBIT (the one allowed): 120 deg while rising | another character sprints east | 1.35x |
| 14 | 24.80-29.10 | 4.3 | End card background | AERIAL DRIFT: high diagonal pan over Valencia | - | 1x |
| 14b | | | End card: browser window with the real HUD | DEFAULT FOLLOW (the game's own camera) | runner clicks around the theater plaza | 1x |

Still 17 different moves, no repeats; the orbit appears once (13d). Two speed ramps (5, 9), one match cut (7 -> 8).
