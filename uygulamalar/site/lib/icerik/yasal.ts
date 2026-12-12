/**
 * Yasal metinlerde geçen bilgiler. Yayına almadan önce VERI_SORUMLUSU doldurulmalı:
 * şahıs işletmesiyse ad soyad ve adres, şirketse ticaret unvanı, MERSİS numarası ve adres.
 * Doldurulmamış alan varsa sayfalarda kırmızı uyarı görünür ve yayın derlemesinde uyarı yazılır.
 */
export const VERI_SORUMLUSU = {
  /** Gerçek kişi ad soyadı ya da şirket unvanı */
  ad: 'Çiğdem Arıman',
  /** Tebligata elverişli açık adres */
  adres: 'Emko Sanayi Sitesi A5 Blok No:3, Eskişehir',
  /** Şirketse MERSİS numarası (şahıs işletmesinde boş kalabilir) */
  mersis: '',
  site: 'mavisudoku.com',
  kvkkEposta: 'iletisim@mavisudoku.com',
  iletisimEposta: 'iletisim@mavisudoku.com',
  destekEposta: 'iletisim@mavisudoku.com',
  /** Kayıtlı elektronik posta (KEP) adresi varsa */
  kep: '',
};

export const SON_GUNCELLEME = '12 Aralık 2026';

export const eksikBilgiVar = () => !VERI_SORUMLUSU.ad || !VERI_SORUMLUSU.adres;

/** Metinde gösterilecek veri sorumlusu adı; doldurulmadıysa açıkça belirtilir */
export const sorumluAdi = () => VERI_SORUMLUSU.ad || 'MaviSudoku (veri sorumlusunun adı henüz eklenmedi)';
