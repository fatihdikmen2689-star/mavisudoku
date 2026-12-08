/** İlkokul sınıflarına göre sudoku sayfaları (/1-sinif-sudoku …). Arama hedefleri: "1. sınıf sudoku oyna", "1. sınıf sudoku nasıl oynanır" vb. */
export type Sinif = {
  no: 1 | 2 | 3;
  slug: string;
  baslik: string;
  aciklama: string;
  giris: string;
  boyut: 4 | 6;
  /** Önerilen ekran seviyeleri, kolaydan zora */
  seviyeler: { id: 'mini4' | 'mini6' | 'kolay'; ad: string; not: string }[];
  adimlar: string[];
  ipuclari: string[];
  sss: { s: string; c: string }[];
};

export const SINIFLAR: Sinif[] = [
  {
    no: 1,
    slug: '1-sinif-sudoku',
    baslik: '1. sınıf sudoku: oyna ve yazdır (4×4)',
    aciklama: '1. sınıf öğrencileri için 4×4 sudoku: ücretsiz online oyna, cevap anahtarlı PDF yazdır. 1. sınıf sudoku nasıl oynanır, adım adım anlatım ve öğretmenlere öneriler.',
    giris: '1. sınıfta sudokuya 4×4 ızgarayla başlamak en doğrusu: yalnızca 1, 2, 3 ve 4 rakamları var ve bir bulmaca birkaç dakikada biter. Okuma yazmayı yeni öğrenen bir çocuk bile kuralı hemen kavrar.',
    boyut: 4,
    seviyeler: [
      { id: 'mini4', ad: '4×4 sudoku', not: 'İlk adım: 1–4 rakamları' },
      { id: 'mini6', ad: '6×6 sudoku', not: '4×4 kolaylaşınca' },
    ],
    adimlar: [
      'Kuralı tek cümleyle söyleyin: "Her satırda, her sütunda ve her kalın kutuda 1, 2, 3 ve 4 birer kez olacak."',
      'Üç rakamı dolu bir satır bulun. Hangi rakam eksik? Onu boş kareye yazın.',
      'Aynısını sütunlarda ve 2×2 kutularda deneyin. Her yeni rakam bir sonrakini kolaylaştırır.',
      'Bitince her satırı birlikte okuyun: 1, 2, 3, 4 hepsi var mı? Kendi çözümünü kontrol etmek de öğrenmenin parçası.',
    ],
    ipuclari: [
      'Günde bir ya da iki bulmaca yeter; kısa ve keyifli tutun.',
      'Kurşun kalem ve silgi kullanın, hata yapmak serbest olsun.',
      'Rakam yerine renk ya da şekil kullanmak çok küçük çocuklarda işe yarar; mantık aynıdır.',
      'Sınıfta tahtaya bir 4×4 çizip birlikte çözmek, kuralı herkese aynı anda öğretir.',
    ],
    sss: [
      { s: '1. sınıf öğrencisi sudoku çözebilir mi?', c: 'Evet. 4×4 sudoku yalnızca 1–4 rakamlarını kullanır ve toplama çıkarma gerektirmez. Çoğu 1. sınıf öğrencisi kuralı ilk bulmacada öğrenir.' },
      { s: '1. sınıf sudoku nasıl oynanır?', c: 'Her satıra, her sütuna ve her 2×2 kutuya 1, 2, 3 ve 4 rakamları birer kez yazılır. Önce üç rakamı dolu satır ya da sütunlardan başlamak en kolay yoldur.' },
      { s: '4×4 sudoku kolay gelirse ne yapmalı?', c: '6×6 sudokuya geçin. 1–6 rakamlarıyla oynanır ve kutular 2×3 boyutundadır.' },
    ],
  },
  {
    no: 2,
    slug: '2-sinif-sudoku',
    baslik: '2. sınıf sudoku: 4×4 ve 6×6 oyna, PDF yazdır',
    aciklama: '2. sınıf öğrencileri için 4×4 ve 6×6 (6\'lı) sudoku: ücretsiz online oyna, cevap anahtarlı PDF indir. 2. sınıf sudoku nasıl oynanır, adım adım anlatım.',
    giris: '2. sınıfta çoğu çocuk 4×4 sudokuyu rahatça bitirir ve 6×6\'ya, yani 6\'lı sudokuya hazırdır. 6×6\'da 1\'den 6\'ya kadar rakamlar ve 2×3 boyutunda kutular vardır.',
    boyut: 6,
    seviyeler: [
      { id: 'mini4', ad: '4×4 sudoku', not: 'Isınmak için' },
      { id: 'mini6', ad: '6×6 sudoku', not: '2. sınıfın asıl seviyesi' },
      { id: 'kolay', ad: 'Kolay 9×9', not: '6×6 kolaylaşınca' },
    ],
    adimlar: [
      '6×6 ızgarada her satır, her sütun ve her 2×3 kutu 1, 2, 3, 4, 5 ve 6 rakamlarını birer kez içerir.',
      'En dolu satırı, sütunu ya da kutuyu bul. Beş rakamı yazılıysa eksik olan tek rakamı yaz.',
      'Bir rakam seç, örneğin 3. Izgaradaki 3\'lerin satır ve sütunlarına bak; bir kutuda 3\'ün gidebileceği tek kare kaldıysa oraya yaz.',
      'Emin olmadığın kareye küçük harflerle olası rakamları not al. Bir rakam yerleşince notları güncelle.',
    ],
    ipuclari: [
      'Önce 4×4 ile birkaç dakika ısınıp sonra 6×6\'ya geçmek çocuğun özgüvenini artırır.',
      '"Bu satırda hangi rakamlar eksik?" diye sormak, cevabı söylemekten daha öğreticidir.',
      'Biten bulmacaları bir dosyada biriktirmek güzel bir motivasyon olur.',
      'Ekranda oynarken ipucu düğmesi yalnızca cevabı değil, yöntemi de gösterir.',
    ],
    sss: [
      { s: '2. sınıf için hangi sudoku uygun?', c: 'Çoğu 2. sınıf öğrencisi için 6×6 (6\'lı) sudoku idealdir. Yeni başlıyorsa önce 4×4 ile birkaç bulmaca çözmesi yeterli olur.' },
      { s: '2. sınıf sudoku nasıl oynanır?', c: 'Her satıra, her sütuna ve her 2×3 kutuya 1\'den 6\'ya kadar rakamlar birer kez yazılır. En dolu satır ya da kutudan başlamak işleri kolaylaştırır.' },
      { s: '6\'lı sudoku ile 9\'lu sudoku arasındaki fark ne?', c: '6\'lı sudokuda 1–6 rakamları ve 2×3 kutular, 9\'lu sudokuda 1–9 rakamları ve 3×3 kutular kullanılır. Kural aynıdır.' },
    ],
  },
  {
    no: 3,
    slug: '3-sinif-sudoku',
    baslik: '3. sınıf sudoku: 6×6 ve kolay 9×9 oyna, yazdır',
    aciklama: '3. ve 4. sınıf öğrencileri için 6×6 ve büyük kutulu kolay 9×9 sudoku: ücretsiz online oyna, cevap anahtarlı PDF yazdır. 3. sınıf sudoku nasıl oynanır.',
    giris: '3. sınıfta sudoku bir adım büyür: 6×6 sudokuyu rahat çözen öğrenciler büyük kutulu, bol ipuçlu 9×9 sudokuya geçebilir. 4. sınıf öğrencileri için de aynı yol geçerlidir.',
    boyut: 6,
    seviyeler: [
      { id: 'mini6', ad: '6×6 sudoku', not: 'Isınmak için' },
      { id: 'kolay', ad: 'Kolay 9×9', not: '3. sınıfın asıl seviyesi' },
    ],
    adimlar: [
      '9×9 ızgarada her satır, her sütun ve her 3×3 kutu 1\'den 9\'a kadar rakamları birer kez içerir.',
      'Tarama yap: bir rakam seç ve her kutuda o rakamın gidebileceği tek kare olup olmadığına bak.',
      'Tek aday ara: bir boş karenin satırında, sütununda ve kutusunda olmayan tek rakam kaldıysa onu yaz.',
      'Her yeni rakamdan sonra baştan tara; çözüm zincirleme ilerler.',
    ],
    ipuclari: [
      '9×9\'a geçişte büyük kutulu, yazdırılabilir sayfalar ekrandan daha rahat olabilir.',
      'Takılınca tahmin etmek yerine not almayı öğretin; her MaviSudoku bulmacası tahminsiz çözülür.',
      'Sınıfta aynı bulmacayı herkesin çözmesi küçük bir yarışma havası yaratır.',
      'Arkadaşla canlı maç ya da sınıf odası kurarak aynı bulmacayı aynı anda çözebilirsiniz.',
    ],
    sss: [
      { s: '3. sınıf sudoku nasıl oynanır?', c: '6×6 sudokuda 1–6, 9×9 sudokuda 1–9 rakamları her satır, sütun ve kutuya birer kez yazılır. Tarama ve tek aday yöntemleri kolay 9×9 bulmacaları çözmeye yeter.' },
      { s: '3. sınıf öğrencisi 9×9 sudoku çözebilir mi?', c: 'Evet. 6×6\'yı rahat çözen çoğu 3. sınıf öğrencisi büyük kutulu, bol ipuçlu kolay 9×9 sudokuyu da çözer.' },
      { s: '4. sınıf için hangi sudoku uygun?', c: 'Kolay 9×9 sudoku. Rahat çözülüyorsa Orta seviyeye geçilebilir.' },
    ],
  },
];

export const sinifBul = (slug: string) => SINIFLAR.find((s) => s.slug === slug);
