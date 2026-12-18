'use client';
import { useState, type ReactNode } from 'react';
import { SiralamaTablosu } from './Siralama.tsx';
import { MadalyaRehberi } from './Mucadele.tsx';

/** Sıralama sayfasının gövdesi: Mücadele sekmesinde yan sütunda madalyalar görünür */
export function SiralamaSayfasi({ yan }: { yan: ReactNode }) {
  const [mucadele, setMucadele] = useState(false);
  return (
    <div className="sira-izgara">
      <div className="kart sira-ana"><SiralamaTablosu tur="hafta" sekmeli mucadele limit={20} fazla={100} turDegisti={(t) => setMucadele(t === 'mucadele')} /></div>
      <aside className="sira-yan">{mucadele ? <MadalyaRehberi /> : yan}</aside>
    </div>
  );
}
