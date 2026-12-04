import { Maskot, type MaskotAksesuar } from './Maskot.tsx';

export interface PodyumSatiri { ad: string; deger: string; ben?: boolean }

const DIZILIS = [1, 0, 2]; // ekranda: 2. – 1. – 3.
const AKSESUAR: MaskotAksesuar[] = ['tac', 'gozluk', 'papyon'];
const HAL = ['kutlama', 'mutlu', 'selam'] as const;

/** Sıralamanın ilk üçü: taçlı birinci, gözlüklü ikinci, papyonlu üçüncü */
export function Podyum({ ilkUc, baslik }: { ilkUc: PodyumSatiri[]; baslik: string }) {
  if (!ilkUc.length) return null;
  return (
    <section className="podyum" aria-label={baslik}>
      {DIZILIS.map((i) => {
        const s = ilkUc[i];
        if (!s) {
          return (
            <div key={i} className={`pd-sutun pd-${i + 1} pd-bos`} aria-hidden="true">
              <Maskot hal="dusunuyor" aksesuar={AKSESUAR[i]} boyut={i === 0 ? 96 : 76} className="pd-maskot" />
              <strong className="pd-ad">Boş</strong>
              <span className="pd-deger">Sen olabilirsin!</span>
              <div className="pd-basamak"><span>{i + 1}</span></div>
            </div>
          );
        }
        return (
          <div key={i} className={`pd-sutun pd-${i + 1}${s.ben ? ' ben' : ''}`}>
            <Maskot hal={HAL[i]} aksesuar={AKSESUAR[i]} boyut={i === 0 ? 96 : 76} className="pd-maskot" />
            <strong className="pd-ad" title={s.ad}>{s.ad}</strong>
            <span className="pd-deger">{s.deger}</span>
            <div className="pd-basamak"><span>{i + 1}</span></div>
          </div>
        );
      })}
    </section>
  );
}
