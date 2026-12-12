import Link from 'next/link';
import { CerezTercihButonu } from './CerezTercihButonu.tsx';
import { InstagramBaglanti } from './Instagram.tsx';
import { istekDili } from '../sunucu/dil.ts';
import { sozluk } from '../lib/ceviri.ts';
import { dilliYol } from '../lib/dil.ts';

export async function AltBilgi() {
  const dil = await istekDili(), t = sozluk(dil).alt, y = (h: string) => dilliYol(dil, h);
  return (
    <footer className="alt">
      <div className="alt-ic">
        <span className="alt-logo" style={{ fontWeight: 700 }}>Mavi<span style={{ color: 'var(--mavi)' }}>Sudoku</span> <span style={{ fontWeight: 500, color: 'var(--soluk)' }}>· {new Date().getFullYear()}</span></span>
        <InstagramBaglanti tur="alt" />
        <nav aria-label={t.etiket}>
          <Link href={y('/hakkimizda')}>{t.hakkimizda}</Link>
          <Link href={y('/iletisim')}>{t.iletisim}</Link>
          <Link href={y('/sudoku-kurallari')}>{t.kurallar}</Link>
          <Link href={y('/sudoku-cozucu')}>{t.cozucu}</Link>
          <Link href={y('/kazik-sudoku')}>{t.kazik}</Link>
          <Link href={y('/yazdirilabilir')}>{t.yazdirilabilir}</Link>
          <Link href={y('/taktikler')}>{t.taktikler}</Link>
          <Link href={y('/gizlilik')}>{t.gizlilik}</Link>
          <Link href={y('/cerezler')}>{t.cerezler}</Link>
          <Link href={y('/kullanim-kosullari')}>{t.kosullar}</Link>
          <CerezTercihButonu />
        </nav>
      </div>
    </footer>
  );
}
