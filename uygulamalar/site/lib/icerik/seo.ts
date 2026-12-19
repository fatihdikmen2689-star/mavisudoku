/** Arama motorları için ortak bilgiler: yapılandırılmış veri (schema.org) ve seviye metinleri */
import type { SeviyeId } from '@mavisudoku/motor';
export const INSTAGRAM = process.env.NEXT_PUBLIC_INSTAGRAM ?? '';
export const INSTAGRAM_ADRESI = INSTAGRAM ? `https://www.instagram.com/${INSTAGRAM}/` : '';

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
    logo: `${site}/simge/mavisudoku-512.png`,
    ...(INSTAGRAM ? { sameAs: [`https://www.instagram.com/${INSTAGRAM}/`] } : {}),
  };
}

export function anaSayfaVerisi(sss: { s: string; c: string }[]) {
  const site = siteKokAdresi();
  return {
    '@context': 'https://schema.org',
    '@graph': [
      kurumVerisi(),
      { '@type': 'WebSite', '@id': `${site}/#site`, name: 'MaviSudoku', alternateName: ['Mavi Sudoku', 'Mavi Su Doku'], url: site, inLanguage: 'tr', publisher: { '@id': `${site}/#kurum` } },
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

/** Makale (Article) yapılandırılmış verisi: taktik ve rehber yazıları, her dilde */
export function makaleVerisi(m: { baslik: string; ozet: string; dil: string; adres: string; gorsel: string; yayin?: string; guncelleme?: string }) {
  const site = siteKokAdresi();
  return {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: m.baslik,
    description: m.ozet,
    inLanguage: m.dil,
    mainEntityOfPage: site + m.adres,
    image: site + m.gorsel,
    ...(m.yayin ? { datePublished: m.yayin } : {}),
    ...(m.guncelleme ? { dateModified: m.guncelleme } : {}),
    author: kurumVerisi(),
    publisher: kurumVerisi(),
  };
}

export const ANA_SAYFA_SSS: { s: string; c: string }[] = [
  { s: 'Sudoku nedir?', c: 'Sudoku, 9×9 bir ızgarada her satır, her sütun ve her 3×3 kutuya 1\'den 9\'a kadar rakamları birer kez yerleştirmeye dayanan bir mantık bulmacasıdır. Matematik bilgisi gerektirmez; rakamlar yalnızca sembol olarak kullanılır. Adı Japoncadır ve kabaca "tek rakam" anlamına gelir.' },
  { s: 'Sudoku mu, su doku mu?', c: 'Doğru yazımı bitişik "sudoku"dur. "Su doku", "sudoko" ya da "sodoku" diye aratılan da aynı bulmacadır. Kelime, Japonca "rakamlar tek olmalı" anlamına gelen bir ifadenin kısaltmasıdır.' },
  { s: 'MaviSudoku ücretsiz mi?', c: 'Evet. Tüm bulmacalar, sekiz seviye, günün sudokusu, kazık sudoku ve yazdırılabilir PDF\'ler ücretsizdir. Üye olmadan hemen oynayabilirsin; ilerlemen ve en iyi sürelerin bu cihazda saklanır.' },
  { s: 'Sudoku nasıl oynanır?', c: '9×9 ızgarada her satır, her sütun ve her 3×3 kutu 1\'den 9\'a kadar rakamları birer kez içermelidir. Verilen rakamlardan yola çıkarak boş hücreleri mantıkla doldurursun; tahmin gerekmez.' },
  { s: 'Sudoku nasıl çözülür?', c: 'Önce satır, sütun ve kutuları tarayıp bir rakamın gidebileceği tek yeri ararsın. Bu yetmediğinde boş hücrelere olası rakamları not alırsın ve notları eleyerek ilerlersin. Zor bulmacalarda işaretleme, aday çiftleri ve X-Wing gibi teknikler devreye girer; hiçbirinde tahmin gerekmez.' },
  { s: 'Hangi seviyeler var?', c: 'Çocuklar ve yeni başlayanlar için Mini 4×4 ve Mini 6×6; ardından Kolay, Orta, Zor, Uzman, Usta ve Ekstrem olmak üzere toplam sekiz seviye vardır. Her bulmacanın tek bir çözümü vardır.' },
  { s: 'Günün sudokusu nedir?', c: 'Her gün herkes aynı bulmacayı çözer. Bulmaca her gece yarısı (Türkiye saati) yenilenir; hafta başı daha kolay, hafta sonu daha zordur. Gün gün çözdükçe serin büyür.' },
  { s: 'Sudoku telefonda oynanır mı?', c: 'Evet. MaviSudoku telefonda, tablette ve bilgisayarda tarayıcıdan açılır; uygulama indirmen gerekmez. Rakamları alttaki tuşlarla, bilgisayarda ise klavyeyle girersin. Yarım kalan bulmaca kaldığın yerden devam eder.' },
  { s: 'Sudoku beyne iyi gelir mi?', c: 'Sudoku dikkati bir işe toplamayı, mantıkla adım adım ilerlemeyi ve sabırlı olmayı gerektirir; bu yüzden pek çok kişi onu günlük bir zihin egzersizi olarak çözer. Yine de eğlenceli bir oyundur, bir tedavi ya da tıbbi öneri yerine geçmez.' },
  { s: 'Sudokuyu yazdırabilir miyim?', c: 'Evet. Kolay, orta, zor, uzman ve usta seviyede 9×9 sudokuları; çocuklar için de 4×4, 6×6 ve büyük kutulu 9×9 sudokuları cevap anahtarıyla birlikte ücretsiz PDF olarak indirip yazdırabilirsin.' },
];

/** Seviye sayfalarının arama sonuçlarında görünen başlık ve açıklaması */
export const SEVIYE_SEO: Record<SeviyeId, { baslik: string; aciklama: string }> = {
  mini4: { baslik: '4x4 sudoku oyna: mini sudoku (çocuklar için)', aciklama: 'Çocuklar ve ilk kez deneyenler için 4x4 mini sudoku (4\'lü sudoku). Yalnızca 1-4 rakamları, kısa sürede biter. Ücretsiz, üyelik gerekmez.' },
  mini6: { baslik: '6x6 sudoku oyna: 6\'lı sudoku (çocuklar için)', aciklama: '1-6 rakamlarıyla 6x6 sudoku (6\'lı sudoku). Çocuklar için 4×4\'ten sonraki adım. Ücretsiz online oyna, üyelik gerekmez.' },
  kolay: { baslik: 'Kolay sudoku oyna: ücretsiz online, yeni başlayanlar için', aciklama: 'Yeni başlayanlar için kolay sudoku. Her gün yeni bulmaca, ipucu ve not modu. Ücretsiz online sudoku, üyelik gerekmez.' },
  orta: { baslik: 'Orta seviye sudoku oyna: ücretsiz online', aciklama: 'Orta zorlukta sudoku: gizli tekliler ve biraz not gerektirir. Ücretsiz online oyna, süreni sıralamada karşılaştır.' },
  zor: { baslik: 'Zor sudoku oyna: ücretsiz online', aciklama: 'Zor sudoku bulmacaları: işaretleme ve aday çiftleri gerektirir. Ücretsiz online oyna, en hızlılar arasına gir.' },
  uzman: { baslik: 'Uzman sudoku oyna: ücretsiz online', aciklama: 'Uzman seviye sudoku: gizli çiftler ve üçlüler. Deneyimli oyuncular için ücretsiz online bulmacalar.' },
  usta: { baslik: 'Usta seviye sudoku oyna: çok zor sudoku', aciklama: 'X-Wing, XY-Wing ve Swordfish gerektiren usta seviye sudoku. Ücretsiz online, her bulmacanın tek çözümü var.' },
  ekstrem: { baslik: 'Ekstrem sudoku oyna: en zor sudokular', aciklama: 'Ekstrem (extreme) sudoku: bilinen tekniklerin yetmediği en zor sudoku bulmacaları. Kendini dene, rekorunu sıralamada gör. Ücretsiz online.' },
};

/** Seviye sayfasının altındaki açıklayıcı metin: aramada "kolay sudoku", "uzman sudoku" vb. için sayfanın konusu */
/** Oyunun altında, kaydırınca görünen ek anlatım bölümleri */
export interface EkBolum { baslik: string; paragraflar?: string[]; liste?: string[]; numarali?: boolean }

export const SEVIYE_ICERIK: Record<SeviyeId, { h1: string; paragraflar: string[]; baglantilar: [string, string][]; ek?: EkBolum[] }> = {
  mini4: {
    h1: '4×4 sudoku (4\'lü mini sudoku)',
    paragraflar: [
      '4×4 sudoku, sudokuyu ilk kez deneyen çocuklar için en uygun başlangıçtır. Izgarada yalnızca 1, 2, 3 ve 4 rakamları vardır; her satır, her sütun ve her 2×2 kutuda her rakam bir kez yer alır. Bir bulmaca genelde birkaç dakikada biter.',
      'Okul öncesi ve 1. sınıf çocukları kuralı ilk bulmacada öğrenir. 4×4 kolay gelmeye başlayınca 6×6 sudokuya geçebilirsiniz. Mini seviyelerde süre ya da hata cezası yoktur; çocuk acele etmeden düşünebilir.',
    ],
    baglantilar: [['Okul öncesi sudoku', '/okul-oncesi-sudoku'], ['1. sınıf sudoku', '/1-sinif-sudoku'], ['Çocuklar için sudoku rehberi', '/sudoku-taktikleri/cocuklar-icin-sudoku'], ['Yazdırılabilir 4×4 sudoku', '/yazdirilabilir-sudoku']],
    ek: [{"baslik": "4×4 sudoku kimler için?", "paragraflar": ["Okul öncesi ve ilkokul 1. sınıf çocukları için idealdir. Izgara küçük olduğu için çocuk bütün tahtayı aynı anda görebilir ve kuralı ilk bulmacada kavrar.", "Yetişkinler için de sudokuyu hiç bilmeyen birine oyunu birkaç dakikada anlatmanın en kolay yoludur."]}, {"baslik": "Çocuğunla adım adım 4×4 sudoku", "numarali": true, "liste": ["Önce kuralı birlikte söyleyin: Her satırda, her sütunda ve her küçük kutuda 1, 2, 3 ve 4 birer kez olur.", "Üç rakamı dolu bir satır bulun. Eksik olan rakamı birlikte sayın ve yerine yazın.", "Aynı şeyi sütunlar ve kutular için yapın. 4×4 bulmacaların çoğu bu kadarla biter.", "Takıldığında acele etmeyin; bir rakam seçip “bu rakam bu satırda var mı?” diye sorun."]}, {"baslik": "4×4 sudoku hakkında sık sorulanlar", "liste": ["4×4 sudoku kaç yaş için uygun? Genellikle 5-7 yaş arası çocuklar için uygundur; rakamları tanıyan her çocuk deneyebilir.", "Hata yaparsa ne olur? Mini seviyelerde 5 hata ve 5 ipucu hakkı vardır, böylece çocuk rahatça deneyip öğrenebilir.", "4×4’ten sonra ne gelir? Çocuğunuz 4×4’ü kolayca çözüyorsa 6×6 sudokuya geçebilirsiniz."]}],
  },
  mini6: {
    h1: '6×6 sudoku (6\'lı sudoku)',
    paragraflar: [
      '6×6 sudokuda 1\'den 6\'ya kadar rakamlar kullanılır ve kutular 2×3 boyutundadır. 4×4\'ü rahatça çözen çocuklar için bir sonraki adımdır; 2. ve 3. sınıf öğrencileri için idealdir.',
      'Kurallar 9×9 sudoku ile aynıdır, bu yüzden 6×6 büyük ızgaraya geçmeden önce tarama ve tek aday yöntemlerini öğrenmenin en kolay yoludur.',
    ],
    baglantilar: [['2. sınıf sudoku', '/2-sinif-sudoku'], ['3. sınıf sudoku', '/3-sinif-sudoku'], ['Yazdırılabilir 6×6 sudoku', '/yazdirilabilir-sudoku']],
    ek: [{"baslik": "6×6 sudoku kimler için?", "paragraflar": ["6×6 sudoku, 4×4’ü rahatça çözen çocuklar için bir sonraki adımdır ve özellikle 2. ve 3. sınıf öğrencilerine uygundur. 9×9 sudokuya geçmeden önce tarama yöntemini öğrenmenin en kolay yoludur.", "Kutular 2×3 boyutundadır; yani her kutuda iki satır ve üç sütun bulunur. Bu küçük fark, çocuğun satır, sütun ve kutuyu ayrı ayrı düşünmesini sağlar."]}, {"baslik": "Adım adım 6×6 sudoku çözme", "numarali": true, "liste": ["Beş rakamı dolu satır, sütun ya da kutuları bulun; eksik olan tek rakamı yerleştirin.", "Bir rakam seçin (örneğin 1) ve tahtada nerelerde olduğuna bakın. Bir kutuda 1’in gidebileceği tek yer kaldıysa oraya yazın.", "Aynı şeyi 2’den 6’ya kadar her rakam için tekrarlayın.", "Her yeni rakamdan sonra o satıra, sütuna ve kutuya yeniden bakın; yeni bir boşluk kolaylaşmış olabilir."]}, {"baslik": "6×6 sudoku hakkında sık sorulanlar", "liste": ["6×6 sudoku kaçıncı sınıfa uygun? Genellikle 2. ve 3. sınıf öğrencileri için uygundur.", "Kâğıtta çözmek mümkün mü? Evet, yazdırılabilir sayfalarımızda cevap anahtarlı 6×6 sudokular var.", "6×6’dan sonra ne gelir? Çocuğunuz 6×6’yı rahatça çözüyorsa kolay seviyedeki 9×9 sudokuyu deneyebilir."]}],
  },
  kolay: {
    h1: 'Kolay sudoku',
    paragraflar: [
      'Kolay sudoku bulmacaları yeni başlayanlar için hazırlanır: verilen rakam sayısı fazladır ve her adım tarama ya da tek aday yöntemiyle bulunur. Not almadan, birkaç dakikada çözebilirsin.',
      'Sudokuyu yeni öğreniyorsan önce kuralları ve ilk hamleleri anlatan rehbere göz at. Kolay seviye rahat gelmeye başlayınca Orta seviyeye geç; orada gizli tekli yöntemi devreye girer.',
    ],
    baglantilar: [['Sudoku nasıl oynanır?', '/sudoku-taktikleri/sudoku-nasil-oynanir'], ['Tek aday yöntemi', '/sudoku-taktikleri/tek-aday'], ['Kolay sudoku PDF', '/yazdirilabilir/kolay-sudoku-pdf']],
    ek: [
      {
        baslik: 'Kolay sudoku kimler için?',
        paragraflar: [
          'Kolay seviye, sudokuyu ilk kez 9×9 ızgarada oynayanlar, uzun bir aradan sonra yeniden başlayanlar ve kafasını dağıtmak için kısa bir mola arayanlar için uygundur. 4×4 ya da 6×6 mini sudokuları rahatça çözen çocuklar da bir sonraki adım olarak kolay sudokuya geçebilir.',
          'Bu seviyede tahmin yapmana hiç gerek yoktur. Her bulmacanın tek bir çözümü vardır ve her rakam, ızgaraya dikkatle bakarak mantıkla bulunur.',
        ],
      },
      {
        baslik: 'Adım adım kolay sudoku çözme',
        numarali: true,
        liste: [
          'En dolu satır, sütun ya da 3×3 kutudan başla. Eksik rakam sayısı az olan yerlerde cevap daha çabuk ortaya çıkar.',
          'Bir rakam seç (örneğin 1) ve tahtayı o rakam için tara. Hangi satırlarda ve sütunlarda zaten 1 olduğuna bak; bir kutuda 1’in gidebileceği tek bir hücre kalıyorsa onu yerleştir.',
          'Aynı taramayı 2’den 9’a kadar her rakam için tekrarla. Kolay bulmacaların çoğu yalnızca bu yöntemle biter.',
          'Takılırsan tek bir boş hücreye odaklan: Satırında, sütununda ve kutusunda hangi rakamlar var? Geriye tek rakam kalıyorsa cevap odur.',
          'Her yeni rakam başka hücrelerin önünü açar. Yerleştirdiğin rakamın satırına, sütununa ve kutusuna yeniden bak.',
        ],
      },
      {
        baslik: 'Süre, hata ve puan',
        paragraflar: [
          'MaviSudoku’da kolay bir bulmaca için hedef süre 6 dakikadır. Hedef sürenin altında bitirirsen daha çok puan alırsın; ama acele etme, her hata ve her ipucu puanını biraz düşürür. Kolay seviyede 3 hata ve 3 ipucu hakkın vardır.',
          'Kolay bulmacaları düzenli olarak 6 dakikanın altında ve hatasız bitirmeye başladıysan Orta seviyeye geçme vaktin gelmiş demektir.',
        ],
      },
      {
        baslik: 'Kolay sudoku hakkında sık sorulanlar',
        liste: [
          'Kolay sudokuda not almak gerekir mi? Hayır. Kolay bulmacalar not almadan çözülebilecek şekilde seçilir; yine de istersen not modunu kullanabilirsin.',
          'Her gün yeni kolay sudoku var mı? Evet. Bu sayfadaki bulmaca her gün yenilenir; ayrıca herkesin aynı bulmacayı çözdüğü günün sudokusu da var.',
          'Kolay sudoku ücretsiz mi? Evet, tamamen ücretsizdir ve oynamak için üye olman gerekmez. Üye olursan puanların ve serin hesabına kaydedilir, başka bir cihazdan girdiğinde de kaybolmaz.',
        ],
      },
    ],
  },
  orta: {
    h1: 'Orta seviye sudoku',
    paragraflar: [
      'Orta seviye sudokuda verilen rakamlar azalır ve tarama tek başına yetmez. Gizli tekli yöntemini kullanman gerekir: bir satırda, sütunda ya da kutuda bir rakamın gidebileceği tek yeri bulmak.',
      'Birkaç hücreye not almak işini kolaylaştırır. Ortalama çözüm süresi Kolay seviyenin iki katı civarındadır; süren ve puanın bulmacanın sıralamasına yazılır.',
    ],
    baglantilar: [['Gizli tekli yöntemi', '/sudoku-taktikleri/gizli-tekli'], ['Sudokuda not alma', '/sudoku-taktikleri/sudokuda-not-alma'], ['Sudoku ipuçları ve püf noktaları', '/sudoku-taktikleri/sudoku-ipuclari']],
    ek: [{"baslik": "Orta seviye sudoku kimler için?", "paragraflar": ["Kolay bulmacaları rahatça bitiren ve biraz daha düşünmek isteyenler için. Orta seviye, kısa bir mola için ideal uzunluktadır: Bir kahve içimi kadar sürer ama kafanı gerçekten çalıştırır.", "Bu seviyede de tahmin gerekmez. Her bulmacanın tek bir çözümü vardır ve her adım mantıkla bulunur."]}, {"baslik": "Adım adım orta seviye sudoku çözme", "numarali": true, "liste": ["Önce kolay seviyedeki gibi tarama yaparak bulabildiğin bütün rakamları yerleştir.", "Tarama tıkandığında bir satır, sütun ya da kutu seç ve eksik rakamlardan birine odaklan: Bu rakam o bölgede hangi hücrelere gelebilir? Tek bir hücre kalıyorsa cevap odur. Buna gizli tekli denir.", "Zorlandığın bölgelerde birkaç hücreye not al. Notlar, bir rakamın nereye gidebileceğini görmeyi kolaylaştırır.", "Yeni bir rakam yerleştirdiğinde ilgili notları sil; çoğu zaman yeni bir tekli ortaya çıkar."]}, {"baslik": "Süre, hata ve puan", "paragraflar": ["Orta seviyede hedef süre 10 dakikadır. Hedefin altında bitirirsen daha çok puan alırsın; her hata ve ipucu puanı biraz düşürür. 3 hata ve 3 ipucu hakkın vardır.", "Orta bulmacaları düzenli olarak 10 dakikanın altında bitirmeye başladıysan Zor seviyeyi deneme zamanı gelmiş demektir."]}, {"baslik": "Orta seviye sudoku hakkında sık sorulanlar", "liste": ["Orta seviyede not almak gerekir mi? Şart değildir ama birkaç hücrede not almak işini epey kolaylaştırır.", "Kolay ile orta arasındaki fark nedir? Orta seviyede verilen rakam daha azdır ve tarama tek başına yetmez; gizli tekli yöntemini kullanman gerekir.", "Her gün yeni orta sudoku var mı? Evet, bu sayfadaki bulmaca her gün yenilenir."]}],
  },
  zor: {
    h1: 'Zor sudoku',
    paragraflar: [
      'Zor sudoku bulmacalarında aday işaretleme şarttır. İşaretleme (kilitli aday) ve aday çiftleri gibi teknikler olmadan ilerlemek mümkün değildir; ama hiçbir bulmaca tahmin gerektirmez.',
      'Takıldığında notlarını tamamla, kutulardaki şeritleri oku ve çiftleri ara. Açıklamalı ipucu yalnızca cevabı değil, hangi yöntemin işe yaradığını da gösterir.',
    ],
    baglantilar: [['Zor sudoku nasıl çözülür?', '/sudoku-taktikleri/zor-sudoku-nasil-cozulur'], ['İşaretleme tekniği', '/sudoku-taktikleri/isaretleme'], ['Aday çifti', '/sudoku-taktikleri/ciplak-cift']],
    ek: [{"baslik": "Zor sudoku kimler için?", "paragraflar": ["Orta seviyeyi rahatça çözen, aday işaretlemeyi bilen ya da öğrenmek isteyenler için. Zor bulmacalar biraz sabır ister ama her biri yalnızca mantıkla çözülür; tahmin etmen hiç gerekmez."]}, {"baslik": "Adım adım zor sudoku çözme", "numarali": true, "liste": ["Önce taramayla ve gizli teklilerle gidebildiğin kadar ilerle.", "Sonra boş hücrelerin hepsine aday notu al: Her hücreye gelebilecek bütün rakamları küçükçe yaz.", "Bir kutuda bir rakamın adayları aynı satırda ya da sütunda duruyorsa, o rakamı o satırın ya da sütunun geri kalanından silebilirsin. Buna işaretleme denir.", "Aynı satır, sütun ya da kutuda yalnızca aynı iki adayı taşıyan iki hücre bulursan, bu iki rakamı o bölgedeki diğer hücrelerden silebilirsin. Buna aday çifti denir.", "Her silme işleminden sonra yeni tekliler ara. Zor bulmacalar genelde bu döngüyle çözülür."]}, {"baslik": "Süre, hata ve puan", "paragraflar": ["Zor seviyede hedef süre 15 dakikadır. Zor bulmacalar daha yüksek taban puanla başlar; hedef sürenin altında ve hatasız bitirirsen sıralamada hızla yükselirsin. 3 hata ve 3 ipucu hakkın vardır."]}, {"baslik": "Zor sudoku hakkında sık sorulanlar", "liste": ["Zor sudokuda tahmin etmek gerekir mi? Hayır. Buradaki bütün bulmacalar mantıkla, tahmin yapmadan çözülür.", "Takıldığımda ne yapmalıyım? Notlarını eksiksiz tamamla, sonra işaretleme ve aday çiftlerini ara. Açıklamalı ipucu hangi yöntemin işe yaradığını da gösterir.", "Zor sudokudan sonra ne gelir? Zor seviyeyi rahatça çözüyorsan Uzman seviyede gizli çift ve üçlüleri deneyebilirsin."]}],
  },
  uzman: {
    h1: 'Uzman sudoku',
    paragraflar: [
      'Uzman seviye sudoku deneyimli oyuncular içindir: gizli çiftler, aday üçlüleri ve sabırlı not takibi gerekir. Verilen rakam sayısı azdır ve ilk hamleyi bulmak bile düşünmeyi gerektirir.',
      'Uzman bulmacaları düzenli çözmek sudoku tekniklerini kalıcı hâle getirmenin en iyi yoludur. Süreni sıralamada diğer oyuncularla karşılaştırabilirsin.',
    ],
    baglantilar: [['Sudoku çözme yöntemleri ve teknikleri', '/sudoku-taktikleri/sudoku-cozme-yontemleri'], ['Aday çifti', '/sudoku-taktikleri/ciplak-cift'], ['Uzman sudoku PDF', '/yazdirilabilir/uzman-sudoku-pdf']],
    ek: [{"baslik": "Uzman sudoku kimler için?", "paragraflar": ["Zor bulmacaları düzenli olarak çözen ve yeni teknikler öğrenmek isteyen deneyimli oyuncular için. Uzman bulmacalar uzun ve dikkatli bir not çalışması ister; acele etmeden, adım adım ilerleyenler kazanır."]}, {"baslik": "Uzman sudokuda işe yarayan yöntemler", "numarali": true, "liste": ["Bütün boş hücrelere eksiksiz aday notu al; uzman seviyede eksik not, gözden kaçan çözüm demektir.", "İşaretleme ve aday çiftleriyle silebildiğin bütün adayları sil.", "Gizli çiftleri ara: Bir bölgede iki rakam yalnızca aynı iki hücreye gidebiliyorsa, o iki hücredeki diğer adayları silebilirsin.", "Aynı mantığı üç hücre ve üç rakam için uygula; bunlara çıplak ve gizli üçlü denir.", "Her adımdan sonra yeniden tekli ara ve notlarını güncel tut."]}, {"baslik": "Süre, hata ve puan", "paragraflar": ["Uzman seviyede hedef süre yaklaşık 22 dakikadır. Taban puan yüksektir, bu yüzden her uzman bulmaca sıralamada büyük fark yaratır. 3 hata ve 3 ipucu hakkın vardır."]}, {"baslik": "Uzman sudoku hakkında sık sorulanlar", "liste": ["Uzman ile zor arasındaki fark nedir? Uzman bulmacalarda gizli çift ve üçlü gibi teknikler gerekir ve çözüm daha uzun sürer.", "Kâğıtta uzman sudoku çözebilir miyim? Evet, yazdırılabilir uzman sudoku PDF sayfamızda cevap anahtarlı bulmacalar var.", "Uzmandan sonra ne gelir? Usta seviyede X-Wing ve XY-Wing gibi ileri teknikler devreye girer."]}],
  },
  usta: {
    h1: 'Usta seviye sudoku',
    paragraflar: [
      'Usta seviye, X-Wing, XY-Wing ve Swordfish gibi ileri teknikleri gerektiren çok zor sudoku bulmacalarından oluşur. Her bulmacanın tek çözümü vardır ve hepsi mantıkla çözülür.',
      'Bu seviyede düzenli ve eksiksiz not almak başarının anahtarıdır. X-Wing tekniğini öğrenmek usta bulmacaların kilidini açar.',
    ],
    baglantilar: [['X-Wing tekniği', '/sudoku-taktikleri/x-wing'], ['Sudoku terimleri sözlüğü', '/sudoku-taktikleri/sudoku-terimleri'], ['Sudoku çözücü', '/sudoku-cozucu']],
    ek: [{"baslik": "Usta seviye sudoku kimler için?", "paragraflar": ["Uzman bulmacaları çözebilen ve ileri teknikleri öğrenmek isteyen oyuncular için. Usta seviyede klasik yöntemler bir noktada tıkanır; ilerlemek için tahtadaki desenleri görmek gerekir."]}, {"baslik": "Usta seviyede işe yarayan yöntemler", "numarali": true, "liste": ["Notlarını eksiksiz tut ve bilinen bütün temel teknikleri (işaretleme, çiftler, üçlüler) sonuna kadar uygula.", "X-Wing ara: Bir rakam iki satırda yalnızca aynı iki sütunda aday olarak duruyorsa, o rakamı bu iki sütunun geri kalanından silebilirsin.", "XY-Wing ara: İkişer adaylı üç hücre birbirini gören bir zincir oluşturuyorsa, ortak rakamı iki uç hücreyi gören hücrelerden silebilirsin.", "Her silmeden sonra yeniden tekli ara; ileri teknikler genelde tek bir adayı silerek çözümün önünü açar."]}, {"baslik": "Süre, hata ve puan", "paragraflar": ["Usta seviyede hedef süre 30 dakikadır. Bu seviyede süre ikinci plandadır; hatasız ve ipucusuz bitirmek puanını en çok yükselten şeydir. 3 hata ve 3 ipucu hakkın vardır."]}, {"baslik": "Usta sudoku hakkında sık sorulanlar", "liste": ["X-Wing nedir? Bir rakamın iki satırda ve iki sütunda dikdörtgen oluşturacak şekilde aday olduğu desendir; taktikler sayfamızda örnekle anlattık.", "Usta seviye tahmin gerektirir mi? Hayır, bütün bulmacalar mantıkla çözülür; ama doğru deseni bulmak zaman alabilir.", "Ustadan sonra ne gelir? Ekstrem seviye, sitedeki en zor bulmacalardır."]}],
  },
  ekstrem: {
    h1: 'Ekstrem sudoku: en zor sudokular',
    paragraflar: [
      'Ekstrem seviye, bilinen standart tekniklerin yetmediği en zor sudoku bulmacalarıdır. Zincirler ve uzun mantık dizileri gerekir; en deneyimli oyuncular için bile gerçek bir sınavdır.',
      'Ekstrem bir bulmacayı bitirmek sıralamada en çok puanı getirir. Takıldığında sudoku çözücüyle bir adım ilerleyip kalanını kendin çözebilirsin.',
    ],
    baglantilar: [['Sudoku çözücü', '/sudoku-cozucu'], ['X-Wing tekniği', '/sudoku-taktikleri/x-wing'], ['Sudoku çözme yöntemleri', '/sudoku-taktikleri/sudoku-cozme-yontemleri']],
    ek: [{"baslik": "Ekstrem sudoku kimler için?", "paragraflar": ["Sudokunun en zor hâlini arayanlar için. Ekstrem bulmacalarda bilinen teknikler bile bir noktada yetmez ve uzun aday zincirleri kurmak gerekir. Bir bulmacayı bitirmek bazen bir saati bulabilir.", "Yine de buradaki her bulmacanın tek bir çözümü vardır ve tahmin etmeden, mantıkla çözülebilir."]}, {"baslik": "Ekstrem sudokuya nasıl yaklaşmalı?", "numarali": true, "liste": ["Acele etme. Önce bütün temel ve ileri teknikleri (çiftler, üçlüler, X-Wing, XY-Wing) sonuna kadar uygula.", "Notlarını eksiksiz tut; ekstrem seviyede tek bir eksik aday bütün çözümü kilitler.", "Tıkandığında ikişer adaylı hücreleri takip et: “Bu hücre 4 ise şu hücre 7 olur…” diye ilerleyen zincirler çoğu zaman bir adayı elemenin yolunu gösterir.", "Ara vermekten çekinme. Taze gözle bakınca gözden kaçan desen çoğu zaman hemen görünür."]}, {"baslik": "Süre, hata ve puan", "paragraflar": ["Ekstrem seviyede hedef süre 40 dakikadır ve taban puan sitedeki en yüksek puandır. Tek bir ekstrem bulmaca, iki üç kolay bulmaca kadar puan getirir. 3 hata ve 3 ipucu hakkın vardır."]}, {"baslik": "Ekstrem sudoku hakkında sık sorulanlar", "liste": ["Ekstrem sudoku dünyanın en zor sudokusu mu? Sitemizdeki en zor seviyedir; dünyanın en zor sudokuları da bu türden, zincir gerektiren bulmacalardır.", "Takılırsam çözümü görebilir miyim? Açıklamalı ipucunu kullanabilir ya da sudoku çözücümüzle adımları inceleyebilirsin.", "Her gün yeni ekstrem sudoku var mı? Evet, bu sayfadaki bulmaca her gün yenilenir."]}],
  },
};
