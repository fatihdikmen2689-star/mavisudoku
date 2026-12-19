import { SinifSayfasi, sinifMetaVerisi } from '../../../bilesenler/SinifSayfasi.tsx';
import { sinifBul } from '../../../lib/icerik/siniflar.ts';

export const dynamic = 'force-dynamic';
const sinif = sinifBul('1-sinif-sudoku')!;
export const generateMetadata = () => sinifMetaVerisi(sinif);

export default async function Sayfa() {
  return <SinifSayfasi sinif={sinif} />;
}
