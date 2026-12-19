import type { Metadata, Viewport } from 'next';
import '@fontsource-variable/inter';
import '../../kutu.css';
import { DIL, acikDilMi, type Dil } from '../../../../lib/dil/ayar.ts';

/**
 * Başka sitelere eklenen günün sudokusu kutusunun düzeni.
 * Üst menü, alt bilgi, çerez bandı, reklam ve ölçüm yok; dizine eklenmez.
 */
const site = process.env.SITE_URL ?? 'https://mavisudoku.com';

export const metadata: Metadata = {
  metadataBase: new URL(site),
  robots: { index: false, follow: true },
};

export const viewport: Viewport = { themeColor: '#FFFFFF', width: 'device-width', initialScale: 1 };

type Parametre = { params: Promise<{ dil?: string[] }> };

export default async function KutuDuzeni({ children, params }: { children: React.ReactNode } & Parametre) {
  const p = (await params).dil?.[0];
  const dil: Dil = acikDilMi(p) ? p : 'tr';
  return (
    <html lang={DIL[dil].hreflang}>
      <body>{children}</body>
    </html>
  );
}
