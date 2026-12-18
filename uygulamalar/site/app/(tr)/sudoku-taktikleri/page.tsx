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
      <section className="kap ogren-bolum" aria-labelledby="adimlar">
        <h2 id="adimlar" className="ogren-baslik">Teknikler</h2>
        <ol className="ogren-teknik">
          {TAKTIKLER.map((t, i) => (
            <li key={t.slug}>
              <Link href={`/sudoku-taktikleri/${t.slug}`} className="ogren-kart">
                <span className="ogren-no">0{i + 1}</span>
                <span className={`ogren-rozet ogren-${t.seviye}`}>{SEVIYE[t.seviye].ad}</span>
                <b>{t.kisaAd}</b>
                <span className="ogren-ozet">{t.ozet}</span>
              </Link>
            </li>
          ))}
        </ol>
      </section>
      <section className="kap ogren-bolum" aria-labelledby="rehber">
        <h2 id="rehber" className="ogren-baslik">Rehberler.</h2>
        <div className="ogren-rehber">
          {REHBERLER.map((t) => (
            <Link key={t.slug} href={`/sudoku-taktikleri/${t.slug}`} className="ogren-rehber-bag">
              <b>{t.kisaAd}</b>
              <span>{t.ozet}</span>
            </Link>
          ))}
          <Link href="/sudoku-kurallari" className="ogren-rehber-bag">
            <b>Sudoku kuralları</b>
            <span>Dört kural, bir örnek ve sık yapılan hatalar.</span>
          </Link>
        </div>
      </section>
      <section className="kap ogren-bolum">
        <div className="ogren-dene">
          <div>
            <h2>Şimdi dene.</h2>
            <p>Okuduğunu Kolay bir bulmacada hemen uygula.</p>
          </div>
          <Link href="/kolay-sudoku-oyna" className="dugme dugme-beyaz">Kolay sudoku oyna</Link>
        </div>
      </section>
      <ReklamBolumu />
    </main>
  );
}
