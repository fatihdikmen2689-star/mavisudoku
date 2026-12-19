/** Almanca içerik paketi (Almanya, Avusturya, İsviçre için) */
import type { Icerik } from './tip.ts';
import { DE_YAZILAR } from './de-yazilar.ts';
import { DE_YASAL } from './de-yasal.ts';

export const DE_ICERIK: Icerik = {
  site: {
    baslik: 'Sudoku online kostenlos spielen · MaviSudoku',
    aciklama: 'Sudoku online kostenlos spielen: jeden Tag ein neues Sudoku, 8 Stufen von leicht bis extrem, erklärte Tipps und Notizen. Ohne Anmeldung, am Handy und am PC.',
    anahtar: ['sudoku', 'sudoku online', 'sudoku kostenlos', 'sudoku online kostenlos', 'sudoku spielen', 'sudoku online spielen', 'sudoku leicht', 'sudoku mittel', 'sudoku schwer', 'sudoku sehr schwer', 'sudoku experte', 'sudoku extrem', 'sudoku des tages', 'tägliches sudoku', 'sudoku zum ausdrucken', 'sudoku pdf', 'sudoku für kinder', 'sudoku 4x4', 'sudoku 6x6', 'sudoku regeln', 'sudoku anleitung', 'sudoku lösen', 'sudoku strategien', 'sudoku tricks'],
    sonGuncelleme: '18. Dezember 2026',
  },

  ana: {
    baslik: 'Sudoku online kostenlos: Sudoku spielen · MaviSudoku',
    aciklama: 'Sudoku online kostenlos spielen: 8 Stufen von leicht bis extrem, jeden Tag ein neues Sudoku, erklärte Tipps und Notizen. Ohne Anmeldung und ohne Download.',
    h1: 'Sudoku online kostenlos',
    alt: 'Sudoku spielen ohne Anmeldung: von leicht bis extrem, mit einem neuen Rätsel jeden Tag.',
    gunlukEtiket: 'Sudoku des Tages',
    gunlukOyna: 'Sudoku des Tages spielen',
    bento: {
      etiket: 'Mehr Sudoku', herkesAyni: 'dasselbe Rätsel für alle', yeniOnce: 'Neu in ', yeniSonra: '', hemenCoz: 'Jetzt lösen',
      cocukUst: '4×4 und 6×6', cocukBas: 'Sudoku für Kinder', cocukM: 'Kleine Gitter zum spielerischen Lernen, ohne Werbung.', cocukDugme: 'Los geht’s',
      zorUst: 'Für Profis', zorBas: 'Sudoku schwer', zorM: 'Experte, Meister und Extrem: Rätsel, die fortgeschrittene Techniken verlangen.', zorBag: 'Ausprobieren ›',
      siraUst: 'Rangliste',
      ogrenUst: 'Lernen', ogrenBas: 'Sudoku-Strategien', ornekBas: 'Nackter Single', ornekM: 'Fehlt einem Block nur eine Zahl, ist das Feld gelöst.', tumYontemler: 'Alle Strategien ›',
      yazdirUst: 'Drucken', yazdirBas: 'Sudoku als PDF', yazdirM: 'Mit Lösungen, in A4. Für Kinder auch 4×4 und 6×6.', yazdirDugme: 'PDF erstellen',
    },
    nasilUst: 'Für Einsteiger',
    nasilBaslik: 'Wie spielt man Sudoku?',
    nasilMetin: 'Es gibt nur eine Regel: Im 9×9-Gitter enthält jede Zeile, jede Spalte und jeder 3×3-Block die Zahlen 1 bis 9 genau einmal. Kein Rechnen und kein Raten, nur Logik.',
    kurallar: [
      { b: 'Jede Zeile', m: 'Die Zahlen 1 bis 9 kommen in jeder waagerechten Zeile einmal vor.' },
      { b: 'Jede Spalte', m: 'In einer senkrechten Spalte darf sich keine Zahl wiederholen.' },
      { b: 'Jeder 3×3-Block', m: 'In jedem der neun dick umrandeten Blöcke stehen 1 bis 9 einmal.' },
    ],
    kurallarBag: 'Sudoku-Regeln',
    ornekBag: 'Gelöstes Beispiel Schritt für Schritt',
    siraBaslik: 'Die Besten von heute',
    siraMetin: 'Wer das Sudoku des Tages mit den meisten Punkten gelöst hat. Die Punkte hängen von der Stufe, der Zeit und der Zahl der Fehler und Tipps ab.',
    senDe: 'Selbst lösen',
    nedirBaslik: 'Was ist Sudoku?',
    nedir: [
      'Sudoku ist ein Logikrätsel, bei dem du Zahlen nach einer einfachen Regel in ein 9×9-Gitter einträgst. Der Name ist japanisch und bedeutet ungefähr „jede Zahl nur einmal“.',
      'Jedes Sudoku auf MaviSudoku wird von unserer eigenen Engine erzeugt, hat genau eine Lösung und lässt sich ohne Raten lösen. Beim Spielen kannst du Kandidaten notieren, einen Tipp anfordern, der dir die passende Technik erklärt, und wenn du lieber auf Papier spielst, [Sudoku zum Ausdrucken herunterladen](yazdir). Für die Kleinen gibt es [Sudoku 4×4](seviye:mini4) und [Sudoku 6×6](seviye:mini6).',
    ],
    yazilar: [
      { hedef: 'yazi:sudoku-nasil-oynanir', b: 'Sudoku-Anleitung', m: 'Die Regeln und ein Beispiel Schritt für Schritt' },
      { hedef: 'ogren', b: 'Sudoku-Strategien', m: 'Nackter Single, versteckter Single, X-Wing' },
      { hedef: 'yazi:sudoku-ipuclari', b: 'Sudoku Tipps und Tricks', m: '10 Tipps, um schneller zu lösen' },
      { hedef: 'cocuk', b: 'Sudoku für Kinder', m: 'Welches Gitter für welches Alter' },
    ],
    tumYazilar: 'Alle Strategien',
    sss: [
      { s: 'Was ist Sudoku?', c: 'Sudoku ist ein Logikrätsel: Du trägst die Zahlen 1 bis 9 so in ein 9×9-Gitter ein, dass jede Zeile, jede Spalte und jeder 3×3-Block jede Zahl genau einmal enthält. Rechnen musst du nicht; die Zahlen sind nur Symbole. Der Name ist japanisch.' },
      { s: 'Ist MaviSudoku kostenlos?', c: 'Ja. Alle Rätsel, alle acht Stufen, das Sudoku des Tages und die PDFs zum Ausdrucken sind kostenlos. Du kannst ohne Konto spielen; dein Fortschritt und deine Bestzeiten werden auf diesem Gerät gespeichert.' },
      { s: 'Wie spielt man Sudoku?', c: 'Im 9×9-Gitter muss jede Zeile, jede Spalte und jeder 3×3-Block die Zahlen 1 bis 9 genau einmal enthalten. Ausgehend von den vorgegebenen Zahlen füllst du die leeren Felder mit Logik; raten musst du nie.' },
      { s: 'Wie löst man ein Sudoku?', c: 'Zuerst suchst du in Zeilen, Spalten und Blöcken den einzigen möglichen Platz für eine Zahl. Reicht das nicht, notierst du die Kandidaten jedes Feldes und streichst sie nach und nach. Bei schweren Sudokus helfen Techniken wie Blockade, nackte Paare oder der X-Wing; keine davon verlangt Raten.' },
      { s: 'Welche Stufen gibt es?', c: 'Für Kinder und Einsteiger gibt es Mini 4×4 und Mini 6×6, danach Leicht, Mittel, Schwer, Experte, Meister und Extrem: insgesamt acht Stufen. Jedes Rätsel hat genau eine Lösung.' },
      { s: 'Was ist das Sudoku des Tages?', c: 'Jeden Tag lösen alle dasselbe Rätsel. Es wechselt um Mitternacht (deutsche Zeit): Am Wochenanfang ist es leichter, am Wochenende schwerer. Je mehr Tage du hintereinander löst, desto länger wird deine Serie.' },
      { s: 'Kann ich Sudoku auf dem Handy spielen?', c: 'Ja. MaviSudoku läuft im Browser auf Handy, Tablet und Computer, ohne App-Download. Du gibst die Zahlen über die Tasten unter dem Gitter oder am Computer über die Tastatur ein. Ein angefangenes Sudoku geht dort weiter, wo du aufgehört hast.' },
      { s: 'Ist Sudoku gut für das Gehirn?', c: 'Sudoku verlangt Konzentration, schrittweises logisches Denken und Geduld; deshalb lösen viele Menschen täglich eines als Gedächtnistraining. Es bleibt aber ein Spiel zum Spaß und ersetzt keine ärztliche Beratung oder Behandlung.' },
      { s: 'Kann ich die Sudokus ausdrucken?', c: 'Ja. Du kannst kostenlos PDFs mit 9×9-Sudokus in Leicht, Mittel, Schwer, Experte und Meister herunterladen, für Kinder auch 4×4, 6×6 und 9×9 mit großen Feldern, jeweils mit Lösungen.' },
      { s: 'Muss ich mich anmelden?', c: 'Nein. Du kannst alle Stufen ohne Konto spielen. Für die Rangliste bekommst du einen zufälligen Spitznamen; wir fragen weder nach deinem Namen noch nach deiner E-Mail.' },
    ],
    sonBaslik: 'Noch ein Sudoku?',
    sonDugme: 'Sudoku des Tages',
    sonBag: 'Ein mittleres Sudoku spielen',
  },

  seviye: {
    mini4: {
      baslik: 'Sudoku 4x4 für Kinder: Mini-Sudoku kostenlos online',
      aciklama: 'Sudoku 4x4 für Kinder und Einsteiger: nur die Zahlen 1 bis 4 und Rätsel von wenigen Minuten. Kostenlos, ohne Anmeldung und ohne Werbung.',
      h1: 'Sudoku 4×4 (Mini-Sudoku für Kinder)',
      paragraflar: [
        'Das Sudoku 4×4 ist der beste Einstieg für Kinder, die Sudoku zum ersten Mal ausprobieren. Im Gitter stehen nur die Zahlen 1, 2, 3 und 4; jede Zeile, jede Spalte und jeder 2×2-Block enthält sie einmal. Ein Rätsel dauert meist nur ein paar Minuten.',
        'Kinder im Vorschulalter und in der ersten Klasse verstehen die Regel schon beim ersten Rätsel. Wenn das 4×4 leicht fällt, geht es mit dem [Sudoku 6×6](seviye:mini6) weiter. In den Mini-Stufen gibt es keinen Zeitdruck: Dein Kind kann in Ruhe nachdenken.',
      ],
      baglantilar: [['Sudoku für Kinder', 'cocuk', 'Ratgeber nach Alter'], ['Sudoku-Anleitung', 'yazi:sudoku-nasil-oynanir', 'Schritt für Schritt'], ['Sudoku 4×4 zum Ausdrucken', 'yazdir', 'Mit Lösungen, A4']],
      ek: [
        { baslik: 'Für wen ist das Sudoku 4×4?', paragraflar: ['Ideal für Kinder von 5 bis 7 Jahren. Weil das Gitter klein ist, sieht das Kind das ganze Feld auf einmal und versteht die Regel sofort.', 'Es ist auch der schnellste Weg, Sudoku einem Erwachsenen zu erklären, der noch nie gespielt hat.'] },
        { baslik: 'Sudoku 4×4 Schritt für Schritt mit deinem Kind', numarali: true, liste: ['Sprecht die Regel gemeinsam aus: In jeder Zeile, jeder Spalte und jedem kleinen Block stehen 1, 2, 3 und 4 genau einmal.', 'Sucht eine Zeile mit drei Zahlen. Zählt, welche fehlt, und tragt sie ein.', 'Macht dasselbe mit Spalten und Blöcken. Viele 4×4-Sudokus lassen sich allein so lösen.', 'Wenn ihr nicht weiterkommt, wählt eine Zahl und fragt: „Steht diese Zahl schon in dieser Zeile?“'] },
        { baslik: 'Häufige Fragen zum Sudoku 4×4', liste: ['Für welches Alter? Meist für 5- bis 7-Jährige; jedes Kind, das die Zahlen kennt, kann es probieren.', 'Was passiert bei einem Fehler? In den Mini-Stufen gibt es 5 Fehler und 5 Tipps, so kann das Kind ohne Druck ausprobieren und lernen.', 'Was kommt danach? Wenn das 4×4 mühelos klappt, geht es mit dem Sudoku 6×6 weiter.'] },
      ],
    },
    mini6: {
      baslik: 'Sudoku 6x6 für Kinder: kostenlos online spielen',
      aciklama: 'Sudoku 6x6 mit den Zahlen 1 bis 6 und 2×3-Blöcken: der nächste Schritt nach dem 4×4 für Kinder. Kostenlos online, ohne Anmeldung und ohne Werbung.',
      h1: 'Sudoku 6×6 für Kinder',
      paragraflar: [
        'Beim Sudoku 6×6 werden die Zahlen 1 bis 6 verwendet, die Blöcke sind 2×3 groß. Es ist der nächste Schritt für Kinder, die das 4×4 schon sicher lösen, ideal für die zweite und dritte Klasse.',
        'Die Regeln sind dieselben wie beim 9×9-Sudoku. So lernt man am einfachsten, Zeilen und Spalten abzusuchen, bevor es mit dem [leichten Sudoku](seviye:kolay) weitergeht.',
      ],
      baglantilar: [['Sudoku für Kinder', 'cocuk', 'Ratgeber nach Alter'], ['Nackter Single', 'yazi:tek-aday', 'Schritt für Schritt'], ['Sudoku 6×6 zum Ausdrucken', 'yazdir', 'Mit Lösungen, A4']],
      ek: [
        { baslik: 'Für wen ist das Sudoku 6×6?', paragraflar: ['Für Kinder von etwa 7 bis 9 Jahren, die das 4×4 schon beherrschen. Jeder Block hat zwei Zeilen und drei Spalten; dieser kleine Unterschied hilft, Zeilen, Spalten und Blöcke getrennt zu betrachten.'] },
        { baslik: 'So löst du ein Sudoku 6×6', numarali: true, liste: ['Suche Zeilen, Spalten oder Blöcke mit fünf Zahlen und trage die fehlende ein.', 'Wähle eine Zahl, zum Beispiel die 1, und schau, wo sie schon steht. Bleibt in einem Block nur ein möglicher Platz für die 1, trage sie dort ein.', 'Wiederhole das mit jeder Zahl von 2 bis 6.', 'Schau nach jeder neuen Zahl noch einmal auf ihre Zeile, Spalte und ihren Block: Vielleicht ist ein anderes Feld jetzt leicht.'] },
      ],
    },
    kolay: {
      baslik: 'Sudoku leicht: kostenlos online für Anfänger',
      aciklama: 'Leichte Sudokus für Anfänger: jeden Tag neue Rätsel, erklärte Tipps und Notizen. Kostenlos online spielen, ohne Anmeldung.',
      h1: 'Sudoku leicht',
      paragraflar: [
        'Leichte Sudokus sind für Anfänger gemacht: Viele Zahlen sind schon vorgegeben, und jeden Schritt findest du, indem du Zeilen und Spalten absuchst oder einen nackten Single entdeckst. Sie lassen sich ohne Notizen in wenigen Minuten lösen.',
        'Wenn du gerade erst anfängst, lies zuerst die [Sudoku-Anleitung](yazi:sudoku-nasil-oynanir). Wenn dir die leichte Stufe gut gelingt, versuch das [mittlere Sudoku](seviye:orta), bei dem der versteckte Single dazukommt.',
      ],
      baglantilar: [['Sudoku-Anleitung', 'yazi:sudoku-nasil-oynanir', 'Schritt für Schritt'], ['Nackter Single', 'yazi:tek-aday', 'Schritt für Schritt'], ['Leichte Sudokus zum Ausdrucken', 'yazdir', 'Mit Lösungen, A4']],
      ek: [
        { baslik: 'Für wen sind leichte Sudokus?', paragraflar: ['Für alle, die zum ersten Mal ein 9×9-Gitter lösen, nach langer Pause wieder einsteigen oder eine kurze Auszeit suchen. Auch Kinder, die die Mini-Sudokus 4×4 und 6×6 schon lösen, können zur leichten Stufe wechseln.', 'Auf dieser Stufe musst du nie raten. Jedes Rätsel hat genau eine Lösung, und jede Zahl lässt sich logisch finden.'] },
        { baslik: 'Ein leichtes Sudoku Schritt für Schritt lösen', numarali: true, liste: ['Fang mit der vollsten Zeile, Spalte oder dem vollsten Block an: Bei wenigen leeren Feldern zeigt sich die Antwort schneller.', 'Wähle eine Zahl, zum Beispiel die 1, und suche das Gitter ab. In welchen Zeilen und Spalten steht sie schon? Bleibt in einem Block nur ein mögliches Feld, trage sie ein.', 'Wiederhole das mit jeder Zahl von 2 bis 9. Die meisten leichten Sudokus lassen sich allein so lösen.', 'Wenn du hängst, konzentrier dich auf ein leeres Feld: Welche Zahlen stehen in seiner Zeile, Spalte und seinem Block? Bleibt nur eine übrig, ist das die Lösung.', 'Jede neue Zahl öffnet den Weg zu weiteren: Schau dir ihre Zeile, Spalte und ihren Block noch einmal an.'] },
        { baslik: 'Zeit, Fehler und Punkte', paragraflar: ['Auf MaviSudoku liegt die Zielzeit für ein leichtes Sudoku bei 6 Minuten. Bist du schneller, bekommst du mehr Punkte; aber keine Eile, denn jeder Fehler und jeder Tipp kostet ein paar Punkte. In der leichten Stufe hast du 3 Fehler und 3 Tipps.', 'Wenn du leichte Sudokus in unter 6 Minuten ohne Fehler schaffst, ist es Zeit für die mittlere Stufe.'] },
      ],
    },
    orta: {
      baslik: 'Sudoku mittel: kostenlos online spielen',
      aciklama: 'Sudoku mittlerer Schwierigkeit: Du brauchst versteckte Singles und ein paar Notizen. Kostenlos online spielen und deine Zeit in der Rangliste vergleichen.',
      h1: 'Sudoku mittel',
      paragraflar: [
        'In der mittleren Stufe gibt es weniger vorgegebene Zahlen, und ein einzelnes Feld anzuschauen reicht nicht mehr: Der entscheidende Zug ist oft ein versteckter Single, also eine Zahl, die in einem Block, einer Zeile oder Spalte nur an einen Platz passt.',
        'Nutze Notizen für die Kandidaten, wenn du zwischen zwei Zahlen schwankst. Ist dir diese Stufe zu leicht, probier das [schwere Sudoku](seviye:zor).',
      ],
      baglantilar: [['Versteckter Single', 'yazi:gizli-tekli', 'Schritt für Schritt'], ['Sudoku Tipps und Tricks', 'yazi:sudoku-ipuclari', '10 Tipps'], ['Mittlere Sudokus zum Ausdrucken', 'yazdir', 'Mit Lösungen, A4']],
      ek: [
        { baslik: 'So kommst du beim mittleren Sudoku weiter', numarali: true, liste: ['Geh die Zahlen 1 bis 9 Block für Block durch: Wo kann jede hin?', 'Hat eine Zahl in einem Block, einer Zeile oder Spalte nur einen möglichen Platz, trag sie ein, auch wenn das Feld noch andere Kandidaten hat.', 'Notiere die Kandidaten der Felder mit zwei oder drei Möglichkeiten und aktualisiere sie nach jeder neuen Zahl.'] },
      ],
    },
    zor: {
      baslik: 'Sudoku schwer: kostenlos online spielen',
      aciklama: 'Schwere Sudokus, die Blockaden und nackte Paare verlangen. Kostenlos online spielen und unter die Schnellsten in der Rangliste kommen.',
      h1: 'Sudoku schwer',
      paragraflar: [
        'Ein schweres Sudoku löst man nicht nur durch Eintragen: Manchmal musst du Kandidaten streichen. Die zwei nützlichsten Techniken auf dieser Stufe sind die Blockade und das nackte Paar.',
        'Halte deine Notizen aktuell; ein vergessener Kandidat kann dich auf eine falsche Spur führen. Wenn du hängst, zeigt dir der Tipp zuerst, wo du schauen sollst, und dann, warum.',
      ],
      baglantilar: [['Blockade', 'yazi:isaretleme', 'Schritt für Schritt'], ['Nackte Paare', 'yazi:ciplak-cift', 'Schritt für Schritt'], ['Schwere Sudokus zum Ausdrucken', 'yazdir', 'Mit Lösungen, A4']],
      ek: [
        { baslik: 'Wann zur schweren Stufe wechseln?', paragraflar: ['Wenn du mittlere Sudokus ohne Tipps löst und sicher mit Notizen arbeitest. Auf MaviSudoku bringt ein schweres Sudoku etwa 1,5-mal so viele Punkte wie ein leichtes.'] },
      ],
    },
    uzman: {
      baslik: 'Sudoku Experte: kostenlos online spielen',
      aciklama: 'Sudoku für Experten: versteckte Paare und Tripel für erfahrene Spieler. Kostenlose Online-Sudokus mit genau einer Lösung.',
      h1: 'Sudoku Experte',
      paragraflar: [
        'Die Expertenstufe ist für alle, die nackte Paare und Blockaden schon beherrschen. Hier kommen versteckte Paare und Tripel dazu, und ordentliche Notizen sind unverzichtbar.',
        'Jedes Rätsel hat genau eine Lösung und lässt sich ohne Raten lösen, auch wenn der nächste Schritt manchmal schwer zu finden ist.',
      ],
      baglantilar: [['Nackte Paare', 'yazi:ciplak-cift', 'Schritt für Schritt'], ['Sudoku-Strategien', 'ogren', 'Alle Techniken'], ['Experten-Sudokus zum Ausdrucken', 'yazdir', 'Mit Lösungen, A4']],
    },
    usta: {
      baslik: 'Sudoku Meister: sehr schwere Sudokus online',
      aciklama: 'Sehr schwere Sudokus der Meisterstufe: X-Wing, XY-Wing und Swordfish sind gefragt. Kostenlos online, jedes Rätsel mit genau einer Lösung.',
      h1: 'Sudoku Meister (sehr schwer)',
      paragraflar: [
        'Die Meisterstufe vereint sehr schwere Rätsel, bei denen die Grundtechniken nicht mehr reichen. Du brauchst Muster wie X-Wing, XY-Wing oder Swordfish, um Kandidaten zu streichen.',
        'Lass dir Zeit: Notiere alle Kandidaten und suche Muster immer nur für eine Zahl auf einmal.',
      ],
      baglantilar: [['X-Wing', 'yazi:x-wing', 'Schritt für Schritt'], ['Sudoku-Strategien', 'ogren', 'Alle Techniken'], ['Meister-Sudokus zum Ausdrucken', 'yazdir', 'Mit Lösungen, A4']],
    },
    ekstrem: {
      baslik: 'Sudoku extrem: die schwersten Sudokus',
      aciklama: 'Extreme Sudokus: die schwersten Rätsel, bei denen die üblichen Techniken nicht mehr reichen. Teste dich und sieh deinen Rekord in der Rangliste. Kostenlos online.',
      h1: 'Sudoku extrem',
      paragraflar: [
        'Die extremen Sudokus sind die schwersten auf MaviSudoku. Sie verlangen oft lange Schlussketten und mehrere fortgeschrittene Techniken zusammen.',
        'Sie haben trotzdem genau eine Lösung, und raten musst du nicht, aber jeder Schritt kann mehrere Minuten dauern. Wird es dir zu viel, geh zurück zur [Meisterstufe](seviye:usta).',
      ],
      baglantilar: [['X-Wing', 'yazi:x-wing', 'Schritt für Schritt'], ['Sudoku Tipps und Tricks', 'yazi:sudoku-ipuclari', '10 Tipps'], ['Sudoku-Strategien', 'ogren', 'Alle Techniken']],
    },
  },
  seviyeOrtak: {
    nasil: (ad) => `So löst du die Stufe ${ad}`,
    rehberler: (ad) => `Ratgeber für die Stufe ${ad}`,
    kurallar: 'Sudoku-Regeln',
    gunluk: 'Sudoku des Tages',
  },

  gunluk: {
    baslik: 'Sudoku des Tages: jeden Tag ein neues Sudoku',
    aciklama: 'Tägliches Sudoku kostenlos: Alle lösen dasselbe Sudoku des Tages, um Mitternacht kommt ein neues. Online ohne Anmeldung spielen und deine Serie verlängern.',
    h1: 'Sudoku des Tages',
    yeniBulmacaya: 'Neues Sudoku in',
    siraBaslik: 'Rangliste von heute',
    seriMetin: 'Jeden Tag, an dem du das Sudoku des Tages löst, wächst deine Serie. Lässt du einen Tag aus, beginnt sie von vorn.',
    nedirBaslik: 'Was ist das Sudoku des Tages?',
    nedir: ['Es ist ein einziges Rätsel, das an diesem Tag alle lösen. Es wechselt jeden Tag um Mitternacht (deutsche Zeit). Es hat genau eine Lösung und lässt sich ohne Raten lösen, nur mit Logik.'],
    gunlerBaslik: 'Wie schwer ist welcher Tag?',
    gunlerMetin: 'Am Wochenanfang ist es leichter, zum Wochenende hin wird es schwerer:',
    gunler: ['Montag', 'Dienstag', 'Mittwoch', 'Donnerstag', 'Freitag', 'Samstag', 'Sonntag'],
    seriUst: 'Deine Serie', siraUst: 'Rangliste', bugun: 'Heute', nasilDugme: 'Sudoku-Anleitung',
    son: 'Ist dir das heutige Rätsel zu leicht oder zu schwer, öffne ein neues in deiner Lieblingsstufe: [leicht](seviye:kolay), [mittel](seviye:orta), [schwer](seviye:zor) oder [Experte](seviye:uzman).',
  },

  kurallar: {
    baslik: 'Sudoku-Regeln: So spielt man Sudoku',
    aciklama: 'Sudoku-Regeln: Jede Zeile, Spalte und jeder 3×3-Block enthält die Zahlen 1 bis 9 einmal. Regeln für Sudoku 4×4 und 6×6, Tipps und Fehler erklärt.',
    h1: 'Sudoku-Regeln',
    ozet: 'Es gibt nur eine Regel: Jede Zeile, jede Spalte und jeder dick umrandete Block enthält jede Zahl genau einmal.',
    sekiller: ['Zeile: 1 bis 9 einmal', 'Spalte: 1 bis 9 einmal', 'Block: 1 bis 9 einmal'],
    bolumler: [
      { baslik: 'Sudoku 9×9', paragraflar: ['Das Gitter hat 9 Zeilen, 9 Spalten und 9 Blöcke mit 3×3 Feldern. In jedem davon stehen die Zahlen 1 bis 9 genau einmal. Unten siehst du ein gelöstes Gitter mit einer markierten Zeile, Spalte und einem markierten Block.'] },
      { baslik: 'Raten ist nicht nötig', paragraflar: ['Ein gutes Sudoku hat genau eine Lösung, und man erreicht sie allein mit Logik. Alle Sudokus auf MaviSudoku werden so erzeugt: Du musst nie raten und zurückgehen. Rechnen musst du auch nicht; die Zahlen sind nur neun verschiedene Symbole.'] },
      { baslik: 'Mini-Sudoku (4×4 und 6×6)', paragraflar: ['Die Regel ist dieselbe, nur die Anzahl der Zahlen ändert sich. Beim [Sudoku 4×4](seviye:mini4) verwendest du die Zahlen 1 bis 4 und 2×2-Blöcke, beim [Sudoku 6×6](seviye:mini6) 1 bis 6 und 2×3-Blöcke. Ideal für Kinder und Einsteiger, und du kannst sie auch [zum Ausdrucken herunterladen](yazdir).'] },
      { baslik: 'So funktioniert es auf MaviSudoku', liste: [
        '**Fehler und Tipps:** Pro Sudoku hast du 3 Fehler und 3 Tipps, bei den Mini-Sudokus 4×4 und 6×6 jeweils 5. Sind sie aufgebraucht, kannst du dir eine kurze Werbung ansehen und 1 weiteren bekommen.',
        '**Punkte:** hängen von Stufe und Zeit ab. Bist du schneller als die Zielzeit, bekommst du mehr; jeder Fehler und jeder Tipp kostet etwas. Ein schweres Sudoku bringt etwa 1,5-mal so viele Punkte wie ein leichtes.',
        '**Tipp:** verrät dir nicht einfach die Lösung; zuerst sagt er, welche Zeile, Spalte oder welcher Block wichtig ist, dann, warum die Zahl dorthin gehört.',
        '**Notizen:** Du kannst mehrere Kandidaten in ein Feld schreiben. Trägst du die richtige Zahl ein, verschwinden ihre Notizen in Zeile, Spalte und Block automatisch.',
        '**Speichern:** Ein angefangenes Sudoku wird auf diesem Gerät gespeichert und geht dort weiter, wo du aufgehört hast.',
      ] },
      { paragraflar: ['Wie man Sudokus löst, erfährst du bei den [Sudoku-Strategien](ogren).'] },
    ],
    dugme: 'Mit einem leichten Sudoku anfangen',
  },

  ogren: {
    kisaAd: 'Sudoku-Strategien',
    baslik: 'Sudoku-Strategien: So löst man ein Sudoku',
    aciklama: 'Sudoku lösen Schritt für Schritt: nackter Single, versteckter Single, Blockade, nackte Paare und X-Wing, mit Beispielgittern.',
    h1: 'Wie löst man ein Sudoku?',
    ozet: 'Von Leicht bis Meister, eine Technik pro Schritt. Lies sie der Reihe nach, dann lernst du jede Methode genau dann, wenn deine Stufe sie braucht.',
    teknikler: 'Strategien',
    rehberBaslik: 'Ratgeber.',
    kurallarKart: { b: 'Sudoku-Regeln', m: 'Die Regel, ein Beispiel und die häufigsten Fehler.' },
    deneBaslik: 'Jetzt ausprobieren.', deneMetin: 'Wende das Gelesene an einem leichten Sudoku an.', deneDugme: 'Ein leichtes Sudoku spielen',
  },

  yazilar: DE_YAZILAR,
  yaziOrtak: {
    rehber: 'Ratgeber',
    teknik: (s) => `Technik der Stufe ${s}`,
    simdiDene: 'Probier es jetzt aus.',
    simdiMetin: (s) => `Löse ein Sudoku der Stufe ${s}; wenn du hängst, zeigt dir der Tipp diese Technik.`,
    oyna: (s) => `Stufe ${s} spielen`,
    siradakiYazi: 'Nächster Artikel',
    siradakiTeknik: 'Nächste Technik',
  },

  yazdir: {
    baslik: 'Sudoku zum Ausdrucken kostenlos: Sudoku als PDF',
    aciklama: 'Sudoku zum Ausdrucken kostenlos als PDF: leicht, mittel, schwer, Experte und Meister, dazu Kinder-Sudokus 4×4 und 6×6. Mit Lösungen und jeden Tag neu.',
    h1: 'Sudoku zum Ausdrucken als PDF.',
    ozet: 'Sudokus als PDF herunterladen und ausdrucken. Kostenlos und ohne Anmeldung. Jedes Rätsel hat genau eine Lösung, die Lösungen stehen am Ende jedes PDFs.',
    cocukUst: 'Für Kinder',
    cocukBaslik: '4×4, 6×6 und 9×9 mit großen Feldern',
    cocukMetin: 'Mit Zeile für Name und Datum, von leicht nach schwer sortiert, dazu Kübi zum Ausmalen.',
    seviyeUst: '9×9 · für alle Altersstufen',
    seviyeBaslik: 'Von Leicht bis Meister',
    seviyeMetin: '4 Sudokus pro Seite und Platz für deine Zeit.',
    bugun: 'Aus den PDFs von heute',
    kolay: '9×9 Leicht',
    kagit: 'Leicht · Seite 1', yenilenir: 'Jeden Tag neu',
    bolumler: [
      { baslik: 'Ein kostenloses Sudoku-Heft als PDF', paragraflar: ['Die Rätsel wechseln jeden Tag, und mit der Schaltfläche „Andere Rätsel“ kannst du beliebig viele verschiedene Sätze herunterladen. Nimm sie mit auf Reisen, ins Wartezimmer oder in den Unterricht, ohne ein Sudoku-Heft zu kaufen. Wenn du auf Papier hängst, wirf einen Blick auf die [Sudoku-Strategien](ogren).'] },
      { baslik: 'Für Eltern und Lehrkräfte', liste: [
        'Sprecht beim ersten Rätsel die Regel gemeinsam aus: „In jeder Zeile, jeder Spalte und jedem dicken Block jede Zahl einmal.“',
        'Wenn das Kind hängt, lehrt die Frage, welche Zahl fehlt, mehr als die Antwort.',
        'Bleistift und Radiergummi nehmen die Angst vor Fehlern.',
        'Fällt das 4×4 leicht, geht es weiter mit 6×6 und dann mit 9×9 mit großen Feldern. Am Bildschirm gibt es auch [Mini 4×4](seviye:mini4) und [Mini 6×6](seviye:mini6).',
      ] },
    ],
  },

  cocuk: {
    baslik: 'Sudoku für Kinder: 4×4, 6×6 und zum Ausdrucken',
    aciklama: 'Sudoku für Kinder nach Alter: mit 4×4 anfangen, dann 6×6 und leichtes 9×9. Kostenlos online ohne Werbung spielen oder Arbeitsblätter mit Lösungen drucken.',
    yazi: DE_YAZILAR['cocuklar-icin-sudoku'],
    oynaBaslik: 'Jetzt spielen',
    oynaMetin: 'Die Kinderstufen haben keine Werbung, und die Zeit zählt nicht.',
  },

  ...DE_YASAL,
  yasal: { sonGuncelleme: 'Zuletzt aktualisiert', icindekiler: 'Inhalt', diger: 'Weitere Seiten' },
  bulmaca: { baslik: (no) => `Sudoku Nr. ${no}`, aciklama: 'Kostenloses Online-Sudoku mit genau einer Lösung.', ekstrem: 'Es hat genau eine Lösung, aber irgendwann reichen die bekannten Techniken nicht mehr: Du musst Ketten aus Kandidaten bilden.' },
  bulunamadi: { h1: 'Dieses Feld ist leer.', metin: 'Die gesuchte Seite haben wir nicht gefunden. Vielleicht wurde sie verschoben oder es gab sie nie.', ana: 'Startseite', gunluk: 'Sudoku des Tages' },
};
