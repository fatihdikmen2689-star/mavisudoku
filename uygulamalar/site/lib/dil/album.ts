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

const B = '\u00a0';

const ES: AlbumMetin = {
  baslik: 'El álbum de Kübi',
  sayac: (n, t) => `${n} / ${t} pegatinas`,
  dugme: 'Álbum',
  dugmeEtiket: (n, t, y) => `El álbum de Kübi, ${n} / ${t} pegatinas${y ? `, ${y} ${y === 1 ? 'nueva' : 'nuevas'}` : ''}`,
  kapat: 'Cerrar',
  yeniCikartma: '¡Pegatina nueva!',
  yapisti: (ad) => `Pegada en el álbum: ${ad}.`,
  kalanKostum: (k, t) => (k === 1 ? `¡Una pegatina más y Kübi ${t}!` : `¡${k} pegatinas más y Kübi ${t}!`),
  albumuAc: 'Abrir el álbum',
  sayfaDoldu: (s) => `¡Página completa: ${s}!`,
  artikKubinin: (k) => `Nuevo disfraz para Kübi: ${k}.`,
  siradakiSayfa: (s) => `Siguiente página: ${s}`,
  albumBitti: '¡Álbum completo, todos los disfraces son de Kübi!',
  kostumDegistir: 'Cambiar el disfraz de Kübi',
  odul: (k) => `Premio de la página: ${k}`,
  odulKalan: (k, t) => `Consigue ${k} ${k === 1 ? 'pegatina' : 'pegatinas'} más ${t}.`,
  odulKazanildi: 'Has ganado este disfraz.',
  giydir: 'Ponérselo a Kübi',
  giyiyor: 'Kübi lo lleva puesto',
  cikar: 'Quitar el disfraz',
  kilitli: 'Bloqueado',
  bosYer: 'Todavía no',
  dipnot: ['Cada sudoku infantil que resuelvas te da 1 pegatina.', 'El álbum se guarda en este dispositivo.'],
  sayfalar: {
    meyve: { ad: 'Jardín de frutas', kostum: 'Sombrero de jardinero', kostumTakacak: 'se pondrá un sombrero de jardinero', kostumTakti: '¡Kübi se puso el sombrero!', kostumTaksin: 'para que Kübi se ponga el sombrero' },
    hayvan: { ad: 'Amigos animales', kostum: 'Sombrero de explorador', kostumTakacak: 'se pondrá un sombrero de explorador', kostumTakti: '¡Kübi se puso el sombrero!', kostumTaksin: 'para que Kübi se ponga el sombrero' },
    uzay: { ad: 'Aventura espacial', kostum: 'Casco espacial', kostumTakacak: 'se pondrá un casco espacial', kostumTakti: '¡Kübi se puso el casco!', kostumTaksin: 'para que Kübi se ponga el casco' },
  },
  cikartmalar: {
    elma: 'Manzana', muz: 'Plátano', uzum: 'Uva', portakal: 'Naranja', armut: 'Pera', cilek: 'Fresa', kiraz: 'Cereza', karpuz: 'Sandía',
    kedi: 'Gato', kopek: 'Perro', tavsan: 'Conejo', ayi: 'Oso', panda: 'Panda', tilki: 'Zorro', penguen: 'Pingüino', baykus: 'Búho',
    roket: 'Cohete', gezegen: 'Planeta', yildiz: 'Estrella', ay: 'Luna', uzayli: 'Extraterrestre', ufo: 'Platillo volante', dunya: 'Tierra', kuyruklu: 'Cometa',
  },
};

const EN: AlbumMetin = {
  baslik: 'Kübi’s album',
  sayac: (n, t) => `${n} / ${t} stickers`,
  dugme: 'Album',
  dugmeEtiket: (n, t, y) => `Kübi’s album, ${n} / ${t} stickers${y ? `, ${y} new` : ''}`,
  kapat: 'Close',
  yeniCikartma: 'New sticker!',
  yapisti: (ad) => `Stuck in the album: ${ad}.`,
  kalanKostum: (k, t) => (k === 1 ? `One more sticker and Kübi ${t}!` : `${k} more stickers and Kübi ${t}!`),
  albumuAc: 'Open the album',
  sayfaDoldu: (s) => `Page complete: ${s}!`,
  artikKubinin: (k) => `New costume for Kübi: ${k}.`,
  siradakiSayfa: (s) => `Next page: ${s}`,
  albumBitti: 'Album complete, every costume is Kübi’s!',
  kostumDegistir: 'Change Kübi’s costume',
  odul: (k) => `Page prize: ${k}`,
  odulKalan: (k, t) => `Collect ${k} more ${k === 1 ? 'sticker' : 'stickers'} ${t}.`,
  odulKazanildi: 'You won this costume.',
  giydir: 'Put it on Kübi',
  giyiyor: 'Kübi is wearing this',
  cikar: 'Take it off',
  kilitli: 'Locked',
  bosYer: 'Not yet',
  dipnot: ['Every kids’ puzzle you solve wins 1 sticker.', 'The album is saved on this device.'],
  sayfalar: {
    meyve: { ad: 'Fruit garden', kostum: 'Gardener hat', kostumTakacak: 'gets a gardener hat', kostumTakti: 'Kübi put on the hat!', kostumTaksin: 'so Kübi can wear the hat' },
    hayvan: { ad: 'Animal friends', kostum: 'Explorer hat', kostumTakacak: 'gets an explorer hat', kostumTakti: 'Kübi put on the hat!', kostumTaksin: 'so Kübi can wear the hat' },
    uzay: { ad: 'Space adventure', kostum: 'Space helmet', kostumTakacak: 'gets a space helmet', kostumTakti: 'Kübi put on the helmet!', kostumTaksin: 'so Kübi can wear the helmet' },
  },
  cikartmalar: {
    elma: 'Apple', muz: 'Banana', uzum: 'Grapes', portakal: 'Orange', armut: 'Pear', cilek: 'Strawberry', kiraz: 'Cherry', karpuz: 'Watermelon',
    kedi: 'Cat', kopek: 'Dog', tavsan: 'Rabbit', ayi: 'Bear', panda: 'Panda', tilki: 'Fox', penguen: 'Penguin', baykus: 'Owl',
    roket: 'Rocket', gezegen: 'Planet', yildiz: 'Star', ay: 'Moon', uzayli: 'Alien', ufo: 'Flying saucer', dunya: 'Earth', kuyruklu: 'Comet',
  },
};

const PT: AlbumMetin = {
  baslik: 'O álbum do Kübi',
  sayac: (n, t) => `${n} / ${t} figurinhas`,
  dugme: 'Álbum',
  dugmeEtiket: (n, t, y) => `O álbum do Kübi, ${n} / ${t} figurinhas${y ? `, ${y} ${y === 1 ? 'nova' : 'novas'}` : ''}`,
  kapat: 'Fechar',
  yeniCikartma: 'Figurinha nova!',
  yapisti: (ad) => `Colada no álbum: ${ad}.`,
  kalanKostum: (k, t) => (k === 1 ? `Mais uma figurinha e o Kübi ${t}!` : `Mais ${k} figurinhas e o Kübi ${t}!`),
  albumuAc: 'Abrir o álbum',
  sayfaDoldu: (s) => `Página completa: ${s}!`,
  artikKubinin: (k) => `Fantasia nova para o Kübi: ${k}.`,
  siradakiSayfa: (s) => `Próxima página: ${s}`,
  albumBitti: 'Álbum completo, todas as fantasias são do Kübi!',
  kostumDegistir: 'Trocar a fantasia do Kübi',
  odul: (k) => `Prêmio da página: ${k}`,
  odulKalan: (k, t) => `Junte mais ${k} ${k === 1 ? 'figurinha' : 'figurinhas'} ${t}.`,
  odulKazanildi: 'Você ganhou esta fantasia.',
  giydir: 'Vestir no Kübi',
  giyiyor: 'O Kübi está usando',
  cikar: 'Tirar a fantasia',
  kilitli: 'Bloqueado',
  bosYer: 'Ainda não',
  dipnot: ['Cada sudoku infantil que você resolver vale 1 figurinha.', 'O álbum fica salvo neste aparelho.'],
  sayfalar: {
    meyve: { ad: 'Pomar', kostum: 'Chapéu de jardineiro', kostumTakacak: 'vai usar um chapéu de jardineiro', kostumTakti: 'O Kübi colocou o chapéu!', kostumTaksin: 'para o Kübi usar o chapéu' },
    hayvan: { ad: 'Amigos animais', kostum: 'Chapéu de explorador', kostumTakacak: 'vai usar um chapéu de explorador', kostumTakti: 'O Kübi colocou o chapéu!', kostumTaksin: 'para o Kübi usar o chapéu' },
    uzay: { ad: 'Aventura espacial', kostum: 'Capacete espacial', kostumTakacak: 'vai usar um capacete espacial', kostumTakti: 'O Kübi colocou o capacete!', kostumTaksin: 'para o Kübi usar o capacete' },
  },
  cikartmalar: {
    elma: 'Maçã', muz: 'Banana', uzum: 'Uva', portakal: 'Laranja', armut: 'Pera', cilek: 'Morango', kiraz: 'Cereja', karpuz: 'Melancia',
    kedi: 'Gato', kopek: 'Cachorro', tavsan: 'Coelho', ayi: 'Urso', panda: 'Panda', tilki: 'Raposa', penguen: 'Pinguim', baykus: 'Coruja',
    roket: 'Foguete', gezegen: 'Planeta', yildiz: 'Estrela', ay: 'Lua', uzayli: 'Alienígena', ufo: 'Disco voador', dunya: 'Terra', kuyruklu: 'Cometa',
  },
};

const IT: AlbumMetin = {
  baslik: 'L’album di Kübi',
  sayac: (n, t) => `${n} / ${t} figurine`,
  dugme: 'Album',
  dugmeEtiket: (n, t, y) => `L’album di Kübi, ${n} / ${t} figurine${y ? `, ${y} ${y === 1 ? 'nuova' : 'nuove'}` : ''}`,
  kapat: 'Chiudi',
  yeniCikartma: 'Nuova figurina!',
  yapisti: (ad) => `Attaccata nell’album: ${ad}.`,
  kalanKostum: (k, t) => (k === 1 ? `Ancora una figurina e Kübi ${t}!` : `Ancora ${k} figurine e Kübi ${t}!`),
  albumuAc: 'Apri l’album',
  sayfaDoldu: (s) => `Pagina completa: ${s}!`,
  artikKubinin: (k) => `Nuovo costume per Kübi: ${k}.`,
  siradakiSayfa: (s) => `Prossima pagina: ${s}`,
  albumBitti: 'Album completo, tutti i costumi sono di Kübi!',
  kostumDegistir: 'Cambia il costume di Kübi',
  odul: (k) => `Premio della pagina: ${k}`,
  odulKalan: (k, t) => `Raccogli ancora ${k} ${k === 1 ? 'figurina' : 'figurine'} ${t}.`,
  odulKazanildi: 'Hai vinto questo costume.',
  giydir: 'Fallo indossare a Kübi',
  giyiyor: 'Kübi lo sta indossando',
  cikar: 'Togli il costume',
  kilitli: 'Bloccato',
  bosYer: 'Non ancora',
  dipnot: ['Ogni sudoku per bambini che risolvi vale 1 figurina.', 'L’album è salvato su questo dispositivo.'],
  sayfalar: {
    meyve: { ad: 'Giardino della frutta', kostum: 'Cappello da giardiniere', kostumTakacak: 'avrà un cappello da giardiniere', kostumTakti: 'Kübi ha messo il cappello!', kostumTaksin: 'e Kübi indosserà il cappello' },
    hayvan: { ad: 'Amici animali', kostum: 'Cappello da esploratore', kostumTakacak: 'avrà un cappello da esploratore', kostumTakti: 'Kübi ha messo il cappello!', kostumTaksin: 'e Kübi indosserà il cappello' },
    uzay: { ad: 'Avventura nello spazio', kostum: 'Casco spaziale', kostumTakacak: 'avrà un casco spaziale', kostumTakti: 'Kübi ha messo il casco!', kostumTaksin: 'e Kübi indosserà il casco' },
  },
  cikartmalar: {
    elma: 'Mela', muz: 'Banana', uzum: 'Uva', portakal: 'Arancia', armut: 'Pera', cilek: 'Fragola', kiraz: 'Ciliegia', karpuz: 'Anguria',
    kedi: 'Gatto', kopek: 'Cane', tavsan: 'Coniglio', ayi: 'Orso', panda: 'Panda', tilki: 'Volpe', penguen: 'Pinguino', baykus: 'Gufo',
    roket: 'Razzo', gezegen: 'Pianeta', yildiz: 'Stella', ay: 'Luna', uzayli: 'Alieno', ufo: 'Disco volante', dunya: 'Terra', kuyruklu: 'Cometa',
  },
};

const DE: AlbumMetin = {
  baslik: 'Kübis Album',
  sayac: (n, t) => `${n} / ${t} Sticker`,
  dugme: 'Album',
  dugmeEtiket: (n, t, y) => `Kübis Album, ${n} / ${t} Sticker${y ? `, ${y} neu` : ''}`,
  kapat: 'Schließen',
  yeniCikartma: 'Neuer Sticker!',
  yapisti: (ad) => `Ins Album geklebt: ${ad}.`,
  kalanKostum: (k, t) => (k === 1 ? `Noch ein Sticker, dann ${t}!` : `Noch ${k} Sticker, dann ${t}!`),
  albumuAc: 'Album öffnen',
  sayfaDoldu: (s) => `Seite voll: ${s}!`,
  artikKubinin: (k) => `Neues Kostüm für Kübi: ${k}.`,
  siradakiSayfa: (s) => `Nächste Seite: ${s}`,
  albumBitti: 'Album voll, alle Kostüme gehören Kübi!',
  kostumDegistir: 'Kübis Kostüm wechseln',
  odul: (k) => `Seitenpreis: ${k}`,
  odulKalan: (k, t) => `Sammle noch ${k} Sticker, ${t}.`,
  odulKazanildi: 'Dieses Kostüm hast du gewonnen.',
  giydir: 'Kübi anziehen',
  giyiyor: 'Kübi trägt es gerade',
  cikar: 'Kostüm ausziehen',
  kilitli: 'Gesperrt',
  bosYer: 'Noch nicht',
  dipnot: ['Jedes gelöste Kinder-Sudoku bringt dir 1 Sticker.', 'Das Album wird auf diesem Gerät gespeichert.'],
  sayfalar: {
    meyve: { ad: 'Obstgarten', kostum: 'Gärtnerhut', kostumTakacak: 'bekommt Kübi einen Gärtnerhut', kostumTakti: 'Kübi trägt jetzt den Hut!', kostumTaksin: 'dann setzt Kübi den Hut auf' },
    hayvan: { ad: 'Tierfreunde', kostum: 'Forscherhut', kostumTakacak: 'bekommt Kübi einen Forscherhut', kostumTakti: 'Kübi trägt jetzt den Hut!', kostumTaksin: 'dann setzt Kübi den Hut auf' },
    uzay: { ad: 'Weltraumabenteuer', kostum: 'Raumhelm', kostumTakacak: 'bekommt Kübi einen Raumhelm', kostumTakti: 'Kübi trägt jetzt den Helm!', kostumTaksin: 'dann setzt Kübi den Helm auf' },
  },
  cikartmalar: {
    elma: 'Apfel', muz: 'Banane', uzum: 'Trauben', portakal: 'Orange', armut: 'Birne', cilek: 'Erdbeere', kiraz: 'Kirsche', karpuz: 'Wassermelone',
    kedi: 'Katze', kopek: 'Hund', tavsan: 'Hase', ayi: 'Bär', panda: 'Panda', tilki: 'Fuchs', penguen: 'Pinguin', baykus: 'Eule',
    roket: 'Rakete', gezegen: 'Planet', yildiz: 'Stern', ay: 'Mond', uzayli: 'Außerirdischer', ufo: 'Ufo', dunya: 'Erde', kuyruklu: 'Komet',
  },
};

const FR: AlbumMetin = {
  baslik: 'L’album de Kübi',
  sayac: (n, t) => `${n} / ${t} autocollants`,
  dugme: 'Album',
  dugmeEtiket: (n, t, y) => `L’album de Kübi, ${n} / ${t} autocollants${y ? `, ${y} ${y === 1 ? 'nouveau' : 'nouveaux'}` : ''}`,
  kapat: 'Fermer',
  yeniCikartma: `Nouvel autocollant${B}!`,
  yapisti: (ad) => `Collé dans l’album${B}: ${ad}.`,
  kalanKostum: (k, t) => (k === 1 ? `Encore un autocollant et Kübi ${t}${B}!` : `Encore ${k} autocollants et Kübi ${t}${B}!`),
  albumuAc: 'Ouvrir l’album',
  sayfaDoldu: (s) => `Page complète${B}: ${s}${B}!`,
  artikKubinin: (k) => `Nouveau costume pour Kübi${B}: ${k}.`,
  siradakiSayfa: (s) => `Page suivante${B}: ${s}`,
  albumBitti: `Album terminé, tous les costumes sont à Kübi${B}!`,
  kostumDegistir: 'Changer le costume de Kübi',
  odul: (k) => `Prix de la page${B}: ${k}`,
  odulKalan: (k, t) => `Encore ${k} ${k === 1 ? 'autocollant' : 'autocollants'} à gagner, ${t}.`,
  odulKazanildi: 'Tu as gagné ce costume.',
  giydir: 'Habiller Kübi',
  giyiyor: 'Kübi le porte',
  cikar: 'Enlever le costume',
  kilitli: 'Verrouillé',
  bosYer: 'Pas encore',
  dipnot: ['Chaque sudoku pour enfants résolu te fait gagner 1 autocollant.', 'L’album est enregistré sur cet appareil.'],
  sayfalar: {
    meyve: { ad: 'Le verger', kostum: 'Chapeau de jardinier', kostumTakacak: 'aura un chapeau de jardinier', kostumTakti: `Kübi a mis son chapeau${B}!`, kostumTaksin: 'et Kübi mettra son chapeau' },
    hayvan: { ad: 'Amis les animaux', kostum: 'Chapeau d’explorateur', kostumTakacak: 'aura un chapeau d’explorateur', kostumTakti: `Kübi a mis son chapeau${B}!`, kostumTaksin: 'et Kübi mettra son chapeau' },
    uzay: { ad: 'Aventure spatiale', kostum: 'Casque spatial', kostumTakacak: 'aura un casque spatial', kostumTakti: `Kübi a mis son casque${B}!`, kostumTaksin: 'et Kübi mettra son casque' },
  },
  cikartmalar: {
    elma: 'Pomme', muz: 'Banane', uzum: 'Raisin', portakal: 'Orange', armut: 'Poire', cilek: 'Fraise', kiraz: 'Cerise', karpuz: 'Pastèque',
    kedi: 'Chat', kopek: 'Chien', tavsan: 'Lapin', ayi: 'Ours', panda: 'Panda', tilki: 'Renard', penguen: 'Pingouin', baykus: 'Hibou',
    roket: 'Fusée', gezegen: 'Planète', yildiz: 'Étoile', ay: 'Lune', uzayli: 'Extraterrestre', ufo: 'Soucoupe volante', dunya: 'Terre', kuyruklu: 'Comète',
  },
};

const TUMU: Record<Dil, AlbumMetin> = { tr: TR, es: ES, en: EN, pt: PT, it: IT, de: DE, fr: FR };
export const albumMetin = (dil: Dil = 'tr'): AlbumMetin => TUMU[dil] ?? TR;
