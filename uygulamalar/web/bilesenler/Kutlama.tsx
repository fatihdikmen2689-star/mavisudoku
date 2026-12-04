'use client';
/**
 * Kutlama parçaları: kısa konfeti patlaması, sonuç ekranındaki sıralama tablosu ve giriş sonrası hoş geldin bildirimi.
 * Hepsi "hareketi azalt" ayarına uyar: o ayar açıksa konfeti hiç çizilmez, sayılar doğrudan son haliyle görünür.
 */
import { useEffect, useMemo, useRef, useState } from 'react';
import { Maskot, type MaskotHali } from './Maskot.tsx';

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

/** Bir sayıyı başlangıçtan hedefe ~0,9 sn'de taşır (hareketi azalt açıksa doğrudan hedef) */
function useGecis(baslangic: number | null, hedef: number | null, gecikme = 0): number | null {
  const [d, setD] = useState<number | null>(null);
  useEffect(() => {
    if (hedef === null) return;
    if (baslangic === null || baslangic === hedef || hareketAzalt()) { setD(hedef); return; }
    setD(baslangic);
    let id = 0;
    const t = setTimeout(() => {
      const bas = performance.now();
      const adim = (z: number) => {
        const x = Math.min(1, (z - bas) / 900), e = 1 - (1 - x) ** 3;
        setD(Math.round(baslangic + (hedef - baslangic) * e));
        if (x < 1) id = requestAnimationFrame(adim);
      };
      id = requestAnimationFrame(adim);
    }, gecikme);
    return () => { clearTimeout(t); cancelAnimationFrame(id); };
  }, [baslangic, hedef, gecikme]);
  return d;
}

type Donem = 'gun' | 'hafta' | 'tum';
interface DonemSatiri { donem: Donem; ad: string; puan: number; oncekiPuan: number; sira: number; oncekiSira: number | null; yeni: boolean }
const DONEMLER: [Donem, string][] = [['gun', 'Bugün'], ['hafta', 'Bu hafta'], ['tum', 'Tüm zamanlar']];
const LISTE_SINIRI = 100;

/**
 * Sonuç ekranındaki sıralama tablosu: bu bulmaca, bugün, bu hafta ve tüm zamanlar.
 * Önceki sıra, bu çözümden önceki puanınla listedeki diğer oyuncular karşılaştırılarak bulunur.
 */
export function SiralamaTablosu({ kazanilan, bulmacaSira, bulmacaToplam, bulmacaId }: { kazanilan: number; bulmacaSira: number | null; bulmacaToplam: number; bulmacaId: number }) {
  const [satirlar, setSatirlar] = useState<DonemSatiri[] | null>(null);
  useEffect(() => {
    let iptal = false;
    (async () => {
      const sonuc = await Promise.all(DONEMLER.map(async ([donem, ad]): Promise<DonemSatiri | null> => {
        try {
          const r = await fetch(`/api/siralama?donem=${donem}`, { cache: 'no-store' });
          if (!r.ok) return null;
          const { liste } = await r.json() as { liste: { sira: number; puan: number; benim: boolean }[] };
          const ben = liste.find((x) => x.benim);
          if (!ben) return null;
          const oncekiPuan = Math.max(0, ben.puan - kazanilan);
          const yeni = oncekiPuan === 0;
          const digerleri = liste.filter((x) => !x.benim);
          const ustte = digerleri.filter((x) => x.puan > oncekiPuan).length;
          // Liste kesikse ve önceki yer listenin dışındaysa önceki sırayı bilemeyiz
          const oncekiSira = yeni || (digerleri.length >= LISTE_SINIRI && ustte >= LISTE_SINIRI) ? null : ustte + 1;
          return { donem, ad, puan: ben.puan, oncekiPuan, sira: ben.sira, oncekiSira, yeni };
        } catch { return null; }
      }));
      if (!iptal) setSatirlar(sonuc.filter((x): x is DonemSatiri => !!x));
    })();
    return () => { iptal = true; };
  }, [kazanilan]);
  return (
    <div className="siralama-tablo" aria-label="Sıralamalardaki yerin">
      {bulmacaSira !== null && (
        <a className="st-satir" href={`/bulmaca/${bulmacaId}`} style={{ ['--s' as string]: 0 } as React.CSSProperties}>
          <span className="st-ad">Bu bulmaca</span>
          <span className="st-puan">{bulmacaToplam} kişi çözdü</span>
          <strong className="st-sira">{bulmacaSira}.</strong>
        </a>
      )}
      {satirlar === null && <div className="st-satir st-bos" aria-hidden="true" />}
      {satirlar?.map((s, i) => <DonemSatir key={s.donem} s={s} sira={i + 1} />)}
    </div>
  );
}

function DonemSatir({ s, sira }: { s: DonemSatiri; sira: number }) {
  const gecikme = 250 + sira * 160;
  const puan = useGecis(s.oncekiPuan, s.puan, gecikme);
  const yer = useGecis(s.oncekiSira, s.sira, gecikme);
  const fark = s.oncekiSira !== null ? s.oncekiSira - s.sira : 0;
  return (
    <a className={`st-satir${fark > 0 || s.yeni ? ' yukseldi' : ''}`} href={`/siralama?donem=${s.donem}`} style={{ ['--s' as string]: sira } as React.CSSProperties}>
      <span className="st-ad">{s.ad}</span>
      <span className="st-puan"><em className="st-artis">+{s.puan - s.oncekiPuan}</em>{(puan ?? s.puan).toLocaleString('tr-TR')} puan</span>
      <strong className="st-sira">
        {(yer ?? s.sira).toLocaleString('tr-TR')}.
        {fark > 0 && <em className="st-yukselis" aria-label={`${fark} sıra yükseldin`}><svg viewBox="0 0 10 8" aria-hidden="true"><path d="M5 0l5 8H0z" /></svg>{fark}</em>}
        {s.yeni && <em className="st-yukselis" aria-label="Bu dönemde ilk çözümün">yeni</em>}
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
      <Maskot hal="selam" boyut={52} />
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

const KARE_SESSIZ = 'ms:kare-sessiz';
const ESIKLER: { yuzde: number; hal: MaskotHali; sozler: string[] }[] = [
  { yuzde: 25, hal: 'selam', sozler: ['Güzel başlangıç!', 'Isındın bile!', 'Çeyreği bitti, devam!'] },
  { yuzde: 50, hal: 'kutlama', sozler: ['Yarısı tamam!', 'Yarı yoldasın, harikasın!', 'Tam ortadasın, böyle devam!'] },
  { yuzde: 75, hal: 'mutlu', sozler: ['Son düzlük!', 'Az kaldı, odaklan!', 'Bitişe çok yakınsın!'] },
];

/**
 * Bulmacanın %25, %50 ve %75'i doğru dolunca Kare köşeden çıkıp kısa bir söz söyler ve ~3 sn'de gider.
 * Her eşik bulmaca başına bir kez; yarım kalan bulmaca açılınca geçilmiş eşikler sessizce sayılır.
 * Oyunu engellemez (tıklamalar geçer), "Sustur" ile kalıcı kapanır.
 */
export function KareTezahurat({ oyunId, dogru, toplam, durdu }: { oyunId: number; dogru: number; toplam: number; durdu: boolean }) {
  const gecilen = useRef<{ oyunId: number; esikler: Set<number> } | null>(null);
  const [goster, setGoster] = useState<{ hal: MaskotHali; soz: string; anahtar: number } | null>(null);
  const [sessiz, setSessiz] = useState(true);
  useEffect(() => { try { setSessiz(localStorage.getItem(KARE_SESSIZ) === '1'); } catch { setSessiz(false); } }, []);

  useEffect(() => {
    if (!toplam) return;
    const yuzde = (dogru / toplam) * 100;
    if (gecilen.current?.oyunId !== oyunId) {
      // Bu bulmacayı ilk görüşümüz: zaten geçilmiş eşikleri kutlamadan işaretle
      gecilen.current = { oyunId, esikler: new Set(ESIKLER.filter((e) => yuzde >= e.yuzde).map((e) => e.yuzde)) };
      return;
    }
    const yeni = ESIKLER.filter((e) => yuzde >= e.yuzde && !gecilen.current!.esikler.has(e.yuzde)).pop();
    if (!yeni) return;
    ESIKLER.forEach((e) => { if (yuzde >= e.yuzde) gecilen.current!.esikler.add(e.yuzde); });
    if (sessiz || durdu || yuzde >= 100) return;
    setGoster({ hal: yeni.hal, soz: yeni.sozler[Math.floor(Math.random() * yeni.sozler.length)], anahtar: Date.now() });
  }, [dogru, toplam, oyunId, sessiz, durdu]);

  useEffect(() => {
    if (!goster) return;
    const t = setTimeout(() => setGoster(null), 3400);
    return () => clearTimeout(t);
  }, [goster]);

  if (!goster) return null;
  return (
    <div key={goster.anahtar} className={`kare-tezahurat kt-${goster.hal}`} role="status" aria-live="polite">
      <Maskot hal={goster.hal} boyut={78} />
      <div className="kt-balon">
        <strong>{goster.soz}</strong>
        <button type="button" onClick={() => { setGoster(null); setSessiz(true); try { localStorage.setItem(KARE_SESSIZ, '1'); } catch { /* yok say */ } }}>Sustur</button>
      </div>
    </div>
  );
}
