import type { NextConfig } from 'next';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const burasi = dirname(fileURLToPath(import.meta.url));

const ayar: NextConfig = {
  transpilePackages: ['@mavisudoku/motor'],
  serverExternalPackages: ['@electric-sql/pglite', 'pg', 'pdf-lib', '@pdf-lib/fontkit'],
  poweredByHeader: false,
  // Monorepo: sunucuya giden dosyalar depo kökünden izlenir; çalışma anında okunan dosyalar elle eklenir
  outputFileTracingRoot: join(burasi, '..', '..'),
  outputFileTracingIncludes: {
    '/**': ['./sunucu/sema.sql', './sunucu/yazitipi/**', '../../veri/havuz.json'],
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
