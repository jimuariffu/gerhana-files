"""Soft Onyx narration. Usage: python voice.py script.txt outdir"""
import json, os, re, subprocess, sys, urllib.request
import numpy as np, soundfile as sf
from kokoro_onnx import Kokoro

cache = os.path.expanduser("~/.cache/kokoro")
os.makedirs(cache, exist_ok=True)
base = "https://github.com/thewh1teagle/kokoro-onnx/releases/download/model-files-v1.0/"
for f in ("kokoro-v1.0.onnx", "voices-v1.0.bin"):
    p = os.path.join(cache, f)
    if not os.path.exists(p):
        urllib.request.urlretrieve(base + f, p + ".part")
        os.replace(p + ".part", p)

k = Kokoro(f"{cache}/kokoro-v1.0.onnx", f"{cache}/voices-v1.0.bin")
style = 0.65 * k.get_voice_style("am_onyx") + 0.35 * k.get_voice_style("af_nicole")
script, out = sys.argv[1], sys.argv[2]
os.makedirs(out, exist_ok=True)
audio, beats, t, sr = [], [], 0.0, 24000
for line in filter(None, (l.strip() for l in open(script, encoding="utf-8"))):
    m = re.fullmatch(r"\[pause ([\d.]+)\]", line)
    if m:
        chunk = np.zeros(int(sr * float(m[1])), dtype=np.float32)
    else:
        a, sr = k.create(line, voice=style, speed=0.92, lang="en-us")
        beats.append({"text": line, "start": round(t, 2), "end": round(t + len(a) / sr, 2)})
        chunk = np.concatenate([a, np.zeros(int(sr * 0.6), dtype=a.dtype)])
    audio.append(chunk)
    t += len(chunk) / sr
sf.write(f"{out}/voiceover.wav", np.concatenate(audio), sr)
json.dump(beats, open(f"{out}/beats.json", "w"), indent=1)
subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", f"{out}/voiceover.wav", "-b:a", "192k", f"{out}/voiceover.mp3"], check=True)
print(f"{t:.1f}s, {len(beats)} beats")
