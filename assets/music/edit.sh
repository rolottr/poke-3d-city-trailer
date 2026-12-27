#!/bin/sh
# Edit of track1.mp3 (gemini-api music, lyria-3.5) into a 29.1 s trailer cue.
# A1 src 1.90-22.15 (opening hit at T0, drop at T5.93, stop at T19.6) | 0.40 s of the track's own quiet tail (repeated, crossfaded) | A2 src 22.15-22.70 (snare pickup)
# | B src 56.68-64.60 (lift hit at T21.20, final button at T24.80, tail to T29.12)
set -e
cd "$(dirname "$0")"
ffmpeg -v error -y -i track1.mp3 -filter_complex "\
[0]atrim=1.90:22.19,asetpts=PTS-STARTPTS[a1];\
[0]atrim=21.71:22.19,asetpts=PTS-STARTPTS,volume=0.8[g];\
[0]atrim=22.11:22.70,asetpts=PTS-STARTPTS[a2];\
[0]atrim=56.68:64.6,asetpts=PTS-STARTPTS,afade=t=in:d=0.006,afade=t=out:st=7.02:d=0.9[b];\
[a1][g]acrossfade=d=0.08:c1=tri:c2=tri[x];[x][a2]acrossfade=d=0.08:c1=tri:c2=tri[y];\
[y][b]concat=n=2:v=0:a=1,aformat=sample_rates=48000:channel_layouts=stereo[out]" -map "[out]" cue-raw.wav
J=$(ffmpeg -hide_banner -i cue-raw.wav -af loudnorm=I=-14:TP=-1.5:LRA=11:print_format=json -f null - 2>&1 | sed -n '/^{/,/^}/p')
mi=$(echo "$J" | python3 -c "import json,sys;d=json.load(sys.stdin);print(d['input_i'],d['input_tp'],d['input_lra'],d['input_thresh'],d['target_offset'])")
set -- $mi
ffmpeg -v error -y -i cue-raw.wav -af "loudnorm=I=-14:TP=-1.5:LRA=11:measured_I=$1:measured_TP=$2:measured_LRA=$3:measured_thresh=$4:offset=$5:linear=true,aresample=48000" -ar 48000 ../../public/audio/cue.wav
