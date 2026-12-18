import type { Metadata, Viewport } from 'next';
import '@fontsource-variable/inter';
import '../../globals.css';
import { Ust } from '../../../bilesenler/Ust.tsx';
import { Alt } from '../../../bilesenler/Alt.tsx';
import { CerezBandi } from '../../../bilesenler/CerezBandi.tsx';
import { Olcum } from '../../../bilesenler/Olcum.tsx';
import { ADSENSE_ISTEMCI, ANALYTICS_KIMLIK, ONAY_BETIGI } from '../../../lib/icerik/reklam.ts';
import { DIL, acikDilMi, type Dil } from '../../../lib/dil/ayar.ts';
import { arayuz } from '../../../lib/dil/arayuz.ts';
import { icerik } from '../../../lib/dil/icerik.ts';

/**
 * Yabancı dillerin kök düzeni (/es, /en …). Türkçe sayfaların düzeni app/(tr)/layout.tsx.
 * Tanınmayan bir ilk parça (/olmayan-sayfa) buraya düşer: Türkçe düzenle 404 gösterilir.
 */
const site = process.env.SITE_URL ?? 'https://mavisudoku.com';
const testSunucusu = !/mavisudoku\.com/.test(site);

type Parametre = { params: Promise<{ dil: string }> };

export async function generateMetadata({ params }: Parametre): Promise<Metadata> {
  const { dil } = await params;
  const ortak: Metadata = {
    metadataBase: new URL(site),
    applicationName: 'MaviSudoku',
    twitter: { card: 'summary_large_image' },
    formatDetection: { telephone: false },
    verification: { yandex: 'feb500b482341a15' },
    appleWebApp: { capable: true, title: 'MaviSudoku', statusBarStyle: 'default' },
    ...(ADSENSE_ISTEMCI ? { other: { 'google-adsense-account': ADSENSE_ISTEMCI } } : {}),
    ...(testSunucusu ? { robots: { index: false, follow: false } } : {}),
  };
  if (!acikDilMi(dil)) return { ...ortak, title: 'MaviSudoku' };
  const c = icerik(dil)!;
  return {
    ...ortak,
    title: { default: c.site.baslik, template: '%s · MaviSudoku' },
    description: c.site.aciklama,
    keywords: c.site.anahtar,
    openGraph: { siteName: 'MaviSudoku', locale: DIL[dil].og, type: 'website', images: [{ url: `/api/paylasim/${dil}`, width: 1200, height: 630 }] },
  };
}

export const viewport: Viewport = { themeColor: '#FFFFFF', width: 'device-width', initialScale: 1 };

export default async function DilDuzeni({ children, params }: { children: React.ReactNode } & Parametre) {
  const p = (await params).dil;
  const dil: Dil = acikDilMi(p) ? p : 'tr';
  return (
    <html lang={DIL[dil].hreflang}>
      <head>
        {(ADSENSE_ISTEMCI || ANALYTICS_KIMLIK) && <script dangerouslySetInnerHTML={{ __html: ONAY_BETIGI }} />}
        {ANALYTICS_KIMLIK && <script async src={`https://www.googletagmanager.com/gtag/js?id=${ANALYTICS_KIMLIK}`} />}
        {ANALYTICS_KIMLIK && <script dangerouslySetInnerHTML={{ __html: `gtag('js',new Date());gtag('config','${ANALYTICS_KIMLIK}');` }} />}
        {ADSENSE_ISTEMCI && <script async src={`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${ADSENSE_ISTEMCI}`} crossOrigin="anonymous" />}
      </head>
      <body>
        <a href="#icerik" className="atla">{arayuz(dil).genel.icerigeGec}</a>
        <Ust dil={dil} />
        <div id="icerik">{children}</div>
        <Alt dil={dil} />
        <CerezBandi dil={dil} />
        <Olcum />
      </body>
    </html>
  );
}
