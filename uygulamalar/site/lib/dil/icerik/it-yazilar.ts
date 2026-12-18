/** İtalyanca yazılar: Türkçe taktik ve rehber yazılarının çevirisi (kimlikler Türkçe adreslerdir) */
import type { Yazi } from './tip.ts';

export const IT_YAZILAR: Record<string, Yazi> = {
  'sudoku-nasil-oynanir': {
    baslik: 'Come si gioca a sudoku: le regole e un esempio passo dopo passo',
    seoBaslik: 'Come si gioca a sudoku: regole ed esempio passo passo',
    kisaAd: 'Guida per iniziare',
    seviye: 'kolay',
    ozet: 'Le regole del sudoku, un esempio risolto passo dopo passo, le prime mosse e tre abitudini per non bloccarsi.',
    giris: 'Per giocare a sudoku non serve essere bravi in matematica. Qui i numeri sono solo nove simboli diversi: niente somme né sottrazioni, solo logica.',
    bolumler: [
      { baslik: 'Una sola regola', paragraflar: [
        'In una griglia 9×9, ogni riga, ogni colonna e ogni riquadro 3×3 delimitato dalle linee spesse deve contenere i numeri da 1 a 9 una sola volta. All’inizio alcuni numeri sono già dati; gli altri li inserisci tu.',
        'Un buon sudoku ha una sola soluzione. Tutti i sudoku di MaviSudoku sono controllati per questo, quindi non dovrai mai tirare a indovinare: ogni numero si trova con la logica.',
      ] },
      { baslik: 'La prima mossa: la scansione', paragraflar: [
        'Scegli un numero, per esempio il 5. Guarda i 5 già presenti nella griglia e immagina una linea che attraversa la loro riga e la loro colonna. Poi concentrati su un riquadro: se resta una sola casella vuota non coperta da quelle linee, il 5 va lì.',
        'Si chiama scansione, e la maggior parte dei sudoku facili si risolve solo con questa. Passare in rassegna i numeri da 1 a 9 in ordine è una buona abitudine.',
      ], sekil: 'gizliTekli', sekilAciklama: 'I 5 in blu scuro coprono due righe e due colonne del riquadro in alto a sinistra. Nel riquadro resta un solo posto per il 5.' },
      { baslik: 'Esempio passo dopo passo: risolviamo una casella', paragraflar: [
        'Nella griglia qui sotto, osserva la casella vuota al centro. Guarda prima la sua riga: ci sono 1, 3 e 9. Poi la sua colonna: 2 e 6. Infine il suo riquadro: 4, 5 e 8. Hai escluso otto numeri per questa casella.',
        'Contando da 1 a 9, ne resta uno solo: il 7. Quando in una casella è possibile un solo numero, lo scrivi con sicurezza. Risolvere un sudoku significa ripetere con pazienza queste piccole eliminazioni.',
      ], sekil: 'tekAday', sekilAciklama: 'Nella riga della casella centrale ci sono 1, 3 e 9; nella sua colonna 2 e 6; nel suo riquadro 4, 5 e 8. Resta solo il 7.' },
      { baslik: 'Risolvere un sudoku in quattro passi', numarali: true, liste: [
        'Scegli un numero e scorri la griglia: ha un solo posto possibile in un riquadro?',
        'Guarda le caselle vuote delle righe, colonne e riquadri più pieni ed elimina finché resta un solo numero.',
        'Annota i candidati nelle caselle di cui non sei sicuro.',
        'Dopo ogni nuovo numero, scorri di nuovo la griglia; spesso la soluzione avanza a catena.',
      ] },
      { baslik: 'Per bambini e principianti: prima il 4×4', paragraflar: [
        'Se la griglia 9×9 ti intimidisce, comincia dal [sudoku 4×4](seviye:mini4). La regola è la stessa, ma si usano solo i numeri da 1 a 4 e una partita dura pochi minuti. È il miglior inizio per i bambini della scuola primaria; poi viene il [6×6](seviye:mini6) e infine il [livello facile](seviye:kolay).',
      ], not: 'Su MaviSudoku puoi giocare gratis ai livelli Mini 4×4 e Mini 6×6 e [scaricare schede da stampare](yazdir) in PDF.' },
      { baslik: 'Tre abitudini per non bloccarsi', numarali: true, liste: [
        'Guarda prima le righe, colonne e riquadri più pieni. Pochi buchi, poche possibilità.',
        'Non scrivere numeri di cui non sei sicuro. Se vedi due opzioni per una casella, usa la modalità note (tasto N o pulsante Note).',
        'Dopo ogni nuovo numero, guarda di nuovo la sua riga, la sua colonna e il suo riquadro. Un inserimento ne apre spesso un altro.',
      ] },
      { baslik: 'Cosa imparare dopo?', paragraflar: ['Quando la scansione non basta più, il passo successivo è trovare il [candidato unico](yazi:tek-aday) di una casella. Poi vengono il [singolo nascosto](yazi:gizli-tekli), il puntamento e le coppie. Questo ordine corrisponde esattamente al percorso da Facile a Difficile.'] },
    ],
  },
  'tek-aday': {
    baslik: 'Candidato unico: risolvere guardando una casella',
    kisaAd: 'Candidato unico',
    seviye: 'kolay',
    ozet: 'Leggi insieme la riga, la colonna e il riquadro di una casella; se resta un solo numero possibile, la casella è risolta.',
    giris: 'Con la scansione scegli un numero e cerchi il suo posto. Con il candidato unico fai il contrario: scegli una casella e conti i numeri che non possono andarci.',
    bolumler: [
      { baslik: 'Come si fa?', paragraflar: [
        'Scegli una casella vuota. Raccogli tutti i numeri della sua riga, della sua colonna e del suo riquadro. Se in tutto vedi otto numeri diversi, il nono che manca è quello della casella.',
        'Nell’esempio, la zona blu rappresenta tutte le caselle che la casella centrale «vede». Nella riga ci sono 1, 3 e 9; nella colonna 2 e 6; nel riquadro 4, 5 e 8. Si vedono otto numeri; manca il 7.',
      ], sekil: 'tekAday', sekilAciklama: 'Nella riga della casella centrale ci sono 1, 3 e 9; nella sua colonna 2 e 6; nel suo riquadro 4, 5 e 8. Resta solo il 7.' },
      { baslik: 'Dove cercare?', liste: [
        'Nelle caselle circondate di numeri su tre lati: dove si incrociano una riga piena e una colonna piena.',
        'Accanto alla casella in cui hai appena inserito un numero. Ogni nuovo numero toglie un candidato alle caselle vicine.',
      ], not: 'L’opzione che evidenzia i numeri uguali aiuta a vedere il candidato unico: quando selezioni una casella piena, tutte le copie di quel numero vengono segnate nella griglia.' },
    ],
  },
  'gizli-tekli': {
    baslik: 'Singolo nascosto: il metodo passo dopo passo',
    kisaAd: 'Singolo nascosto',
    seviye: 'orta',
    ozet: 'Anche se una casella ha più candidati, quando un numero ha un solo posto possibile in un riquadro, va lì.',
    giris: 'A volte sembra che in una casella possano andare 3 o 4 numeri diversi. Eppure la sua risposta è certa, perché un numero non ha altro posto nel riquadro.',
    bolumler: [
      { baslik: 'L’idea', paragraflar: ['Ogni riquadro, riga e colonna deve contenere tutti i numeri da 1 a 9. Se un numero può andare in una sola casella di quell’unità, quella è la risposta della casella, anche se ha altri candidati. Per questo si dice «nascosto»: non lo vedi guardando la casella, ma guardando dove può andare il numero.'] },
      { baslik: 'Esempio', paragraflar: ['Dove può andare il 5 nel riquadro in alto a sinistra? I 5 in blu scuro coprono la seconda e la terza riga e la prima e la seconda colonna. Tra le caselle vuote del riquadro, solo quella in alto a destra resta libera; il 5 va lì.'], sekil: 'gizliTekli', sekilAciklama: 'I 5 in blu scuro coprono due righe e due colonne del riquadro in alto a sinistra. Nel riquadro resta un solo posto per il 5.' },
      { baslik: 'Passo dopo passo', numarali: true, liste: [
        'Scegli un numero e un riquadro.',
        'Prolunga sul riquadro le righe e le colonne dello stesso numero che si trovano fuori.',
        'Conta le caselle vuote non coperte. Se ne resta una sola, scrivi il numero.',
        'Fatti la stessa domanda per righe e colonne: «Dove può andare il 7 in questa riga?»',
      ], not: 'Nella maggior parte dei sudoku medi, la mossa decisiva è un singolo nascosto. Quando non trovi un candidato unico, fatti questa domanda numero per numero.' },
    ],
  },
  isaretleme: {
    baslik: 'Puntamento: eliminare candidati da una riga',
    kisaAd: 'Puntamento',
    seviye: 'zor',
    ozet: 'Se in un riquadro un numero può andare solo in una riga (o colonna), lo si può eliminare dal resto di quella riga.',
    giris: 'Al livello difficile aumentano i momenti in cui non puoi inserire un numero direttamente. Entrano allora in gioco le note, e l’obiettivo diventa eliminare candidati invece di scrivere numeri.',
    bolumler: [
      { baslik: 'La regola', paragraflar: ['Se in un riquadro tutti i candidati di un numero sono sulla stessa riga, quel numero deve andare su quella riga all’interno del riquadro. Quindi non può andare nelle caselle di quella riga fuori dal riquadro, e lì puoi cancellare i suoi candidati. Lo stesso vale per le colonne.'] },
      { baslik: 'Esempio', paragraflar: ['Nel riquadro centrale, le righe in alto e in basso sono piene: il 6 può andare solo in una delle tre caselle della riga centrale. Non sappiamo ancora quale, ma il 6 di quella riga si trova per forza in questo riquadro. Cancelliamo quindi il candidato 6 dalle caselle a sinistra e a destra sulla riga: a sinistra resta solo il 2, a destra solo l’8.'], sekil: 'isaretleme', sekilAciklama: 'Nel riquadro centrale, il 6 può andare solo sulla riga centrale. Si cancella quindi il candidato 6 dalle caselle di quella riga fuori dal riquadro.' },
      { baslik: 'Funziona anche al contrario', paragraflar: ['Se in una riga tutti i candidati di un numero sono in uno stesso riquadro, quel numero si cancella dalle altre righe del riquadro. Usare insieme i due sensi sblocca spesso i sudoku difficili.'] },
    ],
  },
  'ciplak-cift': {
    baslik: 'Coppia nuda: due caselle, due numeri',
    kisaAd: 'Coppia nuda',
    seviye: 'zor',
    ozet: 'Se due caselle di una stessa unità hanno gli stessi due candidati, quei numeri si eliminano dal resto dell’unità.',
    giris: 'Se le note sono ben tenute, le coppie saltano all’occhio. Le coppie sono il modo più comune per eliminare più candidati in una volta.',
    bolumler: [
      { baslik: 'Perché funziona?', paragraflar: ['Se in una riga due caselle accettano solo il 2 e il 7, una sarà il 2 e l’altra il 7. Anche senza sapere quale è quale, il 2 e il 7 sono riservati a quelle due caselle. Nessun’altra casella della riga può essere 2 o 7.'], sekil: 'ciplakCift', sekilAciklama: 'Due caselle possono contenere solo un 2 e un 7. Questi due numeri sono riservati a loro; si cancellano dal resto della riga e compaiono il 4 e il 9.' },
      { baslik: 'Cosa è successo nell’esempio?', paragraflar: ['I candidati delle caselle in blu scuro sono {2, 7}. Dopo l’eliminazione, la casella centrale ha solo il 4 e quella a destra solo il 9. Grazie a una sola coppia, due caselle si risolvono in un colpo.'] },
      { baslik: 'Tecniche simili', liste: [
        'Terna nuda: se tre caselle hanno in tutto solo tre candidati diversi (per esempio {1,4}, {1,8}, {4,8}), vale la stessa logica.',
        'Coppia nascosta: se due numeri possono andare solo nelle stesse due caselle di un’unità, si cancellano gli altri candidati da quelle due caselle.',
      ], not: 'Il livello esperto richiede le terne, e il livello maestro schemi come l’X-Wing. È difficile arrivarci senza riconoscere facilmente le coppie.' },
    ],
  },
  'x-wing': {
    baslik: 'X-Wing: la tecnica dei sudoku più difficili',
    kisaAd: 'X-Wing',
    seviye: 'usta',
    ozet: 'Se in due righe un numero può andare solo nelle stesse due colonne, lo si elimina dal resto di quelle colonne.',
    giris: 'L’X-Wing prende il nome dal rettangolo formato dai suoi quattro angoli. Riguarda un solo numero: dimenticare gli altri numeri durante la ricerca lo rende più facile da vedere.',
    bolumler: [
      { baslik: 'Lo schema', paragraflar: [
        'Prendi due righe. In entrambe il 3 può andare solo in due caselle, e queste caselle sono nelle stesse due colonne. Se il 3 della prima riga è nella colonna di sinistra, quello della seconda deve essere in quella di destra, o viceversa. In entrambi i casi, i 3 di quelle due colonne sono riservati a quelle due righe.',
        'Risultato: tutti i candidati 3 di quelle due colonne si cancellano nelle altre righe.',
      ], sekil: 'xWing', sekilAciklama: 'In due righe il 3 può andare solo nelle stesse due colonne (angoli in blu scuro). I 3 di quelle colonne sono riservati a quelle righe; si cancella il 3 dal resto delle colonne.' },
      { baslik: 'Come trovarlo?', numarali: true, liste: [
        'Scegli un numero e guarda solo i suoi candidati.',
        'Cerca le righe in cui quel numero ha esattamente due candidati.',
        'Se due di queste righe hanno i candidati nelle stesse colonne, hai trovato un X-Wing.',
        'Fai la stessa ricerca per colonne; in quel caso eliminerai nelle righe.',
      ] },
      { baslik: 'Un passo in più', paragraflar: ['La stessa idea funziona con tre righe e tre colonne; si chiama Swordfish. I sudoku di livello estremo a volte richiedono catene di questo tipo.'] },
    ],
  },
  'sudoku-ipuclari': {
    baslik: 'Trucchi per il sudoku: 10 consigli per risolvere più in fretta',
    seoBaslik: 'Trucchi sudoku: 10 consigli per risolvere più in fretta',
    kisaAd: 'Trucchi per il sudoku',
    seviye: 'orta',
    ozet: 'Dalla scansione alle note: dieci abitudini che riducono il tempo e gli errori.',
    giris: 'Chi risolve in fretta non è più intelligente; guarda la griglia in un altro ordine. Queste abitudini riducono il tempo e il rischio di scrivere un numero sbagliato.',
    bolumler: [
      { baslik: 'All’inizio', numarali: true, liste: [
        'Comincia dal numero più presente. Se nella griglia ci sono sette 4, il posto dei due mancanti si trova spesso in pochi secondi.',
        'Passa in rassegna i numeri da 1 a 9 in ordine. Guardare a caso fa dimenticare un riquadro o un numero.',
        'Concentrati prima sulle righe, colonne e riquadri più pieni. Se sette caselle su nove sono occupate, restano solo due possibilità.',
      ] },
      { baslik: 'Durante la risoluzione', numarali: true, liste: [
        'Dopo ogni nuovo numero, guarda di nuovo la sua riga, la sua colonna e il suo riquadro. Un inserimento ne apre spesso un altro.',
        'Se vedi due candidati in una casella, non tirare a indovinare: annotali. Su MaviSudoku la modalità note si attiva con il tasto N o il pulsante Note.',
        'Tieni le note aggiornate. Quando inserisci un numero, cancellalo dalle note della sua riga, colonna e riquadro; le note vecchie ingannano.',
        'Tieni d’occhio i segmenti di tre caselle. Se in un riquadro un numero può andare solo in caselle di una stessa riga, puoi eliminarlo dal resto di quella riga. È la tecnica del [puntamento](yazi:isaretleme).',
      ] },
      { baslik: 'Quando ti blocchi', numarali: true, liste: [
        'Cambia punto di vista. Se guardavi le righe, passa alle colonne; se guardavi le caselle, passa ai numeri.',
        'Cerca coppie di candidati. Se due caselle di una stessa riga hanno solo il 3 e il 7, nessun’altra casella della riga può essere 3 o 7.',
        'Fai una breve pausa. Tornando alla griglia qualche minuto dopo, spesso si vede subito il numero che sfuggiva.',
      ] },
      { baslik: 'Velocità o precisione?', paragraflar: [
        'In classifica conta il tempo, ma un numero sbagliato ti costa un errore e ti porta su una strada sbagliata. Non scrivere ciò di cui non sei sicuro è sempre più veloce a lungo andare.',
        'Risolvere ogni giorno il [sudoku del giorno](gunluk) è il modo più semplice per fissare queste abitudini. Il tuo tempo entra nella classifica giornaliera e vedi i tuoi progressi giorno dopo giorno.',
      ] },
    ],
  },
  'cocuklar-icin-sudoku': {
    baslik: 'Sudoku per bambini: come iniziare in base all’età',
    kisaAd: 'Sudoku per bambini',
    seviye: 'mini4',
    ozet: 'Cominciare dal 4×4 e arrivare al 9×9: quale griglia in base all’età, e consigli per genitori e insegnanti.',
    giris: 'Anche se usa i numeri, il sudoku non è un gioco di calcolo: è un gioco di ordine e logica. Per questo anche un bambino che non sa ancora fare le addizioni può cominciare senza difficoltà con una griglia piccola.',
    bolumler: [
      { baslik: 'Quale griglia in base all’età?', paragraflar: ['Ogni bambino ha i suoi tempi; le età qui sotto sono solo un riferimento. L’importante è che il bambino provi presto e spesso il piacere di finire una griglia.'], liste: [
        '5–7 anni: [sudoku 4×4](seviye:mini4). Solo 1, 2, 3 e 4: quattro righe, quattro colonne e quattro riquadri piccoli.',
        '7–9 anni: [sudoku 6×6](seviye:mini6). Sei numeri e riquadri 2×3. Ogni bambino che finisce il 4×4 con facilità è pronto.',
        'Dai 9 anni: [sudoku 9×9 facile](seviye:kolay). Le griglie con caselle grandi e molti numeri di partenza sono ideali per iniziare.',
      ] },
      { baslik: 'Risolvete il primo insieme', paragraflar: [
        'Spiegate la regola in una frase: in ogni riga, ogni colonna e ogni riquadro, ogni numero una sola volta. Poi leggete insieme una riga: quali numeri ci sono e quale manca?',
        'Per i più piccoli funzionano bene colori o adesivi di animali al posto dei numeri. La logica è la stessa; cambiano solo i simboli.',
      ] },
      { baslik: 'Consigli per genitori e insegnanti', liste: [
        'Fate sessioni brevi. Una o due griglie valgono più di dieci fatte controvoglia.',
        'Non punite l’errore. Chiedere «Ci sono due 3 in questa riga?» insegna più che dare la risposta.',
        'La carta vale quanto lo schermo. I [sudoku da stampare](yazdir) servono in classe, in viaggio e nei giorni in cui si vuole limitare lo schermo.',
        'Rendete visibili i progressi. Raccogliere le griglie finite in una cartellina motiva molto.',
      ] },
      { baslik: 'Da dove cominciare?', paragraflar: ['Su MaviSudoku puoi giocare ai livelli Mini 4×4 e Mini 6×6 gratis e senza registrazione. Se preferisci la carta, nella pagina [sudoku da stampare](yazdir) trovi PDF con soluzioni.'], not: 'Se il tuo bambino finisce già il 4×4 in pochi minuti, è ora di passare al 6×6.' },
    ],
  },
};
