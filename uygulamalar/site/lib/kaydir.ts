/**
 * Yalnızca görünüş: oyun türü ya da seviye seçilince (ve "Sıradaki" ile yeni bulmaca açılınca)
 * yeni sayfada tahtaya kaydırır. Seçim anında bir işaret bırakılır, oyun açılınca okunup silinir.
 */
const ANAHTAR = 'ms:tahtaya-kaydir';

export function kaydirIsaretle() {
  try { sessionStorage.setItem(ANAHTAR, String(Date.now())); } catch { /* gizli sekme */ }
}

export function isaretliyseKaydir(oge: HTMLElement | null) {
  let t = 0;
  try { t = Number(sessionStorage.getItem(ANAHTAR) ?? 0); sessionStorage.removeItem(ANAHTAR); } catch { return; }
  if (!oge || !t || Date.now() - t > 15000) return;
  const git = () => {
    const ust = parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--ust-yukseklik')) || 52;
    const k = oge.getBoundingClientRect();
    // Tahta ve tuşlar zaten ekrandaysa kımıldama
    if (k.top >= ust && k.bottom <= window.innerHeight) return;
    const azalt = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({ top: Math.max(0, window.scrollY + k.top - ust - 8), behavior: azalt ? 'auto' : 'smooth' });
  };
  // Sayfa geçişindeki "en üste kaydır"dan sonra çalışsın
  requestAnimationFrame(() => setTimeout(git, 80));
}
