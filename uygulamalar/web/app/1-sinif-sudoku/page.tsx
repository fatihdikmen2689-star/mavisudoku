import { SinifSayfasi, sinifMetaVerisi } from '../../bilesenler/SinifSayfasi.tsx';
import { sinifBul } from '../../lib/siniflar.ts';

export const dynamic = 'force-dynamic';
const sinif = sinifBul('1-sinif-sudoku')!;
export const metadata = sinifMetaVerisi(sinif);

export default function Sayfa() {
  return <SinifSayfasi sinif={sinif} />;
}
