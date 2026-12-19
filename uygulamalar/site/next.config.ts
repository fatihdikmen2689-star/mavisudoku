import type { NextConfig } from 'next';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const burasi = dirname(fileURLToPath(import.meta.url));

const ayar: NextConfig = {
  serverExternalPackages: ['pg', '@electric-sql/pglite', 'pdf-lib', '@pdf-lib/fontkit', 'nodemailer'],
  poweredByHeader: false,
  outputFileTracingRoot: join(burasi, '..', '..'),
  outputFileTracingIncludes: { '/**': ['./sunucu/yazitipi/**', './sunucu/maskot/**'] },
  /** Eski sitenin Google'da kayıtlı adresleri ve www → asıl alan adı (kalıcı yönlendirme) */
  async redirects() {
    return [
      { source: '/:yol*', has: [{ type: 'host', value: 'www.mavisudoku.com' }], destination: 'https://mavisudoku.com/:yol*', permanent: true },
      { source: '/oda/:kod', destination: '/arkadasinla-sudoku-oyna/:kod', permanent: true },
      { source: '/mac/:id', destination: '/arkadasinla-sudoku-oyna', permanent: true },
      { source: '/kayit', destination: '/giris?kayit=1', permanent: true },
      { source: '/kayit/google', destination: '/giris', permanent: true },
      { source: '/sifremi-unuttum', destination: '/giris?unuttum=1', permanent: false },
      { source: '/cevrimdisi', destination: '/', permanent: true },
      // Adresler '…-sudoku-oyna' biçimine geçti (2026-12-14); eski adresler kalıcı yönlenir
      { source: '/gunluk', destination: '/gunluk-sudoku-oyna', permanent: true },
      { source: '/arkadas', destination: '/arkadasinla-sudoku-oyna', permanent: true },
      { source: '/arkadas/:kod', destination: '/arkadasinla-sudoku-oyna/:kod', permanent: true },
      { source: '/seviyeler', destination: '/sudoku-seviyeleri', permanent: true },
      { source: '/siralama', destination: '/sudoku-siralamasi', permanent: true },
      { source: '/kazik-sudoku', destination: '/kazik-sudoku-oyna', permanent: true },
      { source: '/blog', destination: '/sudoku-blog', permanent: true },
      { source: '/yazdirilabilir', destination: '/yazdirilabilir-sudoku', permanent: true },
      { source: '/taktikler', destination: '/sudoku-taktikleri', permanent: true },
      { source: '/taktikler/:slug', destination: '/sudoku-taktikleri/:slug', permanent: true },
      { source: '/oyna/mini4', destination: '/4x4-sudoku-oyna', permanent: true },
      { source: '/oyna/mini6', destination: '/6x6-sudoku-oyna', permanent: true },
      { source: '/oyna/:seviye(kolay|orta|zor|uzman|usta|ekstrem)', destination: '/:seviye-sudoku-oyna', permanent: true },
    ];
  },
  async headers() {
    const ortak = [
      { key: 'X-Content-Type-Options', value: 'nosniff' },
      { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
    ];
    return [
      // Günün sudokusu kutusu (/embed) dışındaki bütün sayfalar başka sitelerde çerçeve içinde açılamaz
      { source: '/((?!embed(?:/|$)).*)', headers: [...ortak, { key: 'X-Frame-Options', value: 'SAMEORIGIN' }] },
      // Kutu her sitede çerçeve içinde açılabilir ve arama motorlarında dizine eklenmez
      {
        source: '/embed/:yol*',
        headers: [
          ...ortak,
          { key: 'Content-Security-Policy', value: 'frame-ancestors *' },
          { key: 'X-Robots-Tag', value: 'noindex' },
        ],
      },
    ];
  },
};
export default ayar;
