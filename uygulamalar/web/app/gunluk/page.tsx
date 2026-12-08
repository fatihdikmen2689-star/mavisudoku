import type { Metadata } from 'next';
import { BulmacaGorunumu } from '../../bilesenler/BulmacaGorunumu.tsx';
import { veritabani } from '../../sunucu/db.ts';
import { gununBulmacasi } from '../../sunucu/oyun.ts';

export const dynamic = 'force-dynamic';

// Önceden /bulmaca/[id]'ye yönleniyordu; arama motorları için "günün sudokusu" adresi artık kalıcı bir sayfa
export const metadata: Metadata = {
  title: 'Günün sudokusu: her gün yeni bulmaca',
  description: 'Günün sudokusu: her gün herkes aynı bulmacayı çözer. Süreni gör, günlük sıralamada yerini al, serini büyüt. Ücretsiz, üyelik gerekmez.',
  alternates: { canonical: '/gunluk' },
};

export default async function Gunluk() {
  return <BulmacaGorunumu id={await gununBulmacasi(await veritabani())} />;
}
