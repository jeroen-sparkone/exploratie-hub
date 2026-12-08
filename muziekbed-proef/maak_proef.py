#!/usr/bin/env python3
"""Muziekbed-proef: zelfde stem, A zonder muziek, B huidig bed, C nieuw numpy-bed met ducking.

    python3 maak_proef.py   (leest de bron alleen; alles komt in out/)
Blinde bestanden: out/versie-1..3.mp4, de sleutel staat in out/sleutel.json.
"""
import json, random, re, subprocess, sys, wave
from pathlib import Path
import numpy as np
from scipy.signal import butter, sosfilt, sosfiltfilt, fftconvolve

HIER = Path(__file__).resolve().parent
RV = HIER.parent.parent / "remotion-vinovonk"
BRON = RV / "out/ready/kloss-selderij-reel.mp4"
OUT = HIER / "out"; OUT.mkdir(exist_ok=True)
SR, DUUR, STEM_LUFS, ONDER = 48000, 20.0, -16.0, 18.0
N = int(SR * DUUR)

def ff(*a): subprocess.run(["ffmpeg", "-v", "error", "-y", *map(str, a)], check=True)
def lees(p):
    with wave.open(str(p)) as w:
        return np.frombuffer(w.readframes(w.getnframes()), np.int16).reshape(-1, w.getnchannels()) / 32768
def schrijf(p, x):
    with wave.open(str(p), "wb") as w:
        w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR)
        w.writeframes((np.clip(x, -1, 1) * 32767).astype(np.int16).tobytes())
def meet(x, naam="_meet.wav"):
    p = OUT / naam; schrijf(p, x)
    e = subprocess.run(["ffmpeg", "-hide_banner", "-nostats", "-i", str(p), "-af", "ebur128=peak=true",
                        "-f", "null", "-"], capture_output=True, text=True).stderr.split("Summary:")[-1]
    p.unlink()
    return float(re.search(r"I:\s+(\S+) LUFS", e)[1]), float(re.search(r"Peak:\s+(\S+) dBFS", e)[1])
def naar(x, lufs): return x * 10 ** ((lufs - meet(x)[0]) / 20)
def db(x): return 20 * np.log10(np.sqrt(np.mean(x ** 2)) + 1e-9)

# Bron: kopie van 20 s; dezelfde videostream in alle drie de versies.
ff("-i", BRON, "-t", DUUR, "-c:v", "libx264", "-crf", 18, "-an", OUT / "beeld.mp4")
ff("-i", BRON, "-t", DUUR, "-vn", "-ar", SR, "-ac", 2, OUT / "stem.wav")
stem = lees(OUT / "stem.wav"); stem = np.pad(stem, ((0, max(0, N - len(stem))), (0, 0)))[:N]
stem = naar(stem, STEM_LUFS)
piek = meet(stem)[1]
if piek > -1.5:                       # ruimte voor het bed: hele stem omlaag, overal gelijk
    stem *= 10 ** ((-1.5 - piek) / 20)
STEM_LUFS = meet(stem)[0]

# B: het bestaande script, ongewijzigd.
subprocess.run([sys.executable, RV / "scripts/make-music-bed.py", OUT / "b.wav", "--seconds", str(DUUR)], check=True)
b = lees(OUT / "b.wav")[:N]

# C: pianoachtige tonen (boventonen die sneller uitsterven), weinig noten, 72 bpm, kleine galm.
rng = np.random.default_rng(7)
droog = np.zeros((N, 2))
def noot(start, midi, vel, pan):
    f = 440 * 2 ** ((midi - 69) / 12); s = int((start + rng.uniform(0, .018)) * SR)
    if s >= N: return
    tt = np.arange(min(N - s, int(5 * SR))) / SR; y = np.zeros_like(tt)
    for k in range(1, 8):
        fk = f * k * np.sqrt(1 + 4e-4 * k * k)
        for ontst in (.9994, 1.0006):
            y += np.sin(2 * np.pi * fk * ontst * tt) * np.exp(-tt * (.75 + .5 * k)) / k ** 1.9
    y *= np.minimum(1, tt / .008) * vel * rng.uniform(.88, 1.0)
    y *= np.minimum(1, (len(tt) - np.arange(len(tt))) / (.05 * SR))
    droog[s:s + len(y)] += y[:, None] * [1 - pan, pan]
MAAT = 4 * 60 / 72
for i in range(int(np.ceil(DUUR / MAAT))):
    bas, hoog = [(41, (57, 60, 64)), (45, (55, 60, 64)), (38, (53, 57, 60)), (43, (53, 58, 62))][i % 4]
    noot(i * MAAT, bas, .55, .45)
    for k, m in enumerate(hoog): noot(i * MAAT + (k + 1) * MAAT / 4, m, .34, .4 + .1 * k)
ir = rng.normal(size=(int(1.4 * SR), 2)) * np.exp(-np.arange(int(1.4 * SR)) / SR / .3)[:, None]
ir = sosfilt(butter(2, 2500, "low", fs=SR, output="sos"), ir, axis=0); ir /= np.sqrt((ir ** 2).sum(0))
nat = np.stack([fftconvolve(droog[:, c], ir[:, c])[:N] for c in (0, 1)], 1)
c = droog + .25 * nat
# Spraakband (1-4 kHz) 9 dB terug, sub eruit.
c -= (1 - 10 ** (-9 / 20)) * sosfiltfilt(butter(2, [1000, 4000], "band", fs=SR, output="sos"), c, axis=0)
c = sosfilt(butter(2, 60, "high", fs=SR, output="sos"), c, axis=0)

# Ducking: 6 dB omlaag zolang er stem is, snel omlaag en traag terug.
hop = SR // 100; rms = np.array([db(stem[i:i + hop]) for i in range(0, N, hop)])
actief = rms > np.percentile(rms, 95) - 25
g, env = 0.0, []
for a in np.convolve(actief, np.ones(25), "same") > 0:   # 125 ms marge rond spraak
    d = -6.0 if a else 0.0; g += (d - g) * (.15 if d < g else .03); env.append(g)
duck = np.interp(np.arange(N), np.arange(len(env)) * hop, 10 ** (np.array(env) / 20))[:, None]
fade = np.minimum(1, np.minimum(np.arange(N), N - 1 - np.arange(N)) / (.6 * SR))[:, None]
c = c * duck * fade

# B en C even luid (geintegreerd), 18 LU onder de stem.
beds = {"A": np.zeros((N, 2)), "B": naar(b, STEM_LUFS - ONDER), "C": naar(c, STEM_LUFS - ONDER)}
masker = np.repeat(actief, hop)[:N]
band = lambda x: sosfiltfilt(butter(2, [1000, 4000], "band", fs=SR, output="sos"), x, axis=0)
sleutel = dict(zip(random.SystemRandom().sample("ABC", 3), (1, 2, 3)))
rap = {"bron": BRON.name, "spraak_pct": round(100 * float(masker.mean())), "versies": {}}
for k, bed in beds.items():
    m = stem + bed; lu, pk = meet(m)
    r = {"mix_lufs": lu, "piek_dbtp": pk}
    if k != "A":
        r["bed_lufs"] = meet(bed)[0]
        r["stem_min_bed_tijdens_spraak_db"] = round(float(db(stem[masker]) - db(bed[masker])), 1)
        r["idem_1_4khz_db"] = round(float(db(band(stem)[masker]) - db(band(bed)[masker])), 1)
        if (~masker).any(): r["bed_in_pauzes_tov_spraak_db"] = round(float(db(bed[~masker]) - db(bed[masker])), 1)
    rap["versies"][k] = r
    schrijf(OUT / "_mix.wav", m)
    ff("-i", OUT / "beeld.mp4", "-i", OUT / "_mix.wav", "-c:v", "copy", "-c:a", "aac", "-b:a", "192k",
       "-movflags", "+faststart", "-map_metadata", -1, OUT / f"versie-{sleutel[k]}.mp4")
    (OUT / "_mix.wav").unlink()
(OUT / "sleutel.json").write_text(json.dumps(sleutel))
(OUT / "meting.json").write_text(json.dumps(rap, indent=1))
rms_s = np.sort(rms); rap["stem_ruisvloer_db_p2"] = round(float(np.percentile(rms, 2)), 1); rap["stem_p95_db"] = round(float(np.percentile(rms, 95)), 1)
print(json.dumps(rap, indent=1))
