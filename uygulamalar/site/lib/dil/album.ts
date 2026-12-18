/**
 * Kübi çıkartma albümünün bütün metinleri (çocuk modu, Mini 4×4 / 6×6).
 * Çeviri için tek yer: yeni bir dil eklemek için ALBUM_METIN'e o dilin nesnesini ekleyin.
 * Çıkartma, sayfa ve kostüm kimlikleri lib/album.ts'tedir; burada yalnızca adları var.
 */
import type { Dil } from './ayar.ts';

export interface AlbumSayfaMetin {
  ad: string;
  /** Kostümün adı ("Bahçıvan şapkası") */
  kostum: string;
  /** "… sonra Kübi {kostumTakinca}" ("bahçıvan şapkası takacak") */
  kostumTakacak: string;
  /** Sayfa dolunca başlık ("Kübi şapkasını taktı!") */
  kostumTakti: string;
  /** Albümde ödül cümlesi ("Kübi şapkasını taksın!") */
  kostumTaksin: string;
}

export interface AlbumMetin {
  baslik: string;
  sayac: (n: number, toplam: number) => string;
  dugme: string;
  dugmeEtiket: (n: number, toplam: number, yeni: number) => string;
  kapat: string;
  yeniCikartma: string;
  yapisti: (ad: string) => string;
  kalanKostum: (kalan: number, takacak: string) => string;
  albumuAc: string;
  sayfaDoldu: (sayfa: string) => string;
  artikKubinin: (kostum: string) => string;
  siradakiSayfa: (sayfa: string) => string;
  albumBitti: string;
  kostumDegistir: string;
  odul: (kostum: string) => string;
  odulKalan: (kalan: number, taksin: string) => string;
  odulKazanildi: string;
  giydir: string;
  giyiyor: string;
  cikar: string;
  kilitli: string;
  bosYer: string;
  dipnot: [string, string];
  sayfalar: Record<'meyve' | 'hayvan' | 'uzay', AlbumSayfaMetin>;
  cikartmalar: Record<string, string>;
}

const TR: AlbumMetin = {
  baslik: 'Kübi’nin albümü',
  sayac: (n, t) => `${n} / ${t} çıkartma`,
  dugme: 'Albüm',
  dugmeEtiket: (n, t, y) => `Kübi’nin albümü, ${n} / ${t} çıkartma${y ? `, ${y} yeni` : ''}`,
  kapat: 'Kapat',
  yeniCikartma: 'Yeni çıkartma!',
  yapisti: (ad) => `${ad} albüme yapıştı.`,
  kalanKostum: (k, takacak) => (k === 1 ? `Bir çıkartma sonra Kübi ${takacak}!` : `${k} çıkartma sonra Kübi ${takacak}!`),
  albumuAc: 'Albümü aç',
  sayfaDoldu: (s) => `${s} doldu!`,
  artikKubinin: (k) => `${k} artık Kübi’nin.`,
  siradakiSayfa: (s) => `Sıradaki sayfa: ${s}`,
  albumBitti: 'Albüm tamamlandı, bütün kostümler Kübi’nin!',
  kostumDegistir: 'Kübi’nin kostümünü değiştir',
  odul: (k) => `Sayfa ödülü: ${k}`,
  odulKalan: (k, taksin) => `${k} çıkartma daha topla, ${taksin}`,
  odulKazanildi: 'Bu kostümü kazandın.',
  giydir: 'Kübi’ye giydir',
  giyiyor: 'Kübi bunu giyiyor',
  cikar: 'Kostümü çıkar',
  kilitli: 'Kilitli',
  bosYer: 'Henüz yok',
  dipnot: ['Her çözdüğün çocuk bulmacası 1 çıkartma kazandırır.', 'Albüm bu cihazda saklanır.'],
  sayfalar: {
    meyve: { ad: 'Meyve bahçesi', kostum: 'Bahçıvan şapkası', kostumTakacak: 'bahçıvan şapkası takacak', kostumTakti: 'Kübi şapkasını taktı!', kostumTaksin: 'Kübi şapkasını taksın!' },
    hayvan: { ad: 'Hayvan dostlar', kostum: 'Kâşif şapkası', kostumTakacak: 'kâşif şapkası takacak', kostumTakti: 'Kübi şapkasını taktı!', kostumTaksin: 'Kübi şapkasını taksın!' },
    uzay: { ad: 'Uzay macerası', kostum: 'Uzay kaskı', kostumTakacak: 'uzay kaskı takacak', kostumTakti: 'Kübi kaskını taktı!', kostumTaksin: 'Kübi kaskını taksın!' },
  },
  cikartmalar: {
    elma: 'Elma', muz: 'Muz', uzum: 'Üzüm', portakal: 'Portakal', armut: 'Armut', cilek: 'Çilek', kiraz: 'Kiraz', karpuz: 'Karpuz',
    kedi: 'Kedi', kopek: 'Köpek', tavsan: 'Tavşan', ayi: 'Ayı', panda: 'Panda', tilki: 'Tilki', penguen: 'Penguen', baykus: 'Baykuş',
    roket: 'Roket', gezegen: 'Gezegen', yildiz: 'Yıldız', ay: 'Ay', uzayli: 'Uzaylı', ufo: 'Uçan daire', dunya: 'Dünya', kuyruklu: 'Kuyruklu yıldız',
  },
};

const TUMU: Partial<Record<Dil, AlbumMetin>> = { tr: TR };
export const albumMetin = (dil: Dil = 'tr'): AlbumMetin => TUMU[dil] ?? TR;
