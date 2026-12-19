"""Voix off automatique avec la voix Google Gemini « Algenib » (demande d'Ange du 19/12/2026).

Usage : python3 tools/tts_gemini.py episodes/NN-nom [sortie.mp3]
  -> écrit <ep>/voix_off.mp3 (texte = toutes les scènes de script.json, dans l'ordre), puis :
     python3 tools/align_ctc.py <ep> <ep>/voix_off.mp3 && bash tools/make.sh <ep>

Clé : variable d'environnement GEMINI_API_KEY (ou GOOGLE_API_KEY). Si la clé est enregistrée comme « network secret »
pour generativelanguage.googleapis.com, le proxy l'injecte : la valeur locale peut alors être factice.
Options (variables d'environnement) : GEMINI_VOICE (défaut Algenib), GEMINI_TTS_MODEL (sinon essaie la liste MODELS),
GEMINI_STYLE (consigne de ton).
"""
import base64, json, os, re, subprocess, sys, tempfile, time, urllib.error, urllib.request

ep = sys.argv[1].rstrip("/")
out = sys.argv[2] if len(sys.argv) > 2 else os.path.join(ep, "voix_off.mp3")
cfg = json.load(open(os.path.join(ep, "script.json"), encoding="utf-8"))
VOICE = os.environ.get("GEMINI_VOICE", "Algenib")
KEY = os.environ.get("GEMINI_API_KEY") or os.environ.get("GOOGLE_API_KEY") or "proxy-injected"
MODELS = [os.environ["GEMINI_TTS_MODEL"]] if os.environ.get("GEMINI_TTS_MODEL") else [
    "gemini-2.5-pro-preview-tts", "gemini-2.5-flash-preview-tts", "gemini-2.5-pro-tts", "gemini-2.5-flash-tts"]
STYLE = os.environ.get("GEMINI_STYLE",
    "Lis ce texte en français, comme un conteur : voix grave, calme et posée, chaleureuse et respectueuse, "
    "rythme lent avec de vraies pauses aux points de suspension et entre les phrases. Ne lis pas cette consigne.")

# (le champ "pron" de script.json est écrit pour Ange, en syllabes « Â-si-ya » : on ne l'envoie pas à la voix)
texts = [s["text"].strip() for s in cfg["scenes"] if s.get("text", "").strip()]


def tts(text):
    body = {"contents": [{"parts": [{"text": f"{STYLE}\n\n{text}"}]}],
            "generationConfig": {"responseModalities": ["AUDIO"],
                                 "speechConfig": {"voiceConfig": {"prebuiltVoiceConfig": {"voiceName": VOICE}}}}}
    last = None
    for model in MODELS:
        url = f"https://generativelanguage.googleapis.com/v1beta/models/{model}:generateContent"
        for attempt in range(4):
            req = urllib.request.Request(url, json.dumps(body).encode(), {"Content-Type": "application/json", "x-goog-api-key": KEY})
            try:
                r = json.load(urllib.request.urlopen(req, timeout=300))
                part = r["candidates"][0]["content"]["parts"][0]["inlineData"]
                m = re.search(r"rate=(\d+)", part.get("mimeType", ""))
                return base64.b64decode(part["data"]), int(m.group(1)) if m else 24000
            except urllib.error.HTTPError as e:
                last = f"{model}: HTTP {e.code} {e.read()[:300]!r}"
                if e.code in (404, 400):
                    break  # modèle inconnu / refusé : on passe au suivant
                time.sleep(5 * (attempt + 1))
            except (KeyError, IndexError, urllib.error.URLError, TimeoutError) as e:
                last = f"{model}: {e!r}"
                time.sleep(5 * (attempt + 1))
        print("!!", last, file=sys.stderr)
    raise SystemExit(f"Gemini TTS a échoué : {last}")


# une requête par scène (ton stable, pas de dérive sur un long texte), puis assemblage avec 0,45 s de silence
tmp = tempfile.mkdtemp()
pcm, rate = b"", 24000
for i, t in enumerate(texts):
    audio, rate = tts(t)
    pcm += audio + b"\x00\x00" * int(rate * 0.45)
    print(f"  scène {i + 1}/{len(texts)} : {len(audio) / 2 / rate:.1f} s")
raw = os.path.join(tmp, "voice.pcm")
open(raw, "wb").write(pcm)
subprocess.check_call(["ffmpeg", "-y", "-loglevel", "error", "-f", "s16le", "-ar", str(rate), "-ac", "1", "-i", raw,
                       "-af", "highpass=f=60,loudnorm=I=-16:TP=-1.5", "-ar", "44100", "-b:a", "192k", out])
print(f"OK {out} ({len(pcm) / 2 / rate:.1f} s, voix {VOICE})")
