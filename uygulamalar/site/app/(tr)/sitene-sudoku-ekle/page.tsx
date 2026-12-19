import { SiteneEkle } from '../../../bilesenler/SiteneEkle.tsx';
import { ekleMetni } from '../../../lib/dil/ekle.ts';
import { yerelMeta } from '../../../sunucu/meta.ts';
import { dilAl } from '../../../sunucu/dil.ts';

/** Sitene ekle: Türkçe adres; yabancı dillerde proxy buraya yönlendirir (/en/sudoku-widget …) */
const m = ekleMetni('tr');
export const generateMetadata = () => yerelMeta({
  title: m.baslik,
  description: m.aciklama,
  alternates: { canonical: '/sitene-sudoku-ekle' },
}, '/sitene-sudoku-ekle');

export default async function SiteneEkleSayfasi() {
  return <SiteneEkle dil={await dilAl()} />;
}
