import type { NextConfig } from 'next';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const burasi = dirname(fileURLToPath(import.meta.url));

const ayar: NextConfig = {
  serverExternalPackages: ['pg', '@electric-sql/pglite', 'pdf-lib', '@pdf-lib/fontkit'],
  poweredByHeader: false,
  outputFileTracingRoot: join(burasi, '..', '..'),
  outputFileTracingIncludes: { '/**': ['./sunucu/yazitipi/**'] },
  /** Eski sitenin Google'da kayıtlı adresleri ve www → asıl alan adı (kalıcı yönlendirme) */
  async redirects() {
    return [
      { source: '/:yol*', has: [{ type: 'host', value: 'www.mavisudoku.com' }], destination: 'https://mavisudoku.com/:yol*', permanent: true },
      { source: '/oda/:kod', destination: '/arkadas/:kod', permanent: true },
      { source: '/mac/:id', destination: '/arkadas', permanent: true },
      { source: '/kayit', destination: '/giris', permanent: true },
      { source: '/kayit/google', destination: '/giris', permanent: true },
      { source: '/sifremi-unuttum', destination: '/giris', permanent: true },
      { source: '/sifre-yenile', destination: '/giris', permanent: true },
      { source: '/cevrimdisi', destination: '/', permanent: true },
    ];
  },
  async headers() {
    return [{
      source: '/:yol*',
      headers: [
        { key: 'X-Content-Type-Options', value: 'nosniff' },
        { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
        { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
      ],
    }];
  },
};
export default ayar;
