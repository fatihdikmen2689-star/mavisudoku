import Link from 'next/link';
import { Podyum } from './Podyum.tsx';
import { Maskot } from './Maskot.tsx';
import type { MucadeleSatiri } from '../sunucu/mucadele.ts';

/** Arkadaşla Oyna sayfası: bu ayın mücadele sıralaması (maskotlu podyum + 4. ve 5.) */
export function MucadeleKarti({ liste, ay }: { liste: MucadeleSatiri[]; ay: string }) {
  return (
    <section className="kart mucadele-kart" aria-labelledby="lider-b">
      <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', gap: 10, flexWrap: 'wrap' }}>
        <h2 id="lider-b" style={{ margin: 0 }}>{ay} mücadele sıralaması</h2>
        <Link href="/siralama?donem=mucadele" style={{ fontSize: 14, fontWeight: 600 }}>Tümünü gör →</Link>
      </div>
      <p className="kart-alt" style={{ margin: '4px 0 0' }}>Ayın en çok kazananları. Ay sonunda birinci, ayın şampiyonu olur.</p>
      {liste.length === 0 ? (
        <p className="bos-durum" style={{ margin: '12px 0 0' }}><Maskot hal="dusunuyor" boyut={52} />Bu ay henüz kazanan yok. Podyumun ilk basamağı seni bekliyor!</p>
      ) : (
        <>
          <Podyum baslik="Bu ayın ilk üçü" ilkUc={liste.slice(0, 3).map((l) => ({ ad: l.rumuz, deger: `${l.galibiyet} galibiyet`, ben: l.ben }))} />
          {liste.length > 3 && (
            <ol className="lider-liste" start={4}>
              {liste.slice(3).map((l) => (
                <li key={l.sira} className={l.ben ? 'ben' : undefined}>
                  <span className="lider-sira">{l.sira}</span>
                  <span className="lider-ad">{l.rumuz}{l.ben && <em> (sen)</em>}</span>
                  <span className="lider-deger"><b>{l.galibiyet}</b> galibiyet</span>
                </li>
              ))}
            </ol>
          )}
        </>
      )}
    </section>
  );
}
