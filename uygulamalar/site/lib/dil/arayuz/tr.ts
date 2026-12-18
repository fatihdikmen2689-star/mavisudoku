/** Arayüz metinleri: Türkçe (diğer dillerin kalıbı). Sayfa içerikleri ayrı dosyalarda. */
import type { SeviyeId } from '@mavisudoku/motor';

export const TR = {
  genel: {
    icerigeGec: 'İçeriğe geç', anaSayfa: 'Ana sayfa', logoEtiket: 'MaviSudoku ana sayfa', anaMenu: 'Ana menü', mobilMenu: 'Mobil menü',
    menuyuAc: 'Menüyü aç', konum: 'Konum', yukleniyor: 'Yükleniyor…', yasal: 'Yasal', hakSakli: 'Tüm hakları saklıdır.',
    instagram: (h: string) => `MaviSudoku Instagram hesabı (@${h})`, oyna: 'Oyna ›', dilSec: 'Dil',
  },
  seviye: {
    mini4: { ad: 'Mini 4×4', teknik: 'Tarama', sure: 'Çocuklar', aciklama: 'Yalnızca 1–4. Çocuklar ve ilk kez deneyenler için.' },
    mini6: { ad: 'Mini 6×6', teknik: 'Tarama, tek aday', sure: 'Çocuklar', aciklama: '1–6 rakamları. 4×4’ten sonraki adım.' },
    kolay: { ad: 'Kolay', teknik: 'Tarama, tek aday', sure: '~6 dk', aciklama: 'Yeni başlayanlar için. Not almadan çözülür.' },
    orta: { ad: 'Orta', teknik: 'Gizli tekli', sure: '~10 dk', aciklama: 'Gizli tekliler ve biraz not.' },
    zor: { ad: 'Zor', teknik: 'İşaretleme, çıplak çift', sure: '~15 dk', aciklama: 'İşaretleme ve aday çiftleri gerekir.' },
    uzman: { ad: 'Uzman', teknik: 'Gizli çift ve üçlüler', sure: '~22 dk', aciklama: 'Deneyimli oyuncular için.' },
    usta: { ad: 'Usta', teknik: 'X-Wing, XY-Wing', sure: '~30 dk', aciklama: 'İleri teknikler gerekir.' },
    ekstrem: { ad: 'Ekstrem', teknik: 'Zincirler ve ötesi', sure: '40 dk +', aciklama: 'Tekniklerin yetmediği en zorlar.' },
  } as Record<SeviyeId, { ad: string; teknik: string; sure: string; aciklama: string }>,
  oyun: {
    hata: 'Hata', puan: 'Puan', sure: 'Süre', seviye: 'Seviye', devamEt: 'Devam et', duraklat: 'Duraklat', duraklatildi: 'Duraklatıldı',
    cikBaslik: 'Oyundan çıkılsın mı?', cikMetin: 'Çıkarsan sıralamada en sona yazılırsın, diğerleri oynamaya devam eder.',
    oynamayaDevam: 'Oynamaya devam et', evetCik: 'Evet, çık', oyundanCik: 'Oyundan çık',
    hakBitti: 'Hata hakkın bitti', hakBittiMetin: (n: number) => `${n} hata yaptın. Kısa bir reklam izleyerek 1 hak daha kazanabilir ya da bulmacaya baştan başlayabilirsin.`,
    reklamAciliyor: 'Reklam açılıyor…', reklamIzle: 'Reklam izle, +1 hak', bastanBasla: 'Baştan başla',
    yeniOyun: 'Yeni oyun', geriAl: 'Geri al', sil: 'Sil', not: 'Not', ipucu: 'İpucu', acik: 'AÇIK', kapali: 'KAPALI',
    devam: 'Devam', yerlestir: (r: number) => `${r} yerleştir`, kapat: 'Kapat', kalan: 'Kalan',
    klavye: (n: number) => `Klavye: 1–${n} rakam, oklar hareket, N not, H ipucu, ⌫ sil, Ctrl+Z geri al. İlerlemen bu cihazda kaydedilir.`,
    cozdun: 'Çözdün.', sira: (s: number, t: number): readonly [string, string] => [`${s}.`, ` sıradasın · ${t} kişi · `],
    hataIpucu: (h: number, i: number) => `${h} hata · ${i} ipucu`, enIyi: (s: string) => ` · En iyi süren ${s}`,
    yeniBulmaca: 'Yeni bulmaca', odaSiralamasi: 'Oda sıralaması',
    hucre: (r: number, c: number) => `${r}. satır ${c}. sütun`, bos: 'boş', notlar: 'notlar', yanlis: 'yanlış', tusNot: 'not',
    gunlukTamam: (ad: string) => `Günün sudokusunu çözdün. Yeni bir ${ad} bulmaca açıldı.`,
    bulmacaBasligi: (no: number) => `Bulmaca #${no}`,
  },
  ipucu: {
    sonBos: 'Son Boş Hücre', tekAday: 'Tek Aday', gizliTekli: 'Gizli Tekli', ipucu: 'İpucu',
    birimAdi: ['satırı', 'sütunu', 'kutuyu'], birimYonelme: ['satıra', 'sütuna', 'kutuya'],
    son1: (birim: string) => `Haydi **bu ${birim}** inceleyelim`,
    son2: (v: number) => `Sadece bir boş hücre kaldı ve **${v}**, bu hücreye yerleştirilebilecek tek sayıdır`,
    tek1: 'Bu hücrenin **satırına, sütununa ve kutusuna** bakalım',
    tek2: (var_: string, v: number) => `${var_} zaten var. Bu hücreye gelebilecek **tek rakam ${v}**`,
    gizli1: (yon: string, v: number) => `Bu ${yon} bakalım: **${v}** nereye gelebilir?`,
    gizli2: (v: number) => `Diğer boş hücrelerin satırında, sütununda ya da kutusunda zaten ${v} var. **${v} yalnızca bu hücreye** gelebilir`,
    ac: (v: number) => `Burada ileri bir teknik gerekiyor. Bu hücreyi senin için açalım: **${v}**`,
  },
  canli: { seri: 'Seri', gun: (n: number) => `${n} gün`, puan: 'Puan', enIyi: 'En iyi', sonYedi: 'Son yedi gün' },
  gunlukBas: {
    bugunTamam: 'Bugün tamam', bugunCoz: 'Bugün çöz', cozOlsun: (n: number) => `Bugün çöz, ${n} olsun`, seri: (n: number) => `${n} gün seri`, basla: 'Seriye başla', hap: (n: number) => `${n} gün`,
    sure: (sa: number, dk: number) => (sa > 0 ? `${sa} sa${dk ? ` ${dk} dk` : ''}` : `${dk} dk`), kalanEtiket: 'Yeni bulmacaya kalan süre', yeniBulmacaya: 'Yeni bulmacaya',
    kartUst: 'Günün sudokusu', kartSlogan: 'Her gün yeni bir bulmaca.', kartDugme: 'Hemen çöz ›',
  },
  siralama: {
    donem: { gun: 'Bugün', hafta: 'Bu hafta', tum: 'Tüm zamanlar' }, haftaOnce: 'Bugün henüz kimse çözmedi, ilk sen ol. O zamana kadar ', haftaEniyi: 'bu haftanın en iyileri', donemEtiket: 'Sıralama dönemi', sen: ' (sen)',
    bulmaca: (n: number) => `${n} bulmaca`, kimseYok: 'Bugün henüz kimse çözmedi. İlk sen ol.', sonucYok: 'Henüz sonuç yok.',
    oyuncu: (n: string) => `${n} oyuncu`, girisYap: 'Giriş yap', kaydol: 'Kaydol', ucretsizKaydol: 'Ücretsiz kaydol', profil: (r: string) => `Profil: ${r}`,
  },
  cerez: {
    baslik: 'Çerezler. ', metin: 'Siteyi çalıştırmak için gerekli çerezleri kullanırız. İzin verirsen reklamları ilgi alanına göre gösteririz. ',
    politika: 'Çerez politikası', gerekli: 'Yalnızca gerekli', tumu: 'Tümünü kabul et', tercihler: 'Çerez tercihleri',
  },
  sss: { baslik: 'Sık sorulanlar.', alt: 'Aradığını bulamazsan bize yaz.', diger: (n: number) => `Diğer sorular (${n})`, dahaAz: 'Daha az göster', iletisim: 'İletişim', nasil: 'Sudoku nasıl oynanır' },
  pdf: {
    bugunSet: '8 bulmaca · 2 sayfa', kisaIndir: 'İndir',
    seviye: 'Seviye', boyut: 'Boyut', buyuk: 'Büyük 9×9', adet: 'Bulmaca sayısı', indir: 'PDF’i indir', baska: 'Başka bulmacalar',
    basladi: 'İndirme başladı.', a4: 'A4 kâğıda göre hazırlandı. Cevap anahtarı son sayfada.',
  },
  reklam: { alan: 'Reklam alanı', etiket: 'Reklam' },
  tur: { etiket: 'Oyun türü', cocuk: 'Çocuk', normal: 'Normal', kazik: 'Kazık' },
  menu: { oyna: 'Oyna', gunluk: 'Günlük', kurallar: 'Kurallar', ogren: 'Öğren', yazdir: 'Yazdır', cocuk: 'Çocuklar' },
  alt: {
    not: 'Sudoku (kimi zaman “su doku” diye de yazılır) 9×9 ızgarada her satır, sütun ve kutuya 1’den 9’a kadar rakamları birer kez yerleştirdiğin bir mantık bulmacasıdır. MaviSudoku’da su doku oyna: her bulmacanın tek bir çözümü vardır, hepsi ücretsizdir ve üyelik gerekmez.',
    oyna: 'Oyna', ogren: 'Öğren', yazdir: 'Yazdır', diller: 'Diller', gunluk: 'Günün sudokusu', nasil: 'Sudoku nasıl oynanır', kurallar: 'Sudoku kuralları',
    teknikler: 'Çözme yöntemleri', ipuclari: 'Sudoku ipuçları', pdf: 'Sudoku PDF', cocuk: 'Çocuklar için sudoku', gizlilik: 'Gizlilik', cerezler: 'Çerezler',
    seviyeSudoku: (ad: string) => `${ad} sudoku`,
  },
};

export type Arayuz = typeof TR;
