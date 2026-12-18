/** İtalyanca gizlilik ve çerez metinleri: Türkçe metindeki uygulamaların GDPR ve Garante kurallarına göre anlatımı */
import type { Icerik } from './tip.ts';
import { VERI_SORUMLUSU as V } from '../../icerik/yasal.ts';

const sorumlu = [V.ad || 'MaviSudoku', V.adres ? `indirizzo: ${V.adres} (Turchia)` : ''].filter(Boolean).join(', ');

export const IT_YASAL: Pick<Icerik, 'gizlilik' | 'cerezler'> = {
  gizlilik: {
    baslik: 'Informativa sulla privacy',
    aciklama: 'Quali dati personali tratta MaviSudoku, perché e su quale base giuridica, con chi li condivide, per quanto tempo li conserva e come esercitare i tuoi diritti.',
    h1: 'Informativa sulla privacy',
    ozet: 'Questa pagina spiega quali dati trattiamo quando usi MaviSudoku, perché e come, secondo il Regolamento generale sulla protezione dei dati (GDPR) e il Codice privacy italiano.',
    bolumler: [
      { id: 'sintesi', baslik: 'In breve', liste: [
        'Puoi giocare senza registrarti. Non chiediamo nome, telefono o data di nascita. Se ti registri con e-mail, conserviamo solo **il tuo indirizzo e-mail** e un’impronta irreversibile della password; non ti inviamo pubblicità né newsletter.',
        'Con il primo sudoku ricevi un **nickname** casuale e un identificativo di giocatore salvato nel tuo browser; servono per la classifica e le stanze di gioco.',
        'Se scegli «Continua con Google», da Google riceviamo solo il numero identificativo fisso del tuo account. **Non riceviamo né la tua e-mail né il tuo nome.**',
        'Le statistiche come le visualizzazioni di pagina sono registrate da noi solo come totali giornalieri. Usiamo anche Google Analytics; i suoi cookie vengono installati solo se scegli «Accetta tutti».',
        'Non vendiamo i tuoi dati. Puoi eliminare il tuo account in qualsiasi momento dalla pagina del profilo.',
      ] },
      { id: 'titolare', baslik: 'Titolare del trattamento', paragraflar: [`Titolare del trattamento: **${sorumlu}**. Per qualsiasi domanda sui tuoi dati, scrivi a: **${V.kvkkEposta}**.`] },
      { id: 'dati', baslik: 'Dati trattati', tablo: { basliklar: ['Dati', 'Quando'], satirlar: [
        ['**Dati del giocatore:** identificativo casuale, nickname, impronta della chiave di sessione (non la chiave stessa), data di creazione e ultima visita', 'Quando finisci il primo sudoku, entri in una stanza o scegli un nickname'],
        ['**E-mail e impronta della password** (mai la password stessa; viene cifrata con scrypt e un sale), e l’impronta di un link monouso valido 1 ora se chiedi di reimpostarla', 'Solo se ti registri con e-mail e password o chiedi una reimpostazione'],
        ['**Numero identificativo Google** (solo il cosiddetto «sub», fisso per il tuo account)', 'Solo se scegli «Continua con Google»'],
        ['**Risultati:** numero del sudoku, livello, tempo, errori, aiuti, punti e data', 'Quando finisci un sudoku'],
        ['**Stanze di gioco con gli amici:** codice della stanza, partecipazione, caselle riempite, tempo finale, messaggi della chat e reazioni emoji', 'Quando entri in una stanza o ci scrivi'],
        ['**Dati tecnici:** indirizzo IP, browser, ora e indirizzo della richiesta', 'A ogni richiesta, nei log del server del fornitore di hosting, per prevenire abusi'],
      ] }, paragraflar: ['I conteggi di pagine viste, partite iniziate e PDF scaricati sono registrati solo come totali giornalieri, senza collegarli a nessuno; non sono dati personali.'] },
      { id: 'finalita', baslik: 'Finalità e basi giuridiche', tablo: { basliklar: ['Finalità', 'Base giuridica (art. 6 GDPR)'], satirlar: [
        ['Fornire il gioco, salvare i risultati, calcolare punti e classifiche, gestire le stanze, restare lo stesso giocatore su più dispositivi, accedere e inviare l’e-mail di reimpostazione della password', 'Esecuzione del servizio che richiedi (art. 6, par. 1, lett. b)'],
        ['Prevenire imbrogli e abusi, modificare nickname inappropriati e proteggere la sicurezza del sito', 'Legittimo interesse (art. 6, par. 1, lett. f)'],
        ['Adempiere agli obblighi di legge (per esempio, richieste delle autorità)', 'Obbligo legale (art. 6, par. 1, lett. c)'],
        ['Pubblicità personalizzata e statistiche con cookie', 'Consenso (art. 6, par. 1, lett. a e art. 122 del Codice privacy): solo se scegli «Accetta tutti» nel banner dei cookie'],
      ] } },
      { id: 'dispositivo', baslik: 'Dati salvati sul tuo dispositivo', paragraflar: ['I sudoku non finiti, i migliori tempi e la tua serie sono conservati nella memoria locale del browser (localStorage) e non ci vengono inviati; ci arriva solo il risultato dei sudoku che finisci. I cookie che usiamo sono descritti nella [cookie policy](cerezler).'] },
      { id: 'destinatari', baslik: 'Con chi condividiamo i dati', liste: [
        '**Hosting e database:** il sito funziona su Railway e i dati sono salvati in un database PostgreSQL fornito tramite Vercel. I loro server possono trovarsi fuori dallo Spazio economico europeo; i dati vengono trasferiti solo nella misura necessaria a fornire il servizio e con le garanzie previste dal GDPR (per esempio, le clausole contrattuali standard).',
        '**Servizio di invio e-mail (Resend o Hostinger):** solo per inviarti l’e-mail di reimpostazione della password.',
        '**Google:** per l’accesso se scegli «Continua con Google»; per i servizi pubblicitari di Google quando vengono mostrati annunci (personalizzati solo con il tuo consenso); e per le statistiche di Google Analytics (cookie solo con il tuo consenso).',
        '**Autorità pubbliche:** solo quando la legge lo richiede.',
      ], paragraflar: ['Non vendiamo né cediamo in affitto i tuoi dati a terzi per scopi commerciali.'] },
      { id: 'pubblico', baslik: 'Informazioni visibili a tutti', paragraflar: ['Nelle classifiche e nelle stanze vengono mostrati solo il tuo **nickname**, i punti e il tempo; ciò che scrivi nella chat di una stanza è visto dai giocatori di quella stanza. Nella chat sono bloccati link, numeri di telefono, e-mail e profili social. Ti consigliamo di non usare il tuo vero nome come nickname.'] },
      { id: 'minori', baslik: 'Minori', paragraflar: ['I livelli Mini 4×4 e 6×6 e le pagine da stampare sono pensati per i bambini e non mostrano pubblicità. Per giocare non chiediamo età, nome o recapiti; la registrazione con e-mail è facoltativa e consigliamo che i minori di 14 anni la facciano solo con il consenso di un genitore o tutore.'] },
      { id: 'conservazione', baslik: 'Conservazione ed eliminazione', liste: [
        'I dati del giocatore e i risultati sono conservati finché non elimini l’account o finché non rileviamo che non è stato usato per 2 anni.',
        'Con **«Elimina il mio account»** nella pagina del profilo, nickname, e-mail, impronta della password, collegamento a Google e tutti i tuoi risultati vengono eliminati definitivamente.',
        'Le stanze di gioco vengono eliminate automaticamente dopo 7 giorni, insieme ai loro messaggi.',
        'I log del server sono conservati per il periodo previsto dal fornitore di hosting (di solito alcune settimane).',
      ] },
      { id: 'sicurezza', baslik: 'Sicurezza', paragraflar: ['Le connessioni sono cifrate (HTTPS). Conserviamo solo un’impronta della tua chiave di sessione. L’accesso al database è limitato alle persone autorizzate.'] },
      { id: 'diritti', baslik: 'I tuoi diritti', paragraflar: [
        'Puoi chiedere l’accesso ai tuoi dati, la rettifica, la cancellazione, la limitazione del trattamento o la portabilità, e opporti al trattamento. Puoi revocare il consenso in qualsiasi momento, senza effetti su quanto trattato prima.',
        `Scrivici a **${V.kvkkEposta}**; il tuo nickname basta per identificarti. Rispondiamo gratuitamente entro un mese. Se non sei soddisfatto, puoi presentare reclamo al Garante per la protezione dei dati personali o all’autorità di controllo del tuo Paese.`,
      ] },
      { id: 'modifiche', baslik: 'Modifiche', paragraflar: ['Quando aggiorniamo questo testo cambiamo la data di «Ultimo aggiornamento». Annunceremo sul sito le modifiche importanti.'] },
    ],
  },
  cerezler: {
    baslik: 'Cookie policy',
    aciklama: 'I cookie e la memoria del browser che usa MaviSudoku: a cosa servono, quanto durano e come cambiare la tua scelta.',
    h1: 'Cookie policy',
    ozet: 'Usiamo pochi cookie necessari al funzionamento del sito. I cookie di pubblicità e statistica vengono usati solo se li accetti.',
    bolumler: [
      { id: 'cosa', baslik: 'Che cos’è un cookie?', paragraflar: ['Un cookie è un piccolo file di testo che un sito salva nel tuo browser. Serve a riconoscerti, a ricordare le tue preferenze o a garantire la sicurezza.'] },
      { id: 'necessari', baslik: 'Cookie necessari', paragraflar: ['Senza questi cookie il sito non funziona correttamente; non dipendono dal tuo consenso.'], tablo: { basliklar: ['Cookie', 'Finalità', 'Durata'], satirlar: [
        ['ms_oyuncu', 'Il tuo identificativo di giocatore: riconosce che risultati e punti sono tuoi', '400 giorni'],
        ['ms_cerez', 'Ricorda la tua scelta sui cookie', '180 giorni'],
        ['ms_google_durum', 'Impedisce richieste falsificate durante l’accesso con Google (solo durante l’accesso)', '10 minuti'],
        ['ms_yonetim', 'Sessione del pannello di amministrazione, solo per gli amministratori del sito', '12 ore'],
      ] } },
      { id: 'memoria', baslik: 'Memoria del browser', paragraflar: ['I sudoku non finiti, i migliori tempi e la tua serie giornaliera sono salvati nella memoria locale del browser (localStorage, voci che iniziano con «ms:»). Non ci vengono inviati; puoi rimuoverli cancellando i dati del browser.'] },
      { id: 'pubblicita', baslik: 'Cookie pubblicitari', paragraflar: ['Il sito è finanziato dalla pubblicità. Quando vengono mostrati annunci, i servizi pubblicitari di Google possono usare cookie. Se scegli **«Accetta tutti»**, gli annunci sono personalizzati in base ai tuoi interessi; se scegli **«Solo necessari»**, vengono richiesti annunci non personalizzati. Nessun annuncio viene richiesto prima della tua scelta. Le pagine per bambini non mostrano pubblicità.'] },
      { id: 'statistiche', baslik: 'Statistiche (Google Analytics)', paragraflar: ['Usiamo Google Analytics per capire come viene usato il sito (quali pagine si aprono, da quale Paese o città e con quale dispositivo, come dati aggregati). Se scegli **«Accetta tutti»**, Google Analytics usa i cookie _ga e _ga_* (fino a 2 anni). Se scegli **«Solo necessari»** o non hai ancora scelto, non viene installato alcun cookie e a Google arrivano solo segnali di conteggio senza cookie né identificativi. Non usiamo questi dati per identificarti e non li vendiamo per la pubblicità.'] },
      { id: 'scelta', baslik: 'Cambiare la tua scelta', paragraflar: ['Puoi cambiare la tua scelta in qualsiasi momento con questo pulsante o con il link «Cookie» in fondo a ogni pagina.'], tercihDugmesi: true },
    ],
  },
};
