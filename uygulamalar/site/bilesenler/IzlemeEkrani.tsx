'use client';
import { useCallback, useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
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
  const router = useRouter();
  const [d, setD] = useState<Durum | null>(null);
  const [secili, setSecili] = useState(0);

  const yenile = useCallback(async () => {
    const r = await fetch(`/api/oda/${kod}/izle`, { method: 'POST', cache: 'no-store' }).then((x) => x.json()).catch(() => null) as Durum | null;
    if (!r) return;
    if (r.durum === 'uye') { router.replace(`${GERI}/${kod}`); return; }
    setD(r);
  }, [kod, router]);

  useEffect(() => {
    void yenile();
    const t = setInterval(() => { if (document.visibilityState === 'visible') void yenile(); }, 2000);
    return () => clearInterval(t);
  }, [yenile]);
  useEffect(() => { if (d && 'oyuncular' in d && secili >= d.oyuncular.length) setSecili(0); }, [d, secili]);

  if (!d || d.durum === 'uye') return <div className="izle-bos kart" aria-busy="true"><p className="kucuk">Yükleniyor…</p></div>;
  if (d.durum === 'kapali') {
    return (
      <div className="izle-bos kart">
        <span className="izle-bos-simge"><GozSimge boyut={26} /></span>
        <h1>Bu maç izlemeye kapalı</h1>
        <p className="kucuk">Oyuncular izlemeye izin vermemiş ya da maç artık listede değil.</p>
        <Link href={GERI} className="dugme">Şu an oynananlara dön</Link>
      </div>
    );
  }

  const bitti = d.durum === 'bitti';
  return (
    <div className="izle-sayfa">
      <div className="izle-baslik">
        <span className="izle-oda">Oda {d.kod} · {SEVIYE[d.seviye].ad}</span>
        {bitti ? <span className="canli-etiket bitti">Bitti</span> : <span className="canli-etiket">Canlı</span>}
        {!bitti && <span className="izle-sayi"><GozSimge boyut={16} />{d.izleyen} kişi izliyor</span>}
        <Link href={GERI} className="izle-cik">İzlemeyi bırak</Link>
      </div>
      <p className="izle-not kucuk">{bitti ? 'Maç bitti. Sonuçlar aşağıda.' : 'Yalnızca izliyorsun. Tahtalara dokunamaz, yazamazsın.'}</p>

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
                {o.bitti ? `Bitirdi · ${o.sure != null ? sureYaz(o.sure) : ''}` : o.birakti ? 'Bıraktı' : `%${o.yuzde}${o.hata ? ` · ${o.hata} hata` : ''}`}
              </span>
            </div>
            {o.tahta ? (
              <IzleTahta tahta={o.tahta} bulmaca={d.bulmaca} yanlis={o.yanlis} buyuk />
            ) : (
              <div className="izle-yer">{o.bitti ? <><b>Bitirdi</b><span className="kucuk">Çözüm gösterilmez</span></> : o.birakti ? <b>Oyunu bıraktı</b> : <b>Maç bitti</b>}</div>
            )}
          </section>
        ))}
      </div>
    </div>
  );
}
