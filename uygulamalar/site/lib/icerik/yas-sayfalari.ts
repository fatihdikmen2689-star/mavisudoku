/**
 * Yaşa göre çocuk sudokusu sayfaları: 4–5, 6–7 ve 8–10 yaş. Yedi dilde aynı sayfa.
 * Her sayfada oynanabilir tahta (çocuk seviyeleri), çocuk PDF'i ve Kübi var.
 */
import type { Dil } from '../dil/ayar.ts';

export const YASLAR = ['4-5', '6-7', '8-10'] as const;
export type YasId = (typeof YASLAR)[number];
export const yasMi = (x: unknown): x is YasId => typeof x === 'string' && (YASLAR as readonly string[]).includes(x);

/** Sayfadaki tahta seçenekleri: seviye ve PDF boyutu (ilk seçenek açılışta seçili) */
export const YAS_SECENEK: Record<YasId, { seviye: 'mini4' | 'mini6' | 'kolay'; boyut: 4 | 6 | 9 }[]> = {
  '4-5': [{ seviye: 'mini4', boyut: 4 }],
  '6-7': [{ seviye: 'mini4', boyut: 4 }, { seviye: 'mini6', boyut: 6 }],
  '8-10': [{ seviye: 'mini6', boyut: 6 }, { seviye: 'kolay', boyut: 9 }],
};

type Soru = { s: string; c: string };
export interface YasMetni { baslik: string; aciklama: string; h1: string; giris: string; adimlar: string[]; sss: Soru[] }
export interface YasOrtak {
  /** Ekmek yolu ve bağlantılarda kısa ad: "6–7 yaş sudoku" */
  kisa: Record<YasId, string>;
  cocuk: string;
  boyut: Record<4 | 6 | 9, string>;
  oyna: string; oynaMetin: string;
  pdfBaslik: string; pdfMetin: string;
  nasil: string; diger: string; rehber: string;
}

/** Türkçe adresler; yabancı dillerinkiler lib/dil/yollar.ts içinde */
export const TR_YAS_YOLU: Record<YasId, string> = { '4-5': '/4-5-yas-sudoku', '6-7': '/6-7-yas-sudoku', '8-10': '/8-10-yas-sudoku' };

const ORTAK: Record<Dil, YasOrtak> = {
  tr: {
    kisa: { '4-5': '4–5 yaş sudoku', '6-7': '6–7 yaş sudoku', '8-10': '8–10 yaş sudoku' },
    cocuk: 'Çocuklar için sudoku',
    boyut: { 4: '4×4', 6: '6×6', 9: 'Kolay 9×9' },
    oyna: 'Hemen oyna', oynaMetin: 'Ücretsiz, üyelik yok, reklam yok. Telefonda, tablette ve akıllı tahtada çalışır.',
    pdfBaslik: 'Yazdırılabilir sudoku (PDF)', pdfMetin: 'Ad ve tarih satırlı, cevap anahtarlı etkinlik sayfaları. Kolaydan zora sıralı, her gün yenilenir.',
    nasil: 'Nasıl oynanır?', diger: 'Diğer yaşlar', rehber: 'Çocuklar için sudoku rehberi',
  },
  en: {
    kisa: { '4-5': 'Sudoku for 4–5 year olds', '6-7': 'Sudoku for 6–7 year olds', '8-10': 'Sudoku for 8–10 year olds' },
    cocuk: 'Sudoku for kids',
    boyut: { 4: '4×4', 6: '6×6', 9: 'Easy 9×9' },
    oyna: 'Play now', oynaMetin: 'Free, no sign-up, no ads. Works on phones, tablets and classroom whiteboards.',
    pdfBaslik: 'Printable sudoku (PDF)', pdfMetin: 'Activity sheets with name and date lines and an answer key. Sorted easy to hard, new every day.',
    nasil: 'How to play', diger: 'Other ages', rehber: 'Sudoku for kids guide',
  },
  es: {
    kisa: { '4-5': 'Sudoku para niños de 4 a 5 años', '6-7': 'Sudoku para niños de 6 a 7 años', '8-10': 'Sudoku para niños de 8 a 10 años' },
    cocuk: 'Sudoku para niños',
    boyut: { 4: '4×4', 6: '6×6', 9: '9×9 fácil' },
    oyna: 'Juega ahora', oynaMetin: 'Gratis, sin registro y sin anuncios. Funciona en móvil, tableta y pizarra digital.',
    pdfBaslik: 'Sudoku para imprimir (PDF)', pdfMetin: 'Fichas con espacio para nombre y fecha y con soluciones. Ordenadas de fácil a difícil, nuevas cada día.',
    nasil: 'Cómo se juega', diger: 'Otras edades', rehber: 'Guía de sudoku para niños',
  },
  pt: {
    kisa: { '4-5': 'Sudoku para crianças de 4 a 5 anos', '6-7': 'Sudoku para crianças de 6 a 7 anos', '8-10': 'Sudoku para crianças de 8 a 10 anos' },
    cocuk: 'Sudoku para crianças',
    boyut: { 4: '4×4', 6: '6×6', 9: '9×9 fácil' },
    oyna: 'Jogue agora', oynaMetin: 'Grátis, sem cadastro e sem anúncios. Funciona no celular, no tablet e na lousa digital.',
    pdfBaslik: 'Sudoku para imprimir (PDF)', pdfMetin: 'Atividades com espaço para nome e data e gabarito. Do fácil ao difícil, novas todos os dias.',
    nasil: 'Como jogar', diger: 'Outras idades', rehber: 'Guia de sudoku para crianças',
  },
  it: {
    kisa: { '4-5': 'Sudoku per bambini di 4-5 anni', '6-7': 'Sudoku per bambini di 6-7 anni', '8-10': 'Sudoku per bambini di 8-10 anni' },
    cocuk: 'Sudoku per bambini',
    boyut: { 4: '4×4', 6: '6×6', 9: '9×9 facile' },
    oyna: 'Gioca subito', oynaMetin: 'Gratis, senza registrazione e senza pubblicità. Funziona su telefono, tablet e LIM.',
    pdfBaslik: 'Sudoku da stampare (PDF)', pdfMetin: 'Schede con spazio per nome e data e con le soluzioni. Dal più facile al più difficile, nuove ogni giorno.',
    nasil: 'Come si gioca', diger: 'Altre età', rehber: 'Guida al sudoku per bambini',
  },
  de: {
    kisa: { '4-5': 'Sudoku für Kinder (4–5 Jahre)', '6-7': 'Sudoku für Kinder (6–7 Jahre)', '8-10': 'Sudoku für Kinder (8–10 Jahre)' },
    cocuk: 'Sudoku für Kinder',
    boyut: { 4: '4×4', 6: '6×6', 9: 'Leicht 9×9' },
    oyna: 'Jetzt spielen', oynaMetin: 'Kostenlos, ohne Anmeldung und ohne Werbung. Läuft auf Handy, Tablet und Whiteboard.',
    pdfBaslik: 'Sudoku zum Ausdrucken (PDF)', pdfMetin: 'Arbeitsblätter mit Name, Datum und Lösungen. Von leicht bis schwer sortiert, jeden Tag neu.',
    nasil: 'So wird gespielt', diger: 'Andere Altersstufen', rehber: 'Sudoku für Kinder: der Ratgeber',
  },
  fr: {
    kisa: { '4-5': 'Sudoku enfant 4-5 ans', '6-7': 'Sudoku enfant 6-7 ans', '8-10': 'Sudoku enfant 8-10 ans' },
    cocuk: 'Sudoku pour enfants',
    boyut: { 4: '4×4', 6: '6×6', 9: '9×9 facile' },
    oyna: 'Jouer maintenant', oynaMetin: 'Gratuit, sans inscription et sans publicité. Fonctionne sur téléphone, tablette et TBI.',
    pdfBaslik: 'Sudoku à imprimer (PDF)', pdfMetin: 'Fiches avec nom, date et solutions. Du plus facile au plus difficile, nouvelles chaque jour.',
    nasil: 'Comment jouer', diger: 'Autres âges', rehber: 'Guide du sudoku pour enfants',
  },
};

const METIN: Record<Dil, Record<YasId, YasMetni>> = {
  tr: {
    '4-5': {
      baslik: '4-5 yaş sudoku: 4×4 oyna ve yazdır (PDF)',
      aciklama: '4-5 yaş çocuklar için 4×4 sudoku: ücretsiz online oyna, Kübi ile adım adım öğren, cevap anahtarlı PDF etkinlik sayfası yazdır.',
      h1: '4–5 yaş sudoku',
      giris: '4–5 yaş için en doğru başlangıç 4×4 sudoku: yalnızca 1, 2, 3 ve 4 var, bir bulmaca birkaç dakikada biter. Rakamları henüz bilmeyen çocuk meyveli modda oynayabilir.',
      adimlar: [
        'Kuralı tek cümleyle söyleyin: her satırda, her sütunda ve her kalın kutuda 1, 2, 3 ve 4 birer kez olacak.',
        'Üç karesi dolu bir satır gösterin ve sorun: hangisi eksik? Çocuk bulup kendisi yazsın.',
        'Bitince satırları birlikte okuyun. Kübi de doğru yaptığında sevinir.',
      ],
      sss: [
        { s: '4 yaşındaki çocuk sudoku oynayabilir mi?', c: 'Evet. 4×4 sudoku toplama ya da çıkarma gerektirmez. Rakamları tanımayan çocuklar meyveli modda aynı oyunu resimlerle oynar.' },
        { s: 'Bir oturum ne kadar sürmeli?', c: '5–10 dakika yeterli. Bu yaşta bir ya da iki bulmaca, çocuğun keyfi kaçmadan bitirmesi için idealdir.' },
        { s: '4×4 kolay gelirse ne yapmalı?', c: '6–7 yaş sayfasına geçin: orada 4×4 ve 6×6 sudoku birlikte var.' },
      ],
    },
    '6-7': {
      baslik: '6-7 yaş sudoku: 4×4 ve 6×6 oyna, PDF yazdır',
      aciklama: '6-7 yaş çocuklar için 4×4 ve 6×6 sudoku: ücretsiz online oyna, Kübi ile öğren, cevap anahtarlı PDF etkinlik sayfalarını yazdır.',
      h1: '6–7 yaş sudoku',
      giris: '6–7 yaşta çoğu çocuk 4×4 sudokuyu rahatça bitirir ve 6×6’ya hazırdır. 4×4 ile ısının, sonra 1’den 6’ya rakamlar ve 2×3 kutularla 6×6’ya geçin.',
      adimlar: [
        '6×6’da her satır, her sütun ve her 2×3 kutu 1’den 6’ya kadar rakamları birer kez içerir.',
        'En dolu satırı ya da kutuyu bulun. Beş rakam yazılıysa eksik olan tek rakamı yazın.',
        'Takılınca ipucu düğmesine basın: Kübi cevabı değil, yolu gösterir.',
      ],
      sss: [
        { s: '6 yaşındaki çocuk hangi sudokuyu oynamalı?', c: '4×4 ile başlamalı. Birkaç bulmacayı hatasız bitirince 6×6’ya geçmeye hazırdır.' },
        { s: '6×6 sudoku nasıl oynanır?', c: 'Her satıra, her sütuna ve her 2×3 kutuya 1’den 6’ya kadar rakamlar birer kez yazılır. En dolu satırdan başlamak en kolay yoldur.' },
        { s: '6×6 kolay gelirse ne yapmalı?', c: '8–10 yaş sayfasındaki kolay 9×9 sudokuya geçin.' },
      ],
    },
    '8-10': {
      baslik: '8-10 yaş sudoku: 6×6 ve kolay 9×9 oyna, yazdır',
      aciklama: '8-10 yaş çocuklar için 6×6 ve kolay 9×9 sudoku: ücretsiz online oyna, büyük kutulu, cevap anahtarlı PDF sayfaları yazdır.',
      h1: '8–10 yaş sudoku',
      giris: '8–10 yaşta 6×6’yı rahat çözen çocuk gerçek 9×9 sudokuya hazırdır. Kolay 9×9 bulmacalar yalnızca tarama ve tek aday ile çözülür; tahmin gerekmez.',
      adimlar: [
        '9×9’da her satır, her sütun ve her 3×3 kutu 1’den 9’a kadar rakamları birer kez içerir.',
        'Tarama yapın: bir rakam seçin ve her kutuda o rakamın gidebileceği tek kare var mı bakın.',
        'Her yeni rakamdan sonra baştan tarayın; çözüm zincirleme ilerler.',
      ],
      sss: [
        { s: '8 yaşındaki çocuk 9×9 sudoku çözebilir mi?', c: 'Evet. 6×6’yı rahat çözen çoğu 8 yaşındaki çocuk kolay 9×9 sudokuyu da çözer. Yazdırılabilir büyük kutulu sayfalar geçişi kolaylaştırır.' },
        { s: '10 yaş için hangi seviye uygun?', c: 'Kolay 9×9. Rahat çözülüyorsa Orta seviyeye geçilebilir.' },
        { s: 'Sudoku matematik bilgisi gerektirir mi?', c: 'Hayır. Rakamlar yalnızca sembol olarak kullanılır; sudoku dikkat, mantık ve sabır ister.' },
      ],
    },
  },
  en: {
    '4-5': {
      baslik: 'Sudoku for 4-5 Year Olds: Play & Print 4×4',
      aciklama: 'Free 4×4 sudoku for 4-5 year olds: play online with Kübi the robot and print activity sheets with an answer key (PDF).',
      h1: 'Sudoku for 4–5 year olds',
      giris: 'The best first sudoku for a 4–5 year old is 4×4: only the numbers 1, 2, 3 and 4, and a puzzle takes a few minutes. Kids who don’t know numbers yet can play the fruit mode.',
      adimlar: [
        'Say the rule in one sentence: every row, every column and every thick box has 1, 2, 3 and 4 once each.',
        'Point to a row with three numbers and ask: which one is missing? Let your child find it and fill it in.',
        'When it’s done, read the rows together. Kübi cheers when it’s right.',
      ],
      sss: [
        { s: 'Can a 4 year old play sudoku?', c: 'Yes. 4×4 sudoku needs no adding or subtracting. Kids who don’t know their numbers can play the same game with fruit pictures.' },
        { s: 'How long should a session be?', c: '5–10 minutes. One or two puzzles is plenty at this age, so it stays fun.' },
        { s: 'What if 4×4 gets too easy?', c: 'Move on to the 6–7 page, which has both 4×4 and 6×6 sudoku.' },
      ],
    },
    '6-7': {
      baslik: 'Sudoku for 6-7 Year Olds: Play 4×4 & 6×6, Print',
      aciklama: 'Free 4×4 and 6×6 sudoku for 6-7 year olds: play online with Kübi the robot and print activity sheets with answers (PDF).',
      h1: 'Sudoku for 6–7 year olds',
      giris: 'Most 6–7 year olds finish 4×4 sudoku easily and are ready for 6×6. Warm up with 4×4, then move to 6×6 with the numbers 1 to 6 and 2×3 boxes.',
      adimlar: [
        'In 6×6, every row, column and 2×3 box holds the numbers 1 to 6 once each.',
        'Find the fullest row or box. If five numbers are there, write the one that’s missing.',
        'Stuck? Tap the hint button: Kübi shows the way, not just the answer.',
      ],
      sss: [
        { s: 'Which sudoku should a 6 year old play?', c: 'Start with 4×4. After a few puzzles without mistakes, they’re ready for 6×6.' },
        { s: 'How do you play 6×6 sudoku?', c: 'Write the numbers 1 to 6 once in every row, column and 2×3 box. Starting with the fullest row is the easiest way in.' },
        { s: 'What comes after 6×6?', c: 'Easy 9×9 sudoku, on the 8–10 page.' },
      ],
    },
    '8-10': {
      baslik: 'Sudoku for 8-10 Year Olds: 6×6 & Easy 9×9',
      aciklama: 'Free 6×6 and easy 9×9 sudoku for 8-10 year olds: play online and print large-print worksheets with an answer key (PDF).',
      h1: 'Sudoku for 8–10 year olds',
      giris: 'At 8–10, a child who solves 6×6 comfortably is ready for real 9×9 sudoku. Easy 9×9 puzzles need only scanning and single candidates, never guessing.',
      adimlar: [
        'In 9×9, every row, column and 3×3 box holds the numbers 1 to 9 once each.',
        'Scan: pick a number and check whether it has only one possible square in a box.',
        'After every new number, scan again; the solution builds step by step.',
      ],
      sss: [
        { s: 'Can an 8 year old do 9×9 sudoku?', c: 'Yes. Most 8 year olds who are comfortable with 6×6 can solve easy 9×9 sudoku. Large-print sheets make the step easier.' },
        { s: 'What level suits a 10 year old?', c: 'Easy 9×9. If that goes smoothly, try Medium.' },
        { s: 'Does sudoku need math?', c: 'No. The numbers are just symbols; sudoku is about attention, logic and patience.' },
      ],
    },
  },
  es: {
    '4-5': {
      baslik: 'Sudoku para niños de 4 a 5 años: juega e imprime',
      aciklama: 'Sudoku 4×4 gratis para niños de 4 a 5 años: juega online con el robot Kübi e imprime fichas en PDF con soluciones.',
      h1: 'Sudoku para niños de 4 a 5 años',
      giris: 'El mejor primer sudoku para niños de 4 a 5 años es el 4×4: solo los números 1, 2, 3 y 4, y cada partida dura unos minutos. Si aún no conocen los números, pueden jugar con frutas.',
      adimlar: [
        'Explica la regla en una frase: en cada fila, cada columna y cada caja gruesa están el 1, 2, 3 y 4 una vez.',
        'Señala una fila con tres números y pregunta: ¿cuál falta? Que el niño lo encuentre y lo escriba.',
        'Al terminar, leed las filas juntos. Kübi lo celebra cuando está bien.',
      ],
      sss: [
        { s: '¿Puede un niño de 4 años jugar al sudoku?', c: 'Sí. El sudoku 4×4 no requiere sumar ni restar. Si aún no reconoce los números, puede jugar el mismo juego con frutas.' },
        { s: '¿Cuánto debe durar cada sesión?', c: 'De 5 a 10 minutos. Uno o dos sudokus bastan a esta edad para que siga siendo divertido.' },
        { s: '¿Y si el 4×4 le resulta fácil?', c: 'Pasa a la página de 6 a 7 años, con sudoku 4×4 y 6×6.' },
      ],
    },
    '6-7': {
      baslik: 'Sudoku para niños de 6 a 7 años: 4×4 y 6×6',
      aciklama: 'Sudoku para niños de 6 a 7 años: juega gratis al 4×4 y 6×6 online con el robot Kübi e imprime fichas en PDF con soluciones.',
      h1: 'Sudoku para niños de 6 a 7 años',
      giris: 'A los 6 o 7 años la mayoría de los niños resuelve el 4×4 sin problema y está lista para el 6×6. Calienta con el 4×4 y pasa al 6×6, con números del 1 al 6 y cajas de 2×3.',
      adimlar: [
        'En el 6×6, cada fila, columna y caja de 2×3 contiene los números del 1 al 6 una vez.',
        'Busca la fila o caja más llena. Si tiene cinco números, escribe el que falta.',
        '¿Atascado? Pulsa la pista: Kübi enseña el camino, no solo la respuesta.',
      ],
      sss: [
        { s: '¿Qué sudoku es mejor para un niño de 6 años?', c: 'Empezar por el 4×4. Tras unos cuantos sin errores, está listo para el 6×6.' },
        { s: '¿Cómo se juega al sudoku 6×6?', c: 'Escribe los números del 1 al 6 una vez en cada fila, columna y caja de 2×3. Lo más fácil es empezar por la fila más llena.' },
        { s: '¿Qué viene después del 6×6?', c: 'El sudoku 9×9 fácil, en la página de 8 a 10 años.' },
      ],
    },
    '8-10': {
      baslik: 'Sudoku para niños de 8 a 10 años: 6×6 y 9×9',
      aciklama: 'Sudoku para niños de 8 a 10 años: juega gratis al 6×6 y al 9×9 fácil online e imprime fichas en PDF con letra grande y soluciones.',
      h1: 'Sudoku para niños de 8 a 10 años',
      giris: 'Entre los 8 y los 10 años, quien resuelve el 6×6 con soltura está listo para el sudoku 9×9. Los 9×9 fáciles se resuelven solo con barrido y candidato único, sin adivinar.',
      adimlar: [
        'En el 9×9, cada fila, columna y caja de 3×3 contiene los números del 1 al 9 una vez.',
        'Barrido: elige un número y mira si en una caja solo tiene una casilla posible.',
        'Tras cada número nuevo, vuelve a barrer; la solución avanza en cadena.',
      ],
      sss: [
        { s: '¿Puede un niño de 8 años hacer un sudoku 9×9?', c: 'Sí. La mayoría de los niños de 8 años que dominan el 6×6 resuelven el 9×9 fácil. Las fichas de letra grande ayudan en el cambio.' },
        { s: '¿Qué nivel es mejor a los 10 años?', c: 'El 9×9 fácil. Si le resulta sencillo, puede pasar al nivel medio.' },
        { s: '¿El sudoku necesita matemáticas?', c: 'No. Los números son solo símbolos; el sudoku trabaja la atención, la lógica y la paciencia.' },
      ],
    },
  },
  pt: {
    '4-5': {
      baslik: 'Sudoku para crianças de 4 a 5 anos: jogue e imprima',
      aciklama: 'Sudoku 4×4 grátis para crianças de 4 a 5 anos: jogue online com o robô Kübi e imprima atividades em PDF com gabarito.',
      h1: 'Sudoku para crianças de 4 a 5 anos',
      giris: 'O melhor primeiro sudoku para crianças de 4 a 5 anos é o 4×4: só os números 1, 2, 3 e 4, e cada jogo leva poucos minutos. Quem ainda não conhece os números pode jogar com frutas.',
      adimlar: [
        'Explique a regra numa frase: cada linha, cada coluna e cada caixa grossa tem 1, 2, 3 e 4 uma vez.',
        'Mostre uma linha com três números e pergunte: qual está faltando? A criança encontra e escreve.',
        'No final, leiam as linhas juntos. O Kübi comemora quando está certo.',
      ],
      sss: [
        { s: 'Uma criança de 4 anos pode jogar sudoku?', c: 'Sim. O sudoku 4×4 não exige somar nem subtrair. Quem ainda não reconhece os números joga o mesmo jogo com frutas.' },
        { s: 'Quanto tempo deve durar cada sessão?', c: 'De 5 a 10 minutos. Um ou dois jogos bastam nessa idade para continuar divertido.' },
        { s: 'E se o 4×4 ficar fácil?', c: 'Passe para a página de 6 a 7 anos, com sudoku 4×4 e 6×6.' },
      ],
    },
    '6-7': {
      baslik: 'Sudoku para crianças de 6 a 7 anos: 4×4 e 6×6',
      aciklama: 'Sudoku para crianças de 6 a 7 anos: jogue 4×4 e 6×6 online grátis com o robô Kübi e imprima atividades em PDF com gabarito.',
      h1: 'Sudoku para crianças de 6 a 7 anos',
      giris: 'Aos 6 ou 7 anos, a maioria das crianças resolve o 4×4 com facilidade e já está pronta para o 6×6. Aqueça com o 4×4 e passe para o 6×6, com números de 1 a 6 e caixas de 2×3.',
      adimlar: [
        'No 6×6, cada linha, coluna e caixa de 2×3 tem os números de 1 a 6 uma vez.',
        'Procure a linha ou caixa mais cheia. Se tiver cinco números, escreva o que falta.',
        'Travou? Toque na dica: o Kübi mostra o caminho, não só a resposta.',
      ],
      sss: [
        { s: 'Qual sudoku é melhor para uma criança de 6 anos?', c: 'Começar pelo 4×4. Depois de alguns jogos sem erros, ela está pronta para o 6×6.' },
        { s: 'Como se joga sudoku 6×6?', c: 'Escreva os números de 1 a 6 uma vez em cada linha, coluna e caixa de 2×3. O mais fácil é começar pela linha mais cheia.' },
        { s: 'O que vem depois do 6×6?', c: 'O sudoku 9×9 fácil, na página de 8 a 10 anos.' },
      ],
    },
    '8-10': {
      baslik: 'Sudoku para crianças de 8 a 10 anos: 6×6 e 9×9',
      aciklama: 'Sudoku para crianças de 8 a 10 anos: jogue 6×6 e 9×9 fácil online grátis e imprima atividades em PDF com letras grandes e gabarito.',
      h1: 'Sudoku para crianças de 8 a 10 anos',
      giris: 'Entre 8 e 10 anos, quem resolve o 6×6 com tranquilidade está pronto para o sudoku 9×9. Os 9×9 fáceis se resolvem só com varredura e candidato único, sem chutar.',
      adimlar: [
        'No 9×9, cada linha, coluna e caixa de 3×3 tem os números de 1 a 9 uma vez.',
        'Varredura: escolha um número e veja se numa caixa só sobra uma casa possível para ele.',
        'A cada número novo, varra de novo; a solução avança em cadeia.',
      ],
      sss: [
        { s: 'Uma criança de 8 anos consegue fazer sudoku 9×9?', c: 'Sim. A maioria das crianças de 8 anos que domina o 6×6 resolve o 9×9 fácil. As folhas com letras grandes ajudam na passagem.' },
        { s: 'Qual nível é melhor aos 10 anos?', c: 'O 9×9 fácil. Se ficar simples, dá para passar ao nível médio.' },
        { s: 'Sudoku precisa de matemática?', c: 'Não. Os números são só símbolos; o sudoku exercita atenção, lógica e paciência.' },
      ],
    },
  },
  it: {
    '4-5': {
      baslik: 'Sudoku per bambini di 4-5 anni: gioca e stampa',
      aciklama: 'Sudoku 4×4 gratis per bambini di 4-5 anni: gioca online con il robot Kübi e stampa schede PDF con le soluzioni.',
      h1: 'Sudoku per bambini di 4-5 anni',
      giris: 'Il primo sudoku ideale a 4-5 anni è il 4×4: solo i numeri 1, 2, 3 e 4, e ogni partita dura pochi minuti. Chi non conosce ancora i numeri può giocare con la frutta.',
      adimlar: [
        'Spiega la regola in una frase: in ogni riga, colonna e riquadro spesso ci sono 1, 2, 3 e 4 una volta sola.',
        'Indica una riga con tre numeri e chiedi: quale manca? Lascia che il bambino lo trovi e lo scriva.',
        'Alla fine leggete le righe insieme. Kübi festeggia quando è giusto.',
      ],
      sss: [
        { s: 'Un bambino di 4 anni può giocare a sudoku?', c: 'Sì. Il sudoku 4×4 non richiede addizioni né sottrazioni. Chi non riconosce ancora i numeri gioca lo stesso gioco con la frutta.' },
        { s: 'Quanto deve durare una sessione?', c: 'Dai 5 ai 10 minuti. A questa età uno o due sudoku bastano perché resti divertente.' },
        { s: 'E se il 4×4 diventa facile?', c: 'Passa alla pagina 6-7 anni, con sudoku 4×4 e 6×6.' },
      ],
    },
    '6-7': {
      baslik: 'Sudoku per bambini di 6-7 anni: 4×4 e 6×6',
      aciklama: 'Sudoku per bambini di 6-7 anni: gioca gratis online al 4×4 e al 6×6 con il robot Kübi e stampa schede PDF con le soluzioni.',
      h1: 'Sudoku per bambini di 6-7 anni',
      giris: 'A 6-7 anni quasi tutti i bambini risolvono il 4×4 senza fatica e sono pronti per il 6×6. Riscaldatevi con il 4×4, poi passate al 6×6 con i numeri da 1 a 6 e riquadri 2×3.',
      adimlar: [
        'Nel 6×6 ogni riga, colonna e riquadro 2×3 contiene i numeri da 1 a 6 una volta sola.',
        'Cerca la riga o il riquadro più pieno. Se ci sono cinque numeri, scrivi quello che manca.',
        'Bloccato? Tocca l’aiuto: Kübi mostra il ragionamento, non solo la risposta.',
      ],
      sss: [
        { s: 'Quale sudoku per un bambino di 6 anni?', c: 'Si comincia dal 4×4. Dopo qualche partita senza errori è pronto per il 6×6.' },
        { s: 'Come si gioca al sudoku 6×6?', c: 'Scrivi i numeri da 1 a 6 una volta in ogni riga, colonna e riquadro 2×3. Partire dalla riga più piena è la via più facile.' },
        { s: 'Cosa viene dopo il 6×6?', c: 'Il sudoku 9×9 facile, nella pagina 8-10 anni.' },
      ],
    },
    '8-10': {
      baslik: 'Sudoku per bambini di 8-10 anni: 6×6 e 9×9',
      aciklama: 'Sudoku per bambini di 8-10 anni: gioca gratis online al 6×6 e al 9×9 facile e stampa schede PDF a caratteri grandi con soluzioni.',
      h1: 'Sudoku per bambini di 8-10 anni',
      giris: 'Tra gli 8 e i 10 anni, chi risolve il 6×6 con sicurezza è pronto per il vero sudoku 9×9. I 9×9 facili si risolvono solo con la scansione e il candidato unico, senza tirare a indovinare.',
      adimlar: [
        'Nel 9×9 ogni riga, colonna e riquadro 3×3 contiene i numeri da 1 a 9 una volta sola.',
        'Scansione: scegli un numero e guarda se in un riquadro ha una sola casella possibile.',
        'Dopo ogni nuovo numero ricomincia la scansione; la soluzione procede a catena.',
      ],
      sss: [
        { s: 'Un bambino di 8 anni può fare il sudoku 9×9?', c: 'Sì. Quasi tutti i bambini di 8 anni che padroneggiano il 6×6 risolvono il 9×9 facile. Le schede a caratteri grandi aiutano il passaggio.' },
        { s: 'Quale livello a 10 anni?', c: 'Il 9×9 facile. Se va liscio, si può passare al livello medio.' },
        { s: 'Il sudoku richiede la matematica?', c: 'No. I numeri sono solo simboli; il sudoku allena attenzione, logica e pazienza.' },
      ],
    },
  },
  de: {
    '4-5': {
      baslik: 'Sudoku für Kinder 4-5 Jahre: 4×4 spielen & drucken',
      aciklama: 'Kostenloses 4×4-Sudoku für Kinder von 4-5 Jahren: online mit Roboter Kübi spielen und Arbeitsblätter mit Lösungen drucken (PDF).',
      h1: 'Sudoku für Kinder von 4–5 Jahren',
      giris: 'Das beste erste Sudoku für 4- bis 5-Jährige ist das 4×4: nur die Zahlen 1, 2, 3 und 4, ein Rätsel dauert wenige Minuten. Wer die Zahlen noch nicht kennt, spielt mit Obst.',
      adimlar: [
        'Erklären Sie die Regel in einem Satz: In jeder Zeile, jeder Spalte und jedem dicken Kasten stehen 1, 2, 3 und 4 genau einmal.',
        'Zeigen Sie auf eine Zeile mit drei Zahlen und fragen Sie: Welche fehlt? Ihr Kind findet sie und trägt sie ein.',
        'Lesen Sie zum Schluss die Zeilen gemeinsam. Kübi freut sich, wenn alles stimmt.',
      ],
      sss: [
        { s: 'Kann ein 4-jähriges Kind Sudoku spielen?', c: 'Ja. 4×4-Sudoku braucht kein Plus und kein Minus. Kinder, die Zahlen noch nicht kennen, spielen dasselbe Spiel mit Obstbildern.' },
        { s: 'Wie lange sollte eine Runde dauern?', c: '5 bis 10 Minuten. In diesem Alter reichen ein oder zwei Rätsel, damit es Spaß macht.' },
        { s: 'Was tun, wenn 4×4 zu leicht wird?', c: 'Wechseln Sie zur Seite für 6–7 Jahre mit 4×4- und 6×6-Sudoku.' },
      ],
    },
    '6-7': {
      baslik: 'Sudoku für Kinder 6-7 Jahre: 4×4 und 6×6',
      aciklama: 'Sudoku für Kinder von 6-7 Jahren: 4×4 und 6×6 kostenlos online mit Roboter Kübi spielen, Arbeitsblätter mit Lösungen drucken (PDF).',
      h1: 'Sudoku für Kinder von 6–7 Jahren',
      giris: 'Mit 6 oder 7 Jahren lösen die meisten Kinder das 4×4 mühelos und sind bereit für 6×6. Zum Aufwärmen 4×4, dann 6×6 mit den Zahlen 1 bis 6 und 2×3-Kästen.',
      adimlar: [
        'Beim 6×6 steht in jeder Zeile, Spalte und jedem 2×3-Kasten jede Zahl von 1 bis 6 genau einmal.',
        'Suche die vollste Zeile oder den vollsten Kasten. Stehen dort fünf Zahlen, schreibe die fehlende hinein.',
        'Nicht weiter? Tippe auf den Tipp: Kübi zeigt den Weg, nicht nur die Lösung.',
      ],
      sss: [
        { s: 'Welches Sudoku passt für 6-Jährige?', c: 'Mit 4×4 beginnen. Nach ein paar fehlerfreien Rätseln ist das Kind bereit für 6×6.' },
        { s: 'Wie spielt man 6×6-Sudoku?', c: 'Die Zahlen 1 bis 6 kommen in jede Zeile, jede Spalte und jeden 2×3-Kasten genau einmal. Am leichtesten beginnt man mit der vollsten Zeile.' },
        { s: 'Was kommt nach 6×6?', c: 'Das leichte 9×9-Sudoku auf der Seite für 8–10 Jahre.' },
      ],
    },
    '8-10': {
      baslik: 'Sudoku für Kinder 8-10 Jahre: 6×6 und leicht 9×9',
      aciklama: 'Sudoku für Kinder von 8-10 Jahren: 6×6 und leichtes 9×9 kostenlos online spielen, Arbeitsblätter in Großdruck mit Lösungen drucken (PDF).',
      h1: 'Sudoku für Kinder von 8–10 Jahren',
      giris: 'Mit 8 bis 10 Jahren ist ein Kind, das 6×6 sicher löst, bereit für das echte 9×9-Sudoku. Leichte 9×9-Rätsel lassen sich allein mit Scannen und Einzelkandidaten lösen, ganz ohne Raten.',
      adimlar: [
        'Beim 9×9 steht in jeder Zeile, Spalte und jedem 3×3-Kasten jede Zahl von 1 bis 9 genau einmal.',
        'Scannen: Wähle eine Zahl und prüfe, ob sie in einem Kasten nur noch ein mögliches Feld hat.',
        'Nach jeder neuen Zahl wieder von vorn scannen; die Lösung ergibt sich Schritt für Schritt.',
      ],
      sss: [
        { s: 'Kann ein 8-jähriges Kind 9×9-Sudoku lösen?', c: 'Ja. Die meisten 8-Jährigen, die 6×6 sicher beherrschen, lösen auch leichte 9×9-Sudokus. Arbeitsblätter in Großdruck erleichtern den Umstieg.' },
        { s: 'Welcher Schwierigkeitsgrad passt mit 10 Jahren?', c: 'Leicht 9×9. Klappt das gut, geht es weiter mit Mittel.' },
        { s: 'Braucht man für Sudoku Mathe?', c: 'Nein. Die Zahlen sind nur Symbole; Sudoku trainiert Konzentration, Logik und Geduld.' },
      ],
    },
  },
  fr: {
    '4-5': {
      baslik: 'Sudoku enfant 4-5 ans : jouer et imprimer en 4×4',
      aciklama: 'Sudoku 4×4 gratuit pour les enfants de 4-5 ans : jouez en ligne avec le robot Kübi et imprimez des fiches PDF avec solutions.',
      h1: 'Sudoku pour enfants de 4-5 ans',
      giris: 'Le meilleur premier sudoku à 4-5 ans est le 4×4 : seulement les chiffres 1, 2, 3 et 4, et une grille se termine en quelques minutes. Les enfants qui ne connaissent pas encore les chiffres jouent avec des fruits.',
      adimlar: [
        'Donnez la règle en une phrase : dans chaque ligne, chaque colonne et chaque carré épais, il y a 1, 2, 3 et 4 une seule fois.',
        'Montrez une ligne avec trois chiffres et demandez : lequel manque ? L’enfant le trouve et l’écrit.',
        'À la fin, relisez les lignes ensemble. Kübi fait la fête quand c’est juste.',
      ],
      sss: [
        { s: 'Un enfant de 4 ans peut-il jouer au sudoku ?', c: 'Oui. Le sudoku 4×4 ne demande ni addition ni soustraction. Les enfants qui ne reconnaissent pas encore les chiffres jouent au même jeu avec des fruits.' },
        { s: 'Combien de temps doit durer une séance ?', c: 'De 5 à 10 minutes. À cet âge, une ou deux grilles suffisent pour que cela reste un plaisir.' },
        { s: 'Et si le 4×4 devient trop facile ?', c: 'Passez à la page 6-7 ans, avec des sudokus 4×4 et 6×6.' },
      ],
    },
    '6-7': {
      baslik: 'Sudoku enfant 6-7 ans : grilles 4×4 et 6×6',
      aciklama: 'Sudoku pour enfants de 6-7 ans : jouez gratuitement en ligne au 4×4 et au 6×6 avec le robot Kübi, imprimez des fiches PDF avec solutions.',
      h1: 'Sudoku pour enfants de 6-7 ans',
      giris: 'À 6-7 ans, la plupart des enfants terminent le 4×4 sans peine et sont prêts pour le 6×6. Échauffez-vous avec le 4×4, puis passez au 6×6 avec les chiffres de 1 à 6 et des blocs de 2×3.',
      adimlar: [
        'Dans le 6×6, chaque ligne, colonne et bloc de 2×3 contient les chiffres de 1 à 6 une seule fois.',
        'Cherche la ligne ou le bloc le plus rempli. S’il y a cinq chiffres, écris celui qui manque.',
        'Bloqué ? Touche l’indice : Kübi montre le chemin, pas seulement la réponse.',
      ],
      sss: [
        { s: 'Quel sudoku pour un enfant de 6 ans ?', c: 'Commencez par le 4×4. Après quelques grilles sans erreur, il est prêt pour le 6×6.' },
        { s: 'Comment jouer au sudoku 6×6 ?', c: 'Écris les chiffres de 1 à 6 une fois dans chaque ligne, colonne et bloc de 2×3. Le plus simple est de commencer par la ligne la plus remplie.' },
        { s: 'Que faire après le 6×6 ?', c: 'Le sudoku 9×9 facile, sur la page 8-10 ans.' },
      ],
    },
    '8-10': {
      baslik: 'Sudoku enfant 8-10 ans : 6×6 et 9×9 facile',
      aciklama: 'Sudoku pour enfants de 8-10 ans : jouez gratuitement en ligne au 6×6 et au 9×9 facile, imprimez des fiches PDF en gros caractères avec solutions.',
      h1: 'Sudoku pour enfants de 8-10 ans',
      giris: 'Entre 8 et 10 ans, un enfant à l’aise avec le 6×6 est prêt pour le vrai sudoku 9×9. Les grilles 9×9 faciles se résolvent seulement par balayage et candidat unique, sans deviner.',
      adimlar: [
        'Dans le 9×9, chaque ligne, colonne et carré de 3×3 contient les chiffres de 1 à 9 une seule fois.',
        'Balayage : choisis un chiffre et regarde s’il n’a plus qu’une case possible dans un carré.',
        'Après chaque nouveau chiffre, recommence le balayage ; la solution avance en chaîne.',
      ],
      sss: [
        { s: 'Un enfant de 8 ans peut-il faire un sudoku 9×9 ?', c: 'Oui. La plupart des enfants de 8 ans à l’aise avec le 6×6 résolvent le 9×9 facile. Les fiches en gros caractères facilitent le passage.' },
        { s: 'Quel niveau à 10 ans ?', c: 'Le 9×9 facile. Si tout va bien, on peut passer au niveau moyen.' },
        { s: 'Faut-il être bon en maths pour le sudoku ?', c: 'Non. Les chiffres ne sont que des symboles ; le sudoku fait travailler l’attention, la logique et la patience.' },
      ],
    },
  },
};

export const yasOrtak = (dil: Dil): YasOrtak => ORTAK[dil];
export const yasMetni = (dil: Dil, yas: YasId): YasMetni => METIN[dil][yas];
