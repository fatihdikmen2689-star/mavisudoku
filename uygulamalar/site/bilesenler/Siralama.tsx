'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import { sureMetni } from '../lib/tarih.ts';
import { arayuz } from '../lib/dil/arayuz.ts';
import { DIL, type Dil } from '../lib/dil/ayar.ts';

interface Satir { sira: number; rumuz: string; puan: number; sure?: number; cozulen?: number; ben: boolean }
type Tur = 'gun' | 'hafta' | 'tum';

/** Sıralama tablosu (sunucudan canlı) */
export function SiralamaTablosu({ tur: ilk = 'gun', limit = 10, sekmeli = false, koyu = false, dil = 'tr', gun }: { tur?: Tur; limit?: number; sekmeli?: boolean; koyu?: boolean; dil?: Dil; /** Günlük sıralamanın günü (dilin saat dilimine göre); yoksa Türkiye günü */ gun?: string }) {
  const [tur, setTur] = useState<Tur>(ilk);
  const m = arayuz(dil).siralama;
  const AD = m.donem;
  const yerel = DIL[dil].yerel;
  const [v, setV] = useState<{ satirlar: Satir[]; ben: Satir | null; toplam: number } | null>(null);
  useEffect(() => {
    let iptal = false;
    setV(null);
    fetch(`/api/siralama?tur=${tur}&limit=${limit}${gun && tur === 'gun' ? `&gun=${gun}` : ''}`, { cache: 'no-store' }).then((x) => x.json()).then((x) => { if (!iptal) setV(x); }).catch(() => { if (!iptal) setV({ satirlar: [], ben: null, toplam: 0 }); });
    return () => { iptal = true; };
  }, [tur, limit, gun]);
  const soluk = koyu ? '#A1A1A6' : 'var(--ikincil)';
  const satir = (s: Satir) => (
    <li key={`${s.sira}-${s.rumuz}`} style={{ display: 'grid', gridTemplateColumns: '36px 1fr auto auto', gap: 12, alignItems: 'center', padding: '11px 10px', borderRadius: 10, background: s.ben ? (koyu ? '#1C2A44' : 'var(--mavi-acik)') : 'transparent', fontSize: 15 }}>
      <span className="sayi" style={{ color: soluk }}>{s.sira}</span>
      <span style={{ fontWeight: s.ben ? 600 : 400, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{s.rumuz}{s.ben ? m.sen : ''}</span>
      <span className="sayi" style={{ color: soluk, fontSize: 14 }}>{s.sure != null ? sureMetni(s.sure) : s.cozulen != null ? m.bulmaca(s.cozulen) : ''}</span>
      <span className="sayi" style={{ fontWeight: 600, minWidth: 48, textAlign: 'right' }}>{s.puan.toLocaleString(yerel)}</span>
    </li>
  );
  return (
    <div>
      {sekmeli && (
        <nav className="seviye-sekme" aria-label={m.donemEtiket} style={{ marginBottom: 16 }}>
          {(Object.keys(AD) as Tur[]).map((t) => <a key={t} href={`#${t}`} aria-current={t === tur ? 'page' : undefined} onClick={(e) => { e.preventDefault(); setTur(t); }}>{AD[t]}</a>)}
        </nav>
      )}
      {!v ? <p style={{ color: soluk, padding: '12px 10px' }}>{arayuz(dil).genel.yukleniyor}</p>
        : !v.satirlar.length ? <p style={{ color: soluk, padding: '12px 10px' }}>{tur === 'gun' ? m.kimseYok : m.sonucYok}</p>
        : <ol style={{ listStyle: 'none', margin: 0, padding: 0 }}>
            {v.satirlar.map(satir)}
            {v.ben && !v.satirlar.some((s) => s.ben) && <><li aria-hidden="true" style={{ textAlign: 'center', color: soluk }}>···</li>{satir(v.ben)}</>}
          </ol>}
      {v && v.toplam > 0 && <p style={{ color: soluk, fontSize: 13, padding: '10px 10px 0' }}>{m.oyuncu(v.toplam.toLocaleString(yerel))}</p>}
    </div>
  );
}

/** Üst menüde rumuz ya da "Giriş" */
export function UstHesap() {
  const [rumuz, setRumuz] = useState<string | null | undefined>(undefined);
  useEffect(() => { fetch('/api/ben', { cache: 'no-store' }).then((x) => x.json()).then((x) => setRumuz(x.oyuncu?.rumuz ?? null)).catch(() => setRumuz(null)); }, []);
  if (rumuz === undefined) return <span className="ust-hesap ust-hesap-bos" aria-hidden="true" />;
  if (!rumuz) {
    return (
      <span className="ust-giris">
        <Link href="/giris" className="ust-giris-bag">Giriş yap</Link>
        <Link href="/giris?kayit=1" className="dugme dugme-kucuk"><span className="genis">Ücretsiz kaydol</span><span className="dar">Kaydol</span></Link>
      </span>
    );
  }
  return (
    <Link href="/profil" className="ust-hesap ust-hesap-uye" aria-label={`Profil: ${rumuz}`}>
      <i aria-hidden="true">{rumuz.slice(0, 1).toLocaleUpperCase('tr')}</i>
      <span>{rumuz}</span>
    </Link>
  );
}
