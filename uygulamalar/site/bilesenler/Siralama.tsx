'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import { sureMetni } from '../lib/tarih.ts';
import { arayuz } from '../lib/dil/arayuz.ts';
import { DIL, type Dil } from '../lib/dil/ayar.ts';
import { UNVANLAR } from '../lib/unvan.ts';
import { Bildirimler } from './Bildirimler.tsx';
import { KisiAdi } from './Kisi.tsx';

interface Satir { sira: number; rumuz: string; puan: number; sure?: number; cozulen?: number; ben: boolean; unvan?: string; rozet?: { simge: string; ad: string } }
const unvanSimge = (ad?: string) => UNVANLAR.find((u) => u.ad === ad && u.id !== 'caylak')?.simge;
type Tur = 'gun' | 'hafta' | 'tum';

/** Sıralama tablosu (sunucudan canlı) */
export function SiralamaTablosu({ tur: ilk = 'gun', limit = 10, sekmeli = false, koyu = false, dil = 'tr', gun }: { tur?: Tur; limit?: number; sekmeli?: boolean; koyu?: boolean; dil?: Dil; /** Günlük sıralamanın günü (dilin saat dilimine göre); yoksa Türkiye günü */ gun?: string }) {
  const [tur, setTur] = useState<Tur>(ilk);
  const m = arayuz(dil).siralama;
  /** Sekme sırası: günün sıralaması en sonda */
  const AD: Record<Tur, string> = { hafta: m.donem.hafta, tum: m.donem.tum, gun: m.donem.gun };
  const yerel = DIL[dil].yerel;
  const [v, setV] = useState<{ satirlar: Satir[]; ben: Satir | null; toplam: number } | null>(null);
  /** Bugün henüz kimse çözmediyse (sekmesiz tabloda) gösterilen haftanın ilk 3'ü */
  const [haftalik, setHaftalik] = useState<Satir[]>([]);
  useEffect(() => {
    let iptal = false;
    setV(null);
    setHaftalik([]);
    const getir = (t: Tur, l: number) => fetch(`/api/siralama?tur=${t}&limit=${l}${gun && t === 'gun' ? `&gun=${gun}` : ''}`, { cache: 'no-store' }).then((x) => x.json());
    getir(tur, limit)
      .then((x) => {
        if (iptal) return;
        if (tur === 'gun' && !sekmeli && !x.satirlar?.length) {
          return getir('hafta', 3).then((h) => { if (!iptal) setHaftalik((h.satirlar ?? []).slice(0, 3).map((s: Satir) => ({ ...s, ben: false }))); }).catch(() => {}).finally(() => { if (!iptal) setV(x); });
        }
        setV(x);
      })
      .catch(() => { if (!iptal) setV({ satirlar: [], ben: null, toplam: 0 }); });
    return () => { iptal = true; };
  }, [tur, limit, sekmeli, gun]);
  const soluk = koyu ? '#A1A1A6' : 'var(--ikincil)';
  const satir = (s: Satir) => (
    <li key={`${s.sira}-${s.rumuz}`} style={{ display: 'grid', gridTemplateColumns: '36px 1fr auto auto', gap: 12, alignItems: 'center', padding: '11px 10px', borderRadius: 10, background: s.ben ? (koyu ? '#1C2A44' : 'var(--mavi-acik)') : 'transparent', fontSize: 15 }}>
      <span className="sayi" style={{ color: soluk }}>{s.sira}</span>
      <span style={{ fontWeight: s.ben ? 600 : 400, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
        {s.ben ? s.rumuz : <KisiAdi rumuz={s.rumuz} />}{s.ben ? m.sen : ''}
        {(s.rozet || unvanSimge(s.unvan)) && <span className="sira-rozet" title={[s.rozet?.ad, s.unvan].filter(Boolean).join(' · ')}>{s.rozet?.simge}{unvanSimge(s.unvan)}</span>}
      </span>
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
        : !v.satirlar.length && haftalik.length ? <>
            <p style={{ color: soluk, padding: '4px 10px 10px', fontSize: 15 }}>{m.haftaOnce}<b style={{ color: koyu ? '#fff' : 'var(--metin)', fontWeight: 600 }}>{m.haftaEniyi}</b>:</p>
            <ol style={{ listStyle: 'none', margin: 0, padding: 0 }}>{haftalik.map(satir)}</ol>
          </>
        : !v.satirlar.length ? <p style={{ color: soluk, padding: '12px 10px' }}>{tur === 'gun' ? m.kimseYok : m.sonucYok}</p>
        : <ol style={{ listStyle: 'none', margin: 0, padding: 0 }}>
            {v.satirlar.map(satir)}
            {v.ben && !v.satirlar.some((s) => s.ben) && <><li aria-hidden="true" style={{ textAlign: 'center', color: soluk }}>···</li>{satir(v.ben)}</>}
          </ol>}
      {v && v.toplam > 0 && v.satirlar.length > 0 && <p style={{ color: soluk, fontSize: 13, padding: '10px 10px 0' }}>{m.oyuncu(v.toplam.toLocaleString(yerel))}</p>}
    </div>
  );
}

/** Üst menüde rumuz ya da "Giriş" */
export function UstHesap() {
  const [rumuz, setRumuz] = useState<string | null | undefined>(undefined);
  const [uye, setUye] = useState(false);
  useEffect(() => { fetch('/api/ben', { cache: 'no-store' }).then((x) => x.json()).then((x) => { setRumuz(x.oyuncu?.rumuz ?? null); setUye(!!(x.oyuncu?.google || x.oyuncu?.eposta)); }).catch(() => setRumuz(null)); }, []);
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
    <>
      {uye && <Bildirimler />}
      <Link href="/profil" className="ust-hesap ust-hesap-uye" aria-label={`Profil: ${rumuz}`}>
        <i aria-hidden="true">{rumuz.slice(0, 1).toLocaleUpperCase('tr')}</i>
        <span>{rumuz}</span>
      </Link>
    </>
  );
}
