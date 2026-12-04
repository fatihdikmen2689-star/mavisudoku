import Link from 'next/link';
import type { Metadata } from 'next';
import { SEVIYE_SIRASI } from '@mavisudoku/motor';
import { Logo } from '../../bilesenler/UstMenu.tsx';
import { Maskot } from '../../bilesenler/Maskot.tsx';
import { SEVIYE_UI } from '../../lib/bicim.ts';

export const metadata: Metadata = { title: 'Çevrimdışı', robots: { index: false } };

/** İnternet yokken açılan sayfa: veritabanına dokunmaz, önbellekte durur */
export default function Cevrimdisi() {
  return (
    <>
      <header className="ust"><div className="ust-ic"><Logo /></div></header>
      <main className="sayfa">
        <section className="kart" style={{ maxWidth: 560, margin: '24px auto', textAlign: 'center', display: 'flex', flexDirection: 'column', gap: 14, alignItems: 'center' }}>
          <Maskot hal="dusunuyor" boyut={110} />
          <h1 style={{ margin: 0, fontSize: 26, fontWeight: 700, color: 'var(--lacivert)' }}>İnternet yok, ama sudoku var!</h1>
          <p style={{ margin: 0, color: 'var(--soluk)' }}>Bir seviye seç; bulmaca cihazında üretilir. Çevrimdışı çözdüklerin sıralamaya girmez.</p>
          <div className="seviye-izgara" style={{ width: '100%', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))' }}>
            {SEVIYE_SIRASI.map((s) => (
              <Link key={s} className="ikincil-btn" href={`/oyna/${s}`}>{SEVIYE_UI[s].ad}</Link>
            ))}
          </div>
        </section>
      </main>
    </>
  );
}
