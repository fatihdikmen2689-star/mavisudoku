import sys, json, numpy as np
from scipy.io import wavfile
from scipy.signal import butter, lfilter
SR = 44100
def bos(s): return np.zeros(int(SR * s))
def zarf(n, a=0.005, r=0.2):
    t = np.arange(n) / SR; e = np.minimum(1, t / max(a, 1e-4)) * np.exp(-t / r); return e
def ton(f, s, r=0.25, dalga='sin', a=0.004):
    n = int(SR * s); t = np.arange(n) / SR
    if dalga == 'sin': x = np.sin(2 * np.pi * f * t)
    elif dalga == 'tri': x = 2 * np.abs(2 * ((f * t) % 1) - 1) - 1
    else: x = np.sign(np.sin(2 * np.pi * f * t)) * 0.5
    return x * zarf(n, a, r)
def bp(x, lo, hi): b, a = butter(2, [lo / (SR / 2), hi / (SR / 2)], 'band'); return lfilter(b, a, x)
def lp(x, f): b, a = butter(2, f / (SR / 2)); return lfilter(b, a, x)
def ekle(buf, x, t, kaz=1.0):
    i = int(t * SR); j = min(len(buf), i + len(x)); 
    if i < len(buf): buf[i:j] += x[:j - i] * kaz
nota = lambda m: 440 * 2 ** ((m - 69) / 12)
def muzik(sure, bpm=118):
    buf = bos(sure); vur = 60 / bpm
    akor = [[60, 64, 67], [55, 59, 62], [57, 60, 64], [53, 57, 60]]  # C G Am F
    rng = np.random.default_rng(3)
    n_vur = int(sure / vur)
    for v in range(n_vur):
        t = v * vur; olcu = v // 4; ak = akor[olcu % 4]
        # davul
        n = int(SR * 0.25); tt = np.arange(n) / SR
        kick = np.sin(2 * np.pi * (120 * np.exp(-tt * 18) + 45) * tt) * np.exp(-tt * 9)
        if v % 1 == 0: ekle(buf, kick, t, 0.55)
        if v % 2 == 1: ekle(buf, bp(rng.standard_normal(int(SR * .18)), 1500, 6000) * zarf(int(SR * .18), .001, .06), t, 0.22)  # snare/clap
        for y in (0, 0.5): ekle(buf, bp(rng.standard_normal(int(SR * .05)), 7000, 15000) * zarf(int(SR * .05), .001, .015), t + y * vur, 0.10)
        # bas
        ekle(buf, lp(ton(nota(ak[0] - 24), vur * 0.9, 0.3, 'tri'), 900), t, 0.35)
        # arpej (16'lık)
        for k in range(4):
            m = ak[(v * 4 + k) % 3] + 12
            ekle(buf, ton(nota(m), 0.22, 0.09, 'tri'), t + k * vur / 4, 0.07)
    # yumuşak pad
    for o in range(int(sure / (vur * 4)) + 1):
        ak = akor[o % 4]
        for m in ak:
            n = int(SR * vur * 4); tt = np.arange(n) / SR
            ekle(buf, np.sin(2 * np.pi * nota(m) * tt) * np.minimum(1, tt / .3) * np.exp(-tt / 3), o * vur * 4, 0.035)
    return buf
def efekt(tur):
    if tur == 'pop':
        n = int(SR * .12); tt = np.arange(n) / SR
        return np.sin(2 * np.pi * (900 - 2500 * tt) * tt) * np.exp(-tt * 40) * 0.6
    if tur == 'tik': return bp(np.random.default_rng(1).standard_normal(int(SR * .03)), 2000, 8000) * zarf(int(SR * .03), .001, .008) * 0.8
    if tur == 'whoosh':
        n = int(SR * .45); x = np.random.default_rng(2).standard_normal(n); e = np.sin(np.pi * np.arange(n) / n) ** 2
        return bp(x, 400, 5000) * e * 0.35
    if tur == 'ding': return sum(ton(nota(m), 1.2, 0.5) * g for m, g in [(88, .5), (95, .25), (100, .12)])
    if tur == 'yukari': return np.concatenate([ton(nota(m), .07, .06, 'tri') for m in [72, 76, 79, 84, 88]]) * 0.5
    if tur == 'bip': return ton(880, .18, .12) * 0.5
    if tur == 'bipUzun': return ton(1320, .5, .3) * 0.6
    if tur == 'final': return sum(ton(nota(m), 1.6, .7, 'tri') * .18 for m in [72, 76, 79, 84]) + np.pad(ton(nota(96), 1.4, .6) * .3, (0, int(SR*1.6)-int(SR*1.4)))
    return bos(.01)
olaylar = json.load(open(sys.argv[1])); sure = float(sys.argv[2]); cikti = sys.argv[3]
buf = muzik(sure) * 0.8
for t, tur in olaylar: ekle(buf, efekt(tur), t, 0.9)
if len(sys.argv) > 4:
    _, ses = wavfile.read(sys.argv[4]); ses = ses.astype(np.float64) / 32768
    ses = np.pad(ses, (0, max(0, len(buf) - len(ses))))[:len(buf)]
    zarfS = np.convolve(np.abs(ses), np.ones(int(SR * .25)) / int(SR * .25), 'same')
    kis = np.clip(zarfS / 0.02, 0, 1)
    buf = buf * (1 - 0.68 * kis) / np.max(np.abs(buf)) * 0.45 + ses / max(1e-6, np.max(np.abs(ses))) * 0.95
n = len(buf); f = int(SR * 0.9); buf[-f:] *= np.linspace(1, 0, f); buf[:int(SR*.05)] *= np.linspace(0, 1, int(SR*.05))
buf = buf / np.max(np.abs(buf)) * 0.89
st = np.stack([buf, np.roll(buf, 220) * 0.96], 1)
wavfile.write(cikti, SR, (st * 32767).astype(np.int16))
