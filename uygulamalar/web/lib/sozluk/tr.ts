/**
 * Türkçe sözlük: arayüz yazılarının kaynağı. Diğer diller aynı yapıyı (Sozluk tipi) doldurur.
 * {ad} gibi yer tutucular yerineKoy() ile doldurulur.
 */
export const tr = {
  menu: {
    anaMenu: 'Ana menü',
    hizliMenu: 'Hızlı menü',
    menu: 'Menü',
    anaSayfa: 'Ana sayfa',
    gunluk: 'Günlük',
    gunlukBulmaca: 'Günlük bulmaca',
    arkadaslaOyna: 'Arkadaşla Oyna',
    arkadaslaOynaKucuk: 'Arkadaşla oyna',
    arkadasla: 'Arkadaşla',
    siralama: 'Sıralama',
    yazdir: 'Yazdır',
    profilim: 'Profilim',
    girisYap: 'Giriş yap',
    giris: 'Giriş',
    kayitUzun: 'Ücretsiz kayıt ol',
    kayitKisa: 'Kayıt ol',
    logoEtiket: 'MaviSudoku ana sayfa',
    gunlukSeri: 'Günlük seri',
    seriGun: '{n} gün',
    yeniDavet: '{n} yeni davet',
    misafirOynuyor: 'Misafir olarak oynuyorsun: {ad}',
    misafir: 'Misafir',
  },
  alt: {
    etiket: 'Alt bilgi',
    hakkimizda: 'Hakkımızda',
    iletisim: 'İletişim',
    kurallar: 'Sudoku kuralları',
    cozucu: 'Sudoku çözücü',
    kazik: 'Kazık sudoku',
    yazdirilabilir: 'Yazdırılabilir sudoku',
    taktikler: 'Taktikler',
    gizlilik: 'Gizlilik politikası',
    cerezler: 'Çerez politikası',
    kosullar: 'Kullanım koşulları',
    cerezTercihleri: 'Çerez tercihlerim',
  },
  cerez: {
    baslik: 'Çerezleri nasıl kullanalım?',
    uzun: 'Oyununu kaydetmek için gerekli çerezleri her zaman kullanırız. Reklamları kişiselleştirmek ve siteyi ölçmek için iznini isteriz. ',
    kisa: 'Gerekli çerezler hep açık; reklam ve ölçüm için iznini isteriz. ',
    politika: 'Çerez politikası',
    gerekli: 'Yalnızca gerekli',
    tumu: 'Tümünü kabul et',
  },
  seviye: {
    mini4: 'Mini 4×4', mini6: 'Mini 6×6', kolay: 'Kolay', orta: 'Orta', zor: 'Zor', uzman: 'Uzman', usta: 'Usta', ekstrem: 'Ekstrem',
  },
};

/** Sözlük yapısı: diğer diller aynı anahtarları string değerlerle doldurur */
type Metinler<T> = { [K in keyof T]: T[K] extends string ? string : Metinler<T[K]> };
export type Sozluk = Metinler<typeof tr>;
