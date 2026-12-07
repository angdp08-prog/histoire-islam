# S05: generate the character lines (Mamie, Lina, the shop assistant) with offline Piper voices, made as natural as possible:
# a little more randomness in rhythm/pitch (noise), natural pace, pitch moved with rubberband (formants kept for Mamie / the assistant,
# shifted up for the child), warm EQ, light compression, a touch of room. Output: voix/NN_role.wav (numbers = the « Voix séparées » list).
import sys, os, json, subprocess, numpy as np, wave
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), '../../tools/voices'))
import vlib
EP = os.path.dirname(os.path.abspath(__file__)); OUT = f'{EP}/voix'; os.makedirs(OUT, exist_ok=True)
segs = json.load(open(sys.argv[1], encoding='utf-8'))
#            model                 spk  speed noise          post (ffmpeg)
V = {'NARRATEUR': ('fr_FR-upmc-medium', '1', 1.12, (0.7, 0.85), 'rubberband=pitch=0.93:formant=preserved,equalizer=f=150:t=q:w=1:g=2'),
     'MAMIE':    ('fr_FR-siwis-medium', '', 0.92, (0.75, 0.9), 'rubberband=pitch=0.9:formant=preserved,equalizer=f=250:t=q:w=1:g=2,equalizer=f=4000:t=q:w=1.5:g=-2'),
     'LINA':     ('fr_FR-siwis-medium', '', 1.04, (0.72, 0.9), 'rubberband=pitch=1.3:formant=shifted,equalizer=f=3000:t=q:w=1.5:g=1.5'),
     'VENDEUSE': ('fr_FR-upmc-medium', '0', 1.06, (0.75, 0.9), 'rubberband=pitch=1.04:formant=preserved,equalizer=f=200:t=q:w=1:g=1.5')}
COMMON = 'highpass=f=80,deesser=i=0.3,acompressor=threshold=-20dB:ratio=2:attack=10:release=200:makeup=1.5,aecho=0.9:0.5:28|51:0.08|0.05,loudnorm=I=-18:TP=-2:LRA=7'
for i, (who, txt) in enumerate(segs):
    if who not in V: continue
    m, sid, sp, nz, post = V[who]; vlib.load_voice(m, sid, sp, nz); vlib.NOISE = list(nz)
    a, w, ph = vlib.synth_piper(txt); a = a / max(1e-6, np.abs(a).max()) * 0.8
    raw = f'{OUT}/_raw.wav'
    with wave.open(raw, 'wb') as f: f.setnchannels(1); f.setsampwidth(2); f.setframerate(vlib.SR); f.writeframes((np.clip(a, -1, 1) * 32767).astype(np.int16).tobytes())
    dst = f'{OUT}/{i + 1:02d}_{who.lower()}.wav'
    subprocess.check_call(['ffmpeg', '-y', '-v', 'error', '-i', raw, '-af', f'apad=pad_dur=0.25,{post},{COMMON}', '-ar', '44100', '-ac', '1', dst]); os.remove(raw)
    print(dst, txt)
