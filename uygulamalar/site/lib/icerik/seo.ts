/** Arama motorları için ortak bilgiler: yapılandırılmış veri (schema.org) ve seviye metinleri */
import type { SeviyeId } from '@mavisudoku/motor';
const INSTAGRAM = process.env.NEXT_PUBLIC_INSTAGRAM ?? '';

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
    baglantilar: [['1. sınıf sudoku', '/1-sinif-sudoku'], ['Çocuklar için sudoku rehberi', '/taktikler/cocuklar-icin-sudoku'], ['Yazdırılabilir 4×4 sudoku', '/yazdirilabilir']],
  },
  mini6: {
    h1: '6×6 sudoku (6\'lı sudoku)',
    paragraflar: [
      '6×6 sudokuda 1\'den 6\'ya kadar rakamlar kullanılır ve kutular 2×3 boyutundadır. 4×4\'ü rahatça çözen çocuklar için bir sonraki adımdır; 2. ve 3. sınıf öğrencileri için idealdir.',
      'Kurallar 9×9 sudoku ile aynıdır, bu yüzden 6×6 büyük ızgaraya geçmeden önce tarama ve tek aday yöntemlerini öğrenmenin en kolay yoludur.',
    ],
    baglantilar: [['2. sınıf sudoku', '/2-sinif-sudoku'], ['3. sınıf sudoku', '/3-sinif-sudoku'], ['Yazdırılabilir 6×6 sudoku', '/yazdirilabilir']],
  },
  kolay: {
    h1: 'Kolay sudoku',
    paragraflar: [
      'Kolay sudoku bulmacaları yeni başlayanlar için hazırlanır: verilen rakam sayısı fazladır ve her adım tarama ya da tek aday yöntemiyle bulunur. Not almadan, birkaç dakikada çözebilirsin.',
      'Sudokuyu yeni öğreniyorsan önce kuralları ve ilk hamleleri anlatan rehbere göz at. Kolay seviye rahat gelmeye başlayınca Orta seviyeye geç; orada gizli tekli yöntemi devreye girer.',
    ],
    baglantilar: [['Sudoku nasıl oynanır?', '/taktikler/sudoku-nasil-oynanir'], ['Tek aday yöntemi', '/taktikler/tek-aday'], ['Kolay sudoku PDF', '/yazdirilabilir/kolay-sudoku-pdf']],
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
    baglantilar: [['Gizli tekli yöntemi', '/taktikler/gizli-tekli'], ['Sudokuda not alma', '/taktikler/sudokuda-not-alma'], ['Sudoku ipuçları ve püf noktaları', '/taktikler/sudoku-ipuclari']],
  },
  zor: {
    h1: 'Zor sudoku',
    paragraflar: [
      'Zor sudoku bulmacalarında aday işaretleme şarttır. İşaretleme (kilitli aday) ve aday çiftleri gibi teknikler olmadan ilerlemek mümkün değildir; ama hiçbir bulmaca tahmin gerektirmez.',
      'Takıldığında notlarını tamamla, kutulardaki şeritleri oku ve çiftleri ara. Açıklamalı ipucu yalnızca cevabı değil, hangi yöntemin işe yaradığını da gösterir.',
    ],
    baglantilar: [['Zor sudoku nasıl çözülür?', '/taktikler/zor-sudoku-nasil-cozulur'], ['İşaretleme tekniği', '/taktikler/isaretleme'], ['Aday çifti', '/taktikler/ciplak-cift']],
  },
  uzman: {
    h1: 'Uzman sudoku',
    paragraflar: [
      'Uzman seviye sudoku deneyimli oyuncular içindir: gizli çiftler, aday üçlüleri ve sabırlı not takibi gerekir. Verilen rakam sayısı azdır ve ilk hamleyi bulmak bile düşünmeyi gerektirir.',
      'Uzman bulmacaları düzenli çözmek sudoku tekniklerini kalıcı hâle getirmenin en iyi yoludur. Süreni sıralamada diğer oyuncularla karşılaştırabilirsin.',
    ],
    baglantilar: [['Sudoku çözme yöntemleri ve teknikleri', '/taktikler/sudoku-cozme-yontemleri'], ['Aday çifti', '/taktikler/ciplak-cift'], ['Uzman sudoku PDF', '/yazdirilabilir/uzman-sudoku-pdf']],
  },
  usta: {
    h1: 'Usta seviye sudoku',
    paragraflar: [
      'Usta seviye, X-Wing, XY-Wing ve Swordfish gibi ileri teknikleri gerektiren çok zor sudoku bulmacalarından oluşur. Her bulmacanın tek çözümü vardır ve hepsi mantıkla çözülür.',
      'Bu seviyede düzenli ve eksiksiz not almak başarının anahtarıdır. X-Wing tekniğini öğrenmek usta bulmacaların kilidini açar.',
    ],
    baglantilar: [['X-Wing tekniği', '/taktikler/x-wing'], ['Sudoku terimleri sözlüğü', '/taktikler/sudoku-terimleri'], ['Sudoku çözücü', '/sudoku-cozucu']],
  },
  ekstrem: {
    h1: 'Ekstrem sudoku: en zor sudokular',
    paragraflar: [
      'Ekstrem seviye, bilinen standart tekniklerin yetmediği en zor sudoku bulmacalarıdır. Zincirler ve uzun mantık dizileri gerekir; en deneyimli oyuncular için bile gerçek bir sınavdır.',
      'Ekstrem bir bulmacayı bitirmek sıralamada en çok puanı getirir. Takıldığında sudoku çözücüyle bir adım ilerleyip kalanını kendin çözebilirsin.',
    ],
    baglantilar: [['Sudoku çözücü', '/sudoku-cozucu'], ['X-Wing tekniği', '/taktikler/x-wing'], ['Sudoku çözme yöntemleri', '/taktikler/sudoku-cozme-yontemleri']],
  },
};
