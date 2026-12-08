import Link from 'next/link';
import { CerezTercihButonu } from './CerezTercihButonu.tsx';
import { InstagramBaglanti } from './Instagram.tsx';

export function AltBilgi() {
  return (
    <footer className="alt">
      <div className="alt-ic">
        <span className="alt-logo" style={{ fontWeight: 700 }}>Mavi<span style={{ color: 'var(--mavi)' }}>Sudoku</span> <span style={{ fontWeight: 500, color: 'var(--soluk)' }}>· {new Date().getFullYear()}</span></span>
        <InstagramBaglanti tur="alt" />
        <nav aria-label="Alt bilgi">
          <Link href="/hakkimizda">Hakkımızda</Link>
          <Link href="/iletisim">İletişim</Link>
          <Link href="/sudoku-kurallari">Sudoku kuralları</Link>
          <Link href="/sudoku-cozucu">Sudoku çözücü</Link>
          <Link href="/yazdirilabilir">Yazdırılabilir sudoku</Link>
          <Link href="/taktikler">Taktikler</Link>
          <Link href="/gizlilik">Gizlilik politikası</Link>
          <Link href="/cerezler">Çerez politikası</Link>
          <Link href="/kullanim-kosullari">Kullanım koşulları</Link>
          <CerezTercihButonu />
        </nav>
      </div>
    </footer>
  );
}
