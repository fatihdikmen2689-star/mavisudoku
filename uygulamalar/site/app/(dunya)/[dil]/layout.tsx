import type { Metadata, Viewport } from 'next';
import '@fontsource-variable/inter';
import '../../globals.css';
import { Govde } from '../../../bilesenler/Govde.tsx';
import { ADSENSE_ISTEMCI } from '../../../lib/icerik/reklam.ts';
import { DIL, acikDilMi } from '../../../lib/dil/ayar.ts';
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

export default function DilDuzeni({ children }: { children: React.ReactNode }) {
  return <Govde>{children}</Govde>;
}
