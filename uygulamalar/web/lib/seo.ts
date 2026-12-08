/** Arama motorları için ortak bilgiler: yapılandırılmış veri (schema.org) ve seviye metinleri */
import type { SeviyeId } from '@mavisudoku/motor';
import { INSTAGRAM } from '../bilesenler/Instagram.tsx';

export const siteKokAdresi = () => (process.env.SITE_URL ?? 'https://mavisudoku.com').replace(/\/$/, '');

/** <script type="application/ld+json"> içeriği; "</script" kaçışı yapılır */
export const ldMetni = (veri: unknown) => JSON.stringify(veri).replace(/</g, '\\u003c');

export function kurumVerisi() {
  const site = siteKokAdresi();
  return {
    '@type': 'Organization',
    '@id': `${site}/#kurum`,
    name: 'MaviSudoku',
    url: site,
    logo: `${site}/simge/simge-512.png`,
    ...(INSTAGRAM ? { sameAs: [`https://www.instagram.com/${INSTAGRAM}/`] } : {}),
  };
}

export function anaSayfaVerisi(sss: { s: string; c: string }[]) {
  const site = siteKokAdresi();
  return {
    '@context': 'https://schema.org',
    '@graph': [
      kurumVerisi(),
      { '@type': 'WebSite', '@id': `${site}/#site`, name: 'MaviSudoku', alternateName: 'Mavi Sudoku', url: site, inLanguage: 'tr', publisher: { '@id': `${site}/#kurum` } },
      {
        '@type': 'WebApplication',
        name: 'MaviSudoku',
        url: site,
        applicationCategory: 'GameApplication',
        genre: 'Bulmaca',
        operatingSystem: 'Web, Android, iOS',
        inLanguage: 'tr',
        isAccessibleForFree: true,
        offers: { '@type': 'Offer', price: '0', priceCurrency: 'TRY' },
        publisher: { '@id': `${site}/#kurum` },
      },
      { '@type': 'FAQPage', mainEntity: sss.map((x) => ({ '@type': 'Question', name: x.s, acceptedAnswer: { '@type': 'Answer', text: x.c } })) },
    ],
  };
}

export function yolVerisi(adimlar: [string, string][]) {
  const site = siteKokAdresi();
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: adimlar.map(([ad, yol], i) => ({ '@type': 'ListItem', position: i + 1, name: ad, item: site + yol })),
  };
}

export const ANA_SAYFA_SSS: { s: string; c: string }[] = [
  { s: 'MaviSudoku ücretsiz mi?', c: 'Evet. Tüm bulmacalar, seviyeler, günün sudokusu ve arkadaşlarla mücadele ücretsizdir. Üye olmadan hemen oynayabilirsin; üye olursan ilerlemen ve sıralamadaki yerin kaybolmaz.' },
  { s: 'Sudoku nasıl oynanır?', c: '9×9 ızgarada her satır, her sütun ve her 3×3 kutu 1\'den 9\'a kadar rakamları birer kez içermelidir. Verilen rakamlardan yola çıkarak boş hücreleri mantıkla doldurursun; tahmin gerekmez.' },
  { s: 'Hangi seviyeler var?', c: 'Çocuklar ve yeni başlayanlar için Mini 4×4 ve Mini 6×6; ardından Kolay, Orta, Zor, Uzman, Usta ve Ekstrem olmak üzere toplam sekiz seviye vardır. Her bulmacanın tek bir çözümü vardır.' },
  { s: 'Günün sudokusu nedir?', c: 'Her gün herkes aynı bulmacayı çözer. Süren günlük sıralamaya yazılır, böylece kendini diğer oyuncularla karşılaştırabilirsin. Her gün üst üste çözdükçe serin büyür.' },
  { s: 'Arkadaşımla aynı anda sudoku oynayabilir miyim?', c: 'Evet. Arkadaşına bir davet bağlantısı gönderirsin, aynı bulmacayı aynı anda çözersiniz; ilk bitiren kazanır. İstersen bir oda kurup kalabalık bir grupla da yarışabilirsin.' },
  { s: 'Sudokuyu yazdırabilir miyim?', c: 'Evet. Kolay, orta, zor, uzman ve usta seviyede 9×9 sudokuları; çocuklar için de 4×4, 6×6 ve büyük kutulu 9×9 sudokuları cevap anahtarıyla birlikte ücretsiz PDF olarak indirip yazdırabilirsin.' },
];

/** Seviye sayfalarının arama sonuçlarında görünen başlık ve açıklaması */
export const SEVIYE_SEO: Record<SeviyeId, { baslik: string; aciklama: string }> = {
  mini4: { baslik: '4×4 sudoku oyna: 4\'lü mini sudoku (çocuklar için)', aciklama: 'Çocuklar ve ilk kez deneyenler için 4×4 mini sudoku. Yalnızca 1-4 rakamları, kısa sürede biter. Ücretsiz, üyelik gerekmez.' },
  mini6: { baslik: '6×6 sudoku oyna: 6\'lı sudoku (çocuklar için)', aciklama: '1-6 rakamlarıyla 6×6 sudoku. Çocuklar için 4×4\'ten sonraki adım. Ücretsiz online oyna, üyelik gerekmez.' },
  kolay: { baslik: 'Kolay sudoku oyna: ücretsiz online, yeni başlayanlar için', aciklama: 'Yeni başlayanlar için kolay sudoku. Her gün yeni bulmaca, ipucu ve not modu. Ücretsiz online sudoku, üyelik gerekmez.' },
  orta: { baslik: 'Orta seviye sudoku oyna: ücretsiz online', aciklama: 'Orta zorlukta sudoku: gizli tekliler ve biraz not gerektirir. Ücretsiz online oyna, süreni sıralamada karşılaştır.' },
  zor: { baslik: 'Zor sudoku oyna: ücretsiz online', aciklama: 'Zor sudoku bulmacaları: işaretleme ve aday çiftleri gerektirir. Ücretsiz online oyna, en hızlılar arasına gir.' },
  uzman: { baslik: 'Uzman sudoku oyna: ücretsiz online', aciklama: 'Uzman seviye sudoku: gizli çiftler ve üçlüler. Deneyimli oyuncular için ücretsiz online bulmacalar.' },
  usta: { baslik: 'Usta seviye sudoku oyna: çok zor sudoku', aciklama: 'X-Wing, XY-Wing ve Swordfish gerektiren usta seviye sudoku. Ücretsiz online, her bulmacanın tek çözümü var.' },
  ekstrem: { baslik: 'Ekstrem sudoku oyna: en zor sudokular', aciklama: 'Bilinen tekniklerin yetmediği en zor sudoku bulmacaları. Kendini dene, rekorunu sıralamada gör. Ücretsiz online.' },
};
