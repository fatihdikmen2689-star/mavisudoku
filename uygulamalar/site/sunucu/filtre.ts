/**
 * Küfür ve hakaret filtresi: oda sohbeti için kullanılır.
 * Yöntem: metni sadeleştir (Türkçe karakter, 4→a gibi gizleme, tekrar eden harf), sonra
 *  - uzun ve ayırt edici kökleri metnin boşluksuz hâlinde ara,
 *  - kısa kelimeleri yalnızca tek başına bir kelime olarak ara (masum kelimeleri korumak için: "götür", "amca", "sikke").
 */

export type FiltreSonucu = 'temiz' | 'hafif' | 'agir' | 'iletisim';

const AGIR_KOKLER = ['orospu', 'siktir', 'sikis', 'sikik', 'yarrak', 'amcik', 'pezevenk', 'serefsiz', 'kahpe', 'gavat', 'puse'];
const AGIR_KELIMELER = new Set(['amk', 'aq', 'mk', 'oc', 'pic', 'got', 'ibne', 'sik', 'am', 'yarak', 'sikerim', 'amina', 'anani']);
const HAFIF_KELIMELER = new Set(['salak', 'aptal', 'gerizekali', 'mal', 'dangalak', 'ahmak', 'embesil', 'beyinsiz', 'oduncu', 'hiyar', 'ezik']);

export function sadelestir(metin: string): string {
  return metin
    .toLocaleLowerCase('tr')
    .replace(/ç/g, 'c').replace(/ğ/g, 'g').replace(/ı/g, 'i').replace(/ö/g, 'o').replace(/ş/g, 's').replace(/ü/g, 'u')
    .replace(/[4@]/g, 'a').replace(/3/g, 'e').replace(/[1!|]/g, 'i').replace(/0/g, 'o').replace(/[$5]/g, 's').replace(/7/g, 't')
    .replace(/(.)\1{2,}/g, '$1');
}

export function filtrele(metin: string): FiltreSonucu {
  const sade = sadelestir(metin);
  const kelimeler = sade.split(/[^a-z]+/).filter(Boolean);
  const bitisik = kelimeler.join('');
  // Harfler arasına nokta/boşluk koyarak gizleme: "s.i.k.t.i.r" → tek harflik kelimeler birleşince yakalanır
  const tekHarfler = sade.split(/[^a-z]+/).filter((k) => k.length === 1).join('');
  if (AGIR_KOKLER.some((k) => bitisik.includes(k) || tekHarfler.includes(k))) return 'agir';
  if (kelimeler.some((k) => AGIR_KELIMELER.has(k)) || (tekHarfler.length >= 2 && AGIR_KELIMELER.has(tekHarfler))) return 'agir';
  if (/https?:|www\.|\.com\b|\.net\b|@\w+\.\w+|(\d[\s.-]?){10,}/i.test(metin)) return 'iletisim';
  // Sosyal medya hesabı ya da mesajlaşma uygulamasına çağırma
  if (/(^|\s)@[\p{L}\d_.]{3,}/u.test(metin) || kelimeler.some((k) => ['instagram', 'insta', 'snapchat', 'snap', 'telegram', 'discord', 'whatsapp', 'wp', 'tiktok', 'numara', 'numaran', 'adres', 'adresin'].includes(k))) return 'iletisim';
  if (kelimeler.some((k) => HAFIF_KELIMELER.has(k))) return 'hafif';
  return 'temiz';
}

/**
 * Kopya süzgeci: bulmacayı bitiren (ya da bırakan) oyuncu, diğerleri oynarken sohbette sayı ya da yer tarif edemez.
 * Rakam, sıra sayısı ("üçüncü"), sayı adı ("yedi"), yön/yer sözcüğü ("sol", "satır", "köşe") ve ok işaretleri yakalanır.
 * "Bir" tek başına serbesttir ("bir dakika"), "sağ ol" teşekkür sayılır.
 */
const SAYI_ADLARI = new Set(['iki', 'uc', 'dort', 'bes', 'alti', 'yedi', 'sekiz', 'dokuz',
  'birinci', 'ikinci', 'ucuncu', 'dorduncu', 'besinci', 'altinci', 'yedinci', 'sekizinci', 'dokuzuncu',
  'birde', 'ikide', 'ucte', 'dortte', 'beste', 'altida', 'yedide', 'sekizde', 'dokuzda',
  'ikiyi', 'ucu', 'dordu', 'besi', 'altiyi', 'yediyi', 'sekizi', 'dokuzu', 'ikili', 'uclu', 'dortlu', 'besli', 'altili', 'yedili', 'sekizli', 'dokuzlu']);
const YON_KELIMELER = new Set(['sol', 'sola', 'solda', 'soldaki', 'soldan', 'solundaki', 'solunda',
  'sag', 'saga', 'sagda', 'sagdaki', 'sagdan', 'sagindaki', 'saginda',
  'ust', 'uste', 'ustte', 'ustteki', 'usten', 'ustten', 'ustunde', 'ustundeki', 'alt', 'alta', 'altta', 'alttaki', 'alttan', 'altinda', 'altindaki',
  'orta', 'ortada', 'ortadaki', 'ortadan', 'ortaya', 'dikey', 'yatay']);
const YON_KOKLER = ['satir', 'sutun', 'kutu', 'kose', 'capraz', 'hucre', 'yukari', 'asagi', 'kolon'];

export function kopyaMi(metin: string): boolean {
  if (/[1-9]/.test(metin)) return true;
  if (/[\u2190-\u21FF\u2B05-\u2B07\u27A1\u2934\u2935\u25B2-\u25BC]/u.test(metin)) return true;
  const kelimeler = sadelestir(metin).replace(/\bsag\s+ol/g, 'sagol').split(/[^a-z]+/).filter(Boolean);
  return kelimeler.some((k) => SAYI_ADLARI.has(k) || YON_KELIMELER.has(k) || YON_KOKLER.some((r) => k.startsWith(r)));
}
