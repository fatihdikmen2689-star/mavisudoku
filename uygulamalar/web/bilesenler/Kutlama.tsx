'use client';
/**
 * Kutlama parçaları: kısa konfeti patlaması, haftalık sıralamada yükselme satırı ve giriş sonrası hoş geldin bildirimi.
 * Hepsi "hareketi azalt" ayarına uyar: o ayar açıksa konfeti hiç çizilmez, sayılar doğrudan son haliyle görünür.
 */
import { useEffect, useMemo, useState } from 'react';

const hareketAzalt = () => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const RENKLER = ['#2F7BF5', '#7FB2FF', '#F28C28', '#FFC58F', '#5BC48A', '#FFFFFF'];

/** ~1,4 sn süren, 28 parçalık hafif konfeti; kendini kaldırır */
export function Konfeti() {
  const [goster, setGoster] = useState(false);
  useEffect(() => {
    if (hareketAzalt()) return;
    setGoster(true);
    const t = setTimeout(() => setGoster(false), 1700);
    return () => clearTimeout(t);
  }, []);
  const parcalar = useMemo(() => Array.from({ length: 28 }, (_, i) => {
    const aci = (i / 28) * Math.PI * 2 + Math.random() * 0.4;
    const hiz = 90 + Math.random() * 120;
    return {
      x: Math.cos(aci) * hiz, y: Math.sin(aci) * hiz * 0.7 - 60, d: Math.random() * 540 - 270,
      r: RENKLER[i % RENKLER.length], g: 6 + Math.random() * 5, gecikme: Math.random() * 80,
    };
  }), []);
  if (!goster) return null;
  return (
    <div className="konfeti" aria-hidden="true">
      {parcalar.map((p, i) => (
        <span key={i} style={{
          ['--x' as string]: `${p.x}px`, ['--y' as string]: `${p.y}px`, ['--d' as string]: `${p.d}deg`,
          background: p.r, width: p.g, height: p.g * 0.6, animationDelay: `${p.gecikme}ms`,
        } as React.CSSProperties} />
      ))}
    </div>
  );
}

/** Seri dönüm noktaları */
export const SERI_ESIKLERI = [3, 7, 14, 30, 50, 100, 200, 365];
export const seriDonumu = (seri: number) => SERI_ESIKLERI.includes(seri);

function haftaKimligi(): string {
  // Haftalar Türkiye saatiyle pazartesi başlar (sunucudaki genel sıralamayla aynı)
  const p = new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/Istanbul', year: 'numeric', month: '2-digit', day: '2-digit', weekday: 'short' }).formatToParts(new Date());
  const al = (t: string) => p.find((x) => x.type === t)!.value;
  const gun = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].indexOf(al('weekday'));
  const tarih = new Date(Date.UTC(+al('year'), +al('month') - 1, +al('day') - gun));
  return tarih.toISOString().slice(0, 10);
}

/** Sonuç ekranında: haftalık genel sıralamadaki yerin ve bu çözümle kaç sıra yükseldiğin */
export function HaftalikSira() {
  const [d, setD] = useState<{ onceki: number | null; yeni: number } | null>(null);
  const [gosterilen, setGosterilen] = useState<number | null>(null);
  useEffect(() => {
    let iptal = false;
    (async () => {
      try {
        const r = await fetch('/api/siralama?donem=hafta', { cache: 'no-store' });
        if (!r.ok) return;
        const { liste } = await r.json() as { liste: { sira: number; benim: boolean }[] };
        const ben = liste.find((x) => x.benim);
        if (!ben || iptal) return;
        const hafta = haftaKimligi();
        let onceki: number | null = null;
        try {
          const k = JSON.parse(localStorage.getItem('ms:hafta-sira') ?? 'null') as { hafta: string; sira: number } | null;
          if (k?.hafta === hafta) onceki = k.sira;
          localStorage.setItem('ms:hafta-sira', JSON.stringify({ hafta, sira: ben.sira }));
        } catch { /* depolama kapalı */ }
        setD({ onceki, yeni: ben.sira });
      } catch { /* sessiz */ }
    })();
    return () => { iptal = true; };
  }, []);
  // Yükseldiysen eski sıradan yenisine doğru say
  useEffect(() => {
    if (!d) return;
    if (d.onceki === null || d.onceki <= d.yeni || hareketAzalt()) { setGosterilen(d.yeni); return; }
    const bas = performance.now(), sure = 900;
    let id = 0;
    const adim = (t: number) => {
      const x = Math.min(1, (t - bas) / sure), e = 1 - (1 - x) ** 3;
      setGosterilen(Math.round(d.onceki! + (d.yeni - d.onceki!) * e));
      if (x < 1) id = requestAnimationFrame(adim);
    };
    id = requestAnimationFrame(adim);
    return () => cancelAnimationFrame(id);
  }, [d]);
  if (!d || gosterilen === null) return null;
  const fark = d.onceki !== null ? d.onceki - d.yeni : 0;
  return (
    <a href="/siralama?donem=hafta" className={`haftalik${fark > 0 ? ' yukseldi' : ''}`}>
      <span>Haftalık genel sıralama</span>
      <strong>
        {fark > 0 && <><s>{d.onceki}.</s> → </>}{gosterilen}.
        {fark > 0 && <em aria-label={`${fark} sıra yükseldin`}>▲ {fark}</em>}
      </strong>
    </a>
  );
}

/** Giriş ya da kayıttan sonra ana sayfada bir kez görünen hoş geldin bildirimi */
export function HosGeldin({ ad, seri }: { ad: string; seri: number }) {
  const [bilgi, setBilgi] = useState<{ tip: 'giris' | 'kayit'; aktarilan: number } | null>(null);
  useEffect(() => {
    try {
      const h = sessionStorage.getItem('ms:hosgeldin');
      if (!h) return;
      sessionStorage.removeItem('ms:hosgeldin');
      setBilgi(JSON.parse(h));
    } catch { /* yok say */ }
  }, []);
  useEffect(() => {
    if (!bilgi) return;
    const t = setTimeout(() => setBilgi(null), 5500);
    return () => clearTimeout(t);
  }, [bilgi]);
  if (!bilgi) return null;
  const alt = [
    bilgi.aktarilan > 0 ? `Misafirken çözdüğün ${bilgi.aktarilan} bulmaca hesabına aktarıldı.` : '',
    seri > 0 ? `${seri} günlük serin seni bekliyor.` : bilgi.tip === 'kayit' ? 'İlk bulmacanı çöz, serini başlat.' : '',
  ].filter(Boolean).join(' ');
  return (
    <div className="hosgeldin" role="status" aria-live="polite">
      <span className="el" aria-hidden="true">👋</span>
      <div>
        <strong>{bilgi.tip === 'kayit' ? `Aramıza hoş geldin, ${ad}!` : `Tekrar hoş geldin, ${ad}!`}</strong>
        {alt && <span>{alt}</span>}
      </div>
      <button type="button" aria-label="Kapat" onClick={() => setBilgi(null)}>×</button>
    </div>
  );
}

/** Giriş/kayıt formları yönlendirmeden önce çağırır */
export function hosGeldinIsaretle(tip: 'giris' | 'kayit', aktarilan: number): void {
  try { sessionStorage.setItem('ms:hosgeldin', JSON.stringify({ tip, aktarilan })); } catch { /* yok say */ }
}
