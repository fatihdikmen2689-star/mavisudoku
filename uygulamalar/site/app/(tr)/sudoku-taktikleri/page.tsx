import Link from 'next/link';
import type { Metadata } from 'next';
import { dilAlternatifleri } from '../../../lib/dil/yollar.ts';
import { TAKTIKLER, REHBERLER } from '../../../lib/icerik/taktikler.ts';
import { SEVIYE } from '../../../lib/seviye.ts';
import { SayfaBasi } from '../../../bilesenler/Bolumler.tsx';
import { ReklamBolumu } from '../../../bilesenler/Reklam.tsx';

export const metadata: Metadata = {
  title: 'Sudoku nasıl çözülür? Taktikler ve rehberler',
  description: 'Sudoku nasıl oynanır, tek aday, gizli tekli, işaretleme, çıplak çift ve X-Wing. Örnek ızgaralarla adım adım Türkçe sudoku (su doku) çözme teknikleri.',
  alternates: { canonical: '/sudoku-taktikleri', languages: dilAlternatifleri({ tur: 'ogren' }) },
};

export default function Taktikler() {
  return (
    <main>
      <div className="kap">
        <SayfaBasi yol={[['MaviSudoku', '/'], ['Öğren', '/sudoku-taktikleri']]} baslik="Sudoku nasıl çözülür?"
          aciklama="Kolaydan Usta seviyeye, her adımda bir teknik. Sırayla okursan her seviyenin gerektirdiği yöntemi tam zamanında öğrenirsin." />
      </div>
      <section className="kap" style={{ paddingBottom: 72 }} aria-labelledby="adimlar">
        <h2 id="adimlar" className="gizli">Teknikler</h2>
        <ol className="sv-liste" style={{ maxWidth: 820 }}>
          {TAKTIKLER.map((t, i) => (
            <li key={t.slug}>
              <Link href={`/sudoku-taktikleri/${t.slug}`} className="sv">
                <span className="sv-no">0{i + 1}</span>
                <span className="sv-ad"><b>{t.kisaAd}</b><span>{t.ozet}</span></span>
                <span className="sv-sure">{SEVIYE[t.seviye].ad}</span>
                <span className="sv-ok" aria-hidden="true">›</span>
              </Link>
            </li>
          ))}
        </ol>
      </section>
      <ReklamBolumu />
      <section className="bolum bolum-gri" aria-labelledby="rehber">
        <div className="kap">
          <h2 id="rehber" className="h2" style={{ marginBottom: 32 }}>Rehberler.</h2>
          <div className="izgara-3">
            {REHBERLER.map((t) => (
              <Link key={t.slug} href={`/sudoku-taktikleri/${t.slug}`} className="kart-bag" style={{ background: '#fff', padding: 24, minHeight: 170 }}>
                <b style={{ fontSize: 19 }}>{t.kisaAd}</b>
                <span style={{ marginTop: 8 }}>{t.ozet}</span>
              </Link>
            ))}
            <Link href="/sudoku-kurallari" className="kart-bag" style={{ background: '#fff', padding: 24, minHeight: 170 }}>
              <b style={{ fontSize: 19 }}>Sudoku kuralları</b>
              <span style={{ marginTop: 8 }}>Dört kural, bir örnek ve sık yapılan hatalar.</span>
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
