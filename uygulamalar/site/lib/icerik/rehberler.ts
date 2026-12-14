/** Taktik dizisinin dışındaki genel sudoku yazıları (/sudoku-taktikleri/<slug> adresinde yayınlanır) */
import type { Taktik } from './taktikler.ts';

export const REHBERLER: Taktik[] = [
  {
    slug: 'sudoku-ipuclari',
    baslik: 'Sudoku ipuçları ve püf noktaları: daha hızlı çözmek için 10 öneri',
    seoBaslik: 'Sudoku ipuçları: daha hızlı çözmek için 10 öneri',
    kisaAd: 'Sudoku ipuçları',
    seviye: 'orta',
    ozet: 'Taramadan not almaya, süreni kısaltan ve hatalarını azaltan on alışkanlık.',
    giris: 'Hızlı çözenler daha zeki değildir; ızgaraya baktıkları sıra farklıdır. Aşağıdaki alışkanlıklar hem süreni kısaltır hem de yanlış rakam yazma ihtimalini azaltır.',
    bolumler: [
      {
        baslik: 'Başlarken',
        numarali: true,
        liste: [
          'En çok verilmiş rakamla başla. Izgarada yedi tane 4 varsa son ikisinin yeri genellikle birkaç saniyede bulunur.',
          'Rakamları 1\'den 9\'a sırayla tara. Gelişigüzel bakmak, bir kutuyu ya da rakamı atlamana neden olur.',
          'Önce en dolu satır, sütun ve kutulara odaklan. Dokuz hücrenin yedisi doluysa geriye yalnızca iki ihtimal kalır.',
        ],
      },
      {
        baslik: 'Çözerken',
        numarali: true,
        liste: [
          'Her yeni rakamdan sonra o rakamın satırına, sütununa ve kutusuna yeniden bak. Bir yerleşim çoğu zaman yeni bir yerleşimi açar.',
          'Bir hücrede iki aday görüyorsan tahmin etme, not al. MaviSudoku\'da not modunu N tuşuyla ya da Not düğmesiyle açabilirsin.',
          'Notlarını güncel tut. Bir rakam yerleştiğinde aynı satır, sütun ve kutudaki notlardan o rakamı sil; eski notlar seni yanıltır.',
          'Üç hücrelik şeritlere bak. Bir kutuda bir rakam yalnızca aynı satırdaki hücrelere gelebiliyorsa, o satırın geri kalanından o rakamı eleyebilirsin. Bu yönteme işaretleme denir.',
        ],
      },
      {
        baslik: 'Takıldığında',
        numarali: true,
        liste: [
          'Bakış yönünü değiştir. Satırlara bakıyorsan sütunlara, hücrelere bakıyorsan rakamlara geç.',
          'Aday çiftlerini ara. Aynı satırdaki iki hücrede yalnızca 3 ve 7 kalmışsa, o satırın başka hiçbir hücresine 3 ya da 7 gelemez.',
          'Kısa bir mola ver. Birkaç dakika sonra ızgaraya döndüğünde gözünden kaçan tekliyi çoğu zaman hemen görürsün.',
        ],
      },
      {
        baslik: 'Hız mı, doğruluk mu?',
        paragraflar: [
          'Sıralamada süren önemlidir ama yanlış yazılan bir rakam hem hata hakkını yer hem de seni yanlış bir yola sokar. Emin olmadığın rakamı yazmamak, uzun vadede her zaman daha hızlıdır.',
          'Her gün günün sudokusunu çözmek, bu alışkanlıkları oturtmanın en kolay yoludur. Süren günlük sıralamaya yazılır ve gelişimini gün gün görürsün.',
        ],
      },
    ],
  },
  {
    slug: 'cocuklar-icin-sudoku',
    baslik: 'Çocuklar için sudoku: yaşa göre başlangıç rehberi',
    kisaAd: 'Çocuklar için sudoku',
    seviye: 'mini4',
    ozet: '4×4 ile başlayıp 9×9\'a nasıl geçilir; hangi yaşta hangi bulmaca, aileler ve öğretmenler için öneriler.',
    giris: 'Sudoku, rakamları kullansa da bir matematik oyunu değildir; bir sıralama ve mantık oyunudur. Bu yüzden toplama çıkarma bilmeyen bir çocuk bile küçük bir ızgarayla rahatça başlayabilir.',
    bolumler: [
      {
        baslik: 'Hangi yaşta hangi ızgara?',
        paragraflar: [
          'Her çocuğun hızı farklıdır; aşağıdaki yaşlar yalnızca kabaca bir başlangıç noktasıdır. Önemli olan, çocuğun bir bulmacayı bitirmenin keyfini erken ve sık yaşamasıdır.',
        ],
        liste: [
          '5–7 yaş: 4×4 mini sudoku. Yalnızca 1, 2, 3 ve 4 rakamları vardır; dört satır, dört sütun ve dört küçük kutu.',
          '7–9 yaş: 6×6 sudoku. Altı rakam, 2×3 kutular. 4×4\'ü rahatça bitiren her çocuk denemeye hazırdır.',
          '9 yaş ve üzeri: Kolay 9×9 sudoku. Büyük kutulu, bol ipuçlu bulmacalar ilk adım için idealdir.',
        ],
      },
      {
        baslik: 'İlk bulmacayı birlikte çözün',
        paragraflar: [
          'Kuralı tek cümleyle anlatın: her satırda, her sütunda ve her kutuda her rakam bir kez olacak. Sonra bir satırı birlikte okuyun: hangi rakamlar var, hangisi eksik?',
          'Rakamlar yerine renkler ya da hayvan çıkartmaları kullanmak çok küçük çocuklar için işe yarar. Mantık aynıdır; yalnızca semboller değişir.',
        ],
      },
      {
        baslik: 'Aileler ve öğretmenler için öneriler',
        liste: [
          'Kısa tutun. Bir ya da iki bulmaca, isteksizce çözülen on bulmacadan iyidir.',
          'Hatayı cezalandırmayın. "Bu satırda iki tane 3 var mı?" diye sormak, doğru cevabı söylemekten daha öğreticidir.',
          'Kâğıt da ekran kadar iyidir. Yazdırılabilir sudoku sayfaları sınıfta, yolculukta ve ekran süresini sınırlamak istediğiniz günlerde işe yarar.',
          'Başarıyı görünür kılın. Biten bulmacaları bir dosyada biriktirmek çocuk için güçlü bir motivasyondur.',
        ],
      },
      {
        baslik: 'Nereden başlamalı?',
        paragraflar: [
          'MaviSudoku\'da Mini 4×4 ve Mini 6×6 seviyelerini ücretsiz, üye olmadan oynayabilirsiniz. Kâğıt üzerinde çözmek isterseniz yazdırılabilir sudoku sayfasından cevap anahtarlı PDF indirebilirsiniz.',
        ],
        not: 'Çocuğunuz 4×4\'ü birkaç dakikada bitirmeye başladıysa 6×6\'ya geçme zamanı gelmiştir.',
      },
    ],
  },
  {
    slug: 'sudoku-cozme-yontemleri',
    baslik: 'Sudoku çözme yöntemleri ve teknikleri: kolaydan zora',
    kisaAd: 'Çözme yöntemleri',
    seviye: 'orta',
    ozet: 'Hangi seviyede hangi teknik gerekir? Taramadan X-Wing\'e kadar yöntemlerin kısa haritası.',
    giris: 'Sudoku seviyeleri aslında hangi tekniklerin gerektiğine göre belirlenir. Kolay bir bulmaca yalnızca taramayla biter; Usta seviyede ise X-Wing gibi desenleri görmen gerekir. Bu yazı, hangi yöntemi ne zaman öğrenmen gerektiğini gösteren bir haritadır.',
    bolumler: [
      {
        baslik: 'Kolay seviye: tarama ve tek aday',
        paragraflar: [
          'Tarama, bir rakamın satır ve sütunlarını takip ederek bir kutuda o rakam için tek boş yer bulmaktır. Tek aday ise tersidir: bir hücreye bakar, satırında, sütununda ve kutusunda olmayan tek rakamı bulursun.',
          'Kolay bulmacaların neredeyse tamamı bu iki yöntemle çözülür.',
        ],
      },
      {
        baslik: 'Orta seviye: gizli tekli',
        paragraflar: [
          'Bir satır, sütun ya da kutuda bir rakam yalnızca tek bir hücreye gelebiliyorsa, o hücrede başka adaylar olsa bile rakam oraya yazılır. Gizli tekli, Orta seviyenin anahtarıdır ve burada not almaya başlamak işini kolaylaştırır.',
        ],
      },
      {
        baslik: 'Zor seviye: işaretleme ve çiftler',
        paragraflar: [
          'İşaretlemede bir kutudaki bir rakamın tüm adayları aynı satırda ya da sütunda toplanmışsa, o rakam o satırın ya da sütunun başka yerlerinden elenir.',
          'Çıplak çiftte aynı birimdeki iki hücre yalnızca aynı iki adayı taşır; bu iki rakam birimin diğer hücrelerinden silinir. Zor bulmacalar genellikle bu elemelerle açılır.',
        ],
      },
      {
        baslik: 'Uzman ve Usta: gizli çiftler, üçlüler ve kanatlar',
        paragraflar: [
          'Uzman seviyede gizli çiftler ve üçlüler devreye girer: iki rakam bir birimde yalnızca iki hücreye gelebiliyorsa, o hücrelerdeki diğer adaylar silinir.',
          'Usta seviyede X-Wing, XY-Wing ve Swordfish gibi desenler gerekir. Bunlar birden fazla satır ve sütunu birlikte okumayı ister; zor görünür ama bir kez gördükten sonra her yerde fark edersin.',
        ],
      },
      {
        baslik: 'Ekstrem: zincirler',
        paragraflar: [
          'Ekstrem bulmacalarda bilinen desenler bile yetmeyebilir; adayların uzun zincirlerini takip ederek çelişki aranır. Bu seviye, sudokuyu yıllardır çözenler içindir.',
        ],
      },
      {
        baslik: 'Önerilen sıra',
        numarali: true,
        liste: [
          'Sudoku nasıl oynanır? Başlangıç rehberi',
          'Tek aday',
          'Gizli tekli',
          'İşaretleme',
          'Çıplak çift',
          'X-Wing',
        ],
        not: 'Taktikler sayfasındaki yazıları bu sırayla okursan her seviyenin gerektirdiği yöntemi tam zamanında öğrenmiş olursun.',
      },
    ],
  },
  {
    slug: 'zor-sudoku-nasil-cozulur',
    baslik: 'Zor sudoku nasıl çözülür? Takıldığında 7 adım',
    kisaAd: 'Zor sudoku çözmek',
    seviye: 'zor',
    ozet: 'Izgara kilitlendiğinde izlenecek sıra: notları tamamla, şeritleri oku, çiftleri ara.',
    giris: 'Zor bir sudokuda bir noktada hiçbir hücre kendiliğinden çözülmez. Bu bir duvar değil, yöntem değiştirme zamanıdır. Aşağıdaki sırayı izlersen çoğu zor bulmaca tahmin etmeden açılır.',
    bolumler: [
      {
        baslik: 'Yedi adım',
        numarali: true,
        liste: [
          'Tüm boş hücrelere aday notu al. Eksik not, zor bulmacada en sık yapılan hatadır.',
          'Notları kontrol et: her yerleşmiş rakamı kendi satırından, sütunundan ve kutusundan silmiş misin?',
          'Tek adayı kalmış hücre ara. Notlar tamamlandığında bunlar birden ortaya çıkar.',
          'Her birimde gizli tekli ara: bir rakam satırda, sütunda ya da kutuda yalnızca bir notta geçiyor mu?',
          'İşaretleme ara: bir kutudaki bir rakamın notları tek bir satır ya da sütunda mı toplanmış?',
          'Çıplak ve gizli çiftleri ara. Aynı iki adayı taşıyan iki hücre, birimin geri kalanını temizler.',
          'Hâlâ ilerleyemiyorsan X-Wing desenine bak: bir rakam iki satırda yalnızca aynı iki sütunda mı geçiyor?',
        ],
      },
      {
        baslik: 'Tahmin etmeli miyim?',
        paragraflar: [
          'İyi kurulmuş bir sudokuda tahmine gerek yoktur; MaviSudoku\'daki her bulmacanın tek çözümü vardır ve mantıkla bulunabilir. Tahmin, yanlış çıktığında geri dönmesi zor bir yol açar ve hata hakkını tüketir.',
          'Gerçekten takıldıysan bir ipucu kullanmak, rastgele bir rakam yazmaktan daha öğreticidir: ipucu sana hangi hücrenin hangi yöntemle çözüldüğünü gösterir.',
        ],
      },
      {
        baslik: 'Pratik önerisi',
        paragraflar: [
          'Zor seviyeye geçmeden önce Orta seviyede birkaç bulmacayı notsuz değil, notlu çözmeyi dene. Not almayı alışkanlık hâline getirdiğinde Zor bulmacaların çoğu aynı ritimle çözülür.',
        ],
      },
    ],
  },
  {
    slug: 'sudokuda-not-alma',
    baslik: 'Sudokuda not alma: aday işaretlemenin doğru yolu',
    kisaAd: 'Not alma',
    seviye: 'orta',
    ozet: 'Ne zaman not almalı, nasıl düzenli tutmalı ve notlar hangi teknikleri görünür kılar?',
    giris: 'Not, bir hücreye gelebilecek rakamları küçük harflerle yazmaktır. Kolay bulmacalarda gerekmez ama Orta seviyeden itibaren en güçlü araçtır.',
    bolumler: [
      {
        baslik: 'Ne zaman başlamalı?',
        paragraflar: [
          'Tarama ile yerleştirebileceğin her rakamı yerleştir, sonra notlara geç. Çok erken not almak ızgarayı kalabalıklaştırır; çok geç almak ise gizli teklileri görmeni zorlaştırır.',
        ],
      },
      {
        baslik: 'Düzenli not için üç kural',
        numarali: true,
        liste: [
          'Tam not al: bir hücreye gelebilecek bütün rakamları yaz, birini bile atlama.',
          'Her yerleşimden sonra temizle: yerleşen rakamı aynı satır, sütun ve kutudaki notlardan sil.',
          'Yalnızca emin olduğunda sil: bir adayı elemek için mutlaka bir sebebin olsun.',
        ],
      },
      {
        baslik: 'Notlar neyi gösterir?',
        paragraflar: [
          'Düzenli notlarla tek adayı kalmış hücreler, gizli tekliler, çıplak çiftler ve X-Wing desenleri gözle görülür hâle gelir. Zor bulmacaların çözümleri genellikle notların arasındaki bu desenlerde saklıdır.',
          'MaviSudoku\'da not modunu N tuşuyla ya da Not düğmesiyle açıp kapatabilirsin. Bir rakam yerleştiğinde ilgili notlar senin için otomatik güncellenir.',
        ],
      },
    ],
  },
  {
    slug: 'sudoku-tarihi',
    baslik: 'Sudoku nedir, ne demek? Nereden çıktı, kısa tarihçe',
    kisaAd: 'Sudokunun tarihi',
    seviye: 'kolay',
    ozet: 'Sudoku ne demek, nereden çıktı? Amerika\'da doğan, Japonya\'da adını alan ve 2000\'lerde tüm dünyaya yayılan bulmacanın hikâyesi.',
    giris: 'Sudoku, 9×9 bir ızgarada her satır, sütun ve 3×3 kutuya 1\'den 9\'a kadar rakamları birer kez yerleştirmeye dayanan bir mantık bulmacasıdır. Kelime Japoncadır ve kabaca "tek rakam" anlamına gelir. Adı Japonca olsa da bulmacanın bugünkü hâli Amerika\'da ortaya çıktı; dünyaya yayılması ise bir gazete sayfası sayesinde oldu.',
    bolumler: [
      {
        baslik: 'Latin kareleri',
        paragraflar: [
          'Her satırda ve sütunda her sembolün bir kez yer aldığı kare düzenlemeler yüzyıllardır biliniyordu. Matematikçi Leonhard Euler 18. yüzyılda bu yapıları "Latin kareleri" adıyla inceledi. Sudoku, bu fikre 3×3 kutular kuralını ekler.',
        ],
      },
      {
        baslik: 'Number Place',
        paragraflar: [
          'Bugün bildiğimiz biçimiyle bulmaca, 1979\'da ABD\'de Dell Magazines\'te "Number Place" adıyla yayımlandı. Bulmacanın yaratıcısı olarak genellikle Howard Garns gösterilir.',
        ],
      },
      {
        baslik: 'Japonya ve "sudoku" adı',
        paragraflar: [
          '1980\'lerde Japon bulmaca yayıncısı Nikoli bulmacayı Japonya\'da tanıttı. Uzun Japonca adı kısaltılarak "sudoku" oldu; kabaca "tek rakam" anlamına gelir. Nikoli, her bulmacanın tek çözümü olması ve verilen rakamların simetrik yerleşmesi gibi bugün hâlâ geçerli olan kuralları yaygınlaştırdı.',
        ],
      },
      {
        baslik: 'Dünyaya yayılışı',
        paragraflar: [
          '2004\'te İngiltere\'de The Times gazetesinin sudoku yayımlamaya başlamasının ardından bulmaca kısa sürede dünyanın dört bir yanındaki gazetelere yayıldı. Bugün sudoku, kâğıtta olduğu kadar telefonda ve bilgisayarda da en çok çözülen bulmacalardan biridir.',
        ],
      },
    ],
  },
  {
    slug: 'sudoku-faydalari',
    baslik: 'Sudoku çözmenin faydaları',
    kisaAd: 'Sudokunun faydaları',
    seviye: 'kolay',
    ozet: 'Dikkat, sabır ve mantık: düzenli sudoku çözmenin günlük hayata kattıkları.',
    giris: 'Sudoku, birkaç dakikada başlayıp bitirebileceğin, telefona ya da bir kâğıda sığan bir zihin egzersizidir. Peki düzenli çözmek insana ne kazandırır?',
    bolumler: [
      {
        baslik: 'Odaklanma',
        paragraflar: [
          'Bir sudokuyu çözerken aynı anda bir satırı, bir sütunu ve bir kutuyu aklında tutarsın. Bu, dikkatini tek bir işe yöneltmeyi gerektirir ve gün içinde kısa bir odak molası yerine geçer.',
        ],
      },
      {
        baslik: 'Mantıklı düşünme',
        paragraflar: [
          'Sudokuda her adım bir çıkarımdır: "Bu kutuda 5 başka yere gelemez, öyleyse buraya gelir." Tahmin yerine gerekçeyle ilerlemek, sudokunun öğrettiği en değerli alışkanlıktır.',
        ],
      },
      {
        baslik: 'Sabır ve hata yönetimi',
        paragraflar: [
          'Zor bir bulmacada takılmak normaldir. Mola verip geri dönmek, notları kontrol etmek ve hatayı bulmak sabır gerektirir. Bitirdiğinde hissettiğin tatmin de bu yüzden büyüktür.',
        ],
      },
      {
        baslik: 'Sosyal bir oyun',
        paragraflar: [
          'Sudoku tek başına oynanan bir oyun gibi görünse de günün sudokusunda herkes aynı bulmacayı çözer. Süreleri karşılaştırmak, arkadaşınla canlı yarışmak ya da bir odada kalabalık bir grupla mücadele etmek oyunu ortak bir alışkanlığa dönüştürür.',
        ],
        not: 'Sudoku eğlenceli bir zihin oyunudur; bir tedavi ya da tıbbi öneri yerine geçmez.',
      },
    ],
  },
  {
    slug: 'sudoku-terimleri',
    baslik: 'Sudoku terimleri sözlüğü',
    kisaAd: 'Sudoku terimleri',
    seviye: 'kolay',
    ozet: 'Hücre, birim, aday, tekli, çift, X-Wing: sudoku yazılarında geçen terimlerin kısa açıklamaları.',
    giris: 'Sudoku rehberlerinde sık geçen terimleri tek yerde topladık. Bir taktik yazısında takıldığın bir kelime olursa buraya dönebilirsin.',
    bolumler: [
      {
        baslik: 'Izgaranın parçaları',
        liste: [
          'Hücre: Izgaradaki tek bir kare. 9×9 sudokuda 81 hücre vardır.',
          'Satır ve sütun: Yatay ve dikey dokuzar hücrelik diziler.',
          'Kutu: Kalın çizgilerle ayrılmış 3×3\'lük bölge. Bazı kaynaklarda blok ya da bölge de denir.',
          'Birim: Satır, sütun ya da kutunun ortak adı. Her birimde her rakam bir kez bulunur.',
          'Verilen: Bulmacanın başında yazılı olan ve değiştirilemeyen rakamlar.',
        ],
      },
      {
        baslik: 'Çözüm terimleri',
        liste: [
          'Aday: Bir hücreye gelebilecek rakam. Adaylar not olarak yazılır.',
          'Tarama: Bir rakamı satır ve sütunları boyunca takip ederek yerini bulma.',
          'Tek aday (çıplak tekli): Tek bir adayı kalmış hücre.',
          'Gizli tekli: Bir birimde yalnızca tek bir hücreye gelebilen rakam.',
          'İşaretleme: Bir kutudaki adayların tek satır ya da sütunda toplanmasıyla yapılan eleme.',
          'Çıplak çift: Aynı birimde yalnızca aynı iki adayı taşıyan iki hücre.',
          'Gizli çift: Bir birimde yalnızca aynı iki hücreye gelebilen iki rakam.',
          'X-Wing: Bir rakamın iki satırda yalnızca aynı iki sütunda geçmesiyle oluşan dikdörtgen desen.',
          'Swordfish: X-Wing\'in üç satır ve üç sütunlu hâli.',
        ],
      },
    ],
  },
];
