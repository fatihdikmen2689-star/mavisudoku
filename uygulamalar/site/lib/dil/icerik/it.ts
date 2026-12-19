/** İtalyanca içerik paketi (İtalya) */
import type { Icerik } from './tip.ts';
import { IT_YAZILAR } from './it-yazilar.ts';
import { IT_YASAL } from './it-yasal.ts';

export const IT_ICERIK: Icerik = {
  site: {
    baslik: 'Sudoku online gratis: gioca a sudoku · MaviSudoku',
    aciklama: 'Gioca a sudoku online gratis: un sudoku del giorno nuovo ogni giorno, 8 livelli da facile a estremo, aiuti spiegati e note. Senza registrazione, su telefono o computer.',
    anahtar: ['sudoku', 'sudoku online', 'sudoku gratis', 'sudoku online gratis', 'giocare a sudoku', 'gioco sudoku', 'sudoku facile', 'sudoku medio', 'sudoku difficile', 'sudoku esperto', 'sudoku difficilissimo', 'sudoku del giorno', 'sudoku da stampare', 'sudoku pdf', 'sudoku per bambini', 'sudoku 4x4', 'sudoku 6x6', 'regole del sudoku', 'come si gioca a sudoku', 'come risolvere un sudoku', 'tecniche sudoku', 'trucchi sudoku'],
    sonGuncelleme: '18 dicembre 2026',
  },

  ana: {
    baslik: 'Sudoku online gratis: gioca a sudoku · MaviSudoku',
    aciklama: 'Gioca a sudoku online gratis: 8 livelli da facile a estremo, un nuovo sudoku del giorno, aiuti spiegati e note. Senza registrazione e senza download.',
    h1: 'Sudoku online gratis',
    alt: 'Gioca a sudoku senza registrarti: da facile a estremo, con un nuovo sudoku ogni giorno.',
    gunlukEtiket: 'Sudoku del giorno',
    gunlukOyna: 'Gioca il sudoku di oggi',
    bento: {
      etiket: 'Altri sudoku', herkesAyni: 'lo stesso sudoku per tutti', yeniOnce: 'Nuovo tra ', yeniSonra: '', hemenCoz: 'Risolvi ora',
      cocukUst: '4×4 e 6×6', cocukBas: 'Sudoku per bambini', cocukM: 'Griglie piccole per imparare giocando, senza pubblicità.', cocukDugme: 'Inizia',
      zorUst: 'Per esperti', zorBas: 'Sudoku difficile', zorM: 'Esperto, Maestro ed Estremo: griglie che richiedono tecniche avanzate.', zorBag: 'Prova ›',
      siraUst: 'Classifica',
      ogrenUst: 'Impara', ogrenBas: 'Tecniche del sudoku', ornekBas: 'Candidato unico', ornekM: 'Se a un riquadro manca un solo numero, quella casella è risolta.', tumYontemler: 'Tutte le tecniche ›',
      yazdirUst: 'Stampa', yazdirBas: 'Sudoku in PDF', yazdirM: 'Con soluzioni, pronti da stampare. Per bambini, 4×4 e 6×6.', yazdirDugme: 'Crea un PDF',
    },
    nasilUst: 'Per chi inizia',
    nasilBaslik: 'Come si gioca a sudoku',
    nasilMetin: 'C’è una sola regola: nella griglia 9×9 ogni riga, ogni colonna e ogni riquadro 3×3 contiene i numeri da 1 a 9 una sola volta. Niente calcoli e niente tentativi, solo logica.',
    kurallar: [
      { b: 'Ogni riga', m: 'I numeri da 1 a 9 compaiono una volta in ogni riga orizzontale.' },
      { b: 'Ogni colonna', m: 'Nessun numero può ripetersi in una colonna verticale.' },
      { b: 'Ogni riquadro 3×3', m: 'Ognuno dei nove riquadri dal bordo spesso contiene da 1 a 9 una volta.' },
    ],
    kurallarBag: 'Regole del sudoku',
    ornekBag: 'Un esempio risolto passo dopo passo',
    siraBaslik: 'I migliori di oggi',
    siraMetin: 'I giocatori che hanno risolto il sudoku di oggi con più punti. Il punteggio dipende dal livello, dal tempo e da quanti errori e aiuti hai usato.',
    senDe: 'Risolvilo anche tu',
    nedirBaslik: 'Che cos’è il sudoku?',
    nedir: [
      'Il sudoku è un rompicapo logico in cui si inseriscono numeri in una griglia 9×9 seguendo una regola semplice. Il nome è giapponese e significa più o meno «ogni numero, una sola volta».',
      'Ogni sudoku di MaviSudoku è generato dal nostro motore, ha una sola soluzione e si risolve senza tirare a indovinare. Mentre giochi puoi scrivere i candidati, chiedere un aiuto che spiega quale tecnica usare e, se preferisci la carta, [scaricare sudoku da stampare](yazdir). Per i più piccoli ci sono il [sudoku 4×4](seviye:mini4) e il [sudoku 6×6](seviye:mini6).',
    ],
    yazilar: [
      { hedef: 'yazi:sudoku-nasil-oynanir', b: 'Come si gioca a sudoku', m: 'Le regole e un esempio passo dopo passo' },
      { hedef: 'ogren', b: 'Tecniche del sudoku', m: 'Candidato unico, singolo nascosto, X-Wing' },
      { hedef: 'yazi:sudoku-ipuclari', b: 'Trucchi per il sudoku', m: '10 consigli per risolvere più in fretta' },
      { hedef: 'cocuk', b: 'Sudoku per bambini', m: 'Quale griglia scegliere in base all’età' },
    ],
    tumYazilar: 'Tutte le tecniche',
    sss: [
      { s: 'Che cos’è il sudoku?', c: 'Il sudoku è un rompicapo logico: si inseriscono i numeri da 1 a 9 in una griglia 9×9 in modo che ogni riga, ogni colonna e ogni riquadro 3×3 contenga ogni numero una sola volta. Non servono calcoli; i numeri sono solo simboli. Il nome è giapponese.' },
      { s: 'MaviSudoku è gratis?', c: 'Sì. Tutti i sudoku, tutti gli otto livelli, il sudoku del giorno e i PDF da stampare sono gratuiti. Puoi giocare senza account; i progressi e i migliori tempi restano salvati su questo dispositivo.' },
      { s: 'Come si gioca a sudoku?', c: 'Nella griglia 9×9, ogni riga, ogni colonna e ogni riquadro 3×3 deve contenere i numeri da 1 a 9 una sola volta. Partendo dai numeri già dati, si riempiono le caselle vuote con la logica; non serve mai tirare a indovinare.' },
      { s: 'Come si risolve un sudoku?', c: 'Prima si cerca, in righe, colonne e riquadri, l’unico posto possibile per un numero. Quando non basta, si annotano i candidati di ogni casella e si eliminano. I sudoku più difficili usano tecniche come il puntamento, la coppia nuda e l’X-Wing; nessuna richiede di tirare a indovinare.' },
      { s: 'Quali livelli ci sono?', c: 'Per bambini e principianti ci sono Mini 4×4 e Mini 6×6, poi Facile, Medio, Difficile, Esperto, Maestro ed Estremo: otto livelli in tutto. Ogni sudoku ha una sola soluzione.' },
      { s: 'Che cos’è il sudoku del giorno?', c: 'Ogni giorno tutti risolvono lo stesso sudoku. Cambia a mezzanotte (ora italiana): è più facile a inizio settimana e più difficile nel fine settimana. Più giorni di fila lo risolvi, più lunga diventa la tua serie.' },
      { s: 'Posso giocare a sudoku sul telefono?', c: 'Sì. MaviSudoku funziona nel browser di telefono, tablet e computer, senza app da scaricare. Inserisci i numeri con il tastierino sotto la griglia o, sul computer, con la tastiera. Se lasci un sudoku a metà, riprende da dove l’avevi lasciato.' },
      { s: 'Il sudoku fa bene al cervello?', c: 'Il sudoku chiede concentrazione, ragionamento passo dopo passo e pazienza, per questo molte persone ne risolvono uno al giorno come esercizio mentale. Resta comunque un gioco e non sostituisce alcun consiglio o trattamento medico.' },
      { s: 'Posso stampare i sudoku?', c: 'Sì. Puoi scaricare gratis PDF di sudoku 9×9 nei livelli facile, medio, difficile, esperto e maestro, e per bambini sudoku 4×4, 6×6 e 9×9 a caratteri grandi, tutti con le soluzioni.' },
      { s: 'Devo registrarmi?', c: 'No. Puoi giocare a tutti i livelli senza account. Per comparire in classifica ricevi un nickname casuale; non ti chiediamo né nome né e-mail.' },
    ],
    sonBaslik: 'Un altro sudoku?',
    sonDugme: 'Sudoku del giorno',
    sonBag: 'Gioca un sudoku medio',
  },

  seviye: {
    mini4: {
      baslik: 'Sudoku 4x4 per bambini: mini sudoku online gratis',
      aciklama: 'Sudoku 4x4 per bambini e per chi gioca la prima volta: solo i numeri da 1 a 4 e partite di pochi minuti. Gratis, senza registrazione e senza pubblicità.',
      h1: 'Sudoku 4×4 (mini sudoku per bambini)',
      paragraflar: [
        'Il sudoku 4×4 è il miglior inizio per i bambini che provano il sudoku per la prima volta. La griglia usa solo i numeri 1, 2, 3 e 4; ogni riga, ogni colonna e ogni riquadro 2×2 li contiene una volta. Una partita dura di solito pochi minuti.',
        'I bambini della scuola dell’infanzia e della prima elementare imparano la regola già con la prima griglia. Quando il 4×4 diventa facile, possono passare al [sudoku 6×6](seviye:mini6). Nei livelli mini non c’è fretta: il bambino può pensare con i suoi tempi.',
      ],
      baglantilar: [['Sudoku per bambini', 'cocuk', 'Guida per età'], ['Come si gioca a sudoku', 'yazi:sudoku-nasil-oynanir', 'Passo dopo passo'], ['Sudoku 4×4 da stampare', 'yazdir', 'Con soluzioni']],
      ek: [
        { baslik: 'Per chi è il sudoku 4×4?', paragraflar: ['È ideale per bambini dai 5 ai 7 anni. Poiché la griglia è piccola, il bambino vede tutto il gioco in una volta e capisce subito la regola.', 'È anche il modo più rapido per spiegare il sudoku a un adulto che non ci ha mai giocato.'] },
        { baslik: 'Il sudoku 4×4 passo dopo passo con il tuo bambino', numarali: true, liste: ['Dite insieme la regola: in ogni riga, ogni colonna e ogni riquadro piccolo, 1, 2, 3 e 4 compaiono una sola volta.', 'Cercate una riga che ha già tre numeri. Contate quale manca e scrivetelo.', 'Fate lo stesso con colonne e riquadri. Molti sudoku 4×4 si finiscono solo così.', 'Se vi bloccate, scegliete un numero e chiedete: «Questo numero c’è già in questa riga?»'] },
        { baslik: 'Domande frequenti sul sudoku 4×4', liste: ['Per quale età è? Di solito dai 5 ai 7 anni, ma può provarlo qualsiasi bambino che riconosce i numeri.', 'E se sbaglia? Nei livelli mini ci sono 5 errori e 5 aiuti, così i bambini provano e imparano senza pressione.', 'E dopo? Quando il bambino risolve il 4×4 con facilità, passate al sudoku 6×6.'] },
      ],
    },
    mini6: {
      baslik: 'Sudoku 6x6 per bambini: gioca online gratis',
      aciklama: 'Sudoku 6x6 con i numeri da 1 a 6 e riquadri 2×3: il passo successivo al 4×4 per i bambini. Gioca online gratis, senza registrazione e senza pubblicità.',
      h1: 'Sudoku 6×6 per bambini',
      paragraflar: [
        'Il sudoku 6×6 usa i numeri da 1 a 6 e i suoi riquadri sono 2×3. È il passo successivo per i bambini che risolvono già il 4×4 senza difficoltà, ideale per la seconda e la terza elementare.',
        'Le regole sono le stesse del sudoku 9×9, perciò è il modo più facile per imparare a scorrere righe e colonne prima di passare al [sudoku facile](seviye:kolay).',
      ],
      baglantilar: [['Sudoku per bambini', 'cocuk', 'Guida per età'], ['Candidato unico', 'yazi:tek-aday', 'Passo dopo passo'], ['Sudoku 6×6 da stampare', 'yazdir', 'Con soluzioni']],
      ek: [
        { baslik: 'Per chi è il sudoku 6×6?', paragraflar: ['Per bambini di circa 7–9 anni che padroneggiano già il 4×4. Ogni riquadro ha due righe e tre colonne; questa piccola differenza li aiuta a pensare separatamente a righe, colonne e riquadri.'] },
        { baslik: 'Come si risolve un sudoku 6×6', numarali: true, liste: ['Cerca righe, colonne o riquadri con cinque numeri e scrivi quello che manca.', 'Scegli un numero, per esempio l’1, e guarda dove si trova già. Se in un riquadro resta un solo posto possibile per l’1, mettilo lì.', 'Ripeti con ogni numero dal 2 al 6.', 'Dopo ogni nuovo numero, guarda di nuovo la sua riga, la sua colonna e il suo riquadro: un’altra casella potrebbe essere diventata facile.'] },
      ],
    },
    kolay: {
      baslik: 'Sudoku facile online gratis per principianti',
      aciklama: 'Sudoku facili per principianti: nuove griglie ogni giorno, aiuti spiegati e note. Gioca online gratis, senza registrazione.',
      h1: 'Sudoku facile',
      paragraflar: [
        'I sudoku facili sono pensati per i principianti: partono con molti numeri e ogni passo si trova scorrendo righe e colonne o con il candidato unico. Si risolvono senza note in pochi minuti.',
        'Se stai imparando, leggi prima [come si gioca a sudoku](yazi:sudoku-nasil-oynanir). Quando il facile ti viene naturale, passa al [sudoku medio](seviye:orta), dove entrano in gioco i singoli nascosti.',
      ],
      baglantilar: [['Come si gioca a sudoku', 'yazi:sudoku-nasil-oynanir', 'Passo dopo passo'], ['Candidato unico', 'yazi:tek-aday', 'Passo dopo passo'], ['Sudoku facili da stampare', 'yazdir', 'Con soluzioni']],
      ek: [
        { baslik: 'Per chi è il sudoku facile?', paragraflar: ['Per chi prova per la prima volta una griglia 9×9, per chi torna al sudoku dopo tanto tempo e per chi cerca una breve pausa. Anche i bambini che risolvono già il mini 4×4 e 6×6 possono passare al facile.', 'A questo livello non serve mai tirare a indovinare. Ogni sudoku ha una sola soluzione e ogni numero si trova con la logica.'] },
        { baslik: 'Come si risolve un sudoku facile passo dopo passo', numarali: true, liste: ['Comincia dalla riga, colonna o riquadro più pieno: con poche caselle vuote, la risposta salta fuori prima.', 'Scegli un numero, per esempio l’1, e scorri la griglia. Guarda in quali righe e colonne c’è già; se in un riquadro resta una sola casella possibile, mettilo lì.', 'Ripeti la scansione con ogni numero dal 2 al 9. La maggior parte dei sudoku facili si finisce solo così.', 'Se ti blocchi, concentrati su una casella vuota: quali numeri ci sono nella sua riga, colonna e riquadro? Se ne resta uno solo, è la risposta.', 'Ogni nuovo numero apre la strada ad altri: guarda di nuovo la sua riga, la sua colonna e il suo riquadro.'] },
        { baslik: 'Tempo, errori e punti', paragraflar: ['Su MaviSudoku il tempo obiettivo per un sudoku facile è di 6 minuti. Se finisci prima, guadagni più punti; ma non serve correre, perché ogni errore e ogni aiuto costano un po’. Nel facile hai 3 errori e 3 aiuti.', 'Quando finisci i sudoku facili in meno di 6 minuti e senza errori, è il momento di passare al medio.'] },
      ],
    },
    orta: {
      baslik: 'Sudoku medio online gratis',
      aciklama: 'Sudoku di difficoltà media: ti serviranno i singoli nascosti e qualche nota. Gioca online gratis e confronta il tuo tempo in classifica.',
      h1: 'Sudoku medio',
      paragraflar: [
        'I sudoku medi danno meno numeri all’inizio e guardare una sola casella non basta più: il passo chiave è spesso un singolo nascosto, un numero che può andare in un solo posto di un riquadro, una riga o una colonna.',
        'Usa le note per segnare i candidati quando sei indeciso tra due numeri. Se questo livello ti sembra facile, prova il [sudoku difficile](seviye:zor).',
      ],
      baglantilar: [['Singolo nascosto', 'yazi:gizli-tekli', 'Passo dopo passo'], ['Trucchi per il sudoku', 'yazi:sudoku-ipuclari', '10 consigli'], ['Sudoku medi da stampare', 'yazdir', 'Con soluzioni']],
      ek: [
        { baslik: 'Come avanzare in un sudoku medio', numarali: true, liste: ['Passa i numeri da 1 a 9 riquadro per riquadro: dove può andare ciascuno?', 'Quando un numero ha un solo posto possibile in un riquadro, una riga o una colonna, scrivilo anche se quella casella ha altri candidati.', 'Annota i candidati delle caselle con due o tre opzioni e aggiornali dopo ogni nuovo numero.'] },
      ],
    },
    zor: {
      baslik: 'Sudoku difficile online gratis',
      aciklama: 'Sudoku difficili che richiedono puntamento e coppie nude. Gioca online gratis ed entra nella classifica dei più veloci.',
      h1: 'Sudoku difficile',
      paragraflar: [
        'Un sudoku difficile non si risolve solo inserendo numeri: a volte bisogna eliminare candidati. Le due tecniche più utili a questo livello sono il puntamento e la coppia nuda.',
        'Tieni le note aggiornate; un solo candidato dimenticato può portarti fuori strada. Se ti blocchi, l’aiuto ti mostra prima dove guardare e poi perché.',
      ],
      baglantilar: [['Puntamento', 'yazi:isaretleme', 'Passo dopo passo'], ['Coppia nuda', 'yazi:ciplak-cift', 'Passo dopo passo'], ['Sudoku difficili da stampare', 'yazdir', 'Con soluzioni']],
      ek: [
        { baslik: 'Quando passare al difficile?', paragraflar: ['Quando risolvi i sudoku medi senza aiuti e ti trovi bene con le note. Su MaviSudoku un sudoku difficile vale circa 1,5 volte i punti di uno facile.'] },
      ],
    },
    uzman: {
      baslik: 'Sudoku esperto online gratis',
      aciklama: 'Sudoku di livello esperto: coppie e terne nascoste per giocatori con esperienza. Griglie online gratuite, ognuna con una sola soluzione.',
      h1: 'Sudoku esperto',
      paragraflar: [
        'Il livello esperto è per chi padroneggia già coppie nude e puntamento. Qui entrano in gioco coppie e terne nascoste, e note ordinate diventano indispensabili.',
        'Ogni sudoku ha una sola soluzione e si risolve senza tirare a indovinare, anche se a volte il passo successivo è difficile da trovare.',
      ],
      baglantilar: [['Coppia nuda', 'yazi:ciplak-cift', 'Passo dopo passo'], ['Tecniche del sudoku', 'ogren', 'Tutte le tecniche'], ['Sudoku esperti da stampare', 'yazdir', 'Con soluzioni']],
    },
    usta: {
      baslik: 'Sudoku maestro: sudoku difficilissimi online',
      aciklama: 'Sudoku difficilissimi di livello maestro: servono X-Wing, XY-Wing e Swordfish. Online gratis, ogni sudoku con una sola soluzione.',
      h1: 'Sudoku maestro (difficilissimo)',
      paragraflar: [
        'Il livello maestro riunisce sudoku difficilissimi in cui le tecniche di base non bastano. Ti serviranno schemi come l’X-Wing, l’XY-Wing o lo Swordfish per eliminare candidati.',
        'Prenditi il tuo tempo: annota tutti i candidati e cerca gli schemi un numero alla volta.',
      ],
      baglantilar: [['X-Wing', 'yazi:x-wing', 'Passo dopo passo'], ['Tecniche del sudoku', 'ogren', 'Tutte le tecniche'], ['Sudoku maestro da stampare', 'yazdir', 'Con soluzioni']],
    },
    ekstrem: {
      baslik: 'Sudoku estremo: i sudoku più difficili',
      aciklama: 'Sudoku estremo: le griglie più difficili, dove le tecniche abituali non bastano. Mettiti alla prova e segui il tuo record in classifica. Online gratis.',
      h1: 'Sudoku estremo',
      paragraflar: [
        'I sudoku estremi sono i più difficili di MaviSudoku. Spesso richiedono lunghe catene di ragionamento e più tecniche avanzate combinate.',
        'Hanno comunque una sola soluzione e non richiedono di tirare a indovinare, ma ogni passo può richiedere diversi minuti. Se ti sembrano troppo, torna al [livello maestro](seviye:usta).',
      ],
      baglantilar: [['X-Wing', 'yazi:x-wing', 'Passo dopo passo'], ['Trucchi per il sudoku', 'yazi:sudoku-ipuclari', '10 consigli'], ['Tecniche del sudoku', 'ogren', 'Tutte le tecniche']],
    },
  },
  seviyeOrtak: {
    nasil: (ad) => `Come si risolve un sudoku di livello ${ad}`,
    rehberler: (ad) => `Guide per il livello ${ad}`,
    kurallar: 'Regole del sudoku',
    gunluk: 'Sudoku del giorno',
  },

  gunluk: {
    baslik: 'Sudoku del giorno: un nuovo sudoku gratis ogni giorno',
    aciklama: 'Sudoku del giorno gratis: tutti risolvono lo stesso sudoku e a mezzanotte ne arriva uno nuovo. Gioca online senza registrazione e allunga la tua serie.',
    h1: 'Sudoku del giorno',
    yeniBulmacaya: 'Nuovo sudoku tra',
    siraBaslik: 'Classifica di oggi',
    seriMetin: 'Ogni giorno che risolvi il sudoku del giorno, la tua serie cresce. Se salti un giorno, ricomincia da capo.',
    nedirBaslik: 'Che cos’è il sudoku del giorno?',
    nedir: ['È un unico sudoku che tutti risolvono in quel giorno. Cambia ogni mezzanotte (ora italiana). Ha una sola soluzione e si risolve solo con la logica, senza tirare a indovinare.'],
    gunlerBaslik: 'Quanto è difficile ogni giorno?',
    gunlerMetin: 'Comincia più facile a inizio settimana e si fa più difficile verso il fine settimana:',
    gunler: ['Lunedì', 'Martedì', 'Mercoledì', 'Giovedì', 'Venerdì', 'Sabato', 'Domenica'],
    seriUst: 'La tua serie', siraUst: 'Classifica', bugun: 'Oggi', nasilDugme: 'Come si gioca a sudoku',
    son: 'Se il sudoku di oggi ti sembra troppo facile o troppo difficile, aprine uno nuovo al livello che preferisci: [facile](seviye:kolay), [medio](seviye:orta), [difficile](seviye:zor) o [esperto](seviye:uzman).',
  },

  kurallar: {
    baslik: 'Regole del sudoku: come si gioca a sudoku',
    aciklama: 'Regole del sudoku: ogni riga, colonna e riquadro 3×3 contiene i numeri da 1 a 9 una volta. Regole del sudoku 4×4 e 6×6, aiuti ed errori spiegati.',
    h1: 'Regole del sudoku',
    ozet: 'C’è una sola regola: ogni riga, ogni colonna e ogni riquadro dal bordo spesso contiene ogni numero una sola volta.',
    sekiller: ['Riga: da 1 a 9 una volta', 'Colonna: da 1 a 9 una volta', 'Riquadro: da 1 a 9 una volta'],
    bolumler: [
      { baslik: 'Sudoku 9×9', paragraflar: ['La griglia ha 9 righe, 9 colonne e 9 riquadri 3×3. Ognuno contiene i numeri da 1 a 9 una sola volta. Qui sotto trovi una griglia risolta con una riga, una colonna e un riquadro evidenziati.'] },
      { baslik: 'Niente tentativi', paragraflar: ['Un buon sudoku ha una sola soluzione e ci si arriva solo con la logica. Ogni sudoku di MaviSudoku è generato così: non dovrai mai provare a caso e tornare indietro. Non servono nemmeno calcoli; i numeri sono solo nove simboli diversi.'] },
      { baslik: 'Mini sudoku (4×4 e 6×6)', paragraflar: ['La regola è la stessa, cambia solo la quantità di numeri. Il [sudoku 4×4](seviye:mini4) usa da 1 a 4 e riquadri 2×2; il [sudoku 6×6](seviye:mini6) usa da 1 a 6 e riquadri 2×3. Sono perfetti per bambini e principianti, e puoi anche [scaricarli da stampare](yazdir).'] },
      { baslik: 'Come funziona su MaviSudoku', liste: [
        '**Errori e aiuti:** ogni sudoku ti dà 3 errori e 3 aiuti; i mini 4×4 e 6×6 ne danno 5 ciascuno. Se li finisci, puoi guardare un breve annuncio per guadagnarne 1 in più.',
        '**Punti:** dipendono dal livello e dal tempo. Se finisci prima del tempo obiettivo guadagni di più; ogni errore e ogni aiuto costano un po’. Un sudoku difficile vale circa 1,5 volte i punti di uno facile.',
        '**Aiuto:** non ti dà subito la risposta; prima ti dice quale riga, colonna o riquadro guardare, poi perché quel numero va lì.',
        '**Note:** puoi scrivere più candidati in una casella. Quando inserisci il numero giusto, le note di quel numero nella sua riga, colonna e riquadro si cancellano da sole.',
        '**Salvataggio:** un sudoku non finito resta salvato su questo dispositivo e riprende da dove l’avevi lasciato.',
      ] },
      { paragraflar: ['Per imparare a risolverli, dai un’occhiata alle [tecniche del sudoku](ogren).'] },
    ],
    dugme: 'Inizia con un sudoku facile',
  },

  ogren: {
    kisaAd: 'Tecniche del sudoku',
    baslik: 'Tecniche del sudoku: come si risolve un sudoku',
    aciklama: 'Come risolvere un sudoku passo dopo passo: candidato unico, singolo nascosto, puntamento, coppia nuda e X-Wing, con griglie di esempio.',
    h1: 'Come si risolve un sudoku?',
    ozet: 'Da Facile a Maestro, una tecnica a ogni passo. Leggile in ordine e imparerai ogni metodo proprio quando il tuo livello ne ha bisogno.',
    teknikler: 'Tecniche',
    rehberBaslik: 'Guide.',
    kurallarKart: { b: 'Regole del sudoku', m: 'La regola, un esempio e gli errori più comuni.' },
    deneBaslik: 'Ora prova.', deneMetin: 'Metti in pratica quello che hai letto con un sudoku facile.', deneDugme: 'Gioca un sudoku facile',
  },

  yazilar: IT_YAZILAR,
  yaziOrtak: {
    rehber: 'Guida',
    teknik: (s) => `Tecnica di livello ${s}`,
    simdiDene: 'Prova ora.',
    simdiMetin: (s) => `Risolvi un sudoku di livello ${s}; se ti blocchi, l’aiuto ti mostrerà questa tecnica.`,
    oyna: (s) => `Gioca a livello ${s}`,
    siradakiYazi: 'Articolo successivo',
    siradakiTeknik: 'Tecnica successiva',
  },

  yazdir: {
    baslik: 'Sudoku da stampare gratis: sudoku in PDF con soluzioni',
    aciklama: 'Scarica gratis sudoku da stampare in PDF: facile, medio, difficile, esperto e maestro, più sudoku 4×4 e 6×6 per bambini. Con soluzioni e nuove griglie ogni giorno.',
    h1: 'Sudoku da stampare in PDF.',
    ozet: 'Scarica e stampa sudoku in PDF. Gratis e senza registrazione. Ogni sudoku ha una sola soluzione e le soluzioni sono alla fine di ogni PDF.',
    cocukUst: 'Per bambini',
    cocukBaslik: '4×4, 6×6 e 9×9 a caratteri grandi',
    cocukMetin: 'Con uno spazio per nome e data, dal più facile al più difficile, e la pagina da colorare di Kübi.',
    seviyeUst: '9×9 · tutte le età',
    seviyeBaslik: 'Da Facile a Maestro',
    seviyeMetin: '4 sudoku per pagina e spazio per scrivere il tempo.',
    bugun: 'Dai PDF di oggi',
    kolay: '9×9 Facile',
    kagit: 'Facile · Pagina 1', yenilenir: 'Nuovi ogni giorno',
    bolumler: [
      { baslik: 'Un libro di sudoku gratis in PDF', paragraflar: ['I sudoku cambiano ogni giorno e con il pulsante «Altri sudoku» puoi scaricare tutte le serie diverse che vuoi. Portali in viaggio, in sala d’attesa o in classe senza comprare un libro di sudoku. Se ti blocchi sulla carta, dai un’occhiata alle [tecniche del sudoku](ogren).'] },
      { baslik: 'Per genitori e insegnanti', liste: [
        'Con il primo sudoku, dite insieme la regola: «in ogni riga, ogni colonna e ogni riquadro spesso, ogni numero una volta».',
        'Quando il bambino si blocca, chiedere quale numero manca insegna più che dare la risposta.',
        'Matita e gomma tolgono la paura di sbagliare.',
        'Quando il 4×4 diventa facile, passate al 6×6 e poi al 9×9 a caselle grandi. Sullo schermo ci sono anche il [Mini 4×4](seviye:mini4) e il [Mini 6×6](seviye:mini6).',
      ] },
    ],
  },

  cocuk: {
    baslik: 'Sudoku per bambini: 4×4, 6×6 e da stampare',
    aciklama: 'Sudoku per bambini in base all’età: si comincia dal 4×4, si passa al 6×6 e poi al 9×9 facile. Gioca online gratis senza pubblicità o stampa schede con soluzioni.',
    yazi: IT_YAZILAR['cocuklar-icin-sudoku'],
    oynaBaslik: 'Gioca ora',
    oynaMetin: 'I livelli per bambini non hanno pubblicità e il tempo non pesa sul risultato.',
  },

  ...IT_YASAL,
  yasal: { sonGuncelleme: 'Ultimo aggiornamento', icindekiler: 'Indice', diger: 'Altre pagine' },
  bulmaca: { baslik: (no) => `Sudoku n. ${no}`, aciklama: 'Sudoku online gratis con una sola soluzione.', ekstrem: 'Ha una sola soluzione, ma a un certo punto le tecniche note non bastano: dovrai costruire catene di candidati.' },
  bulunamadi: { h1: 'Questa casella è vuota.', metin: 'Non abbiamo trovato la pagina che cerchi. Forse è stata spostata o non è mai esistita.', ana: 'Home', gunluk: 'Sudoku del giorno' },
};
