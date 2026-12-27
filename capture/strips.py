import json, os, subprocess, sys
names = sys.argv[2:]
out = sys.argv[1]
rows = []
for n in names:
    d = f'capture/frames2/{n}'
    t = json.load(open(f'{d}/times.json'))
    idx = [round(i * (len(t) - 1) / 5) for i in range(6)]
    row = f'/tmp/strip-{n}.jpg'
    args = ['ffmpeg', '-v', 'error', '-y']
    for i in idx: args += ['-i', f'{d}/{i:05d}.jpg']
    args += ['-filter_complex', ''.join(f'[{k}]scale=400:225[v{k}];' for k in range(6)) + ''.join(f'[v{k}]' for k in range(6)) + 'hstack=6', row]
    subprocess.run(args, check=True)
    rows.append(row)
args = ['ffmpeg', '-v', 'error', '-y'] + sum([['-i', r] for r in rows], []) + ['-filter_complex', ''.join(f'[{k}]' for k in range(len(rows))) + f'vstack={len(rows)}', out]
subprocess.run(args, check=True)
