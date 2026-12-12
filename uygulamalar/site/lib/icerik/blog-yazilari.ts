/**
 * Blog yazıları (/blog/<slug>). Taktik yazılarıyla aynı yapı; ek olarak yayın tarihi ve kapak işareti.
 * Bölümlerdeki "gorsel" ızgaraları sayfa üretilirken motorla oluşturulur (tohumlu, her seferinde aynı).
 */
import type { Taktik, Bolum } from './taktikler.ts';

export type GorselId = 'kolayBulmaca' | 'ortaBulmaca' | 'kurallar' | 'tekAday' | 'gizliTekli';
export type BlogBolum = Bolum & { gorsel?: GorselId; gorselAciklama?: string };
/** Unsplash fotoğrafı (ücretsiz lisans): images.unsplash.com/photo-<id>, yazar ve fotoğraf sayfası */
export type Foto = { id: string; yazar: string; sayfa: string; alt: string };
export type BlogYazisi = Omit<Taktik, 'bolumler'> & { tarih: string; kapak: string; foto: Foto; bolumler: BlogBolum[]; kaynaklar?: [string, string][] };

export const fotoAdresi = (f: Foto, w = 1600, h?: number) => `https://images.unsplash.com/photo-${f.id}?auto=format&fit=crop&q=80&w=${w}${h ? `&h=${h}` : ''}`;

export const BLOG_YAZILARI: BlogYazisi[] = [
  {
    slug: 'sudoku-beyne-iyi-gelir-mi',
    foto: { id: '1640537702474-3e503c21eefc', yazar: 'Richard Bell', sayfa: 'https://unsplash.com/photos/xFGRrdyd92E', alt: 'Kalemle sudoku kitabı çözen bir kişinin elleri' },
    baslik: 'Sudoku beyne iyi gelir mi? Araştırmalar ne diyor',
    seoBaslik: 'Sudoku beyne iyi gelir mi? Araştırmalar ne diyor',
    kisaAd: 'Sudoku ve beyin',
    seviye: 'kolay',
    tarih: '2026-12-12',
    kapak: '🧠',
    ozet: 'Sudoku çözenlerin dikkat ve bellek testlerinde daha iyi olduğu biliniyor. Peki bu sudokunun etkisi mi? Araştırmaların gerçekte söylediği.',
    giris: 'Sudokunun “beyni genç tuttuğu” sık duyulur. Bunun bir kısmı doğru, bir kısmı abartı. Bu yazıda büyük bir araştırmanın ne bulduğunu, ne bulmadığını ve sudokunun gerçekte hangi becerileri çalıştırdığını sade bir dille anlatıyoruz.',
    bolumler: [
      {
        baslik: '19 bin kişilik araştırma',
        paragraflar: [
          'Exeter Üniversitesi ve King’s College London araştırmacıları, 2019’da International Journal of Geriatric Psychiatry dergisinde yayımlanan bir çalışmada 50 ile 93 yaş arasındaki 19.078 gönüllüye sudoku gibi sayı bulmacalarını ne sıklıkla çözdüklerini sordu ve onlara dikkat, akıl yürütme ve bellek testleri uyguladı.',
          'Sonuç açıktı: Bulmacaları daha sık çözenler testlerde daha iyi sonuç aldı. Günde birden fazla bulmaca çözen grup, ölçülen bilişsel becerilerin çoğunda öndeydi.',
        ],
      },
      {
        baslik: 'Ama dikkat: ilişki, neden değil',
        paragraflar: [
          'Bu araştırma bir ilişki gösteriyor, bir neden-sonuç değil. Yani “sudoku çözenlerin zihni daha keskin” diyebiliriz; “sudoku zihni keskinleştirir” demek için bu tür bir çalışma yetmez. Zihni zaten keskin olan insanlar bulmacayı daha çok seviyor da olabilir.',
          'Araştırmayı yöneten ekip de bulmacaların bunama riskini azalttığını söyleyemeyeceklerini açıkça belirtiyor. Yine de bulgular, zihni meşgul eden etkinliklerin yaşlanan beyin için faydalı olabileceğine dair birikmekte olan kanıtlara ekleniyor.',
        ],
        not: 'Sudoku keyifli bir zihin oyunudur; bir tedavi ya da tıbbi öneri yerine geçmez. Hafıza ya da dikkatle ilgili kaygıların varsa bir doktora danış.',
      },
      {
        baslik: 'Sudoku hangi becerileri çalıştırır?',
        liste: [
          'Çalışan bellek: Bir satırı, bir sütunu ve bir kutuyu aynı anda aklında tutarsın.',
          'Seçici dikkat: Seksen bir hücre arasında yalnızca bir rakamın izini sürersin.',
          'Mantıksal çıkarım: “5 bu kutuda başka yere gelemez, öyleyse buraya gelir.” Her adım bir gerekçeye dayanır.',
          'Sabır: Takıldığında tahmin etmek yerine durup yeniden bakmayı öğrenirsin.',
        ],
        gorsel: 'kurallar',
        gorselAciklama: 'Tek kural: her satır, her sütun ve her 3×3 kutu 1’den 9’a kadar rakamları birer kez içerir. Mavi satırı tararken aynı anda sütunları ve kutuları da aklında tutarsın.',
      },
      {
        baslik: 'En çok kimlere iyi gelir?',
        paragraflar: [
          'Çocuklar için sudoku, sayıları hesap yapmadan tanımanın ve sırayla düşünmenin eğlenceli bir yoludur; 4×4 ve 6×6 mini sudokular bunun için idealdir. Yetişkinler için kısa bir odak molası, yaşlılar için ise her gün yapılabilecek, kolayca zorluğu ayarlanan bir zihin egzersizidir.',
        ],
      },
      {
        baslik: 'Faydayı artırmak için',
        numarali: true,
        liste: [
          'Düzenli çöz: Haftada bir uzun oturum yerine her gün birkaç dakika.',
          'Zorluğu yavaşça artır: Kolay bulmacalar rahatlamaya başladıysa Orta’ya geç; yeni teknikler beyni daha çok çalıştırır.',
          'Tahmin etme: Rastgele rakam denemek yerine gerekçeyle ilerle; asıl egzersiz bu.',
          'Çeşitlendir: Sudokunun yanında kelime bulmacaları, okuma ve sosyal etkinlikler de zihni farklı yönlerden çalıştırır.',
        ],
      },
    ],
    kaynaklar: [
      ['Brooker H. ve ark. (2019), International Journal of Geriatric Psychiatry 34(7)', 'https://pubmed.ncbi.nlm.nih.gov/30746778/'],
      ['Exeter Üniversitesi basın duyurusu (Mayıs 2019)', 'https://news-archive.exeter.ac.uk/2019/may/title_716265_en.html'],
    ],
  },
  {
    slug: 'yeni-baslayanlar-icin-sudoku-ipuclari',
    foto: { id: '1731320965510-0c48cf81bd56', yazar: 'Mohamed Marey', sayfa: 'https://unsplash.com/photos/Z2wO6-_c1wA', alt: 'Kâğıt üzerinde sudoku, kurşun kalem ve cetvel' },
    baslik: 'Sudokuya yeni başlayanlar için 7 ipucu',
    kisaAd: 'Yeni başlayanlara ipuçları',
    seviye: 'kolay',
    tarih: '2026-12-12',
    kapak: '7',
    ozet: 'İlk sudokunu bitirmek sandığından kolay. Nereden başlayacağını, nasıl tarayacağını ve takılınca ne yapacağını anlatan yedi pratik ipucu.',
    giris: 'Sudokuya ilk kez bakınca 81 hücre göz korkutabilir. İyi haber şu: matematik bilmen gerekmiyor ve her kolay bulmaca yalnızca birkaç basit hamleyle çözülüyor. Aşağıdaki yedi ipucu ilk bulmacanı bitirmen için yeterli.',
    bolumler: [
      {
        baslik: '1. Kuralı bir kez iyice anla',
        paragraflar: [
          'Her satır, her sütun ve kalın çizgili her 3×3 kutu 1’den 9’a kadar rakamları birer kez içermeli. Hepsi bu. Rakamları toplamıyor, çarpmıyorsun; onlar yalnızca dokuz farklı sembol.',
        ],
        gorsel: 'kolayBulmaca',
        gorselAciklama: 'Bir Kolay bulmaca. Verilen rakamlar senin ipuçların; boş hücreleri mantıkla dolduracaksın.',
      },
      {
        baslik: '2. Kolay seviyeden başla',
        paragraflar: [
          'İlk bulmacan Kolay olsun. Kolay bulmacalar yalnızca tarama ve tek aday hamleleriyle çözülür; tahmin gerektirmez. MaviSudoku’da Kolay için hedef süre 6 dakika, ama ilk seferde süreye hiç bakma.',
        ],
      },
      {
        baslik: '3. En çok verilmiş rakamla başla',
        paragraflar: [
          'Izgarada hangi rakamdan çok varsa onunla başla. Dokuz tane 4’ün yedisi zaten yerleşmişse, son ikisinin yeri genellikle birkaç saniyede bulunur.',
        ],
      },
      {
        baslik: '4. Kutu kutu tara',
        paragraflar: [
          'Bir rakam seç ve her 3×3 kutuya tek tek bak: “Bu kutuda 5 nereye gelebilir?” Aynı satırda ya da sütunda 5 olan hücreleri ele. Geriye tek bir hücre kalıyorsa 5 oraya gelir. Bu yönteme tarama denir ve kolay bulmacaların neredeyse tamamı bununla çözülür.',
        ],
        gorsel: 'gizliTekli',
      },
      {
        baslik: '5. Bir hücreye tek rakam kalıyorsa yaz',
        paragraflar: [
          'Bazen tersinden bakmak daha hızlıdır: bir hücre seç ve satırında, sütununda ve kutusunda hangi rakamların olduğunu say. Sekiz farklı rakam görüyorsan dokuzuncusu o hücreye gelir.',
        ],
        gorsel: 'tekAday',
      },
      {
        baslik: '6. Emin değilsen not al, tahmin etme',
        paragraflar: [
          'Bir hücreye iki rakam da gelebiliyorsa birini rastgele yazma. Not moduna geç ve iki adayı küçük rakamlarla işaretle. İlerledikçe adaylardan biri elenir. MaviSudoku’da not modunu “Not” düğmesiyle ya da N tuşuyla açabilirsin.',
        ],
      },
      {
        baslik: '7. Takılınca bakış yönünü değiştir',
        paragraflar: [
          'Satırlara bakıyorsan sütunlara, hücrelere bakıyorsan rakamlara geç. Hâlâ ilerleyemiyorsan kısa bir mola ver; döndüğünde gözünden kaçanı çoğu zaman hemen görürsün. İpucu düğmesi de cevabı doğrudan söylemez, hangi tekniğin işe yaradığını gösterir.',
        ],
      },
    ],
  },
  {
    slug: 'su-doku-mu-sudoku-mu',
    foto: { id: '1676653323490-6bf1dcd695f4', yazar: 'Bozhin Karaivanov', sayfa: 'https://unsplash.com/photos/yqcWOAHH1Rs', alt: 'Elle doldurulmuş bir sudoku ızgarasının yakın çekimi' },
    baslik: 'Su doku mu, sudoku mu? Doğru yazılışı ve anlamı',
    seoBaslik: 'Su doku mu sudoku mu? Doğru yazılışı ve anlamı',
    kisaAd: 'Su doku mu, sudoku mu?',
    seviye: 'kolay',
    tarih: '2026-12-12',
    kapak: '数独',
    ozet: '“Su doku”, “sodoku”, “sudoko”… Doğrusu hangisi? Sudoku kelimesinin nereden geldiği, ne anlama geldiği ve oyunun kısa hikâyesi.',
    giris: 'Arama kutularına bakınca bu bulmacanın Türkçede pek çok farklı yazılışı olduğu görülüyor: su doku, sodoku, sudoko, sudocu… Hepsi aynı oyunu arıyor. Peki doğru yazılış hangisi ve kelime ne anlama geliyor?',
    bolumler: [
      {
        baslik: 'Doğru yazılış: sudoku',
        paragraflar: [
          'Doğru ve yaygın yazılış bitişik ve tek kelime olarak “sudoku”dur. “Su doku” yazımı, kelimenin Japonca okunuşundaki iki heceyi ayrı ayrı duymaktan gelir; yanlış sayılmaz ama standart değildir. “Sodoku” ve “sudoko” ise yazım hatasıdır.',
          'Okunuşu Türkçede yazıldığı gibidir: su-do-ku. Japoncada ilk hece biraz uzatılarak söylenir.',
        ],
      },
      {
        baslik: 'Kelime ne demek?',
        paragraflar: [
          'Sudoku Japonca 数独 yazılır. 数 (sū) “sayı”, 独 (doku) “tek, yalnız” anlamına gelir. Kelime, Japon bulmaca yayıncısı Nikoli’nin bu oyuna 1984’te verdiği uzun adın kısaltmasıdır; uzun ad kabaca “rakamlar tek olmalı” diye çevrilebilir. Bu ad oyunun tek kuralını özetler: her satırda, sütunda ve kutuda her rakam yalnızca bir kez bulunur.',
        ],
        gorsel: 'kurallar',
        gorselAciklama: '“Rakamlar tek olmalı”: mavi satırda her rakam bir kez var. Aynı kural her sütun ve her 3×3 kutu için de geçerli.',
      },
      {
        baslik: 'Japonya’dan önce: Amerika',
        paragraflar: [
          'Adı Japonca olsa da oyunun bugünkü biçimi ilk kez 1979’da ABD’de, Dell yayınevinin bulmaca dergilerinde “Number Place” (rakam yerleştirme) adıyla yayımlandı. Nikoli oyunu 1980’lerde Japonya’ya taşıdı, ona bugünkü adını verdi ve “her bulmacanın tek çözümü olmalı” gibi kuralları yerleştirdi.',
          'Sudoku 2000’lerin ortasında İngiliz gazetelerinde yayımlanmaya başlayınca kısa sürede bütün dünyaya yayıldı ve bugün en çok çözülen bulmacalardan biri oldu.',
        ],
      },
      {
        baslik: 'Hangisini aramalı?',
        paragraflar: [
          '“Sudoku”, “su doku” ya da “sudoku oyna” diye aradığında aynı oyuna ulaşırsın. MaviSudoku’da her bulmacanın tek bir çözümü vardır ve tahmin yürütmeden, yalnızca mantıkla çözülür. Kolay’dan Ekstrem’e sekiz seviye ve her gün yeni bir günün sudokusu seni bekliyor.',
        ],
      },
    ],
  },
  {
    slug: 'gunde-10-dakika-sudoku',
    foto: { id: '1731692243942-26c035b5cf60', yazar: 'Luna Lee', sayfa: 'https://unsplash.com/photos/t_JLz2Nf0ho', alt: 'Kalemle sudoku çözen bir kadının eli' },
    baslik: 'Günde 10 dakika sudoku: alışkanlık nasıl kazanılır?',
    seoBaslik: 'Günde 10 dakika sudoku: alışkanlık nasıl kazanılır',
    kisaAd: 'Günde 10 dakika',
    seviye: 'orta',
    tarih: '2026-12-12',
    kapak: '10′',
    ozet: 'Sudokuyu ara sıra değil her gün çözmenin yolları: doğru saat, doğru seviye, günün sudokusu ve seri tutmanın küçük sırları.',
    giris: 'Sudokudan en çok keyif alanlar genellikle en uzun oturanlar değil, her gün biraz çözenlerdir. On dakika bir çay molası kadar kısa; ama her gün tekrarlandığında hem bir rutin hem de küçük bir zihin egzersizi olur.',
    bolumler: [
      {
        baslik: 'Neden kısa ve her gün?',
        paragraflar: [
          'Kısa oturumlar sıkılmadan devam etmeyi kolaylaştırır. Her gün aynı saatte tekrarlanan küçük bir iş zamanla düşünmeden yapılan bir alışkanlığa dönüşür. Uzun ve seyrek oturumlar ise çoğu zaman “bugün vaktim yok” diye ertelenir.',
        ],
      },
      {
        baslik: 'Kendine bir “an” seç',
        paragraflar: [
          'Alışkanlığı var olan bir rutine bağla: sabah kahvesiyle, öğle arasında, yolculukta ya da yatmadan önce. Her gün aynı ana bağlanan bir iş unutulmaz.',
        ],
      },
      {
        baslik: 'Doğru seviyeyi bul',
        paragraflar: [
          'On dakikaya sığan seviye, senin seviyendir. MaviSudoku’da hedef süreler bunun için yol gösterir: Kolay için 6, Orta için 10, Zor için 15 dakika. Kolay bulmacaları 6 dakikanın altında bitirmeye başladıysan Orta’ya geçme vakti gelmiş demektir.',
        ],
        gorsel: 'ortaBulmaca',
        gorselAciklama: 'Bir Orta bulmaca: on dakikalık bir mola için ideal.',
      },
      {
        baslik: 'Günün sudokusunu kullan',
        paragraflar: [
          'Ne çözeceğini her gün seçmek bile insanı yorabilir. Günün sudokusu bu kararı senin yerine verir: herkes aynı bulmacayı çözer, gece yarısı yenisi gelir. Sıralamaya girip aynı bulmacayı başkalarının ne kadar sürede çözdüğünü görmek de ayrı bir motivasyondur.',
        ],
      },
      {
        baslik: 'Serini koru',
        paragraflar: [
          'Her gün günün sudokusunu çözdükçe serin bir gün büyür. Seri, “bugün de bozmayayım” dedirten küçük ama güçlü bir motivasyondur. Bir gün kaçırırsan dert etme; yarın yeniden başla.',
        ],
      },
      {
        baslik: 'Birlikte oyna',
        paragraflar: [
          'Alışkanlığı paylaşmak onu sürdürmeyi kolaylaştırır. Arkadaşınla bir oda kurup aynı bulmacayı aynı anda çözebilir, kimin daha hızlı olduğunu görebilirsiniz. Aile içinde haftalık küçük bir yarışma da güzel bir gelenek olur.',
        ],
      },
      {
        baslik: 'Kısa bir plan',
        numarali: true,
        liste: [
          'Bir saat seç ve telefonuna hatırlatıcı kur.',
          'İlk hafta Kolay ya da Orta seviyede günün sudokusunu çöz.',
          'Süren hedefin altına inince bir üst seviyeyi dene.',
          'Haftada bir arkadaşınla oda kurup yarış.',
        ],
      },
    ],
  },
];

export const blogYazisiBul = (slug: string) => BLOG_YAZILARI.find((y) => y.slug === slug) ?? null;
