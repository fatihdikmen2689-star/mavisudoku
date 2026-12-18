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
  'zor-sudoku-nasil-cozulur': {
    baslik: 'Come risolvere sudoku difficili: il metodo per quando ti blocchi',
    seoBaslik: 'Come risolvere sudoku difficili: metodo e trucchi',
    kisaAd: 'Sudoku difficili',
    seviye: 'zor',
    ozet: 'Bloccato in un sudoku difficile? Il metodo passo dopo passo: note complete, singoli nascosti, puntamento, coppie e X-Wing, senza tirare a indovinare.',
    giris: 'Per capire come risolvere sudoku difficili non serve conoscere cento trucchi: serve un metodo ordinato. Quando la scansione non basta più, contano due cose, note complete e un elenco di tecniche da provare sempre nello stesso ordine. Ecco come procedere quando ti blocchi.',
    bolumler: [
      { baslik: 'Prima di tutto: annota tutti i candidati', paragraflar: [
        'Nei sudoku facili si va avanti a colpo d’occhio. In un sudoku difficile no: arriva sempre il momento in cui nessuna casella si risolve guardandola. È lì che servono le note. Attiva la modalità note (tasto N o pulsante Note) e scrivi in ogni casella vuota tutti i numeri che possono andarci.',
        'Sì, proprio tutti, anche quando sono quattro o cinque. Le tecniche avanzate funzionano solo se le note sono complete: basta un candidato dimenticato per vedere una coppia che non esiste o per perderne una vera. Conviene procedere riquadro per riquadro e, per ogni casella, controllare riga, colonna e riquadro prima di scrivere.',
      ] },
      { baslik: 'Aggiorna le note dopo ogni numero', paragraflar: [
        'Ogni volta che inserisci un numero, quel numero non è più un candidato per nessuna casella della sua riga, della sua colonna e del suo riquadro. Cancellalo subito, prima di passare ad altro. Le note vecchie sono la causa più comune dei blocchi: mostrano possibilità che non esistono più e nascondono le mosse giuste.',
        'Spesso, dopo aver ripulito le note, una casella resta con un solo candidato. Per questo l’aggiornamento non è tempo perso: è già metà della soluzione.',
      ] },
      { baslik: 'Trucchi per sudoku difficili: le tecniche nell’ordine giusto', paragraflar: [
        'Quando sei bloccato, non cercare subito lo schema più complicato. Prova le tecniche dalla più semplice alla più avanzata e, ogni volta che trovi qualcosa, ricomincia dall’inizio:',
      ], numarali: true, liste: [
        '**Candidato unico.** Cerca le caselle in cui è rimasto un solo numero possibile: con le note aggiornate saltano all’occhio. Se serve, ripassa il [candidato unico](yazi:tek-aday).',
        '**Singolo nascosto.** Per ogni numero da 1 a 9 chiediti dove può andare in ogni riquadro, riga e colonna. Se il posto è uno solo, la casella è risolta anche se ha altri candidati: è il [singolo nascosto](yazi:gizli-tekli).',
        '**Puntamento.** Se in un riquadro un numero può andare solo su una riga o su una colonna, cancellalo dal resto di quella riga o colonna. Trovi un esempio nella guida al [puntamento](yazi:isaretleme).',
        '**Coppie nude e nascoste.** Due caselle di un’unità con gli stessi due candidati si riservano quei numeri; e se due numeri possono andare solo in due caselle, gli altri candidati di quelle caselle si cancellano. Leggi la guida alla [coppia nuda](yazi:ciplak-cift).',
        '**X-Wing.** Ai livelli più alti, se in due righe un numero può andare solo nelle stesse due colonne, lo elimini dal resto di quelle colonne. Tutti i dettagli nella guida all’[X-Wing](yazi:x-wing).',
      ] },
      { baslik: 'Un esempio: la coppia che sblocca la riga', paragraflar: [
        'Le coppie sono la mossa che più spesso sblocca un sudoku difficile. Nell’esempio, due caselle della stessa riga possono contenere solo il 2 e il 7. Non sappiamo ancora quale sia quale, ma sappiamo che nessun’altra casella della riga può essere 2 o 7. Cancellando quei candidati, le altre due caselle restano con un solo numero ciascuna.',
      ], sekil: 'ciplakCift', sekilAciklama: 'Due caselle possono contenere solo un 2 e un 7. Questi due numeri sono riservati a loro; si cancellano dal resto della riga e compaiono il 4 e il 9.' },
      { baslik: 'Bisogna tirare a indovinare?', paragraflar: [
        'No. Tutti i sudoku di MaviSudoku hanno una sola soluzione e si risolvono con la logica, anche ai livelli più alti. Se ti sembra di dover scegliere a caso tra due numeri, c’è una deduzione che non hai ancora visto, oppure le note non sono aggiornate.',
        'Tirare a indovinare ha anche un costo pratico: se sbagli, gli errori si accumulano e capire dove è cominciato il problema diventa difficile. Quando proprio non vedi la mossa, usa l’aiuto: non ti dà un numero a caso, ma ti dice prima dove guardare e poi quale tecnica risolve quella casella. Così impari lo schema e la volta dopo lo trovi da solo. Ricorda solo che ogni aiuto costa un po’ di punti.',
      ] },
      { baslik: 'Gli errori più comuni nei sudoku difficili', liste: [
        '**Note incomplete.** Saltare un candidato «perché sembra improbabile» rende inutili coppie e puntamenti.',
        '**Note vecchie.** Dimenticare di cancellare un numero appena inserito dalle caselle della sua riga, colonna o riquadro.',
        '**Guardare una sola unità.** Controllare riga e colonna ma non il riquadro, o viceversa. Ogni casella appartiene a tre unità: verificale sempre tutte e tre.',
        '**Cercare solo nelle caselle.** Molte mosse si vedono solo partendo da un numero: «Dove può andare il 6 in questa colonna?»',
        '**Avere fretta.** Un numero scritto senza certezza costa molto più tempo di un controllo in più.',
      ] },
      { baslik: 'Un piano di allenamento: dal medio al maestro', paragraflar: [
        'La difficoltà si affronta un gradino alla volta. Comincia dal [sudoku medio](seviye:orta) e risolvilo usando sempre le note, anche quando non sarebbero indispensabili: è il modo migliore per prendere l’abitudine di scriverle e tenerle aggiornate.',
        'Quando il medio ti riesce senza errori, passa al [sudoku difficile](seviye:zor), dove puntamento e coppie diventano necessari. Poi prova il [livello esperto](seviye:uzman), con coppie e terne nascoste, e infine il [livello maestro](seviye:usta), dove entra in gioco l’X-Wing.',
        'Un sudoku al giorno basta per migliorare: il [sudoku del giorno](gunluk) è uguale per tutti e ti permette di confrontare il tuo tempo in classifica. Se preferisci la carta, puoi [scaricare sudoku da stampare](yazdir) e scrivere le note a matita.',
      ] },
    ],
  },
  'sudoku-faydalari': {
    baslik: 'Benefici del sudoku: fa davvero bene al cervello?',
    seoBaslik: 'Benefici del sudoku: fa bene al cervello?',
    kisaAd: 'Benefici del sudoku',
    seviye: 'kolay',
    ozet: 'Il sudoku fa bene al cervello? Cosa dice davvero lo studio PROTECT del 2019, quali capacità allena e come giocare per trarne il massimo.',
    giris: 'I benefici del sudoku sono un argomento di cui si parla molto, spesso con più entusiasmo che precisione. Vediamo cosa dice davvero la ricerca, quali capacità mette in gioco una griglia e come giocare per trarne il massimo.',
    bolumler: [
      { baslik: 'Il sudoku fa bene al cervello? Lo studio PROTECT', paragraflar: [
        'Lo studio più citato sull’argomento è stato pubblicato nel 2019 sull’International Journal of Geriatric Psychiatry da ricercatori dell’Università di Exeter e del King’s College London. Fa parte del progetto PROTECT e ha coinvolto 19.078 persone tra i 50 e i 93 anni.',
        'Ai partecipanti è stato chiesto con quale frequenza risolvessero rompicapo numerici come il sudoku, e le risposte sono state confrontate con una serie di test cognitivi. Il risultato: chi si dedicava più spesso ai rompicapo numerici otteneva risultati migliori nei test di attenzione, ragionamento e memoria.',
      ] },
      { baslik: 'Attenzione: un legame, non una causa', paragraflar: [
        'Questo dato va letto con cura. Lo studio mostra un’associazione: le persone che fanno spesso sudoku tendono ad avere risultati migliori. Non dimostra che sia il sudoku a migliorare le capacità mentali. Potrebbe anche valere il contrario, cioè che chi ha già una mente allenata scelga più volentieri questo tipo di giochi.',
        'Gli stessi ricercatori non affermano che i rompicapo prevengano la demenza. Diffida quindi di chi promette che qualche griglia al giorno «protegge il cervello»: non ci sono prove che sia così. Quello che si può dire con onestà è più semplice: il sudoku tiene impegnata la mente, e lo fa in modo piacevole.',
      ] },
      { baslik: 'Quali capacità allena il sudoku', paragraflar: [
        'Anche senza promesse mediche, risolvere un sudoku mette in moto diverse capacità:',
      ], liste: [
        '**Memoria di lavoro:** tieni a mente i numeri che mancano in una riga mentre controlli la colonna e il riquadro.',
        '**Attenzione selettiva:** ti concentri su un solo numero, o su una sola unità, ignorando il resto della griglia.',
        '**Ragionamento logico:** ogni numero si ricava per deduzione, eliminando le possibilità una dopo l’altra.',
        '**Pazienza:** nei livelli più alti un solo passo può richiedere minuti di osservazione.',
        '**Tolleranza all’errore:** sbagliare, capire dove e ripartire fa parte del gioco, e insegna a non scoraggiarsi.',
      ] },
      { baslik: 'Benefici del sudoku per bambini, adulti e anziani', paragraflar: [
        'Uno dei vantaggi del sudoku è che si adatta a ogni età: cambiano la dimensione della griglia o il livello, ma la regola resta la stessa. Non servono materiali particolari né un compagno di gioco: bastano una griglia e qualche minuto di calma.',
      ], liste: [
        '**Bambini:** il sudoku allena ordine e logica senza bisogno di fare calcoli. Si comincia con il [sudoku 4×4](seviye:mini4) e il [6×6](seviye:mini6); nella guida al [sudoku per bambini](cocuk) trovi quale griglia scegliere in base all’età.',
        '**Adulti:** una griglia facile o media è una breve pausa di concentrazione, lontano da notifiche e messaggi. Cinque o dieci minuti bastano per staccare la testa dal lavoro.',
        '**Anziani:** è un esercizio che si può fare ogni giorno, anche da soli, e la cui difficoltà si regola facilmente. Chi preferisce la carta può [scaricare sudoku da stampare](yazdir), anche con griglie a caratteri grandi.',
      ] },
      { baslik: 'Come trarre il massimo dal sudoku', paragraflar: [
        'Se giochi a sudoku per tenere la mente attiva, conta più la costanza dell’intensità. Queste quattro abitudini ti aiutano a farne un appuntamento piacevole invece che un compito:',
      ], numarali: true, liste: [
        '**Poco ma ogni giorno.** Qualche minuto al giorno vale più di una lunga sessione una volta al mese. Il [sudoku del giorno](gunluk) è un ottimo appuntamento fisso.',
        '**Aumenta la difficoltà gradualmente.** Quando un livello ti riesce senza errori, passa al successivo. Una griglia troppo facile annoia, una troppo difficile scoraggia.',
        '**Non tirare a indovinare.** Il valore del sudoku sta nel ragionamento. Se ti blocchi, usa le note o l’aiuto, che ti spiega quale tecnica usare.',
        '**Varia.** Alterna schermo e carta, prova livelli diversi e ogni tanto impara una tecnica nuova, come il [singolo nascosto](yazi:gizli-tekli).',
      ] },
      { baslik: 'Da dove cominciare', paragraflar: [
        'Se non hai mai giocato, leggi prima [come si gioca a sudoku](yazi:sudoku-nasil-oynanir): la regola si impara in un minuto. Poi prova un [sudoku facile](seviye:kolay) e sali di livello con calma. Su MaviSudoku si gioca gratis e senza registrazione, dal telefono o dal computer.',
        'Il bello del sudoku è che i progressi si vedono: i tempi si accorciano, le tecniche diventano automatiche e griglie che prima sembravano impossibili si risolvono con calma.',
      ], not: 'Il sudoku è un gioco per la mente, divertente e stimolante, ma non è una terapia e non sostituisce un parere medico. Se hai dubbi sulla tua memoria o sulla tua attenzione, o su quelle di una persona cara, parlane con il tuo medico.' },
    ],
  },
  'sudoku-tarihi': {
    baslik: 'Storia del sudoku: chi l’ha inventato e cosa significa il nome',
    seoBaslik: 'Storia del sudoku: chi ha inventato il sudoku',
    kisaAd: 'Storia del sudoku',
    seviye: 'kolay',
    ozet: 'Cosa significa sudoku e chi l’ha inventato? Da Eulero al primo campionato mondiale di Lucca nel 2006: la storia del rompicapo numerico più famoso.',
    giris: 'La storia del sudoku è più lunga e più internazionale di quanto il suo nome giapponese lasci pensare. Le radici risalgono a un matematico del Settecento, la forma moderna nasce negli Stati Uniti e il successo mondiale parte da Londra. E il primo campionato mondiale si è giocato proprio in Italia.',
    bolumler: [
      { baslik: 'Cosa significa sudoku?', paragraflar: [
        'Sudoku è un nome giapponese. Viene dalla frase «Sūji wa dokushin ni kagiru», che significa più o meno «i numeri devono essere unici»: ogni cifra può comparire una sola volta in ogni riga, colonna e riquadro. Il titolo era lungo e con il tempo è stato abbreviato in Sudoku.',
        'Su un punto, però, il nome trae in inganno: il gioco non è nato in Giappone. Il Giappone gli ha dato il nome e lo ha reso popolare, ma la storia comincia molto prima e molto lontano.',
      ] },
      { baslik: 'Le origini: Eulero e i quadrati latini', paragraflar: [
        'Nel XVIII secolo il matematico Leonhard Euler, in Italia noto come Eulero, studiò i cosiddetti «quadrati latini»: griglie in cui ogni simbolo compare una sola volta in ogni riga e in ogni colonna. È esattamente la base del sudoku, che aggiunge una regola in più: anche ogni riquadro 3×3 deve contenere tutti i numeri.',
        'Eulero non pensava a un passatempo, ma a un problema matematico. Alla fine dell’Ottocento, invece, alcuni giornali francesi pubblicarono giochi numerici basati sui quadrati magici che somigliavano al sudoku. Non erano ancora il sudoku di oggi, ma l’idea di riempire una griglia di numeri seguendo regole precise era già arrivata sulla carta stampata.',
      ] },
      { baslik: 'Chi ha inventato il sudoku? Howard Garns e il «Number Place»', paragraflar: [
        'Il sudoku moderno compare nel 1979 negli Stati Uniti, sulla rivista Dell Pencil Puzzles and Word Games, con il nome «Number Place». Come suo ideatore si indica di solito Howard Garns, un architetto in pensione.',
        'Garns morì nel 1989, senza poter vedere il successo mondiale del suo gioco. Per anni il «Number Place» rimase uno dei tanti rompicapo delle riviste americane.',
      ] },
      { baslik: 'Il nome giapponese: Nikoli e Maki Kaji', paragraflar: [
        'Nel 1984 l’editore giapponese Nikoli pubblicò il gioco in Giappone con il titolo «Sūji wa dokushin ni kagiru», da cui nacque il nome Sudoku. Il fondatore di Nikoli, Maki Kaji, è ricordato come «il padre del sudoku»; è morto nel 2021.',
        'Nikoli non si limitò a dare un nome al gioco: rese comuni alcune regole che oggi diamo per scontate.',
      ], liste: [
        'Ogni sudoku deve avere una sola soluzione.',
        'I numeri dati all’inizio sono disposti in modo simmetrico nella griglia.',
      ], not: 'Anche tutti i sudoku di MaviSudoku hanno una sola soluzione: per questo si risolvono con la logica, senza tirare a indovinare.' },
      { baslik: 'Il boom mondiale: Wayne Gould e The Times', paragraflar: [
        'La svolta arriva grazie a Wayne Gould, un giudice neozelandese in pensione che viveva a Hong Kong. Nel 1997, a Tokyo, si imbatté nel sudoku e decise di scrivere un programma per generare nuove griglie.',
        'Il 12 novembre 2004 il quotidiano londinese The Times cominciò a pubblicare sudoku. In poco tempo altri giornali seguirono l’esempio e nel 2005 il gioco esplose in tutto il mondo, diventando uno dei rompicapo più conosciuti.',
      ] },
      { baslik: 'Il primo campionato mondiale di sudoku si giocò a Lucca', paragraflar: [
        'Il successo fu così rapido che già nel marzo 2006 si disputò il primo Campionato mondiale di sudoku. La sede fu Lucca, in Toscana: è qui, in Italia, che il sudoku è diventato per la prima volta una gara internazionale.',
        'A vincere fu la ceca Jana Tylová. Per chi ama il sudoku in Italia è un dettaglio da ricordare: il primo titolo mondiale di questo gioco è stato assegnato a Lucca.',
      ] },
      { baslik: 'Il sudoku in numeri, e oggi', paragraflar: [
        'Dietro una griglia così semplice c’è una matematica sorprendente. Nel 2005 Felgenhauer e Jarvis calcolarono che le griglie di sudoku 9×9 valide sono 6.670.903.752.021.072.936.960: più di seimila miliardi di miliardi.',
        'Un’altra domanda ha impegnato a lungo i matematici: quanti numeri servono, come minimo, perché un sudoku abbia una sola soluzione? La risposta è 17. Lo hanno dimostrato nel 2012 Gary McGuire e il suo gruppo, con una ricerca al computer.',
        'Oggi il sudoku è uno dei rompicapo più risolti al mondo, su carta, sul telefono e sul computer. Su MaviSudoku puoi giocare il [sudoku del giorno](gunluk), scegliere tra otto livelli, dal [sudoku 4×4](seviye:mini4) al [sudoku estremo](seviye:ekstrem), oppure [scaricare sudoku da stampare](yazdir). Se non conosci ancora le regole, parti da [come si gioca a sudoku](yazi:sudoku-nasil-oynanir); per i più piccoli c’è la guida al [sudoku per bambini](cocuk).',
      ] },
    ],
  },
};
