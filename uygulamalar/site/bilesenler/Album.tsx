'use client';
import { Ç } from './Dil.tsx';
import { useDil } from './Dil.tsx';
/**
 * Kübi çıkartma albümü: oyun ekranındaki albüm düğmesi, albüm penceresi ve
 * Çözdün penceresindeki "Yeni çıkartma!" kutusu. Yalnızca çocuk modunda kullanılır.
 * Veri ve saklama: lib/album.ts · Metinler: lib/dil/album.ts
 */
import { useEffect, useRef, useState } from 'react';
import { ALBUM, SAYFA_BOYU, TOPLAM, albumDinle, albumGoruldu, albumOku, cikartmaBul, kazanilanKostumler, kostumSec, type AlbumDurum, type Cikartma, type Kazanim, type KostumId } from '../lib/album.ts';
import { albumMetin } from '../lib/dil/album.ts';
import type { Dil } from '../lib/dil/ayar.ts';


/** Albümün güncel durumu; ilk çizimde null (sunucu çıktısıyla aynı kalsın) */
export function useAlbum(): AlbumDurum | null {
  const [d, setD] = useState<AlbumDurum | null>(null);
  useEffect(() => {
    const oku = () => setD(albumOku());
    oku();
    return albumDinle(oku);
  }, []);
  return d;
}

/** Kostümlü ya da kostümsüz Kübi resminin yolu */
export const kubiYolu = (poz: string, kostum: KostumId | null | undefined) => (kostum ? `/maskot/kubi-${kostum}-${poz}.webp` : `/maskot/kubi-${poz}.webp`);

export function CikartmaResmi({ c, className = 'cikartma-resim' }: { c: Cikartma; className?: string }) {
  // Sabit çizim (lib/album.ts), kullanıcı girdisi değil
  return <svg className={className} viewBox="0 0 64 64" aria-hidden="true" focusable="false" dangerouslySetInnerHTML={{ __html: c.svg }} />;
}

function AlbumSimge() {
  return (
    <svg className="album-simge" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <rect x="4" y="3" width="16" height="18" rx="3" fill="currentColor" opacity=".18" />
      <path d="M7 3h10a3 3 0 0 1 3 3v12a3 3 0 0 1-3 3H7a3 3 0 0 1-3-3V6a3 3 0 0 1 3-3Z" fill="none" stroke="currentColor" strokeWidth="1.8" />
      <path d="m12 7.2 1.3 2.6 2.9.4-2.1 2 .5 2.9-2.6-1.4-2.6 1.4.5-2.9-2.1-2 2.9-.4Z" fill="currentColor" />
    </svg>
  );
}

/** Kübi kartındaki (tek=false) ya da telefon şeridindeki (tek=true) albüm düğmesi */
export function AlbumDugme({ durum, ac, tek = false, dil: dilVerilen }: { durum: AlbumDurum | null; ac: () => void; tek?: boolean; dil?: Dil }) {
  const baglamDili = useDil();
  const dil = dilVerilen ?? baglamDili;
  const m = albumMetin(dil);
  const n = durum?.cozulen.length ?? 0;
  const yeni = durum?.yeni ?? 0;
  const etiket = m.dugmeEtiket(n, TOPLAM, yeni);
  if (tek) {
    return (
      <button type="button" className="album-tek" onClick={ac} aria-label={etiket} title={m.baslik}>
        <AlbumSimge />
        {yeni > 0 && <span className="album-rozet" aria-hidden="true">{yeni > 9 ? '9+' : yeni}</span>}
      </button>
    );
  }
  return (
    <button type="button" className="album-dugme" onClick={ac} aria-label={etiket} title={m.baslik}>
      <AlbumSimge />
      <span aria-hidden="true">{n}/<Ç>{TOPLAM}</Ç></span>
      {yeni > 0 && <i className="album-nokta" aria-hidden="true" />}
    </button>
  );
}

function Kapatma() {
  return <svg viewBox="0 0 20 20" aria-hidden="true" focusable="false"><path d="M5 5l10 10M15 5 5 15" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" /></svg>;
}

/** Albüm penceresi. sayfa: açılınca gösterilecek sayfa (verilmezse dolmakta olan sayfa) */
export function AlbumPencere({ acik, sayfa, kapat, dil: dilVerilen }: { acik: boolean; sayfa?: number; kapat: () => void; dil?: Dil }) {
  const baglamDili = useDil();
  const dil = dilVerilen ?? baglamDili;
  const m = albumMetin(dil);
  const ref = useRef<HTMLDialogElement>(null);
  const durum = useAlbum();
  const n = durum?.cozulen.length ?? 0;
  const [sekme, setSekme] = useState(0);

  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (acik && !d.open) {
      const s = sayfa ?? Math.min(Math.floor(albumOku().cozulen.length / SAYFA_BOYU), ALBUM.length - 1);
      setSekme(s);
      d.showModal();
      albumGoruldu();
    } else if (!acik && d.open) d.close();
  }, [acik, sayfa]);

  const s = ALBUM[sekme];
  const sm = m.sayfalar[s.id];
  const bas = sekme * SAYFA_BOYU;
  const dolu = Math.max(0, Math.min(SAYFA_BOYU, n - bas));
  const kazanildi = kazanilanKostumler(n).includes(s.kostum);
  const giyiyor = durum?.kostum === s.kostum;

  return (
    <dialog ref={ref} className="diyalog album-pencere" aria-labelledby="album-baslik" onClose={kapat} style={{ ['--sayfa' as string]: s.renk }}>
      <div className="album-ust">
        <div>
          <p id="album-baslik" className="h3"><Ç>{m.baslik}</Ç></p>
          <p className="kucuk">{m.sayac(n, TOPLAM)}</p>
        </div>
        <button type="button" className="album-kapat" onClick={() => ref.current?.close()} aria-label={m.kapat}><Kapatma /></button>
      </div>
      <div className="album-sekmeler" role="tablist">
        {ALBUM.map((a, i) => {
          const d = Math.max(0, Math.min(SAYFA_BOYU, n - i * SAYFA_BOYU));
          return (
            <button key={a.id} type="button" role="tab" aria-selected={i === sekme} onClick={() => setSekme(i)} style={{ ['--sayfa' as string]: a.renk }}>
              <b><Ç>{m.sayfalar[a.id].ad}</Ç></b><span>{d}/<Ç>{SAYFA_BOYU}</Ç></span>
            </button>
          );
        })}
      </div>
      <div className="album-sayfa" role="tabpanel" aria-label={sm.ad}>
        <ul className="album-izgara">
          {s.cikartmalar.map((c, i) => {
            const var_ = i < dolu;
            const ad = m.cikartmalar[c.id];
            return (
              <li key={c.id} className={var_ ? 'album-yer dolu' : 'album-yer'} aria-label={var_ ? ad : m.bosYer}>
                <CikartmaResmi c={c} />
                <span aria-hidden="true">{var_ ? ad : '?'}</span>
              </li>
            );
          })}
        </ul>
      </div>
      <div className={`album-odul${kazanildi ? ' kazanildi' : ''}`}>
        <div className="album-odul-metin">
          <b>{m.odul(sm.kostum)}</b>
          {kazanildi ? (
            <>
              <span><Ç>{m.odulKazanildi}</Ç></span>
              <button type="button" className="album-giydir" onClick={() => kostumSec(giyiyor ? null : s.kostum)} aria-pressed={giyiyor}>
                {giyiyor ? m.cikar : m.giydir}
              </button>
              {giyiyor && <span className="album-giyiyor"><Ç>{m.giyiyor}</Ç></span>}
            </>
          ) : (
            <span>{m.odulKalan(SAYFA_BOYU - dolu, sm.kostumTaksin)}</span>
          )}
          <span className="album-cubuk" aria-hidden="true"><i style={{ width: `${(dolu / SAYFA_BOYU) * 100}%` }} /></span>
        </div>
        <div className="album-odul-kubi">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={kubiYolu('wave', s.kostum)} alt="" width={120} height={160} loading="lazy" decoding="async" />
          {!kazanildi && <span className="album-kilit" aria-label={m.kilitli}><svg viewBox="0 0 20 20" aria-hidden="true"><rect x="4" y="9" width="12" height="9" rx="2.5" fill="currentColor" /><path d="M7 9V7a3 3 0 0 1 6 0v2" fill="none" stroke="currentColor" strokeWidth="2" /></svg></span>}
        </div>
      </div>
      <p className="kucuk album-dipnot"><Ç>{m.dipnot[0]}</Ç><br /><Ç>{m.dipnot[1]}</Ç></p>
    </dialog>
  );
}

/** Çözdün penceresinde: yeni çıkartma (ya da sayfa doldu kutlaması) */
export function CikartmaKutusu({ kazanim, ac, dil: dilVerilen }: { kazanim: Kazanim; ac: (sayfa?: number) => void; dil?: Dil }) {
  const baglamDili = useDil();
  const dil = dilVerilen ?? baglamDili;
  const m = albumMetin(dil);
  const { cikartma, sayfa, sayfaNo, sira } = cikartmaBul(kazanim.i);
  const sm = m.sayfalar[sayfa.id];
  const ad = m.cikartmalar[cikartma.id];
  if (kazanim.sayfaDoldu) {
    const sonraki = ALBUM[sayfaNo + 1];
    return (
      <div className="cikartma-kutu sayfa-doldu" style={{ ['--sayfa' as string]: sayfa.renk }}>
        <p className="cikartma-ust">{m.sayfaDoldu(sm.ad)}</p>
        <p className="cikartma-buyuk"><Ç>{sm.kostumTakti}</Ç></p>
        <ul className="cikartma-sira" aria-label={sm.ad}>
          {sayfa.cikartmalar.map((c) => <li key={c.id}><CikartmaResmi c={c} /></li>)}
        </ul>
        <p className="cikartma-not">{m.artikKubinin(sm.kostum)}<br /><span>{sonraki ? m.siradakiSayfa(m.sayfalar[sonraki.id].ad) : m.albumBitti}</span></p>
        <button type="button" className="dugme dugme-gri album-ac" onClick={() => ac(sayfaNo)}><Ç>{m.kostumDegistir}</Ç></button>
      </div>
    );
  }
  const kalan = SAYFA_BOYU - (sira + 1);
  return (
    <div className="cikartma-kutu" style={{ ['--sayfa' as string]: sayfa.renk }}>
      <div className="cikartma-yeni"><CikartmaResmi c={cikartma} /></div>
      <div className="cikartma-bilgi">
        <p className="cikartma-ust"><span aria-hidden="true">★ </span><Ç>{m.yeniCikartma}</Ç></p>
        <p className="cikartma-ad">{m.yapisti(ad)}</p>
        <ul className="cikartma-yerler" aria-hidden="true">
          {sayfa.cikartmalar.map((c, i) => <li key={c.id} className={i <= sira ? 'dolu' : ''}>{i <= sira && <CikartmaResmi c={c} />}</li>)}
        </ul>
        <p className="cikartma-kalan">{m.kalanKostum(kalan, sm.kostumTakacak)}</p>
        <button type="button" className="album-ac-bag" onClick={() => ac(sayfaNo)}><Ç>{m.albumuAc}</Ç> ›</button>
      </div>
    </div>
  );
}
