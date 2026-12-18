/** Odada kısa sesler ve titreşim (tarayıcıda üretilir, dosya yok). Ayar bu cihazda saklanır. */
let ctx: AudioContext | null = null;
const ANAHTAR = 'ms_ses';

export const sesAcik = (): boolean => { try { return localStorage.getItem(ANAHTAR) !== '0'; } catch { return true; } };
export const sesAyarla = (acik: boolean) => { try { localStorage.setItem(ANAHTAR, acik ? '1' : '0'); } catch { /* yok */ } };

/** Kısa bir bip: frekans (Hz), süre (sn) */
export function bip(frekans = 660, sure = 0.12, ses = 0.18) {
  if (typeof window === 'undefined' || !sesAcik()) return;
  try {
    ctx ??= new (window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext)();
    if (ctx.state === 'suspended') void ctx.resume();
    const o = ctx.createOscillator(), g = ctx.createGain(), t = ctx.currentTime;
    o.type = 'sine'; o.frequency.value = frekans;
    g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(ses, t + 0.01); g.gain.exponentialRampToValueAtTime(0.0001, t + sure);
    o.connect(g).connect(ctx.destination); o.start(t); o.stop(t + sure + 0.02);
  } catch { /* ses desteklenmiyor */ }
}

export function titret(desen: number | number[]) {
  if (!sesAcik()) return;
  try { navigator.vibrate?.(desen); } catch { /* yok */ }
}

/** Kurucuya "odaya biri geldi" sesi: belirgin, iki notalı */
export function gelisSesi() {
  bip(784, 0.16, 0.28);
  setTimeout(() => bip(1175, 0.26, 0.28), 170);
  titret([90, 60, 90]);
}
