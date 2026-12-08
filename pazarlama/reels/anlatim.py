# Seslendirmeyi cümlelere böl, sahne zamanlarına yerleştir, ağız açıklığını kare kare hesapla
import json, subprocess, numpy as np
from scipy.io import wavfile
SR, FPS, SURE = 44100, 30, 20.0
PLAN = {  # (kaynak başlangıç, kaynak bitiş, videodaki başlangıç)
  1: [(0, 3.37, 0.3), (4.93, 9.76, 3.6), (11.36, 14.45, 10.1), (16.13, 18.65, 13.7), (20.23, 23.22, 17.0)],
  2: [(0, 2.23, 0.3), (3.81, 7.06, 3.3), (8.70, 12.07, 10.2), (13.65, 14.88, 15.45), (16.43, 18.90, 17.15)],
  3: [(0, 2.25, 0.3), (3.82, 9.66, 3.6), (11.21, 13.54, 11.1), (15.09, 16.91, 14.5), (18.50, 20.71, 17.1)],
}
for n, plan in PLAN.items():
    subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-i', f'kare-ses-{n}.mp3', '-ac', '1', '-ar', str(SR), f'kare-ses-{n}.wav'], check=True)
    _, x = wavfile.read(f'kare-ses-{n}.wav'); x = x.astype(np.float32) / 32768
    iz = np.zeros(int(SR * SURE), np.float32)
    for a, b, t in plan:
        p = x[int(a * SR):int(b * SR) + int(0.12 * SR)].copy()
        f = int(0.01 * SR); p[:f] *= np.linspace(0, 1, f); p[-f * 4:] *= np.linspace(1, 0, f * 4)
        i = int(t * SR); j = min(len(iz), i + len(p)); iz[i:j] += p[:j - i]
    wavfile.write(f'reel{n}-anlatim.wav', SR, (np.clip(iz, -1, 1) * 32767).astype(np.int16))
    # ağız: kare başına RMS, yumuşatılmış ve 0..1'e ölçeklenmiş
    h = SR // FPS; k = len(iz) // h
    rms = np.sqrt(np.mean(iz[:k * h].reshape(k, h) ** 2, axis=1))
    ust = np.percentile(rms[rms > 0.01], 90) if (rms > 0.01).any() else 1
    a = np.clip(rms / ust, 0, 1); a[a < 0.12] = 0
    a = np.convolve(a, [0.25, 0.5, 0.25], 'same')
    open(f'reel{n}-agiz.js', 'w').write('window.AGIZ=' + json.dumps([round(float(v), 2) for v in a]) + ';')
    print(n, 'konuşma karesi', int((a > 0.1).sum()), '/', k)
