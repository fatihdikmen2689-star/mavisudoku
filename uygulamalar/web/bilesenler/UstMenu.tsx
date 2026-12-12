import Link from 'next/link';
import type { Oyuncu } from '../sunucu/kimlik.ts';
import { CikisButonu } from './CikisButonu.tsx';
import { DavetBildirimi } from './DavetBildirimi.tsx';
import { AcilirKapat } from './AcilirKapat.tsx';
import { Nabiz } from './Nabiz.tsx';
import { SabitUst } from './SabitUst.tsx';
import { veritabani } from '../sunucu/db.ts';
import { googleAyarli } from '../sunucu/google.ts';
import { GoogleTekDokunus } from './GoogleTekDokunus.tsx';
import { bekleyenDavetSayisi } from '../sunucu/mac.ts';
import { istekDili } from '../sunucu/dil.ts';
import { sozluk, yerineKoy } from '../lib/ceviri.ts';
import { dilliYol, VARSAYILAN_DIL, type Dil } from '../lib/dil.ts';
import type { Sozluk } from '../lib/sozluk/tr.ts';

export type MenuAktif = 'ana' | 'gunluk' | 'seviyeler' | 'arkadas' | 'siralama' | 'taktikler' | 'yazdirilabilir' | 'profil' | null;

type MenuOgesi = { id: Exclude<MenuAktif, null>; ad: string; href: string };
const menu = (t: Sozluk): MenuOgesi[] => [
  { id: 'ana', ad: t.menu.anaSayfa, href: '/' },
  { id: 'gunluk', ad: t.menu.gunluk, href: '/gunluk' },
  { id: 'arkadas', ad: t.menu.arkadaslaOyna, href: '/arkadas' },
  { id: 'siralama', ad: t.menu.siralama, href: '/siralama' },
  { id: 'yazdirilabilir', ad: t.menu.yazdir, href: '/yazdirilabilir' },
];
/** Telefonun "Daha" menüsünde: üst menüde olup alt çubukta olmayanlar */
const SIMGE: Record<string, React.ReactNode> = {
  ana: <path d="M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z" />,
  gunluk: <><rect x="3" y="4.5" width="18" height="16.5" rx="3" /><path d="M3 9.5h18M8 2.5v4M16 2.5v4" /><path d="m9 15 2 2 4-4" /></>,
  siralama: <><path d="M8 21V11h8v10M3 21v-6h5M16 21v-8h5" /><path d="M2 21h20" /></>,
  arkadas: <><circle cx="9" cy="8" r="3.5" /><path d="M2.5 20c.8-3.6 3.4-5.5 6.5-5.5s5.7 1.9 6.5 5.5" /><circle cx="17" cy="9" r="2.6" /><path d="M16.5 14.6c2.6.2 4.4 1.9 5 4.6" /></>,
  daha: <><circle cx="5" cy="12" r="1.6" /><circle cx="12" cy="12" r="1.6" /><circle cx="19" cy="12" r="1.6" /></>,
  profil: <><circle cx="12" cy="8" r="4" /><path d="M4 21c1-4.2 4.2-6.5 8-6.5s7 2.3 8 6.5" /></>,
  yazdir: <><path d="M7 8V3h10v5" /><rect x="3" y="8" width="18" height="9" rx="2" /><path d="M7 14h10v7H7z" /><path d="M17.5 11.5h.01" /></>,
};
const Simge = ({ ad }: { ad: string }) => <svg viewBox="0 0 24 24" aria-hidden="true">{SIMGE[ad]}</svg>;

export function Logo({ dil = VARSAYILAN_DIL }: { dil?: Dil }) {
  return (
    <Link className="logo" href={dilliYol(dil, '/')} aria-label={sozluk(dil).menu.logoEtiket}>
      {/* Logo: 3×3 lacivert kare, ortadaki hücre mavi */}
      <svg width="30" height="30" viewBox="0 0 28 28" aria-hidden="true">
        <rect x="1" y="1" width="26" height="26" rx="6" fill="#0B2545" />
        <path d="M10 1v26M18 1v26M1 10h26M1 18h26" stroke="#FFFFFF" strokeOpacity="0.35" strokeWidth="1.5" />
        <rect x="10" y="10" width="8" height="8" fill="#1F5FD1" />
      </svg>
      <b className="logo-yazi">MaviSudoku</b>
    </Link>
  );
}

/** serit: eski prop (ince günlük şeridi kaldırıldı); çağıran sayfalar bozulmasın diye kabul ediliyor */
export async function UstMenu({ oyuncu, aktif = null, seri = 0 }: { oyuncu: Oyuncu | null; aktif?: MenuAktif; seri?: number; serit?: boolean }) {
  const db = await veritabani();
  const davet = oyuncu?.tip === 'uye' ? await bekleyenDavetSayisi(db, oyuncu) : 0;
  const tekDokunus = oyuncu?.tip !== 'uye' && googleAyarli() ? process.env.GOOGLE_CLIENT_ID! : null;
  const dil = await istekDili(), t = sozluk(dil), y = (h: string) => dilliYol(dil, h);
  return (
    <header className="ust">
      {tekDokunus && <GoogleTekDokunus istemciId={tekDokunus} />}
      <div className="ust-ic">
        <Logo dil={dil} />
        <nav className="menu" aria-label={t.menu.anaMenu}>
          {menu(t).map((m) => (
            <Link key={m.id} href={y(m.href)} aria-current={aktif === m.id ? 'page' : undefined}>{m.ad}{m.id === 'arkadas' && davet > 0 && <span className="rozet-sayi" aria-label={yerineKoy(t.menu.yeniDavet, { n: davet })}>{davet}</span>}</Link>
          ))}
        </nav>
        <div className="ust-sag">
          {oyuncu?.tip === 'uye' ? (
            <>
              {seri > 0 && <span className="seri" title={t.menu.gunlukSeri}><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#FFA24C" strokeWidth="2.2" aria-hidden="true"><path d="M12 3c1 4 5 5 5 10a5 5 0 0 1-10 0c0-3 2-4 2-6 2 1 3 3 3 3" /></svg>{yerineKoy(t.menu.seriGun, { n: seri })}</span>}
              <Link className="cip" href={y('/profil')}><i aria-hidden="true">{oyuncu.rumuz.charAt(0).toUpperCase()}</i>{oyuncu.rumuz}</Link>
              <CikisButonu />
            </>
          ) : (
            <>
              {oyuncu && (
                <span className="cip misafir" title={yerineKoy(t.menu.misafirOynuyor, { ad: oyuncu.ad })} aria-label={yerineKoy(t.menu.misafirOynuyor, { ad: oyuncu.ad })}>
                  <i aria-hidden="true"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><circle cx="12" cy="8" r="4" /><path d="M4 21c1-4.2 4.2-6.5 8-6.5s7 2.3 8 6.5" /></svg></i>
                  <span className="cip-ad">{oyuncu.ad}</span>
                  <span className="cip-etiket" aria-hidden="true">{t.menu.misafir}</span>
                </span>
              )}
              <Link className="btn-cizgi giris-btn" href={y('/giris')}><span className="uzun-yazi">{t.menu.girisYap}</span><span className="kisa-yazi">{t.menu.giris}</span></Link>
              <Link className="btn-mavi kayit-btn" href={y('/kayit')}><span className="uzun-yazi">{t.menu.kayitUzun}</span><span className="kisa-yazi">{t.menu.kayitKisa}</span></Link>
            </>
          )}
          {/* Telefonda oyun sayfasında alt menü gizli: sayfalara bu menüden gidilir */}
          <details className="alt-daha oyun-menu">
            <summary aria-label={t.menu.menu}><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16" /></svg></summary>
            <div className="alt-daha-liste">
              {[
                { id: 'ana', ad: t.menu.anaSayfa, href: '/' },
                { id: 'gunluk', ad: t.menu.gunlukBulmaca, href: '/gunluk' },
                { id: 'siralama', ad: t.menu.siralama, href: '/siralama' },
                { id: 'arkadas', ad: t.menu.arkadaslaOynaKucuk, href: '/arkadas' },
                { id: 'yazdir', ad: t.menu.yazdir, href: '/yazdirilabilir' },
              ].map((m) => <Link key={m.id} href={y(m.href)}><Simge ad={m.id} />{m.ad}</Link>)}
              {oyuncu?.tip === 'uye' ? <Link href={y('/profil')}><Simge ad="profil" />{t.menu.profilim}</Link> : <Link href={y('/giris')}><Simge ad="profil" />{t.menu.girisYap}</Link>}
            </div>
          </details>
        </div>
      </div>
      <AcilirKapat />
      <SabitUst />
      {oyuncu?.tip === 'uye' && <Nabiz />}
      <nav className="alt-menu" aria-label={t.menu.hizliMenu}>
        {[
          { id: 'ana', ad: t.menu.anaSayfa, href: '/' },
          { id: 'gunluk', ad: t.menu.gunluk, href: '/gunluk' },
          { id: 'siralama', ad: t.menu.siralama, href: '/siralama' },
          { id: 'arkadas', ad: t.menu.arkadasla, href: '/arkadas' },
        ].map((m) => (
          <Link key={m.id} href={y(m.href)} aria-current={aktif === m.id ? 'page' : undefined}>
            <Simge ad={m.id} />{m.ad}
            {m.id === 'arkadas' && davet > 0 && <span className="rozet-sayi" aria-label={yerineKoy(t.menu.yeniDavet, { n: davet })}>{davet}</span>}
          </Link>
        ))}
        <Link href={y('/yazdirilabilir')} aria-current={aktif === 'yazdirilabilir' ? 'page' : undefined}><Simge ad="yazdir" />{t.menu.yazdir}</Link>
      </nav>
      {oyuncu?.tip === 'uye' && <DavetBildirimi />}
    </header>
  );
}
