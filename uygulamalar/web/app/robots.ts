import type { MetadataRoute } from 'next';

/** Test sunucusu (ör. *.vercel.app) arama motorlarına tamamen kapalı; yalnızca gerçek alan adı açılır */
// Ortam değişkeni derlemeden sonra da değişebilir: her istekte hesapla
export const dynamic = 'force-dynamic';

export const testSunucusu = () => !(process.env.SITE_URL ?? 'https://mavisudoku.com').includes('mavisudoku.com');

export default function robots(): MetadataRoute.Robots {
  const site = process.env.SITE_URL ?? 'https://mavisudoku.com';
  if (testSunucusu()) return { rules: [{ userAgent: '*', disallow: '/' }] };
  return {
    rules: [{ userAgent: '*', allow: '/', disallow: ['/api/', '/giris', '/kayit', '/profil'] }],
    sitemap: `${site}/sitemap.xml`,
  };
}
