/**
 * "Sitene ekle" özelliği: başka sitelerin ekleyebildiği günün sudokusu kutusu (/embed)
 * ve kodun verildiği tanıtım sayfası. Bütün dillerin metinleri burada.
 */
import type { Dil } from './ayar.ts';

export interface KutuMetni {
  /** Kutunun başlığı */
  baslik: string;
  /** Çözülünce: "Tebrikler! 04:12'de çözdün." */
  cozdun: (sure: string) => string;
  /** Çözülünce siteye çağrı */
  sirala: string;
  /** Alttaki bağlantı */
  dahaFazla: string;
  sil: string;
  /** Hücre için ekran okuyucu metni */
  hucre: (satir: number, sutun: number, deger: string) => string;
  bos: string;
}

export interface EkleMetni {
  /** Sayfanın <title> ve açıklaması */
  baslik: string;
  aciklama: string;
  /** Alt bilgi ve ekmek kırıntısındaki kısa ad */
  kisaAd: string;
  h1: string;
  ozet: string;
  onizleme: string;
  onizlemeNot: string;
  kodBaslik: string;
  kodMetin: string;
  kopyala: string;
  kopyalandi: string;
  adimlarBaslik: string;
  adimlar: string[];
  sssBaslik: string;
  sss: { s: string; c: string }[];
  /** Kodun altındaki görünür bağlantının metni */
  bagOnce: string;
  /** iframe title */
  iframeBaslik: string;
  kutu: KutuMetni;
}

export const EKLE: Record<Dil, EkleMetni> = {
  tr: {
    baslik: 'Sitene sudoku ekle: ücretsiz günün sudokusu kutusu',
    aciklama: 'Sitene ya da bloguna ücretsiz günün sudokusu ekle. Tek satır kodu kopyala, ziyaretçilerin her gün yeni bir sudokuyu senin sayfanda çözsün. Reklamsız, üyelik gerekmez.',
    kisaAd: 'Sitene ekle',
    h1: 'Sitene sudoku ekle',
    ozet: 'Günün sudokusunu kendi sitende ya da blogunda ücretsiz göster. Ziyaretçilerin bulmacayı senin sayfandan ayrılmadan çözer; bulmaca her gece kendiliğinden yenilenir.',
    onizleme: 'Önizleme',
    onizlemeNot: 'Kutu böyle görünür ve şu an oynanabilir. Bu, bugünün bulmacası.',
    kodBaslik: 'Kopyalanacak kod',
    kodMetin: 'Aşağıdaki kodu sitende kutunun görünmesini istediğin yere yapıştır. Kutu dar alanlara kendini uydurur; telefonda da düzgün görünür.',
    kopyala: 'Kodu kopyala',
    kopyalandi: 'Kopyalandı',
    adimlarBaslik: 'Nasıl eklenir?',
    adimlar: [
      'Yukarıdaki “Kodu kopyala” düğmesine bas.',
      'Sitende HTML eklenebilen bir alan aç: WordPress’te “Özel HTML” bloğu, Blogger’da “HTML/JavaScript” aracı, diğer sitelerde sayfa düzenleyicinin HTML görünümü.',
      'Kodu yapıştır ve kaydet. Bu kadar: günün sudokusu her gün kendiliğinden değişir.',
    ],
    sssBaslik: 'Sık sorulan sorular',
    sss: [
      { s: 'Ücretli mi?', c: 'Hayır. Kutu tamamen ücretsizdir; kayıt ya da anahtar gerekmez.' },
      { s: 'Kutunun içinde reklam var mı?', c: 'Hayır. Kutuda reklam ve izleme çerezi yoktur. Yalnızca altında MaviSudoku’ya bir bağlantı bulunur.' },
      { s: 'Bulmaca ne zaman değişir?', c: 'Her gece yarısı (Türkiye saati) yeni günün sudokusu gelir. Bulmaca MaviSudoku’daki günün sudokusuyla aynıdır; hafta başı daha kolay, hafta sonuna doğru daha zordur.' },
      { s: 'Boyutunu değiştirebilir miyim?', c: 'Evet. Koddaki max-width değerini küçültüp büyütebilirsin; kutu genişliğe göre kendini ayarlar. 320 ile 480 piksel arası en iyi sonucu verir.' },
    ],
    bagOnce: 'Günün sudokusu:',
    iframeBaslik: 'Günün sudokusu · MaviSudoku',
    kutu: {
      baslik: 'Günün sudokusu',
      cozdun: (s) => `Tebrikler! ${s} sürede çözdün.`,
      sirala: 'Sıralamaya katıl',
      dahaFazla: 'Daha fazla sudoku',
      sil: 'Sil',
      hucre: (r, c, d) => `Satır ${r}, sütun ${c}, ${d}`,
      bos: 'boş',
    },
  },
  es: {
    baslik: 'Sudoku para tu web: widget gratis del sudoku diario',
    aciklama: 'Añade gratis el sudoku del día a tu web o blog. Copia una línea de código y tus visitantes resolverán un sudoku nuevo cada día en tu página. Sin anuncios ni registro.',
    kisaAd: 'Sudoku para tu web',
    h1: 'Sudoku para tu web',
    ozet: 'Muestra gratis el sudoku del día en tu web o blog. Tus visitantes lo resuelven sin salir de tu página y el sudoku se renueva solo cada noche.',
    onizleme: 'Vista previa',
    onizlemeNot: 'Así se ve el widget, y ya se puede jugar. Es el sudoku de hoy.',
    kodBaslik: 'Código para copiar',
    kodMetin: 'Pega este código en el lugar de tu web donde quieras mostrar el widget. Se adapta a espacios estrechos y se ve bien en el móvil.',
    kopyala: 'Copiar código',
    kopyalandi: 'Copiado',
    adimlarBaslik: '¿Cómo se añade?',
    adimlar: [
      'Pulsa el botón «Copiar código».',
      'Abre en tu web una zona que admita HTML: el bloque «HTML personalizado» en WordPress, el gadget «HTML/JavaScript» en Blogger o la vista HTML del editor en otras webs.',
      'Pega el código y guarda. Listo: el sudoku del día cambia solo cada día.',
    ],
    sssBaslik: 'Preguntas frecuentes',
    sss: [
      { s: '¿Es de pago?', c: 'No. El widget es totalmente gratis; no hace falta registro ni clave.' },
      { s: '¿Lleva anuncios?', c: 'No. El widget no tiene anuncios ni cookies de seguimiento. Solo incluye debajo un enlace a MaviSudoku.' },
      { s: '¿Cuándo cambia el sudoku?', c: 'Cada medianoche (hora de España) llega el nuevo sudoku del día. Es el mismo que el sudoku diario de MaviSudoku: más fácil a principio de semana y más difícil hacia el fin de semana.' },
      { s: '¿Puedo cambiar el tamaño?', c: 'Sí. Cambia el valor max-width del código; el widget se ajusta al ancho. Entre 320 y 480 píxeles queda mejor.' },
    ],
    bagOnce: 'Sudoku diario:',
    iframeBaslik: 'Sudoku del día · MaviSudoku',
    kutu: {
      baslik: 'Sudoku del día',
      cozdun: (s) => `¡Enhorabuena! Lo has resuelto en ${s}.`,
      sirala: 'Entra en la clasificación',
      dahaFazla: 'Más sudokus',
      sil: 'Borrar',
      hucre: (r, c, d) => `Fila ${r}, columna ${c}, ${d}`,
      bos: 'vacía',
    },
  },
  en: {
    baslik: 'Free daily sudoku widget for your website',
    aciklama: 'Add a free daily sudoku to your website or blog. Copy one line of code and your visitors can solve a new sudoku every day right on your page. No ads, no sign-up.',
    kisaAd: 'Sudoku widget',
    h1: 'Free sudoku widget for your site',
    ozet: 'Show today’s sudoku on your own website or blog for free. Visitors solve it without leaving your page, and the puzzle refreshes by itself every night.',
    onizleme: 'Preview',
    onizlemeNot: 'This is how the widget looks, and it’s playable right now. It’s today’s puzzle.',
    kodBaslik: 'Code to copy',
    kodMetin: 'Paste this code where you want the widget to appear on your site. It fits narrow spaces and looks right on phones too.',
    kopyala: 'Copy code',
    kopyalandi: 'Copied',
    adimlarBaslik: 'How to add it',
    adimlar: [
      'Press the “Copy code” button.',
      'Open a spot on your site that accepts HTML: the “Custom HTML” block in WordPress, the “HTML/JavaScript” gadget in Blogger, or your editor’s HTML view elsewhere.',
      'Paste the code and save. That’s it: the daily sudoku changes by itself every day.',
    ],
    sssBaslik: 'Frequently asked questions',
    sss: [
      { s: 'Does it cost anything?', c: 'No. The widget is completely free; no account or key needed.' },
      { s: 'Are there ads in it?', c: 'No. The widget has no ads and no tracking cookies. There’s just a link to MaviSudoku below it.' },
      { s: 'When does the puzzle change?', c: 'A new daily sudoku arrives every midnight (US Eastern time). It’s the same puzzle as MaviSudoku’s daily sudoku: easier early in the week, harder towards the weekend.' },
      { s: 'Can I change the size?', c: 'Yes. Change the max-width value in the code; the widget adjusts to the width. Between 320 and 480 pixels works best.' },
    ],
    bagOnce: 'Daily sudoku:',
    iframeBaslik: 'Daily sudoku · MaviSudoku',
    kutu: {
      baslik: 'Daily sudoku',
      cozdun: (s) => `Well done! You solved it in ${s}.`,
      sirala: 'Join the leaderboard',
      dahaFazla: 'More sudoku',
      sil: 'Erase',
      hucre: (r, c, d) => `Row ${r}, column ${c}, ${d}`,
      bos: 'empty',
    },
  },
  pt: {
    baslik: 'Sudoku para seu site: widget grátis do sudoku diário',
    aciklama: 'Coloque grátis o sudoku do dia no seu site ou blog. Copie uma linha de código e seus visitantes resolvem um sudoku novo todo dia na sua página. Sem anúncios e sem cadastro.',
    kisaAd: 'Sudoku para seu site',
    h1: 'Sudoku para seu site',
    ozet: 'Mostre grátis o sudoku do dia no seu site ou blog. Seus visitantes resolvem sem sair da sua página, e o sudoku se renova sozinho toda noite.',
    onizleme: 'Prévia',
    onizlemeNot: 'É assim que o widget aparece, e já dá para jogar. Este é o sudoku de hoje.',
    kodBaslik: 'Código para copiar',
    kodMetin: 'Cole este código no lugar do seu site onde o widget deve aparecer. Ele se ajusta a espaços estreitos e fica bem no celular.',
    kopyala: 'Copiar código',
    kopyalandi: 'Copiado',
    adimlarBaslik: 'Como adicionar?',
    adimlar: [
      'Clique no botão “Copiar código”.',
      'Abra no seu site uma área que aceite HTML: o bloco “HTML personalizado” no WordPress, o gadget “HTML/JavaScript” no Blogger ou a visualização HTML do editor em outros sites.',
      'Cole o código e salve. Pronto: o sudoku do dia muda sozinho todos os dias.',
    ],
    sssBaslik: 'Perguntas frequentes',
    sss: [
      { s: 'É pago?', c: 'Não. O widget é totalmente grátis; não precisa de cadastro nem de chave.' },
      { s: 'Tem anúncios?', c: 'Não. O widget não tem anúncios nem cookies de rastreamento. Só traz, embaixo, um link para o MaviSudoku.' },
      { s: 'Quando o sudoku muda?', c: 'Toda meia-noite (horário de Brasília) chega o novo sudoku do dia. É o mesmo do sudoku diário do MaviSudoku: mais fácil no começo da semana e mais difícil perto do fim de semana.' },
      { s: 'Posso mudar o tamanho?', c: 'Sim. Altere o valor max-width no código; o widget se ajusta à largura. Entre 320 e 480 pixels fica melhor.' },
    ],
    bagOnce: 'Sudoku diário:',
    iframeBaslik: 'Sudoku do dia · MaviSudoku',
    kutu: {
      baslik: 'Sudoku do dia',
      cozdun: (s) => `Parabéns! Você resolveu em ${s}.`,
      sirala: 'Entre no ranking',
      dahaFazla: 'Mais sudoku',
      sil: 'Apagar',
      hucre: (r, c, d) => `Linha ${r}, coluna ${c}, ${d}`,
      bos: 'vazia',
    },
  },
  it: {
    baslik: 'Sudoku per il tuo sito: widget gratis del sudoku del giorno',
    aciklama: 'Aggiungi gratis il sudoku del giorno al tuo sito o blog. Copia una riga di codice e i tuoi visitatori risolvono un sudoku nuovo ogni giorno sulla tua pagina. Niente pubblicità né registrazione.',
    kisaAd: 'Sudoku per il tuo sito',
    h1: 'Sudoku per il tuo sito',
    ozet: 'Mostra gratis il sudoku del giorno sul tuo sito o blog. I visitatori lo risolvono senza lasciare la tua pagina e il sudoku si rinnova da solo ogni notte.',
    onizleme: 'Anteprima',
    onizlemeNot: 'Ecco come appare il widget, ed è già giocabile. È il sudoku di oggi.',
    kodBaslik: 'Codice da copiare',
    kodMetin: 'Incolla questo codice nel punto del tuo sito in cui vuoi mostrare il widget. Si adatta agli spazi stretti e si vede bene anche sul telefono.',
    kopyala: 'Copia il codice',
    kopyalandi: 'Copiato',
    adimlarBaslik: 'Come si aggiunge?',
    adimlar: [
      'Premi il pulsante «Copia il codice».',
      'Apri sul tuo sito uno spazio che accetta HTML: il blocco «HTML personalizzato» in WordPress, il gadget «HTML/JavaScript» in Blogger o la vista HTML dell’editor negli altri siti.',
      'Incolla il codice e salva. Fatto: il sudoku del giorno cambia da solo ogni giorno.',
    ],
    sssBaslik: 'Domande frequenti',
    sss: [
      { s: 'È a pagamento?', c: 'No. Il widget è del tutto gratuito; non servono registrazione né chiavi.' },
      { s: 'Contiene pubblicità?', c: 'No. Il widget non ha pubblicità né cookie di tracciamento. Sotto c’è solo un link a MaviSudoku.' },
      { s: 'Quando cambia il sudoku?', c: 'Ogni mezzanotte (ora italiana) arriva il nuovo sudoku del giorno. È lo stesso del sudoku del giorno di MaviSudoku: più facile a inizio settimana, più difficile verso il weekend.' },
      { s: 'Posso cambiare le dimensioni?', c: 'Sì. Modifica il valore max-width nel codice; il widget si adatta alla larghezza. Tra 320 e 480 pixel rende al meglio.' },
    ],
    bagOnce: 'Sudoku del giorno:',
    iframeBaslik: 'Sudoku del giorno · MaviSudoku',
    kutu: {
      baslik: 'Sudoku del giorno',
      cozdun: (s) => `Complimenti! L’hai risolto in ${s}.`,
      sirala: 'Entra in classifica',
      dahaFazla: 'Altri sudoku',
      sil: 'Cancella',
      hucre: (r, c, d) => `Riga ${r}, colonna ${c}, ${d}`,
      bos: 'vuota',
    },
  },
  de: {
    baslik: 'Sudoku für deine Webseite: kostenloses Widget mit dem Sudoku des Tages',
    aciklama: 'Binde das Sudoku des Tages kostenlos in deine Webseite oder deinen Blog ein. Eine Zeile Code kopieren, und deine Besucher lösen jeden Tag ein neues Sudoku auf deiner Seite. Ohne Werbung, ohne Anmeldung.',
    kisaAd: 'Sudoku für deine Webseite',
    h1: 'Sudoku für deine Webseite',
    ozet: 'Zeig das Sudoku des Tages kostenlos auf deiner Webseite oder deinem Blog. Deine Besucher lösen es, ohne deine Seite zu verlassen, und das Rätsel erneuert sich jede Nacht von selbst.',
    onizleme: 'Vorschau',
    onizlemeNot: 'So sieht das Widget aus, und es ist schon spielbar. Das ist das heutige Rätsel.',
    kodBaslik: 'Code zum Kopieren',
    kodMetin: 'Füge diesen Code dort auf deiner Seite ein, wo das Widget erscheinen soll. Es passt sich schmalen Spalten an und sieht auch auf dem Handy gut aus.',
    kopyala: 'Code kopieren',
    kopyalandi: 'Kopiert',
    adimlarBaslik: 'So fügst du es ein',
    adimlar: [
      'Klicke auf „Code kopieren“.',
      'Öffne auf deiner Seite einen Bereich, der HTML annimmt: den Block „Individuelles HTML“ in WordPress, das Gadget „HTML/JavaScript“ in Blogger oder die HTML-Ansicht deines Editors.',
      'Code einfügen und speichern. Fertig: Das Sudoku des Tages wechselt jeden Tag von selbst.',
    ],
    sssBaslik: 'Häufige Fragen',
    sss: [
      { s: 'Kostet das etwas?', c: 'Nein. Das Widget ist völlig kostenlos; du brauchst weder Konto noch Schlüssel.' },
      { s: 'Ist Werbung drin?', c: 'Nein. Das Widget hat keine Werbung und keine Tracking-Cookies. Darunter steht nur ein Link zu MaviSudoku.' },
      { s: 'Wann wechselt das Sudoku?', c: 'Jede Mitternacht (deutsche Zeit) kommt das neue Sudoku des Tages. Es ist dasselbe wie das Sudoku des Tages auf MaviSudoku: am Wochenanfang leichter, zum Wochenende hin schwerer.' },
      { s: 'Kann ich die Größe ändern?', c: 'Ja. Ändere den Wert max-width im Code; das Widget passt sich der Breite an. Zwischen 320 und 480 Pixeln sieht es am besten aus.' },
    ],
    bagOnce: 'Sudoku des Tages:',
    iframeBaslik: 'Sudoku des Tages · MaviSudoku',
    kutu: {
      baslik: 'Sudoku des Tages',
      cozdun: (s) => `Glückwunsch! Gelöst in ${s}.`,
      sirala: 'Zur Rangliste',
      dahaFazla: 'Mehr Sudoku',
      sil: 'Löschen',
      hucre: (r, c, d) => `Zeile ${r}, Spalte ${c}, ${d}`,
      bos: 'leer',
    },
  },
  fr: {
    baslik: 'Sudoku pour votre site : widget gratuit du sudoku du jour',
    aciklama: 'Ajoutez gratuitement le sudoku du jour à votre site ou blog. Copiez une ligne de code et vos visiteurs résolvent un nouveau sudoku chaque jour sur votre page. Sans publicité ni inscription.',
    kisaAd: 'Sudoku pour votre site',
    h1: 'Sudoku pour votre site',
    ozet: 'Affichez gratuitement le sudoku du jour sur votre site ou votre blog. Vos visiteurs le résolvent sans quitter votre page, et la grille se renouvelle toute seule chaque nuit.',
    onizleme: 'Aperçu',
    onizlemeNot: 'Voici le widget tel qu’il apparaît, et il est déjà jouable. C’est la grille du jour.',
    kodBaslik: 'Code à copier',
    kodMetin: 'Collez ce code à l’endroit de votre site où le widget doit apparaître. Il s’adapte aux colonnes étroites et s’affiche bien sur mobile.',
    kopyala: 'Copier le code',
    kopyalandi: 'Copié',
    adimlarBaslik: 'Comment l’ajouter ?',
    adimlar: [
      'Cliquez sur le bouton « Copier le code ».',
      'Ouvrez sur votre site un emplacement qui accepte le HTML : le bloc « HTML personnalisé » dans WordPress, le gadget « HTML/JavaScript » dans Blogger ou la vue HTML de votre éditeur ailleurs.',
      'Collez le code et enregistrez. C’est tout : le sudoku du jour change tout seul chaque jour.',
    ],
    sssBaslik: 'Questions fréquentes',
    sss: [
      { s: 'Est-ce payant ?', c: 'Non. Le widget est entièrement gratuit ; ni compte ni clé ne sont nécessaires.' },
      { s: 'Y a-t-il de la publicité ?', c: 'Non. Le widget n’a ni publicité ni cookie de suivi. Il comporte seulement, en dessous, un lien vers MaviSudoku.' },
      { s: 'Quand la grille change-t-elle ?', c: 'Chaque minuit (heure de Paris), le nouveau sudoku du jour arrive. C’est la même grille que le sudoku du jour de MaviSudoku : plus facile en début de semaine, plus difficile vers le week-end.' },
      { s: 'Puis-je changer la taille ?', c: 'Oui. Modifiez la valeur max-width dans le code ; le widget s’adapte à la largeur. Entre 320 et 480 pixels, c’est idéal.' },
    ],
    bagOnce: 'Sudoku du jour :',
    iframeBaslik: 'Sudoku du jour · MaviSudoku',
    kutu: {
      baslik: 'Sudoku du jour',
      cozdun: (s) => `Bravo ! Résolu en ${s}.`,
      sirala: 'Rejoindre le classement',
      dahaFazla: 'Plus de sudokus',
      sil: 'Effacer',
      hucre: (r, c, d) => `Ligne ${r}, colonne ${c}, ${d}`,
      bos: 'vide',
    },
  },
};

export const ekleMetni = (dil: Dil): EkleMetni => EKLE[dil];

/** Kutunun adresi: Türkçe /embed, diğer diller /embed/en … */
export const kutuYolu = (dil: Dil) => (dil === 'tr' ? '/embed' : `/embed/${dil}`);

/** Kopyalanacak kod: kutu + altında arama motorlarının da gördüğü düz bağlantı */
export function kutuKodu(dil: Dil, site: string, gunlukYolu: string): string {
  const m = EKLE[dil];
  return [
    `<iframe src="${site}${kutuYolu(dil)}" title="${m.iframeBaslik}" width="100%" height="600" loading="lazy" style="display:block;width:100%;max-width:400px;height:auto;aspect-ratio:2/3;min-height:540px;margin:0 auto;border:0;border-radius:20px"></iframe>`,
    `<p style="max-width:400px;margin:8px auto 0;text-align:center;font:14px/1.4 sans-serif">${m.bagOnce} <a href="${site}${gunlukYolu}">MaviSudoku</a></p>`,
  ].join('\n');
}
