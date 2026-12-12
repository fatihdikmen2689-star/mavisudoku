import type { Metadata, Viewport } from 'next';
import '@fontsource-variable/inter';
// Stiller sırayla yüklenir; sonraki dosya öncekinin kurallarını ezebilir
import './stiller/01-temel.css';
import './stiller/02-hareket.css';
import './stiller/03-oyun.css';
import './stiller/04-maskot-sonuc.css';
import './stiller/05-ust-bar-rakam.css';
import './stiller/06-ana-sayfa.css';
import './stiller/07-menu.css';
import './stiller/08-telefon.css';
import './stiller/09-ana-sayfa-2.css';
import './stiller/10-sabit.css';
import './stiller/11-cozucu.css';
import './stiller/11-kare-seviye.css';
import './stiller/12-hafif.css';
import './stiller/13-kontrol-panel.css';
import './stiller/14-kazik.css';
import { SwKayit } from '../bilesenler/SwKayit.tsx';
import { testSunucusu } from '../lib/ortam.ts';
import { HataDinleyici } from '../bilesenler/HataDinleyici.tsx';
import { YuklemeCubugu } from '../bilesenler/YuklemeCubugu.tsx';
import { Suspense } from 'react';
import { AltBilgi } from '../bilesenler/AltBilgi.tsx';
import { CerezBandi } from '../bilesenler/CerezBandi.tsx';
import { ADSENSE_ISTEMCI, ONAY_BETIGI } from '../lib/reklam.ts';
import { Olcum } from '../bilesenler/Olcum.tsx';
import { eksikBilgiVar } from '../lib/yasal.ts';
import { istekDili } from '../sunucu/dil.ts';
import { DilSaglayici } from '../bilesenler/DilSaglayici.tsx';

if (process.env.NODE_ENV === 'production' && eksikBilgiVar()) console.warn('[yasal] lib/yasal.ts içinde veri sorumlusunun adı ve adresi eksik: yayından önce doldurun.');

export const metadata: Metadata = {
  metadataBase: new URL(process.env.SITE_URL ?? 'https://mavisudoku.com'),
  title: { default: 'MaviSudoku · Ücretsiz online sudoku', template: '%s · MaviSudoku' },
  description: 'Her gün yeni bir sudoku. Mini, Kolay, Orta, Zor, Uzman, Usta ve Ekstrem seviyelerde çöz; her bulmacanın kendi sıralamasında yerini gör.',
  openGraph: { siteName: 'MaviSudoku', locale: 'tr_TR', type: 'website' },
  // Google bu etiketi sıralamada kullanmaz (2009'dan beri); zararı yok, diğer bazı arama motorları okuyabilir
  keywords: ['sudoku', 'su doku', 'sudoku oyna', 'su doku oyna', 'ücretsiz sudoku oyna', 'online sudoku', 'sudoku oyunu', 'mini sudoku', 'mini su doku oyna', '4x4 sudoku', '6x6 sudoku', 'kolay sudoku', 'zor sudoku', 'zor su doku oyna', 'uzman sudoku', 'ekstrem sudoku', 'arkadaşlarınla sudoku oyna', 'arkadaşlarınla su doku oyna', 'birlikte su doku oyna', 'günlük sudoku', 'günün sudokusu', 'sudoku yazdır', 'su doku yazdır', 'sudoku pdf', 'sudoku indir', 'sudoku nasıl oynanır', 'su doku nasıl oynanır', 'sudoku çöz', 'sudoku çözücü', 'sudoku örnekleri', 'kazık sudoku', 'killer sudoku', 'mavi sudoku'],
  twitter: { card: 'summary_large_image' },
  formatDetection: { telephone: false },
  applicationName: 'MaviSudoku',
  // Test sunucusu dizine eklenmesin
  ...(testSunucusu() ? { robots: { index: false, follow: false } } : {}),
  appleWebApp: { capable: true, title: 'MaviSudoku', statusBarStyle: 'black-translucent' },
  icons: { icon: [{ url: '/favicon.ico', sizes: '48x48' }, { url: '/simge/simge-96.png', sizes: '96x96', type: 'image/png' }, { url: '/simge/simge-192.png', sizes: '192x192', type: 'image/png' }], apple: '/simge/apple.png' },
};

export const viewport: Viewport = { themeColor: '#0B2545', width: 'device-width', initialScale: 1 };

const HAFIF_BETIK = `try{var n=navigator,c=n.connection;if((n.hardwareConcurrency&&n.hardwareConcurrency<=4&&(n.deviceMemory||4)<=4)||(c&&c.saveData))document.documentElement.classList.add('hafif')}catch(e){}`;

export default async function KokDuzen({ children }: { children: React.ReactNode }) {
  const dil = await istekDili();
  return (
    <html lang={dil} suppressHydrationWarning>
      <head>
        {/* Zayıf cihaz ya da veri tasarrufu: süs animasyonları kapanır (html.hafif) */}
        <script dangerouslySetInnerHTML={{ __html: HAFIF_BETIK }} />
        {ADSENSE_ISTEMCI && <script dangerouslySetInnerHTML={{ __html: ONAY_BETIGI }} />}
        {ADSENSE_ISTEMCI && <script async src={`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${ADSENSE_ISTEMCI}`} crossOrigin="anonymous" />}
      </head>
      <body>
        <DilSaglayici dil={dil}>
        <Olcum />
        {children}
        <AltBilgi />
        <CerezBandi />
        <Suspense fallback={null}><YuklemeCubugu /></Suspense>
        <SwKayit />
        <HataDinleyici />
        </DilSaglayici>
      </body>
    </html>
  );
}
