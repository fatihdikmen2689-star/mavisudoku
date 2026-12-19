'use client';
import { Ç, useÇ } from './Dil.tsx';
import { useDil } from './Dil.tsx';
import { useEffect, useRef, useState } from 'react';
import { Bag as Link } from './Dil.tsx';
import { sureMetni } from '../lib/tarih.ts';
import { arayuz } from '../lib/dil/arayuz.ts';
import { DIL, type Dil } from '../lib/dil/ayar.ts';
import { Bildirimler } from './Bildirimler.tsx';
import { KisiAdi, Avatar } from './Kisi.tsx';
import { UnvanSatiri, amblemTuru } from './Amblem.tsx';
import { MucadeleTablosu } from './Mucadele.tsx';

interface Satir { sira: number; rumuz: string; puan: number; sure?: number; cozulen?: number; ben: boolean; unvan?: string; rozet?: { simge: string; ad: string }; unvanId?: string; rozetId?: string; renk?: string }
type Tur = 'gun' | 'hafta' | 'tum';
type Sekme = Tur | 'mucadele';

/** Sıralama tablosu (sunucudan canlı) */
export function SiralamaTablosu({ tur: ilk = 'gun', limit = 10, sekmeli = false, koyu = false, dil: dilVerilen, gun, mucadele = false, turDegisti, fazla }: { tur?: Tur; limit?: number; sekmeli?: boolean; koyu?: boolean; dil?: Dil; /** Günlük sıralamanın günü (dilin saat dilimine göre); yoksa Türkiye günü */ gun?: string;
  /** Mücadele sekmesi (en çok karşılaşma kazananlar) da gösterilsin */ mucadele?: boolean; turDegisti?: (t: Sekme) => void;
  /** Verilirse listenin altında "Daha fazla göster" çıkar ve liste bu sayıya kadar açılır */ fazla?: number }) {
  const ç = useÇ();
  const baglamDili = useDil();
  const dil = dilVerilen ?? baglamDili;
  const [sekme, setSekme] = useState<Sekme>(ilk);
  /** "Daha fazla göster"e basıldı mı (sekme değişince kapanır) */
  const [acik, setAcik] = useState(false);
  const goster = acik && fazla ? fazla : limit;
  /** Liste yalnızca açıldıysa eski satırlar yeni veri gelene kadar ekranda kalsın */
  const sonAnahtar = useRef('');
  const tur: Tur = sekme === 'mucadele' ? 'hafta' : sekme;
  // Bağlantıyla doğrudan Mücadele sekmesi açılabilir (/sudoku-siralamasi#mucadele)
  useEffect(() => { if (mucadele && sekmeli && location.hash === '#mucadele') { setSekme('mucadele'); turDegisti?.('mucadele'); } }, [mucadele, sekmeli, turDegisti]);
  const sec = (t: Sekme) => { setSekme(t); setAcik(false); turDegisti?.(t); try { history.replaceState(null, '', t === 'mucadele' ? '#mucadele' : location.pathname + location.search); } catch { /* yok */ } };
  const m = arayuz(dil).siralama;
  /** Sekme sırası: günün sıralaması en sonda */
  const AD: Partial<Record<Sekme, string>> = { hafta: m.donem.hafta, tum: m.donem.tum, gun: m.donem.gun, ...(mucadele ? { mucadele: ç('Mücadele') } : {}) };
  const yerel = DIL[dil].yerel;
  const [v, setV] = useState<{ satirlar: Satir[]; ben: Satir | null; toplam: number } | null>(null);
  /** Bugün henüz kimse çözmediyse (sekmesiz tabloda) gösterilen haftanın ilk 3'ü */
  const [haftalik, setHaftalik] = useState<Satir[]>([]);
  useEffect(() => {
    let iptal = false;
    const anahtar = `${tur}|${sekme}|${sekmeli}|${gun ?? ''}`;
    if (anahtar !== sonAnahtar.current) { setV(null); setHaftalik([]); }
    sonAnahtar.current = anahtar;
    const getir = (t: Tur, l: number) => fetch(`/api/siralama?tur=${t}&limit=${l}${gun && t === 'gun' ? `&gun=${gun}` : ''}`, { cache: 'no-store' }).then((x) => x.json());
    if (sekme === 'mucadele') return;
    getir(tur, goster)
      .then((x) => {
        if (iptal) return;
        if (tur === 'gun' && !sekmeli && !x.satirlar?.length) {
          return getir('hafta', 3).then((h) => { if (!iptal) setHaftalik((h.satirlar ?? []).slice(0, 3).map((s: Satir) => ({ ...s, ben: false }))); }).catch(() => {}).finally(() => { if (!iptal) setV(x); });
        }
        setV(x);
      })
      .catch(() => { if (!iptal) setV({ satirlar: [], ben: null, toplam: 0 }); });
    return () => { iptal = true; };
  }, [tur, sekme, goster, sekmeli, gun]);
  const soluk = koyu ? '#A1A1A6' : 'var(--ikincil)';
  const satir = (s: Satir) => {
    const tur = amblemTuru(s.unvanId, s.rozetId);
    const etiket = s.rozet?.ad ?? s.unvan;
    return (
      <li key={`${s.sira}-${s.rumuz}`} className="sira-satir" title={[s.rozet?.ad, s.unvan].filter(Boolean).join(' · ') || undefined} style={{ background: s.ben ? (koyu ? '#1C2A44' : 'var(--mavi-acik)') : 'transparent' }}>
        <span className="sayi" style={{ color: soluk }}>{s.sira}</span>
        <Avatar rumuz={s.rumuz} renk={s.renk ?? '#0066D6'} tur={tur} boyut={36} />
        <span className="sira-ad">
          <span style={{ fontWeight: s.ben ? 600 : 500, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{s.ben ? s.rumuz : <KisiAdi rumuz={s.rumuz} />}{s.ben ? m.sen : ''}</span>
          {etiket && <UnvanSatiri tur={tur} yazi={etiket} boyut={13} className="sira-unvan" />}
        </span>
        <span className="sira-sag">
          <span className="sayi sira-ek" style={{ color: soluk }}>{s.sure != null ? sureMetni(s.sure) : s.cozulen != null ? m.bulmaca(s.cozulen) : ''}</span>
          <span className="sayi sira-satir-puan">{s.puan.toLocaleString(yerel)}</span>
        </span>
      </li>
    );
  };
  return (
    <div>
      {sekmeli && (
        <nav className="seviye-sekme" aria-label={m.donemEtiket} style={{ marginBottom: 16 }}>
          {(Object.keys(AD) as Sekme[]).map((t) => <a key={t} href={`#${t}`} aria-current={t === sekme ? 'page' : undefined} onClick={(e) => { e.preventDefault(); sec(t); }}><Ç>{AD[t]}</Ç></a>)}
        </nav>
      )}
      {sekme === 'mucadele' ? <MucadeleTablosu limit={fazla ?? limit} />
        : !v ? <p style={{ color: soluk, padding: '12px 10px' }}>{arayuz(dil).genel.yukleniyor}</p>
        : !v.satirlar.length && haftalik.length ? <>
            <p style={{ color: soluk, padding: '4px 10px 10px', fontSize: 15 }}><Ç>{m.haftaOnce}</Ç><b style={{ color: koyu ? '#fff' : 'var(--metin)', fontWeight: 600 }}><Ç>{m.haftaEniyi}</Ç></b>:</p>
            <ol style={{ listStyle: 'none', margin: 0, padding: 0 }}>{haftalik.map(satir)}</ol>
          </>
        : !v.satirlar.length ? <p style={{ color: soluk, padding: '12px 10px' }}>{tur === 'gun' ? m.kimseYok : m.sonucYok}</p>
        : <ol style={{ listStyle: 'none', margin: 0, padding: 0 }}>
            {v.satirlar.map(satir)}
            {fazla && !acik && v.toplam > v.satirlar.length && <li className="sira-daha-li"><button type="button" className="sira-daha" onClick={() => setAcik(true)}><Ç>Daha fazla göster</Ç></button></li>}
            {v.ben && !v.satirlar.some((s) => s.ben) && <><li aria-hidden="true" style={{ textAlign: 'center', color: soluk }}>···</li>{satir(v.ben)}</>}
          </ol>}
      {sekme !== 'mucadele' && v && v.toplam > 0 && v.satirlar.length > 0 && <p style={{ color: soluk, fontSize: 13, padding: '10px 10px 0' }}>{m.oyuncu(v.toplam.toLocaleString(yerel))}</p>}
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
        <Link href="/giris" className="ust-giris-bag"><Ç>Giriş yap</Ç></Link>
        <Link href="/giris?kayit=1" className="dugme dugme-kucuk"><span className="genis"><Ç>Ücretsiz kaydol</Ç></span><span className="dar"><Ç>Kaydol</Ç></span></Link>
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
