import type { NextConfig } from 'next';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const burasi = dirname(fileURLToPath(import.meta.url));

const ayar: NextConfig = {
  serverExternalPackages: ['pg', '@electric-sql/pglite', 'pdf-lib', '@pdf-lib/fontkit'],
  poweredByHeader: false,
  outputFileTracingRoot: join(burasi, '..', '..'),
  outputFileTracingIncludes: { '/**': ['./sunucu/yazitipi/**'] },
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
