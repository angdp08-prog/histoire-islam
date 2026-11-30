# Generate the multi-voice voice-over of S01 (narrator / Yanis / mother) as audio/NN_id.mp3 + .json (ElevenLabs-style alignment)
import sys, os, json, wave, subprocess, numpy as np
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), '../../tools/voices'))
import vlib
EP = '/home/claude/histoire-islam/episodes/S01-ouf'
cfg = json.load(open(f'{EP}/script.json', encoding='utf-8'))
VOICES = {  # model, speaker, speed, pitch factor (formants follow: child voice), tempo kept
  'N': ('fr_FR-upmc-medium', '1', 1.2, 0.9),
  'M': ('fr_FR-siwis-medium', '', 1.08, 1.0),
  'Y': ('fr_FR-upmc-medium', '0', 1.12, 1.17),
}
SEG = {
 'tablet': [('N', "Ce soir-là, comme tous les soirs, Yanis jouait sur sa tablette. Sa mère, fatiguée par sa journée, lui demanda :"), ('M', "« Yanis, viens m'aider à mettre la table, s'il te plaît. »")],
 'ouf': [('N', "Sans même lever les yeux de l'écran, il souffla :"), ('Y', "« Ouf ! Tu me saoules, laisse-moi ! »"), ('N', "Puis il partit dans sa chambre… et claqua la porte.")],
 'sorry': [('N', "Il se leva, alla dans la cuisine, et embrassa la main de sa mère."), ('Y', "« Pardon, maman. Je n'aurais jamais dû te parler comme ça. Tu fais tout pour moi. »")],
 'hug': [('N', "Elle sourit à travers ses larmes, et le serra très fort contre elle."), ('M', "« Je t'ai déjà pardonné, mon cœur. Allez, viens manger. »")],
}
os.makedirs(f'{EP}/audio', exist_ok=True)
def pitch(a, sr, k):
    if k == 1.0: return a
    p = subprocess.run(['ffmpeg', '-v', 'error', '-f', 'f32le', '-ar', str(sr), '-ac', '1', '-i', '-', '-af', f'asetrate={int(sr*k)},aresample={sr},atempo={1/k:.5f}', '-f', 'f32le', '-'], input=a.astype(np.float32).tobytes(), capture_output=True, check=True)
    b = np.frombuffer(p.stdout, np.float32); return b
OUT_SR = 22050
for i, s in enumerate(cfg['scenes']):
    segs = SEG.get(s['id'], [('N', s['text'])])
    assert ' '.join(t for _, t in segs) == s['text'], s['id']
    audio, words, t = [], [], 0.0
    for j, (who, txt) in enumerate(segs):
        m, sid, sp, pk = VOICES[who]; vlib.load_voice(m, sid, sp)
        a, w, ph = vlib.synth_piper(txt)
        a = a / max(1e-6, np.abs(a).max()) * 0.7
        a = pitch(a, vlib.SR, pk)
        if vlib.SR != OUT_SR: raise SystemExit('sr')
        if j and segs[j - 1][0] != who: gap = 0.25; audio.append(np.zeros(int(gap * OUT_SR), np.float32)); t += gap
        k = (len(a) / OUT_SR) / max(1e-6, w[-1][2] if w else 1)  # time scale (pitch step keeps the duration ~1)
        for (ww, ws, we) in w: words.append((ww, t + ws, t + we))
        audio.append(a); t += len(a) / OUT_SR
    audio = np.concatenate(audio + [np.zeros(int(0.12 * OUT_SR), np.float32)])
    base = f"{EP}/audio/{i:02d}_{s['id']}"; wav = base + '.wav'
    with wave.open(wav, 'wb') as f: f.setnchannels(1); f.setsampwidth(2); f.setframerate(OUT_SR); f.writeframes((np.clip(audio, -1, 1) * 32767).astype(np.int16).tobytes())
    subprocess.check_call(['ffmpeg', '-y', '-loglevel', 'error', '-i', wav, '-af', 'bass=g=2:f=140,aecho=0.85:0.6:38|67:0.07|0.04', '-ar', '44100', '-b:a', '160k', base + '.mp3']); os.remove(wav)
    json.dump(vlib.alignment(words), open(base + '.json', 'w'), ensure_ascii=False)
    print('ok', s['id'], round(len(audio) / OUT_SR, 1), 's', [x[0] for x in segs])
