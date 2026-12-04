"""Geluid voor Lux Vitis: geen stem, een speelse score in G (harp, pizzicato, glockenspiel, cello's), stiller bij de
prijs, met foley op elke beweging uit events.json. Opbouw afgeleid van ../lemo-kerstfles/mix.py.

usage (library root): LIB=$PWD .venv/bin/python <project>/mix.py   -> schrijft out/mix-full.wav
mux.sh normaliseert daarna naar -14 LUFS.
"""
import json, os, sys
import numpy as np, soundfile as sf
LIB = os.environ['LIB']
sys.path.insert(0, LIB)
from core.audio import sampler as S
from core.audio.sfx import SR, bp, lp, hp, add, compress, limit, click, whoosh, thump

HERE = os.path.dirname(os.path.abspath(__file__))
D = json.load(open(os.path.join(HERE, 'events.json')))
FULL = float(D['dur']); EV = D['ev']
N = int(FULL * SR) + SR
rng = np.random.default_rng(17)
BEAT = 60 / 112; BAR = 4 * BEAT
evs = lambda k: [e for e in EV if e['type'] == k]

fx = np.zeros((N, 2)); music = np.zeros((N, 2))
CARD = evs('card')[0]['t']; COUNT = evs('count')[0]['t']; PRICE = COUNT - .2

# ---------------- score ----------------
CH = {'G': [43, 50, 55, 59, 62], 'C': [36, 48, 52, 55, 60], 'D': [38, 50, 54, 57, 62], 'Em': [40, 47, 52, 55, 59], 'Am': [45, 52, 57, 60, 64]}
PROG = ['G', 'C', 'D', 'G', 'Em', 'C', 'D', 'D', 'G', 'C', 'Am', 'D', 'Em', 'C', 'D', 'G', 'G']
ev = [(0.0, 'cellos', 'G2', 3.0, .3, 0, .26), (0.05, 'glockenspiel', 'D6', 1.4, .3, .3, .3)]
for b, ch in enumerate(PROG):
    t0 = b * BAR; c = CH[ch]
    if t0 > FULL - .5: break
    quiet = PRICE <= t0 < CARD
    if quiet:   # prijs: alleen een gestreken akkoord, de vraag hangt
        ev.append((t0, 'vibraphone_bowed', c[3] + 12, BAR, .24, -.1, .2)); ev.append((t0, 'cellos', c[0], BAR, .26, 0, .24)); continue
    for q in range(8):   # pizzicato-loopje: de mars van de druiven
        ev.append((t0 + q * BEAT / 2, 'contrabass_pizz', c[[0, 2, 1, 2, 0, 3, 1, 2][q]] + (12 if q % 4 == 3 else 0), .35, .38 if q % 4 == 0 else .28, -.1, .45))
    for i, k in enumerate([2, 3, 4, 3]): ev.append((t0 + i * BEAT, 'harp', c[k] + 12, 1.0, .24, -.25 + .12 * i, .34))
    if t0 >= 1.5: ev.append((t0, 'frame_drum', 'large_muted', None, .26, 0, .36))
    ev.append((t0, 'cellos', c[0] + 12, BAR, .2, .1, .2))
    if b % 2 == 0: ev.append((t0 + BEAT * 2, 'glockenspiel', c[4] + 24, 1.2, .22, .3, .24))
for i, p in enumerate([43, 55, 62, 67, 71, 74, 79]): ev.append((CARD + i * .03, 'harp', p, 3.0, .46, -.3 + i * .1, .5))
ev += [(CARD, 'vibraphone_bowed', 'G5', FULL - CARD, .22, -.2, .16), (CARD, 'cellos', 'G2', FULL - CARD, .28, 0, .22)]
for e in evs('pop') + evs('chip'): ev.append((e['t'], 'glockenspiel', [79, 83, 86][int(e['t'] * 10) % 3], 1.3, .3, .1, .3))
for e in evs('stamp'): ev += [(e['t'], 'cellos', 'G1', 1.2, .4, 0, .3), (e['t'], 'hand_chimes', 'C#6', 1.4, .32, .2, .3)]
for e in evs('open'): ev += [(e['t'] + j * .08, 'hand_chimes', p, 2.0, .32, -.3 + .15 * j, .32) for j, p in enumerate(['G5', 'B5', 'D6', 'G6'])]
S.seed(23)
sc = S.render(ev, dur=FULL + 1, master=False)[:N]
sc = np.stack([hp(sc[:, c], 32, 2) for c in range(2)], 1)
sc = S.room(sc, size=.5, mix=.22)
music += sc

# ---------------- foley aan het beeld ----------------
for e in EV:
    k, t, i = e['type'], e['t'], e.get('i', 0)
    if k == 'word':
        for d in (0, .06): add(fx, hp(click(pitch=1.0, v=1.0), 1500) * .05, t + d, 1, .1)
    elif k == 'strike':                                   # pen door "Brunello"
        n = int(.45 * SR); x = np.arange(n) / SR
        add(fx, bp(rng.standard_normal(n), 2500, 7000, 2) * np.minimum(1, x / .03) * np.exp(-x / .25) * .05, t, 1, 0)
    elif k == 'cut': add(fx, lp(whoosh(.6, 1.0), 2400) * .05, t - .15, 1, 0)
    elif k == 'step': add(fx, hp(click(pitch=1.3 + .15 * i, v=1.0), 1800) * .045, t, 1, [-.2, 0, .2][i % 3])
    elif k == 'march':
        for j in range(10): add(fx, hp(click(pitch=1.1 + .1 * (j % 2), v=1.0), 1500) * .03, t + j * .17, 1, [-.2, .2][j % 2])
    elif k == 'door': add(fx, lp(thump(.8, 70), 1200) * .12, t + .3, 1, 0)
    elif k == 'stamp': add(fx, thump(1.0, 52) * .18, t + .2, 1, 0)
    elif k == 'boing':
        n = int(.6 * SR); x = np.arange(n) / SR; f = 220 + 160 * np.exp(-x / .12)
        add(fx, np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-x / .2) * .05, t, 1, .15)
    elif k == 'pan': add(fx, bp(whoosh(1.2, 1.0), 300, 3000, 2) * .06, t, 1, -.2)
    elif k == 'open': add(fx, lp(whoosh(.9, 1.0), 1800) * .06, t, 1, .2)
    elif k == 'rise': add(fx, lp(thump(.6, 80), 1500) * .07, t, 1, 0)
    elif k == 'count':
        for j in range(8): add(fx, hp(click(pitch=1.0 + .08 * j, v=1.0), 1500) * .04, t + (1 - (1 - j / 7) ** .3) * 1.0, 1, 0)
    elif k == 'pop': add(fx, hp(click(pitch=1.8, v=1.0), 2000) * .05, t, 1, 0)
    elif k == 'chip': add(fx, hp(click(pitch=1.6, v=1.0), 1800) * .06, t, 1, 0)
    elif k == 'card': add(fx, thump(.9, 46) * .14, t, 1, 0)

mr = np.sqrt((music ** 2).mean()); music *= .16 / mr
fr = np.sqrt((fx ** 2).mean()); fx *= min(1.0, (.16 * 10 ** (-7 / 20)) / max(fr, 1e-9))
mix = music + fx
out = mix[:int(FULL * SR)].copy()
nf = int(1.1 * SR); out[-nf:] *= np.linspace(1, 0, nf)[:, None] ** 1.5
out = np.stack([compress(out[:, 0], thr=.35, ratio=2.0), compress(out[:, 1], thr=.35, ratio=2.0)], 1)
out = np.stack([limit(out[:, 0]), limit(out[:, 1])], 1)
os.makedirs(os.path.join(HERE, 'out'), exist_ok=True)
sf.write(os.path.join(HERE, 'out', os.environ.get('MIX_OUT', 'mix-full.wav')), out.astype(np.float32), SR)
print('mix ok', round(FULL, 2), 's ·', ', '.join(sorted({e[1] for e in ev})))
