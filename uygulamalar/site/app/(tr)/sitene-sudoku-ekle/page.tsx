import type { Metadata } from 'next';
import { SiteneEkle } from '../../../bilesenler/SiteneEkle.tsx';
import { ekleMetni } from '../../../lib/dil/ekle.ts';
import { dilAlternatifleri } from '../../../lib/dil/yollar.ts';

const m = ekleMetni('tr');
export const metadata: Metadata = {
  title: m.baslik,
  description: m.aciklama,
  alternates: { canonical: '/sitene-sudoku-ekle', languages: dilAlternatifleri({ tur: 'ekle' }) },
  openGraph: { title: m.baslik, description: m.aciklama, url: '/sitene-sudoku-ekle' },
};

export default function SiteneEkleSayfasi() {
  return <SiteneEkle dil="tr" />;
}
