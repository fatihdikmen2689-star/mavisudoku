/**
 * Robot Kübi ve resim modu metinleri (7 dil): oyun ekranındaki konuşma balonları,
 * rakam/resim seçici, meyve adları, Yazdır çocuk kartı ve çocuk PDF'i.
 * İstemci ve sunucu bileşenleri birlikte kullanır.
 */
import type { Dil } from './ayar.ts';

/** Fransızcada ! ? : öncesindeki bölünmez boşluk */
const B = '\u00a0';

export interface KubiMetni {
  /** 1–6: elma, muz, üzüm, portakal, armut, çilek (0 boş) */
  meyveler: readonly string[];
  bitti: [string, string];
  hakBitti: [string, string];
  mola: [string, string];
  ipucu: [string, string];
  olmadi: [string, string];
  merhaba: string;
  kuralResim: string;
  kuralRakam: (n: number) => string;
  dusun: string;
  dusunResim: string;
  dusunRakam: string;
  azKaldi: string;
  kaldi: (k: number) => string;
  gidiyorsun: string;
  bosKaldi: (k: number) => string;
  /** Rakam görünümündeyken ilk açılışta: meyveli oyunu tanıtan balon */
  tanitim: string;
  /** Mod düğmesinin kısa yazısı (telefon şeridine sığmalı) */
  meyveliOyna: string;
  rakamlaOyna: string;
  rakamlarlaOyna: string;
  resimlerleOyna: string;
  rakamlar: string;
  resimler: string;
  gorunum: string;
  yerlestir: string;
  benimleOyna: string;
  // Çocuk PDF'i
  pdfSiradaki: string;
  pdfAferin: string;
  pdfBoyaBaslik: string;
  pdfBoyaMetin: string;
  pdfBoyaAlt: string;
}

const KUBI: Record<Dil, KubiMetni> = {
  tr: {
    meyveler: ['', 'Elma', 'Muz', 'Üzüm', 'Portakal', 'Armut', 'Çilek'],
    bitti: ['Harikasın!', 'Bulmacayı çözdün.'],
    hakBitti: ['Olmadı!', 'Bir daha deneyelim mi?'],
    mola: ['Mola verdik.', 'Devam edince uyanırım.'],
    ipucu: ['İpucu zamanı!', 'Mavi kutulara bak.'],
    olmadi: ['Hımm, o olmadı.', 'Bir daha dene!'],
    merhaba: 'Merhaba, ben Kübi!',
    kuralResim: 'Her satıra, sütuna ve kutuya her meyveden bir tane koy.',
    kuralRakam: (n) => `Her satıra, sütuna ve kutuya 1–${n} birer kez yaz.`,
    dusun: 'Biraz düşünelim…',
    dusunResim: 'Hangi kutuya tek meyve sığıyor?',
    dusunRakam: 'Hangi kutuya tek rakam sığıyor?',
    azKaldi: 'Az kaldı!',
    kaldi: (k) => `${k} kutu kaldı.`,
    gidiyorsun: 'Süper gidiyorsun!',
    bosKaldi: (k) => `${k} boş kutu kaldı.`,
    tanitim: 'Meyvelerle de oynayabilirsin!', meyveliOyna: 'Meyveli oyna', rakamlaOyna: 'Rakamla oyna',
    rakamlarlaOyna: 'Rakamlarla oyna', resimlerleOyna: 'Resimlerle oyna', rakamlar: 'Rakamlar', resimler: 'Resimler', gorunum: 'Oyun görünümü',
    yerlestir: 'Yerleştir',
    benimleOyna: 'Benimle oyna!',
    pdfSiradaki: 'Hadi, sıradaki bulmaca!',
    pdfAferin: 'Aferin! Kaç yıldız boyadın?',
    pdfBoyaBaslik: 'Kübi’yi boya!',
    pdfBoyaMetin: 'Bulmacaları bitirdin mi? Şimdi Kübi’ye istediğin renkleri ver.',
    pdfBoyaAlt: 'mavisudoku.com  ·  Kübi ile her gün yeni bulmacalar',
  },
  es: {
    meyveler: ['', 'Manzana', 'Plátano', 'Uva', 'Naranja', 'Pera', 'Fresa'],
    bitti: ['¡Eres genial!', 'Has resuelto el sudoku.'],
    hakBitti: ['¡Vaya!', '¿Lo intentamos otra vez?'],
    mola: ['Hacemos una pausa.', 'Me despierto cuando sigas.'],
    ipucu: ['¡Hora de una pista!', 'Mira las casillas azules.'],
    olmadi: ['Mmm, esa no era.', '¡Prueba otra vez!'],
    merhaba: '¡Hola, soy Kübi!',
    kuralResim: 'Pon una fruta de cada tipo en cada fila, columna y caja.',
    kuralRakam: (n) => `Escribe del 1 al ${n} una vez en cada fila, columna y caja.`,
    dusun: 'Pensemos un poco…',
    dusunResim: '¿En qué casilla cabe solo una fruta?',
    dusunRakam: '¿En qué casilla cabe solo un número?',
    azKaldi: '¡Ya casi está!',
    kaldi: (k) => (k === 1 ? 'Queda 1 casilla.' : `Quedan ${k} casillas.`),
    gidiyorsun: '¡Lo haces genial!',
    bosKaldi: (k) => (k === 1 ? 'Queda 1 casilla vacía.' : `Quedan ${k} casillas vacías.`),
    tanitim: '¡También puedes jugar con frutas!', meyveliOyna: 'Con frutas', rakamlaOyna: 'Con números',
    rakamlarlaOyna: 'Jugar con números', resimlerleOyna: 'Jugar con dibujos', rakamlar: 'Números', resimler: 'Dibujos', gorunum: 'Vista del juego',
    yerlestir: 'Poner',
    benimleOyna: '¡Juega conmigo!',
    pdfSiradaki: '¡Vamos con el siguiente sudoku!',
    pdfAferin: '¡Muy bien! ¿Cuántas estrellas has coloreado?',
    pdfBoyaBaslik: '¡Colorea a Kübi!',
    pdfBoyaMetin: '¿Has terminado los sudokus? Ahora pinta a Kübi con los colores que quieras.',
    pdfBoyaAlt: 'mavisudoku.com  ·  Sudokus nuevos con Kübi cada día',
  },
  en: {
    meyveler: ['', 'Apple', 'Banana', 'Grapes', 'Orange', 'Pear', 'Strawberry'],
    bitti: ['You’re amazing!', 'You solved the puzzle.'],
    hakBitti: ['Oh no!', 'Shall we try again?'],
    mola: ['Taking a break.', 'I’ll wake up when you continue.'],
    ipucu: ['Hint time!', 'Look at the blue squares.'],
    olmadi: ['Hmm, not that one.', 'Try again!'],
    merhaba: 'Hi, I’m Kübi!',
    kuralResim: 'Put one of each fruit in every row, column and box.',
    kuralRakam: (n) => `Write 1–${n} once in every row, column and box.`,
    dusun: 'Let’s think…',
    dusunResim: 'Which square has room for just one fruit?',
    dusunRakam: 'Which square has room for just one number?',
    azKaldi: 'Almost there!',
    kaldi: (k) => (k === 1 ? '1 square left.' : `${k} squares left.`),
    gidiyorsun: 'You’re doing great!',
    bosKaldi: (k) => (k === 1 ? '1 empty square left.' : `${k} empty squares left.`),
    tanitim: 'You can play with fruit too!', meyveliOyna: 'With fruit', rakamlaOyna: 'With numbers',
    rakamlarlaOyna: 'Play with numbers', resimlerleOyna: 'Play with pictures', rakamlar: 'Numbers', resimler: 'Pictures', gorunum: 'Game view',
    yerlestir: 'Place',
    benimleOyna: 'Play with me!',
    pdfSiradaki: 'On to the next puzzle!',
    pdfAferin: 'Well done! How many stars did you color?',
    pdfBoyaBaslik: 'Color Kübi!',
    pdfBoyaMetin: 'Finished the puzzles? Now give Kübi any colors you like.',
    pdfBoyaAlt: 'mavisudoku.com  ·  New puzzles with Kübi every day',
  },
  pt: {
    meyveler: ['', 'Maçã', 'Banana', 'Uva', 'Laranja', 'Pera', 'Morango'],
    bitti: ['Você é demais!', 'Você resolveu o sudoku.'],
    hakBitti: ['Ops!', 'Vamos tentar de novo?'],
    mola: ['Hora da pausa.', 'Eu acordo quando você continuar.'],
    ipucu: ['Hora da dica!', 'Olhe as casas azuis.'],
    olmadi: ['Hmm, essa não.', 'Tente de novo!'],
    merhaba: 'Oi, eu sou o Kübi!',
    kuralResim: 'Coloque uma fruta de cada tipo em cada linha, coluna e quadrado.',
    kuralRakam: (n) => `Escreva de 1 a ${n} uma vez em cada linha, coluna e quadrado.`,
    dusun: 'Vamos pensar um pouco…',
    dusunResim: 'Em qual casa cabe só uma fruta?',
    dusunRakam: 'Em qual casa cabe só um número?',
    azKaldi: 'Falta pouco!',
    kaldi: (k) => (k === 1 ? 'Falta 1 casa.' : `Faltam ${k} casas.`),
    gidiyorsun: 'Você está indo muito bem!',
    bosKaldi: (k) => (k === 1 ? 'Falta 1 casa vazia.' : `Faltam ${k} casas vazias.`),
    tanitim: 'Você também pode jogar com frutas!', meyveliOyna: 'Com frutas', rakamlaOyna: 'Com números',
    rakamlarlaOyna: 'Jogar com números', resimlerleOyna: 'Jogar com figuras', rakamlar: 'Números', resimler: 'Figuras', gorunum: 'Modo de jogo',
    yerlestir: 'Colocar',
    benimleOyna: 'Brinque comigo!',
    pdfSiradaki: 'Agora, o próximo sudoku!',
    pdfAferin: 'Muito bem! Quantas estrelas você pintou?',
    pdfBoyaBaslik: 'Pinte o Kübi!',
    pdfBoyaMetin: 'Terminou os sudokus? Agora pinte o Kübi com as cores que quiser.',
    pdfBoyaAlt: 'mavisudoku.com  ·  Sudokus novos com o Kübi todo dia',
  },
  it: {
    meyveler: ['', 'Mela', 'Banana', 'Uva', 'Arancia', 'Pera', 'Fragola'],
    bitti: ['Fantastico!', 'Hai risolto il sudoku.'],
    hakBitti: ['Ops!', 'Riproviamo?'],
    mola: ['Facciamo una pausa.', 'Mi sveglio quando riprendi.'],
    ipucu: ['Ecco un aiuto!', 'Guarda le caselle blu.'],
    olmadi: ['Mmm, non è quella.', 'Riprova!'],
    merhaba: 'Ciao, sono Kübi!',
    kuralResim: 'Metti un frutto di ogni tipo in ogni riga, colonna e riquadro.',
    kuralRakam: (n) => `Scrivi i numeri da 1 a ${n} una volta in ogni riga, colonna e riquadro.`,
    dusun: 'Pensiamoci un po’…',
    dusunResim: 'In quale casella ci sta un solo frutto?',
    dusunRakam: 'In quale casella ci sta un solo numero?',
    azKaldi: 'Ci sei quasi!',
    kaldi: (k) => (k === 1 ? 'Manca 1 casella.' : `Mancano ${k} caselle.`),
    gidiyorsun: 'Stai andando alla grande!',
    bosKaldi: (k) => (k === 1 ? 'Manca 1 casella vuota.' : `Mancano ${k} caselle vuote.`),
    tanitim: 'Puoi giocare anche con la frutta!', meyveliOyna: 'Con frutta', rakamlaOyna: 'Con numeri',
    rakamlarlaOyna: 'Gioca con i numeri', resimlerleOyna: 'Gioca con le figure', rakamlar: 'Numeri', resimler: 'Figure', gorunum: 'Modalità di gioco',
    yerlestir: 'Metti',
    benimleOyna: 'Gioca con me!',
    pdfSiradaki: 'Forza, il prossimo sudoku!',
    pdfAferin: 'Ottimo lavoro! Quante stelle hai colorato?',
    pdfBoyaBaslik: 'Colora Kübi!',
    pdfBoyaMetin: 'Hai finito i sudoku? Ora dai a Kübi i colori che vuoi.',
    pdfBoyaAlt: 'mavisudoku.com  ·  Nuovi sudoku con Kübi ogni giorno',
  },
  de: {
    meyveler: ['', 'Apfel', 'Banane', 'Trauben', 'Orange', 'Birne', 'Erdbeere'],
    bitti: ['Super gemacht!', 'Du hast das Rätsel gelöst.'],
    hakBitti: ['Oh nein!', 'Wollen wir es noch mal versuchen?'],
    mola: ['Wir machen Pause.', 'Ich wache auf, wenn du weitermachst.'],
    ipucu: ['Zeit für einen Tipp!', 'Schau auf die blauen Felder.'],
    olmadi: ['Hmm, das passt nicht.', 'Versuch es noch mal!'],
    merhaba: 'Hallo, ich bin Kübi!',
    kuralResim: 'Lege jede Frucht einmal in jede Zeile, jede Spalte und jeden Block.',
    kuralRakam: (n) => `Schreibe 1–${n} einmal in jede Zeile, jede Spalte und jeden Block.`,
    dusun: 'Lass uns kurz nachdenken…',
    dusunResim: 'In welches Feld passt nur eine Frucht?',
    dusunRakam: 'In welches Feld passt nur eine Zahl?',
    azKaldi: 'Fast geschafft!',
    kaldi: (k) => (k === 1 ? 'Noch 1 Feld.' : `Noch ${k} Felder.`),
    gidiyorsun: 'Du machst das toll!',
    bosKaldi: (k) => (k === 1 ? 'Noch 1 leeres Feld.' : `Noch ${k} leere Felder.`),
    tanitim: 'Du kannst auch mit Obst spielen!', meyveliOyna: 'Mit Obst', rakamlaOyna: 'Mit Zahlen',
    rakamlarlaOyna: 'Mit Zahlen spielen', resimlerleOyna: 'Mit Bildern spielen', rakamlar: 'Zahlen', resimler: 'Bilder', gorunum: 'Spielansicht',
    yerlestir: 'Setzen',
    benimleOyna: 'Spiel mit mir!',
    pdfSiradaki: 'Weiter geht’s mit dem nächsten Rätsel!',
    pdfAferin: 'Toll gemacht! Wie viele Sterne hast du ausgemalt?',
    pdfBoyaBaslik: 'Male Kübi aus!',
    pdfBoyaMetin: 'Alle Rätsel gelöst? Dann gib Kübi die Farben, die dir gefallen.',
    pdfBoyaAlt: 'mavisudoku.com  ·  Jeden Tag neue Rätsel mit Kübi',
  },
  fr: {
    meyveler: ['', 'Pomme', 'Banane', 'Raisin', 'Orange', 'Poire', 'Fraise'],
    bitti: [`Super${B}!`, 'Tu as résolu la grille.'],
    hakBitti: [`Oups${B}!`, `On réessaie${B}?`],
    mola: ['On fait une pause.', 'Je me réveille quand tu reprends.'],
    ipucu: [`C’est l’heure d’un indice${B}!`, 'Regarde les cases bleues.'],
    olmadi: ['Hum, ce n’est pas ça.', `Essaie encore${B}!`],
    merhaba: `Bonjour, je suis Kübi${B}!`,
    kuralResim: 'Place chaque fruit une fois dans chaque ligne, colonne et bloc.',
    kuralRakam: (n) => `Écris les chiffres de 1 à ${n} une fois dans chaque ligne, colonne et bloc.`,
    dusun: 'Réfléchissons un peu…',
    dusunResim: `Dans quelle case un seul fruit est-il possible${B}?`,
    dusunRakam: `Dans quelle case un seul chiffre est-il possible${B}?`,
    azKaldi: `Presque fini${B}!`,
    kaldi: (k) => (k === 1 ? 'Plus qu’une case.' : `Plus que ${k} cases.`),
    gidiyorsun: `Tu te débrouilles très bien${B}!`,
    bosKaldi: (k) => (k === 1 ? 'Encore 1 case vide.' : `Encore ${k} cases vides.`),
    tanitim: `Tu peux aussi jouer avec des fruits${B}!`, meyveliOyna: 'Fruits', rakamlaOyna: 'Chiffres',
    rakamlarlaOyna: 'Jouer avec les chiffres', resimlerleOyna: 'Jouer avec des images', rakamlar: 'Chiffres', resimler: 'Images', gorunum: 'Affichage du jeu',
    yerlestir: 'Placer',
    benimleOyna: `Joue avec moi${B}!`,
    pdfSiradaki: `Allez, la grille suivante${B}!`,
    pdfAferin: `Bravo${B}! Combien d’étoiles as-tu coloriées${B}?`,
    pdfBoyaBaslik: `Colorie Kübi${B}!`,
    pdfBoyaMetin: `Tu as fini les grilles${B}? Maintenant, donne à Kübi les couleurs que tu veux.`,
    pdfBoyaAlt: 'mavisudoku.com  ·  Chaque jour de nouvelles grilles avec Kübi',
  },
};

export const kubiMetni = (dil: Dil = 'tr'): KubiMetni => KUBI[dil] ?? KUBI.tr;
