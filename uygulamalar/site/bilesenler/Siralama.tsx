'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import { sureMetni } from '../lib/tarih.ts';
import { Bildirimler } from './Bildirimler.tsx';
import { KisiAdi, Avatar } from './Kisi.tsx';
import { UnvanSatiri, amblemTuru } from './Amblem.tsx';

interface Satir { sira: number; rumuz: string; puan: number; sure?: number; cozulen?: number; ben: boolean; unvan?: string; rozet?: { simge: string; ad: string }; unvanId?: string; rozetId?: string; renk?: string }
type Tur = 'gun' | 'hafta' | 'tum';
/** Sekme sırası: günün sıralaması en sonda */
const AD: Record<Tur, string> = { hafta: 'Bu hafta', tum: 'Tüm zamanlar', gun: 'Bugün' };

/** Sıralama tablosu (sunucudan canlı) */
export function SiralamaTablosu({ tur: ilk = 'gun', limit = 10, sekmeli = false, koyu = false }: { tur?: Tur; limit?: number; sekmeli?: boolean; koyu?: boolean }) {
  const [tur, setTur] = useState<Tur>(ilk);
  const [v, setV] = useState<{ satirlar: Satir[]; ben: Satir | null; toplam: number } | null>(null);
  /** Bugün henüz kimse çözmediyse (sekmesiz tabloda) gösterilen haftanın ilk 3'ü */
  const [haftalik, setHaftalik] = useState<Satir[]>([]);
  useEffect(() => {
    let iptal = false;
    setV(null);
    setHaftalik([]);
    const getir = (t: Tur, l: number) => fetch(`/api/siralama?tur=${t}&limit=${l}`, { cache: 'no-store' }).then((x) => x.json());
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
  }, [tur, limit, sekmeli]);
  const soluk = koyu ? '#A1A1A6' : 'var(--ikincil)';
  const satir = (s: Satir) => {
    const tur = amblemTuru(s.unvanId, s.rozetId);
    const etiket = s.rozet?.ad ?? s.unvan;
    return (
      <li key={`${s.sira}-${s.rumuz}`} className="sira-satir" title={[s.rozet?.ad, s.unvan].filter(Boolean).join(' · ') || undefined} style={{ background: s.ben ? (koyu ? '#1C2A44' : 'var(--mavi-acik)') : 'transparent' }}>
        <span className="sayi" style={{ color: soluk }}>{s.sira}</span>
        <Avatar rumuz={s.rumuz} renk={s.renk ?? '#0066D6'} tur={tur} boyut={36} />
        <span className="sira-ad">
          <span style={{ fontWeight: s.ben ? 600 : 500, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{s.ben ? s.rumuz : <KisiAdi rumuz={s.rumuz} />}{s.ben ? ' (sen)' : ''}</span>
          {etiket && <UnvanSatiri tur={tur} yazi={etiket} boyut={13} className="sira-unvan" />}
        </span>
        <span className="sira-sag">
          <span className="sayi sira-ek" style={{ color: soluk }}>{s.sure != null ? sureMetni(s.sure) : s.cozulen != null ? `${s.cozulen} bulmaca` : ''}</span>
          <span className="sayi sira-satir-puan">{s.puan.toLocaleString('tr-TR')}</span>
        </span>
      </li>
    );
  };
  return (
    <div>
      {sekmeli && (
        <nav className="seviye-sekme" aria-label="Sıralama dönemi" style={{ marginBottom: 16 }}>
          {(Object.keys(AD) as Tur[]).map((t) => <a key={t} href={`#${t}`} aria-current={t === tur ? 'page' : undefined} onClick={(e) => { e.preventDefault(); setTur(t); }}>{AD[t]}</a>)}
        </nav>
      )}
      {!v ? <p style={{ color: soluk, padding: '12px 10px' }}>Yükleniyor…</p>
        : !v.satirlar.length && haftalik.length ? <>
            <p style={{ color: soluk, padding: '4px 10px 10px', fontSize: 15 }}>Bugün henüz kimse çözmedi, ilk sen ol. O zamana kadar <b style={{ color: koyu ? '#fff' : 'var(--metin)', fontWeight: 600 }}>bu haftanın en iyileri</b>:</p>
            <ol style={{ listStyle: 'none', margin: 0, padding: 0 }}>{haftalik.map(satir)}</ol>
          </>
        : !v.satirlar.length ? <p style={{ color: soluk, padding: '12px 10px' }}>{tur === 'gun' ? 'Bugün henüz kimse çözmedi. İlk sen ol.' : 'Henüz sonuç yok.'}</p>
        : <ol style={{ listStyle: 'none', margin: 0, padding: 0 }}>
            {v.satirlar.map(satir)}
            {v.ben && !v.satirlar.some((s) => s.ben) && <><li aria-hidden="true" style={{ textAlign: 'center', color: soluk }}>···</li>{satir(v.ben)}</>}
          </ol>}
      {v && v.toplam > 0 && v.satirlar.length > 0 && <p style={{ color: soluk, fontSize: 13, padding: '10px 10px 0' }}>{v.toplam.toLocaleString('tr-TR')} oyuncu</p>}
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
