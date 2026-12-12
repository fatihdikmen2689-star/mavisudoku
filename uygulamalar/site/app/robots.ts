import type { MetadataRoute } from 'next';

export const dynamic = 'force-dynamic';

/** Yalnızca gerçek alan adı arama motorlarına açık; test adresleri kapalı */
export default function robots(): MetadataRoute.Robots {
  const site = (process.env.SITE_URL ?? 'https://mavisudoku.com').replace(/\/$/, '');
  if (!/mavisudoku\.com/.test(site)) return { rules: [{ userAgent: '*', disallow: '/' }] };
  return { rules: [{ userAgent: '*', allow: '/', disallow: ['/api/', '/profil', '/yonetim'] }], sitemap: `${site}/sitemap.xml` };
}
