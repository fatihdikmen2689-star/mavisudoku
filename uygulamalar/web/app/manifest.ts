import type { MetadataRoute } from 'next';

/** "Ana ekrana ekle": telefonda uygulama gibi tam ekran açılır */
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'MaviSudoku',
    short_name: 'MaviSudoku',
    description: 'Ücretsiz Türkçe sudoku: her gün yeni bulmaca, sıralama ve arkadaşınla maç. İnternet yokken de oynanır.',
    lang: 'tr',
    start_url: '/?kaynak=ana-ekran',
    scope: '/',
    display: 'standalone',
    orientation: 'portrait',
    background_color: '#F3F7FC',
    theme_color: '#0B2545',
    categories: ['games', 'puzzle', 'education'],
    icons: [
      { src: '/simge/simge-192.png', sizes: '192x192', type: 'image/png' },
      { src: '/simge/simge-512.png', sizes: '512x512', type: 'image/png' },
      { src: '/simge/simge-maskable-512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' },
    ],
    shortcuts: [
      { name: 'Günün sudokusu', url: '/gunluk' },
      { name: 'Kolay bulmaca', url: '/oyna/kolay' },
      { name: 'Sıralama', url: '/siralama' },
    ],
  };
}
