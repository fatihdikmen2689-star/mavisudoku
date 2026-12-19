'use client';
import { Ç, useÇ, useYerel } from './Dil.tsx';
import { useCallback, useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { Bag as Link } from './Dil.tsx';
import { SEVIYE, type SeviyeId } from '../lib/seviye.ts';
import { IzleTahta, GozSimge } from './IzleTahta.tsx';

type Oyuncu = { rumuz: string; yuzde: number; hata: number; bitti: boolean; sure: number | null; birakti: boolean; tahta: string | null; yanlis: string | null };
type Durum =
  | { durum: 'kapali' }
  | { durum: 'uye' }
  | { durum: 'acik' | 'bitti'; kod: string; seviye: SeviyeId; bulmaca: string; izleyen: number; oyuncular: Oyuncu[] };

const sureYaz = (sn: number) => `${Math.floor(sn / 60)}:${String(sn % 60).padStart(2, '0')}`;
const GERI = '/arkadasinla-sudoku-oyna';

/** Dışarıdan izleme: yalnızca oyuncuların sudoku tahtaları, canlı. İzleyen hiçbir şeye dokunamaz, yazamaz;
 *  sohbet, tuşlar ve ipucu bu sayfada yok. */
export function IzlemeEkrani({ kod }: { kod: string }) {
  const ç = useÇ();
  const yerel = useYerel();
  const router = useRouter();
  const [d, setD] = useState<Durum | null>(null);
  const [secili, setSecili] = useState(0);

  const yenile = useCallback(async () => {
    const r = await fetch(`/api/oda/${kod}/izle`, { method: 'POST', cache: 'no-store' }).then((x) => x.json()).catch(() => null) as Durum | null;
    if (!r) return;
    if (r.durum === 'uye') { router.replace(yerel(`${GERI}/${kod}`)); return; }
    setD(r);
  }, [kod, router]);

  useEffect(() => {
    void yenile();
    const t = setInterval(() => { if (document.visibilityState === 'visible') void yenile(); }, 2000);
    return () => clearInterval(t);
  }, [yenile]);
  useEffect(() => { if (d && 'oyuncular' in d && secili >= d.oyuncular.length) setSecili(0); }, [d, secili]);

  if (!d || d.durum === 'uye') return <div className="izle-bos kart" aria-busy="true"><p className="kucuk"><Ç>Yükleniyor…</Ç></p></div>;
  if (d.durum === 'kapali') {
    return (
      <div className="izle-bos kart">
        <span className="izle-bos-simge"><GozSimge boyut={26} /></span>
        <h1><Ç>Bu maç izlemeye kapalı</Ç></h1>
        <p className="kucuk"><Ç>Oyuncular izlemeye izin vermemiş ya da maç artık listede değil.</Ç></p>
        <Link href={GERI} className="dugme"><Ç>Şu an oynananlara dön</Ç></Link>
      </div>
    );
  }

  const bitti = d.durum === 'bitti';
  return (
    <div className="izle-sayfa">
      <div className="izle-baslik">
        <span className="izle-oda"><Ç>Oda</Ç> {d.kod} · <Ç>{SEVIYE[d.seviye].ad}</Ç></span>
        {bitti ? <span className="canli-etiket bitti"><Ç>Bitti</Ç></span> : <span className="canli-etiket"><Ç>Canlı</Ç></span>}
        {!bitti && <span className="izle-sayi"><GozSimge boyut={16} /><Ç>{d.izleyen}</Ç> <Ç>kişi izliyor</Ç></span>}
        <Link href={GERI} className="izle-cik"><Ç>İzlemeyi bırak</Ç></Link>
      </div>
      <p className="izle-not kucuk">{bitti ? ç('Maç bitti. Sonuçlar aşağıda.') : ç('Yalnızca izliyorsun. Tahtalara dokunamaz, yazamazsın.')}</p>

      {d.oyuncular.length > 1 && (
        <div className="izle-sekmeler" role="tablist" aria-label="Oyuncular">
          {d.oyuncular.map((o, i) => (
            <button key={o.rumuz + i} type="button" role="tab" aria-selected={i === secili} className={i === secili ? 'secili' : ''} onClick={() => setSecili(i)}>
              {o.rumuz}<span className="sayi">{o.bitti ? '✓' : `%${o.yuzde}`}</span>
            </button>
          ))}
        </div>
      )}

      <div className="izle-tahtalar">
        {d.oyuncular.map((o, i) => (
          <section key={o.rumuz + i} className={i === secili ? 'izle-oyuncu secili' : 'izle-oyuncu'} aria-label={o.rumuz}>
            <div className="izle-oyuncu-ust">
              <b>{o.rumuz}</b>
              <span className="kucuk sayi">
                {o.bitti ? ç('Bitirdi · {0}', o.sure != null ? sureYaz(o.sure) : '') : o.birakti ? ç('Bıraktı') : `%${o.yuzde}${o.hata ? ç(' · {0} hata', o.hata) : ''}`}
              </span>
            </div>
            {o.tahta ? (
              <IzleTahta tahta={o.tahta} bulmaca={d.bulmaca} yanlis={o.yanlis} buyuk />
            ) : (
              <div className="izle-yer">{o.bitti ? <><b><Ç>Bitirdi</Ç></b><span className="kucuk"><Ç>Çözüm gösterilmez</Ç></span></> : o.birakti ? <b><Ç>Oyunu bıraktı</Ç></b> : <b><Ç>Maç bitti</Ç></b>}</div>
            )}
          </section>
        ))}
      </div>
    </div>
  );
}
