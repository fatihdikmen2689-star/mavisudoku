/**
 * İsteğe bağlı ses ve titreşim (varsayılan kapalı). Ses dosyası yok: Web Audio ile birkaç kısa,
 * yumuşak ton üretilir. Titreşim yalnızca destekleyen telefonlarda.
 */
const ANAHTAR = 'ms:ses';
let ctx: AudioContext | null = null;

export function sesAcikMi(): boolean {
  try { return localStorage.getItem(ANAHTAR) === '1'; } catch { return false; }
}
export function sesAyarla(acik: boolean): void {
  try { localStorage.setItem(ANAHTAR, acik ? '1' : '0'); } catch { /* yok say */ }
  if (acik) baglam(); // kullanıcı dokunuşu içinde açılınca tarayıcı sese izin verir
}
function baglam(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  const A = window.AudioContext ?? (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!A) return null;
  ctx ??= new A();
  if (ctx.state === 'suspended') void ctx.resume();
  return ctx;
}
/** Tek nota: frekans, başlama gecikmesi (sn), süre (sn), ses düzeyi, dalga türü */
function nota(f: number, bas: number, sure: number, duzey = 0.08, tur: OscillatorType = 'sine') {
  const c = baglam(); if (!c) return;
  const t = c.currentTime + bas, o = c.createOscillator(), g = c.createGain();
  o.type = tur; o.frequency.setValueAtTime(f, t);
  g.gain.setValueAtTime(0.0001, t);
  g.gain.exponentialRampToValueAtTime(duzey, t + 0.012);
  g.gain.exponentialRampToValueAtTime(0.0001, t + sure);
  o.connect(g).connect(c.destination);
  o.start(t); o.stop(t + sure + 0.02);
}
function titret(desen: number | number[]) {
  try { navigator.vibrate?.(desen); } catch { /* yok say */ }
}

export type SesTuru = 'not' | 'dogru' | 'yanlis' | 'birim' | 'bitti';
export function sesCal(tur: SesTuru): void {
  if (!sesAcikMi()) return;
  switch (tur) {
    case 'not': nota(1320, 0, 0.05, 0.03); break;
    case 'dogru': nota(880, 0, 0.09, 0.06); titret(8); break;
    case 'yanlis': nota(196, 0, 0.16, 0.06, 'triangle'); nota(165, 0.07, 0.18, 0.05, 'triangle'); titret([25, 40, 25]); break;
    case 'birim': [660, 880, 1100].forEach((f, i) => nota(f, i * 0.07, 0.16, 0.06)); titret(15); break;
    case 'bitti': [523, 659, 784, 1047, 1319].forEach((f, i) => nota(f, i * 0.09, 0.32, 0.07)); titret([20, 50, 20, 50, 60]); break;
  }
}
