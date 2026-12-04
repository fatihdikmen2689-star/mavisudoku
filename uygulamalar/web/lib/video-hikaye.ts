/**
 * Video hikâye (tarayıcıda): sunucunun ürettiği 12 poz karesi yumuşak geçişle oynatılır, üstüne konfeti düşer;
 * 4 sn'lik 1080×1920 video kaydedilir. Destekleyen tarayıcıda MP4, değilse WebM.
 */
const KARE = 12, SURE_MS = 4000, FPS = 30;

export function videoDestekleniyor(): boolean {
  return typeof window !== 'undefined' && typeof MediaRecorder !== 'undefined' && !!HTMLCanvasElement.prototype.captureStream;
}

function bicimSec(): { tur: string; uzanti: string } {
  for (const tur of ['video/mp4;codecs=avc1.42E01E', 'video/mp4', 'video/webm;codecs=vp9', 'video/webm']) {
    if (MediaRecorder.isTypeSupported(tur)) return { tur, uzanti: tur.startsWith('video/mp4') ? 'mp4' : 'webm' };
  }
  return { tur: '', uzanti: 'webm' };
}

interface Parca { x: number; y: number; hiz: number; don: number; dHiz: number; renk: string; b: number; daire: boolean; salin: number }

export async function videoUret(api: string, ilerleme: (oran: number) => void): Promise<{ dosya: File; adres: string }> {
  // 1) Kareleri al
  const kareler: ImageBitmap[] = [];
  let gelen = 0;
  const al = async (k: number) => {
    const r = await fetch(`${api}${api.includes('?') ? '&' : '?'}kare=${k}`, { cache: 'no-store' });
    if (!r.ok) throw new Error((await r.json().catch(() => ({}))).hata ?? 'Görsel hazırlanamadı.');
    kareler[k] = await createImageBitmap(await r.blob());
    ilerleme((++gelen / KARE) * 0.4);
  };
  for (let k = 0; k < KARE; k += 4) await Promise.all([k, k + 1, k + 2, k + 3].filter((x) => x < KARE).map(al));
  // 2) Tuvali kaydet
  const tuval = document.createElement('canvas');
  tuval.width = 1080; tuval.height = 1920;
  const c = tuval.getContext('2d')!;
  const { tur, uzanti } = bicimSec();
  const akis = tuval.captureStream(FPS);
  const kayit = new MediaRecorder(akis, { ...(tur ? { mimeType: tur } : {}), videoBitsPerSecond: 6_000_000 });
  const parcalar: Blob[] = [];
  kayit.ondataavailable = (e) => { if (e.data.size) parcalar.push(e.data); };
  const bitti = new Promise<void>((tamam) => { kayit.onstop = () => tamam(); });

  const renkler = ['#FFC24B', '#7FB2FF', '#F28C28', '#FF6B8B', '#6FE3A2', '#FFFFFF'];
  const konfeti: Parca[] = Array.from({ length: 90 }, (_, i) => ({
    x: Math.random() * 1080, y: -Math.random() * 1900, hiz: 3 + Math.random() * 5, don: Math.random() * 6, dHiz: (Math.random() - 0.5) * 0.25,
    renk: renkler[i % renkler.length], b: 10 + Math.random() * 14, daire: i % 3 === 0, salin: Math.random() * 6,
  }));

  kayit.start(250);
  const bas = performance.now();
  await new Promise<void>((tamam) => {
    const ciz = () => {
      const t = performance.now() - bas;
      // poz: kareler arasında yumuşak geçiş (döngü)
      const konum = ((t / SURE_MS) * KARE * 2) % KARE; // 4 sn'de iki tam sallanma
      const a = Math.floor(konum), b = (a + 1) % KARE;
      const oran = Math.max(0, (konum - a - 0.6) / 0.4); // poz çoğu zaman net, sonda kısa geçiş
      c.globalAlpha = 1; c.drawImage(kareler[a], 0, 0);
      c.globalAlpha = oran; c.drawImage(kareler[b], 0, 0);
      c.globalAlpha = 1;
      for (const p of konfeti) {
        p.y += p.hiz; p.don += p.dHiz; p.x += Math.sin((t / 400) + p.salin) * 1.2;
        if (p.y > 1940) { p.y = -30; p.x = Math.random() * 1080; }
        c.save(); c.translate(p.x, p.y); c.rotate(p.don); c.fillStyle = p.renk;
        if (p.daire) { c.beginPath(); c.arc(0, 0, p.b / 2.4, 0, Math.PI * 2); c.fill(); } else c.fillRect(-p.b / 2, -p.b / 5, p.b, p.b / 2.5);
        c.restore();
      }
      ilerleme(0.4 + Math.min(1, t / SURE_MS) * 0.6);
      if (t < SURE_MS) requestAnimationFrame(ciz); else tamam();
    };
    requestAnimationFrame(ciz);
  });
  kayit.stop();
  await bitti;
  akis.getTracks().forEach((t) => t.stop());
  kareler.forEach((k) => k.close());
  const blob = new Blob(parcalar, { type: tur.split(';')[0] || 'video/webm' });
  return { dosya: new File([blob], `mavisudoku-hikaye.${uzanti}`, { type: blob.type }), adres: URL.createObjectURL(blob) };
}
