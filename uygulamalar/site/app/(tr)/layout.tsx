import type { Metadata, Viewport } from 'next';
import '@fontsource-variable/inter';
import '../globals.css';
import { Govde } from '../../bilesenler/Govde.tsx';
import { dilAl } from '../../sunucu/dil.ts';
import { icerik } from '../../lib/dil/icerik.ts';
import { DIL } from '../../lib/dil/ayar.ts';
import { ADSENSE_ISTEMCI } from '../../lib/icerik/reklam.ts';

const site = process.env.SITE_URL ?? 'https://mavisudoku.com';
const testSunucusu = !/mavisudoku\.com/.test(site);

const TR_META: Metadata = {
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

/** Yabancı dilde site başlığı, açıklama ve anahtar kelimeler o dilin içerik paketinden */
export async function generateMetadata(): Promise<Metadata> {
  const dil = await dilAl();
  if (dil === 'tr') return TR_META;
  const c = icerik(dil)!;
  return { ...TR_META, title: { default: c.site.baslik, template: '%s · MaviSudoku' }, description: c.site.aciklama, keywords: c.site.anahtar, openGraph: { siteName: 'MaviSudoku', locale: DIL[dil].og, type: 'website', images: [{ url: `/api/paylasim/${dil}`, width: 1200, height: 630 }] } };
}

export const viewport: Viewport = { themeColor: '#FFFFFF', width: 'device-width', initialScale: 1 };

export default function KokDuzen({ children }: { children: React.ReactNode }) {
  return <Govde>{children}</Govde>;
}
