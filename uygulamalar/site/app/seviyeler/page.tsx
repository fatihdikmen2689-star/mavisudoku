import Link from 'next/link';
import type { Metadata } from 'next';
import { SEVIYELER } from '@mavisudoku/motor';
import { SEVIYE, SEVIYE_SIRASI } from '../../lib/seviye.ts';
import { SayfaBasi } from '../../bilesenler/Bolumler.tsx';
import { ReklamBolumu } from '../../bilesenler/Reklam.tsx';

export const metadata: Metadata = {
  title: 'Sudoku seviyeleri: kolaydan ekstreme 8 seviye',
  description: 'Mini 4×4 ve 6×6’dan Ekstrem’e sekiz sudoku seviyesi. Her seviyenin zorluğu, tahmini süresi ve hangi çözme tekniklerini gerektirdiği. Hemen ücretsiz oyna.',
  alternates: { canonical: '/seviyeler' },
};

export default function Seviyeler() {
  return (
    <main>
      <div className="kap">
        <SayfaBasi yol={[['MaviSudoku', '/'], ['Seviyeler', '/seviyeler']]} baslik="Hangi seviye sana göre?"
          aciklama="Zorluğu ipucu sayısı değil, bulmacayı çözmek için gereken teknik belirler. Mini seviyeler çocuklar için; Kolay’dan Ekstrem’e her adımda biraz daha ileri bir yöntem gerekir." />
      </div>
      <section className="kap" style={{ paddingBottom: 80 }}>
        <div className="izgara-2" style={{ gap: 16 }}>
          {SEVIYE_SIRASI.map((s, k) => {
            const sv = SEVIYELER[s], b = SEVIYE[s];
            return (
              <article key={s} className="kart gorun" style={{ padding: 28, display: 'flex', flexDirection: 'column', gap: 10 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', gap: 12 }}>
                  <h2 className="h3">{b.ad}</h2>
                  <span className="kucuk sayi">0{k + 1} / 08</span>
                </div>
                <div aria-label={`Zorluk ${k + 1} / 8`} style={{ display: 'flex', gap: 4 }}>
                  {Array.from({ length: 8 }, (_, i) => <i key={i} style={{ flex: 1, height: 4, borderRadius: 2, background: i <= k ? 'var(--mavi)' : 'var(--cizgi-koyu)' }} />)}
                </div>
                <p style={{ fontSize: 17, color: 'var(--koyu-gri)' }}>{b.aciklama}</p>
                <p className="kucuk">{sv.boyut}×{sv.boyut} · {b.teknik} · {b.cocuk ? 'birkaç dakika' : b.sure}</p>
                <div className="dugmeler" style={{ marginTop: 'auto', paddingTop: 8, gap: 20 }}>
                  <Link href={`/oyna/${s}`} className="dugme">{b.ad} oyna</Link>
                  {(b.cocuk || s === 'kolay') && <Link href="/yazdirilabilir" className="bag">Yazdır</Link>}
                </div>
              </article>
            );
          })}
        </div>
      </section>
      <ReklamBolumu />
      <section className="bolum bolum-gri">
        <div className="kap-dar makale">
          <h2 style={{ marginTop: 0 }}>Seviyeler nasıl belirlenir?</h2>
          <p>Her bulmacayı, bir insanın çözerken kullanacağı tekniklerle baştan sona çözeriz. Yalnızca tarama ve tek aday yetiyorsa bulmaca Kolay, gizli tekli gerekiyorsa Orta, işaretleme ya da aday çiftleri gerekiyorsa Zor olur. Uzman seviye gizli çiftler ve üçlüler, Usta seviye X-Wing gibi ileri teknikler ister. Bilinen tekniklerin yetmediği bulmacalar Ekstrem’dir.</p>
          <p>Bu yüzden iki kolay bulmaca arasında süre farkı az olur ve bir seviyede rahatladığında bir üstüne geçmek doğal gelir. Teknikleri sırayla öğrenmek için <Link href="/taktikler">sudoku nasıl çözülür</Link> sayfasına bak.</p>
        </div>
      </section>
    </main>
  );
}
