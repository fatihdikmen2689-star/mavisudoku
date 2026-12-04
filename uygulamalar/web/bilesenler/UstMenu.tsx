import Link from 'next/link';
import type { Oyuncu } from '../sunucu/kimlik.ts';
import { CikisButonu } from './CikisButonu.tsx';
import { DavetBildirimi } from './DavetBildirimi.tsx';
import { yarimOyun } from '../sunucu/oyun.ts';
import { SEVIYE_UI } from '../lib/bicim.ts';
import { AcilirKapat } from './AcilirKapat.tsx';
import { Nabiz } from './Nabiz.tsx';
import { SabitUst } from './SabitUst.tsx';
import { INSTAGRAM, instagramAdresi } from './Instagram.tsx';
import { veritabani } from '../sunucu/db.ts';
import { bekleyenDavetSayisi } from '../sunucu/mac.ts';

export type MenuAktif = 'ana' | 'gunluk' | 'seviyeler' | 'arkadas' | 'siralama' | 'taktikler' | 'yazdirilabilir' | 'profil' | null;

type MenuOgesi = { id: Exclude<MenuAktif, null>; ad: string; href: string };
const MENU: MenuOgesi[] = [
  { id: 'gunluk', ad: 'Günlük', href: '/gunluk' },
  { id: 'seviyeler', ad: 'Seviyeler', href: '/seviyeler' },
  { id: 'arkadas', ad: 'Arkadaşla Oyna', href: '/arkadas' },
  { id: 'siralama', ad: 'Sıralama', href: '/siralama' },
  { id: 'yazdirilabilir', ad: 'Yazdır', href: '/yazdirilabilir' },
];
/** Üst menüde "Daha fazla" altında toplananlar */
const DAHA: MenuOgesi[] = [
  { id: 'taktikler', ad: 'Taktikler', href: '/taktikler' },
];
/** Telefonun "Daha" menüsünde: üst menüde olup alt çubukta olmayanlar */
const TEL_DAHA: MenuOgesi[] = [
  { id: 'seviyeler', ad: 'Seviyeler', href: '/seviyeler' },
  { id: 'yazdirilabilir', ad: 'Yazdırılabilir sudoku', href: '/yazdirilabilir' },
  { id: 'taktikler', ad: 'Taktikler', href: '/taktikler' },
];

const SIMGE: Record<string, React.ReactNode> = {
  ana: <path d="M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z" />,
  gunluk: <><rect x="3" y="4.5" width="18" height="16.5" rx="3" /><path d="M3 9.5h18M8 2.5v4M16 2.5v4" /><path d="m9 15 2 2 4-4" /></>,
  siralama: <><path d="M8 21V11h8v10M3 21v-6h5M16 21v-8h5" /><path d="M2 21h20" /></>,
  arkadas: <><circle cx="9" cy="8" r="3.5" /><path d="M2.5 20c.8-3.6 3.4-5.5 6.5-5.5s5.7 1.9 6.5 5.5" /><circle cx="17" cy="9" r="2.6" /><path d="M16.5 14.6c2.6.2 4.4 1.9 5 4.6" /></>,
  daha: <><circle cx="5" cy="12" r="1.6" /><circle cx="12" cy="12" r="1.6" /><circle cx="19" cy="12" r="1.6" /></>,
};
const Simge = ({ ad }: { ad: string }) => <svg viewBox="0 0 24 24" aria-hidden="true">{SIMGE[ad]}</svg>;

export function Logo() {
  return (
    <Link className="logo" href="/" aria-label="MaviSudoku ana sayfa">
      <svg width="34" height="34" viewBox="0 0 34 34" aria-hidden="true">
        <rect x="1" y="1" width="32" height="32" rx="8" fill="#2F7BF5" />
        <path d="M12 1v32M22 1v32M1 12h32M1 22h32" stroke="#0B2545" strokeWidth="1.5" />
        <text x="17" y="22" textAnchor="middle" fontSize="13" fontWeight="700" fill="#fff">9</text>
      </svg>
      <b style={{ fontWeight: 700 }}>Mavi<span>Sudoku</span></b>
    </Link>
  );
}

export async function UstMenu({ oyuncu, aktif = null, seri = 0, serit = true }: { oyuncu: Oyuncu | null; aktif?: MenuAktif; seri?: number; serit?: boolean }) {
  const db = await veritabani();
  const davet = oyuncu?.tip === 'uye' ? await bekleyenDavetSayisi(db, oyuncu) : 0;
  // Ana sayfa ve oyun ekranları dışında üstte ince "Günün Sudokusu / devam et" şeridi
  const seritGoster = serit && aktif !== 'ana';
  const yarim = seritGoster ? await yarimOyun(db, oyuncu) : null;
  return (
    <header className="ust">
      <div className="ust-ic">
        <Logo />
        <nav className="menu" aria-label="Ana menü">
          {MENU.map((m) => (
            <Link key={m.id} href={m.href} aria-current={aktif === m.id ? 'page' : undefined}>{m.ad}{m.id === 'arkadas' && davet > 0 && <span className="rozet-sayi" aria-label={`${davet} yeni davet`}>{davet}</span>}</Link>
          ))}
          <details className="daha-fazla">
            <summary aria-current={DAHA.some((m) => m.id === aktif) ? 'page' : undefined}>Daha fazla<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m6 9 6 6 6-6" /></svg></summary>
            <div className="daha-liste">
              {DAHA.map((m) => <Link key={m.id} href={m.href} aria-current={aktif === m.id ? 'page' : undefined}>{m.ad}</Link>)}
              <Link href="/sudoku-kurallari">Sudoku kuralları</Link>
            </div>
          </details>
        </nav>
        <div className="ust-sag">
          {oyuncu?.tip === 'uye' ? (
            <>
              {seri > 0 && <span className="seri" title="Günlük seri"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#FFA24C" strokeWidth="2.2" aria-hidden="true"><path d="M12 3c1 4 5 5 5 10a5 5 0 0 1-10 0c0-3 2-4 2-6 2 1 3 3 3 3" /></svg>{seri} gün</span>}
              <Link className="cip" href="/profil"><i aria-hidden="true">{oyuncu.rumuz.charAt(0).toUpperCase()}</i>{oyuncu.rumuz}</Link>
              <CikisButonu />
            </>
          ) : (
            <>
              {oyuncu && (
                <span className="cip misafir" title={`Misafir olarak oynuyorsun: ${oyuncu.ad}`} aria-label={`Misafir olarak oynuyorsun: ${oyuncu.ad}`}>
                  <i aria-hidden="true"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><circle cx="12" cy="8" r="4" /><path d="M4 21c1-4.2 4.2-6.5 8-6.5s7 2.3 8 6.5" /></svg></i>
                  <span className="cip-ad">{oyuncu.ad}</span>
                  <span className="cip-etiket" aria-hidden="true">Misafir</span>
                </span>
              )}
              <Link className="btn-cizgi" href="/giris">Giriş yap</Link>
              <Link className="btn-mavi kayit-btn" href="/kayit"><span className="uzun-yazi">Ücretsiz kayıt ol</span><span className="kisa-yazi">Kayıt ol</span></Link>
            </>
          )}
        </div>
      </div>
      {seritGoster && (
        <div className="gunluk-serit">
          <div className="gs-ic">
            <Link href="/gunluk" className="gs-gunluk"><span className="gs-nokta" aria-hidden="true" />Günün Sudokusu<span className="gs-oyna">Oyna →</span></Link>
            {yarim && <Link href={`/oyna/${yarim.seviye}`} className="gs-devam">Kaldığın yerden devam et · {SEVIYE_UI[yarim.seviye].ad}</Link>}
          </div>
        </div>
      )}
      <AcilirKapat />
      <SabitUst />
      {oyuncu?.tip === 'uye' && <Nabiz />}
      <nav className="alt-menu" aria-label="Hızlı menü">
        {[
          { id: 'ana', ad: 'Ana sayfa', href: '/' },
          { id: 'gunluk', ad: 'Günlük', href: '/gunluk' },
          { id: 'siralama', ad: 'Sıralama', href: '/siralama' },
          { id: 'arkadas', ad: 'Arkadaşla', href: '/arkadas' },
        ].map((m) => (
          <Link key={m.id} href={m.href} aria-current={aktif === m.id ? 'page' : undefined}>
            <Simge ad={m.id} />{m.ad}
            {m.id === 'arkadas' && davet > 0 && <span className="rozet-sayi" aria-label={`${davet} yeni davet`}>{davet}</span>}
          </Link>
        ))}
        <details className="alt-daha">
          <summary aria-current={TEL_DAHA.some((m) => m.id === aktif) || aktif === 'profil' ? 'page' : undefined}><Simge ad="daha" />Daha</summary>
          <div className="alt-daha-liste">
            {oyuncu?.tip === 'uye' ? <Link href="/profil">Profilim</Link> : <Link href="/giris">Giriş yap</Link>}
            {TEL_DAHA.map((m) => <Link key={m.id} href={m.href}>{m.ad}</Link>)}
            <Link href="/sudoku-kurallari">Sudoku kuralları</Link>
            <Link href="/hakkimizda">Hakkımızda</Link>
            {INSTAGRAM && <a href={instagramAdresi()} target="_blank" rel="noopener noreferrer">Instagram'da takip et</a>}
          </div>
        </details>
      </nav>
      {oyuncu?.tip === 'uye' && <DavetBildirimi />}
    </header>
  );
}
