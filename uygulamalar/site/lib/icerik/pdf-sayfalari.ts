/** Seviye seviye yazdırılabilir sudoku PDF sayfaları (/yazdirilabilir/kolay-sudoku-pdf vb.) */
export type PdfSayfaSeviye = 'kolay' | 'orta' | 'zor' | 'uzman' | 'usta';

export interface PdfSayfasi {
  seviye: PdfSayfaSeviye;
  slug: string;
  /** Menü ve bağlantılarda kısa ad */
  ad: string;
  baslik: string;
  aciklama: string;
  h1: string;
  giris: string;
  paragraflar: string[];
  oyna: [string, string];
}

export const PDF_SAYFALARI: PdfSayfasi[] = [
  {
    seviye: 'kolay', slug: 'kolay-sudoku-pdf', ad: 'Kolay sudoku PDF',
    baslik: 'Kolay sudoku PDF indir: yeni başlayanlar için, cevaplı',
    aciklama: 'Ücretsiz kolay sudoku PDF: 8 bulmaca, A4, sonda cevap anahtarı. Yeni başlayanlar, çocuklar ve büyükler için yazdırılabilir 9×9 sudoku. Her gün yeni set.',
    h1: 'Kolay sudoku PDF',
    giris: 'Yeni başlayanlar için 8 kolay 9×9 sudoku, A4 kâğıda iki sayfa. Cevap anahtarı son sayfada. Ücretsiz, üyelik gerekmez.',
    paragraflar: [
      'Kolay sudokularda verilen rakam sayısı fazladır; her boş hücre tarama ya da tek aday yöntemiyle bulunur ve not almak gerekmez. İlk kez sudoku çözen yetişkinler, sudokuya 4×4 ve 6×6 ile başlamış çocuklar ve kısa bir zihin molası isteyenler için uygundur.',
      'Bulmacalar her gün yenilenir. "Başka bulmacalar" düğmesiyle istediğin kadar farklı set indirebilir, sınıfta ya da evde kitap almadan kullanabilirsin.',
    ],
    oyna: ['Kolay sudoku oyna', '/kolay-sudoku-oyna'],
  },
  {
    seviye: 'orta', slug: 'orta-sudoku-pdf', ad: 'Orta sudoku PDF',
    baslik: 'Orta seviye sudoku PDF indir: ücretsiz, cevaplı',
    aciklama: 'Ücretsiz orta seviye sudoku PDF: 8 bulmaca, A4, cevap anahtarı dahil. Gizli tekli ve biraz not gerektiren yazdırılabilir 9×9 sudoku.',
    h1: 'Orta seviye sudoku PDF',
    giris: 'Kolay sudokuyu rahat çözenler için 8 orta seviye 9×9 sudoku, iki sayfa A4. Cevap anahtarı son sayfada.',
    paragraflar: [
      'Orta seviyede verilen rakamlar azalır ve tarama tek başına yetmez. Bir rakamın satırda, sütunda ya da kutuda gidebileceği tek yeri bulduğun gizli tekli yöntemi devreye girer; birkaç hücreye kurşun kalemle not almak işini kolaylaştırır.',
      'Kâğıtta takıldığında cevap anahtarına bakmadan önce satır satır tarama yapmayı dene. Yöntemleri adım adım görmek için gizli tekli rehberine göz atabilirsin.',
    ],
    oyna: ['Orta seviye sudoku oyna', '/orta-sudoku-oyna'],
  },
  {
    seviye: 'zor', slug: 'zor-sudoku-pdf', ad: 'Zor sudoku PDF',
    baslik: 'Zor sudoku PDF indir: ücretsiz, cevap anahtarlı',
    aciklama: 'Ücretsiz zor sudoku PDF: 8 bulmaca, A4, cevap anahtarı dahil. İşaretleme ve aday çifti gerektiren, tek çözümlü yazdırılabilir 9×9 sudoku.',
    h1: 'Zor sudoku PDF',
    giris: 'Deneyimli oyuncular için 8 zor 9×9 sudoku, iki sayfa A4. Her bulmacanın tek çözümü var; cevap anahtarı son sayfada.',
    paragraflar: [
      'Zor sudokularda aday işaretlemek şarttır. İşaretleme (kilitli aday) ve aday çiftleri gibi teknikler olmadan ilerlemek zordur, ama hiçbir bulmaca tahmin gerektirmez; her adım mantıkla bulunur.',
      'Kâğıtta çözerken her hücrenin köşesine küçük adaylar yaz ve rakam yerleştikçe sil. Takıldığın bir hamleyi ekranda açıklamalı ipucuyla görmek için zor sudoku sayfasını kullanabilirsin.',
    ],
    oyna: ['Zor sudoku oyna', '/zor-sudoku-oyna'],
  },
  {
    seviye: 'uzman', slug: 'uzman-sudoku-pdf', ad: 'Uzman sudoku PDF',
    baslik: 'Uzman sudoku PDF indir: ücretsiz, cevap anahtarlı',
    aciklama: 'Ücretsiz uzman seviye sudoku PDF: 8 bulmaca, A4, cevap anahtarı dahil. Gizli çiftler ve üçlüler gerektiren yazdırılabilir 9×9 sudoku.',
    h1: 'Uzman sudoku PDF',
    giris: 'Sudokuda iddialı olanlar için 8 uzman seviye 9×9 bulmaca, iki sayfa A4. Cevap anahtarı son sayfada.',
    paragraflar: [
      'Uzman bulmacalarda verilen rakam sayısı azdır ve ilk hamleyi bulmak bile düşünmeyi gerektirir. Gizli çiftler, aday üçlüleri ve düzenli not takibi bu seviyenin anahtarıdır.',
      'Uzun bir yolculuk ya da sakin bir akşam için iyi bir seçimdir. Teknikleri tazelemek istersen sudoku çözme yöntemleri rehberine göz at.',
    ],
    oyna: ['Uzman sudoku oyna', '/uzman-sudoku-oyna'],
  },
  {
    seviye: 'usta', slug: 'cok-zor-sudoku-pdf', ad: 'Çok zor sudoku PDF',
    baslik: 'Çok zor sudoku PDF indir: usta seviye, cevaplı',
    aciklama: 'Ücretsiz çok zor sudoku PDF: usta seviye 8 bulmaca, A4, cevap anahtarı dahil. X-Wing ve XY-Wing gerektiren yazdırılabilir 9×9 sudoku.',
    h1: 'Çok zor sudoku PDF (usta seviye)',
    giris: 'En zorlu kâğıt bulmacaları arayanlar için 8 usta seviye 9×9 sudoku, iki sayfa A4. Cevap anahtarı son sayfada.',
    paragraflar: [
      'Usta seviye bulmacalar X-Wing, XY-Wing ve Swordfish gibi ileri teknikler gerektirir. Eksiksiz aday notu tutmadan çözmek neredeyse imkânsızdır; yine de her bulmacanın tek çözümü vardır ve hepsi mantıkla çözülür.',
      'X-Wing kalıbını öğrenmek usta bulmacaların kilidini açar. Takıldığın bir bulmacayı sudoku çözücüye girip bir adım ilerleyebilir, kalanını kendin bitirebilirsin.',
    ],
    oyna: ['Usta seviye sudoku oyna', '/usta-sudoku-oyna'],
  },
];

export const pdfSayfasi = (slug: string) => PDF_SAYFALARI.find((p) => p.slug === slug);
