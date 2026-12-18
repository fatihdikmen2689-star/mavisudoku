import type { Metadata, Viewport } from 'next';
import '@fontsource-variable/inter';
import '../globals.css';
import { Ust } from '../../bilesenler/Ust.tsx';
import { Alt } from '../../bilesenler/Alt.tsx';
import { CerezBandi } from '../../bilesenler/CerezBandi.tsx';
import { Olcum } from '../../bilesenler/Olcum.tsx';
import { KarsilasmayaDon } from '../../bilesenler/KarsilasmayaDon.tsx';
import { KisiMenusu } from '../../bilesenler/Kisi.tsx';
import { HataBildirPenceresi } from '../../bilesenler/HataBildir.tsx';
import { ADSENSE_ISTEMCI, ANALYTICS_KIMLIK, ONAY_BETIGI } from '../../lib/icerik/reklam.ts';

const site = process.env.SITE_URL ?? 'https://mavisudoku.com';
const testSunucusu = !/mavisudoku\.com/.test(site);

export const metadata: Metadata = {
  metadataBase: new URL(site),
  title: { default: 'Sudoku (su doku) oyna: ücretsiz online sudoku · MaviSudoku', template: '%s · MaviSudoku' },
  description: 'Ücretsiz online sudoku (su doku) oyna: her gün yeni bulmaca, 8 seviye, açıklamalı ipucu ve not modu. Üyelik gerekmez, telefonda ve bilgisayarda oynanır.',
  keywords: ['su doku', 'su doku oyna', 'sudoku', 'sudoku oyna', 'ücretsiz sudoku oyna', 'sudoku oyna ücretsiz', 'online sudoku', 'sudoku online', 'sudoku oyunu', 'sudoku oyunları', 'sudoku oyunları oyna', 'sudoku çöz', 'sudoku çözümü', 'sudoku çözücü', 'sudoku nasıl oynanır', 'su doku nasıl oynanır', 'sudoku nasıl çözülür', 'sudoku nedir', 'sudoku bulmaca', 'sudoku bulmacaları', 'sudoku pdf', 'sudoku indir', 'sudoku indir ücretsiz', 'sudoku yazdır', 'su doku yazdır', 'sudoku örnekleri', 'kolay sudoku', 'sudoku kolay', 'zor sudoku', 'zor su doku oyna', 'uzman sudoku', 'ekstrem sudoku', 'sudoku extreme', 'mini sudoku', 'mini su doku oyna', '4x4 sudoku', '6x6 sudoku', '1. sınıf sudoku', '1 sınıf sudoku oyna', '2. sınıf sudoku', '3. sınıf sudoku', 'kazık sudoku', 'killer sudoku', 'günlük sudoku', 'günün sudokusu', 'arkadaşlarınla sudoku oyna', 'arkadaşlarınla su doku oyna', 'birlikte su doku oyna'],
  applicationName: 'MaviSudoku',
  openGraph: { siteName: 'MaviSudoku', locale: 'tr_TR', type: 'website' },
  twitter: { card: 'summary_large_image' },
  formatDetection: { telephone: false },
  verification: { yandex: 'feb500b482341a15' },
  appleWebApp: { capable: true, title: 'MaviSudoku', statusBarStyle: 'default' },
  ...(ADSENSE_ISTEMCI ? { other: { 'google-adsense-account': ADSENSE_ISTEMCI } } : {}),
  ...(testSunucusu ? { robots: { index: false, follow: false } } : {}),
};

export const viewport: Viewport = { themeColor: '#FFFFFF', width: 'device-width', initialScale: 1 };

export default function KokDuzen({ children }: { children: React.ReactNode }) {
  return (
    <html lang="tr">
      <head>
        {(ADSENSE_ISTEMCI || ANALYTICS_KIMLIK) && <script dangerouslySetInnerHTML={{ __html: ONAY_BETIGI }} />}
        {ANALYTICS_KIMLIK && <script async src={`https://www.googletagmanager.com/gtag/js?id=${ANALYTICS_KIMLIK}`} />}
        {ANALYTICS_KIMLIK && <script dangerouslySetInnerHTML={{ __html: `gtag('js',new Date());gtag('config','${ANALYTICS_KIMLIK}');` }} />}
        {ADSENSE_ISTEMCI && <script async src={`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${ADSENSE_ISTEMCI}`} crossOrigin="anonymous" />}
      </head>
      <body>
        <a href="#icerik" className="atla">İçeriğe geç</a>
        <Ust />
        <KarsilasmayaDon />
        <div id="icerik">{children}</div>
        <Alt />
        <KisiMenusu />
        <HataBildirPenceresi />
        <CerezBandi />
        <Olcum />
      </body>
    </html>
  );
}
