import type { MetadataRoute } from 'next';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'MaviSudoku',
    short_name: 'MaviSudoku',
    description: 'Ücretsiz Türkçe sudoku: her gün yeni bulmaca, 8 seviye, açıklamalı ipucu.',
    lang: 'tr',
    start_url: '/?kaynak=ana-ekran',
    scope: '/',
    display: 'standalone',
    background_color: '#FFFFFF',
    theme_color: '#FFFFFF',
    categories: ['games', 'puzzle', 'education'],
    icons: [
      { src: '/simge/mavisudoku-192.png', sizes: '192x192', type: 'image/png' },
      { src: '/simge/mavisudoku-512.png', sizes: '512x512', type: 'image/png' },
      { src: '/simge/mavisudoku-maskable-512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' },
    ],
    shortcuts: [{ name: 'Günün sudokusu', url: '/gunluk-sudoku-oyna' }, { name: 'Kolay bulmaca', url: '/kolay-sudoku-oyna' }],
  };
}
