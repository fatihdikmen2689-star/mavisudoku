import { SinifSayfasi, sinifMetaVerisi } from '../../../bilesenler/SinifSayfasi.tsx';
import { sinifBul } from '../../../lib/icerik/siniflar.ts';

export const revalidate = 3600;
const sinif = sinifBul('3-sinif-sudoku')!;
export const metadata = sinifMetaVerisi(sinif);

export default function Sayfa() {
  return <SinifSayfasi sinif={sinif} />;
}
