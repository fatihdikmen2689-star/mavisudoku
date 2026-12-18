/** Almanca yazılar: Türkçe taktik ve rehber yazılarının çevirisi (kimlikler Türkçe adreslerdir) */
import type { Yazi } from './tip.ts';

export const DE_YAZILAR: Record<string, Yazi> = {
  'sudoku-nasil-oynanir': {
    baslik: 'Sudoku-Anleitung: die Regeln und ein gelöstes Beispiel Schritt für Schritt',
    seoBaslik: 'Sudoku-Anleitung: Regeln und Beispiel Schritt für Schritt',
    kisaAd: 'Anleitung für Einsteiger',
    seviye: 'kolay',
    ozet: 'Die Sudoku-Regeln, ein gelöstes Beispiel Schritt für Schritt, die ersten Züge und drei Gewohnheiten, mit denen du nicht hängen bleibst.',
    giris: 'Für Sudoku musst du nicht gut rechnen können. Die Zahlen sind hier nur neun verschiedene Symbole: Es wird nicht addiert oder subtrahiert, nur logisch gedacht.',
    bolumler: [
      { baslik: 'Eine einzige Regel', paragraflar: [
        'In einem 9×9-Gitter muss jede Zeile, jede Spalte und jeder durch dicke Linien abgegrenzte 3×3-Block die Zahlen 1 bis 9 genau einmal enthalten. Einige Zahlen sind am Anfang vorgegeben; den Rest trägst du ein.',
        'Ein gutes Sudoku hat genau eine Lösung. Jedes Sudoku auf MaviSudoku wird darauf geprüft, du musst also nie raten: Jede Zahl lässt sich logisch finden.',
      ] },
      { baslik: 'Der erste Zug: das Scannen', paragraflar: [
        'Wähle eine Zahl, zum Beispiel die 5. Sieh dir die 5en an, die schon im Gitter stehen, und stell dir durch ihre Zeilen und Spalten eine Linie vor. Konzentrier dich dann auf einen Block: Bleibt nur ein leeres Feld, das diese Linien nicht abdecken, gehört die 5 dorthin.',
        'Das nennt man Scannen, und die meisten leichten Sudokus lassen sich allein damit lösen. Die Zahlen 1 bis 9 der Reihe nach durchzugehen ist eine gute Gewohnheit.',
      ], sekil: 'gizliTekli', sekilAciklama: 'Die dunkelblauen 5en decken zwei Zeilen und zwei Spalten des Blocks oben links ab. Im Block bleibt nur ein Platz für die 5.' },
      { baslik: 'Beispiel Schritt für Schritt: ein Feld lösen', paragraflar: [
        'Sieh dir im Gitter unten das leere Feld in der Mitte an. Zuerst seine Zeile: Dort stehen 1, 3 und 9. Dann seine Spalte: 2 und 6. Zuletzt sein Block: 4, 5 und 8. Damit hast du acht Zahlen für dieses Feld ausgeschlossen.',
        'Zählst du von 1 bis 9, bleibt nur eine übrig: die 7. Wenn in ein Feld nur eine Zahl passt, trägst du sie mit voller Sicherheit ein. Ein Sudoku lösen heißt, diese kleinen Ausschlüsse geduldig zu wiederholen.',
      ], sekil: 'tekAday', sekilAciklama: 'In der Zeile des mittleren Feldes stehen 1, 3 und 9, in seiner Spalte 2 und 6, in seinem Block 4, 5 und 8. Nur die 7 bleibt übrig.' },
      { baslik: 'Sudoku lösen in vier Schritten', numarali: true, liste: [
        'Wähle eine Zahl und scanne das Gitter: Gibt es in einem Block nur einen Platz für sie?',
        'Sieh dir die leeren Felder der vollsten Zeilen, Spalten und Blöcke an und schließe aus, bis nur eine Zahl bleibt.',
        'Notiere Kandidaten in den Feldern, bei denen du unsicher bist.',
        'Scanne nach jeder neuen Zahl das Gitter erneut; die Lösung kommt meist in einer Kette voran.',
      ] },
      { baslik: 'Für Kinder und Einsteiger: zuerst 4×4', paragraflar: [
        'Wenn dich das 9×9-Gitter einschüchtert, fang mit dem [Sudoku 4×4](seviye:mini4) an. Die Regel ist dieselbe, aber es gibt nur die Zahlen 1 bis 4, und nach ein paar Minuten bist du fertig. Es ist der beste Einstieg für Grundschulkinder; danach kommt das [6×6](seviye:mini6) und dann die [leichte Stufe](seviye:kolay).',
      ], not: 'Auf MaviSudoku kannst du Mini 4×4 und Mini 6×6 kostenlos spielen und [Arbeitsblätter zum Ausdrucken](yazdir) als PDF herunterladen.' },
      { baslik: 'Drei Gewohnheiten, damit du nicht hängen bleibst', numarali: true, liste: [
        'Schau zuerst auf die vollsten Zeilen, Spalten und Blöcke. Wenige Lücken bedeuten wenige Möglichkeiten.',
        'Trag keine Zahl ein, bei der du unsicher bist. Siehst du zwei Möglichkeiten für ein Feld, nutze die Notizen (Taste N oder Schaltfläche Notizen).',
        'Sieh dir nach jeder neuen Zahl ihre Zeile, Spalte und ihren Block noch einmal an. Eine Zahl öffnet oft die nächste.',
      ] },
      { baslik: 'Was lernst du als Nächstes?', paragraflar: ['Wenn das Scannen nicht reicht, ist der nächste Schritt der [nackte Single](yazi:tek-aday) eines Feldes. Danach kommen der [versteckte Single](yazi:gizli-tekli), die Blockade und die Paare. Genau diese Reihenfolge führt dich von Leicht bis Schwer.'] },
    ],
  },
  'tek-aday': {
    baslik: 'Nackter Single: lösen, indem man ein Feld betrachtet',
    kisaAd: 'Nackter Single',
    seviye: 'kolay',
    ozet: 'Lies Zeile, Spalte und Block eines Feldes zusammen; bleibt nur eine mögliche Zahl, ist das Feld gelöst.',
    giris: 'Beim Scannen wählst du eine Zahl und suchst ihren Platz. Beim nackten Single machst du es umgekehrt: Du wählst ein Feld und zählst, welche Zahlen dort nicht hinpassen.',
    bolumler: [
      { baslik: 'Wie geht das?', paragraflar: [
        'Wähle ein leeres Feld. Sammle alle Zahlen aus seiner Zeile, seiner Spalte und seinem Block. Siehst du insgesamt acht verschiedene Zahlen, gehört die fehlende neunte in dieses Feld.',
        'Im Beispiel ist der blaue Bereich alles, was das mittlere Feld „sieht“. In der Zeile stehen 1, 3 und 9, in der Spalte 2 und 6, im Block 4, 5 und 8. Acht Zahlen sind zu sehen; die 7 fehlt.',
      ], sekil: 'tekAday', sekilAciklama: 'In der Zeile des mittleren Feldes stehen 1, 3 und 9, in seiner Spalte 2 und 6, in seinem Block 4, 5 und 8. Nur die 7 bleibt übrig.' },
      { baslik: 'Wo sollte man suchen?', liste: [
        'In Feldern, die von allen drei Seiten voll umgeben sind: wo sich eine volle Zeile und eine volle Spalte kreuzen.',
        'Neben dem Feld, in das du gerade eine Zahl eingetragen hast. Jede neue Zahl nimmt den Feldern ringsum einen Kandidaten weg.',
      ], not: 'Die Option zum Hervorheben gleicher Zahlen hilft, nackte Singles zu sehen: Wählst du ein gefülltes Feld, werden alle gleichen Zahlen im Gitter markiert.' },
    ],
  },
  'gizli-tekli': {
    baslik: 'Versteckter Single: die Methode Schritt für Schritt',
    kisaAd: 'Versteckter Single',
    seviye: 'orta',
    ozet: 'Auch wenn ein Feld mehrere Kandidaten hat: Passt eine Zahl in einem Block nur an einen Platz, gehört sie dorthin.',
    giris: 'Manchmal sieht es so aus, als könnten in ein Feld 3 oder 4 verschiedene Zahlen. Trotzdem steht seine Lösung fest, weil eine Zahl im Block keinen anderen Platz mehr hat.',
    bolumler: [
      { baslik: 'Die Idee', paragraflar: ['Jeder Block, jede Zeile und jede Spalte muss alle Zahlen von 1 bis 9 enthalten. Kann eine Zahl in dieser Einheit nur in ein Feld, ist das die Lösung des Feldes, auch wenn es noch andere Kandidaten hat. Deshalb heißt er „versteckt“: Man sieht ihn nicht, wenn man auf das Feld schaut, sondern wenn man schaut, wo die Zahl hin kann.'] },
      { baslik: 'Beispiel', paragraflar: ['Wo kann die 5 im Block oben links stehen? Die dunkelblauen 5en decken die zweite und dritte Zeile sowie die erste und zweite Spalte ab. Von den leeren Feldern des Blocks bleibt nur das oben rechts frei; dorthin kommt die 5.'], sekil: 'gizliTekli', sekilAciklama: 'Die dunkelblauen 5en decken zwei Zeilen und zwei Spalten des Blocks oben links ab. Im Block bleibt nur ein Platz für die 5.' },
      { baslik: 'Schritt für Schritt', numarali: true, liste: [
        'Wähle eine Zahl und einen Block.',
        'Verlängere die Zeilen und Spalten derselben Zahl, die außerhalb des Blocks stehen, über den Block.',
        'Zähle die leeren Felder, die nicht abgedeckt sind. Bleibt nur eines, trag die Zahl ein.',
        'Stell dieselbe Frage für Zeilen und Spalten: „Wo kann die 7 in dieser Zeile stehen?“',
      ], not: 'In den meisten mittleren Sudokus ist der entscheidende Zug ein versteckter Single. Findest du keinen nackten Single, stell diese Frage Zahl für Zahl.' },
    ],
  },
  isaretleme: {
    baslik: 'Blockade: Kandidaten aus einer Zeile streichen',
    kisaAd: 'Blockade',
    seviye: 'zor',
    ozet: 'Kann eine Zahl innerhalb eines Blocks nur in einer Zeile (oder Spalte) stehen, wird sie aus dem Rest dieser Zeile gestrichen.',
    giris: 'Auf der schweren Stufe gibt es öfter Momente, in denen du keine Zahl direkt eintragen kannst. Dann kommen die Notizen ins Spiel, und das Ziel ist eher, Kandidaten zu streichen, als Zahlen zu schreiben.',
    bolumler: [
      { baslik: 'Die Regel', paragraflar: ['Liegen in einem Block alle Kandidaten einer Zahl in derselben Zeile, muss die Zahl in dieser Zeile innerhalb des Blocks stehen. Sie kann also nicht in die Felder dieser Zeile außerhalb des Blocks, und du darfst ihre Kandidaten dort streichen. Bei Spalten gilt dasselbe.'] },
      { baslik: 'Beispiel', paragraflar: ['Im mittleren Block sind die obere und die untere Zeile voll, also kann die 6 nur in eines der drei Felder der mittleren Zeile. Welches, wissen wir noch nicht, aber die 6 dieser Zeile steht sicher in diesem Block. Deshalb wird der Kandidat 6 aus den Feldern links und rechts in der Zeile gestrichen: Im linken bleibt nur die 2, im rechten nur die 8.'], sekil: 'isaretleme', sekilAciklama: 'Im mittleren Block kann die 6 nur in der mittleren Zeile stehen. Deshalb wird der Kandidat 6 aus den Feldern dieser Zeile außerhalb des Blocks gestrichen.' },
      { baslik: 'Es geht auch umgekehrt', paragraflar: ['Liegen in einer Zeile alle Kandidaten einer Zahl in demselben Block, wird die Zahl aus den anderen Zeilen des Blocks gestrichen. Beide Richtungen zusammen lösen schwere Sudokus oft auf.'] },
    ],
  },
  'ciplak-cift': {
    baslik: 'Nackte Paare: zwei Felder, zwei Zahlen',
    kisaAd: 'Nackte Paare',
    seviye: 'zor',
    ozet: 'Haben zwei Felder derselben Einheit dieselben zwei Kandidaten, werden diese Zahlen aus dem Rest der Einheit gestrichen.',
    giris: 'Wenn du deine Notizen ordentlich führst, siehst du Paare leicht. Paare sind der häufigste Weg, mehrere Kandidaten auf einmal zu streichen.',
    bolumler: [
      { baslik: 'Warum funktioniert das?', paragraflar: ['Erlauben zwei Felder einer Zeile nur die 2 und die 7, wird eines die 2 und das andere die 7. Auch wenn wir nicht wissen, welches welches ist, sind 2 und 7 für diese beiden Felder reserviert. Kein anderes Feld der Zeile kann 2 oder 7 sein.'], sekil: 'ciplakCift', sekilAciklama: 'In zwei Feldern können nur eine 2 und eine 7 stehen. Diese Zahlen sind für sie reserviert; sie werden aus dem Rest der Zeile gestrichen, und 4 und 9 kommen zum Vorschein.' },
      { baslik: 'Was ist im Beispiel passiert?', paragraflar: ['Die Kandidaten der dunkelblauen Felder sind {2, 7}. Nach dem Streichen bleibt im mittleren Feld nur die 4 und im rechten nur die 9. Dank eines Paares werden zwei Felder auf einmal gelöst.'] },
      { baslik: 'Ähnliche Techniken', liste: [
        'Nacktes Tripel: Haben drei Felder zusammen nur drei verschiedene Kandidaten (zum Beispiel {1,4}, {1,8}, {4,8}), gilt dieselbe Logik.',
        'Verstecktes Paar: Können zwei Zahlen in einer Einheit nur in dieselben zwei Felder, werden die übrigen Kandidaten dieser beiden Felder gestrichen.',
      ], not: 'Auf der Expertenstufe braucht man Tripel, auf der Meisterstufe Muster wie den X-Wing. Ohne sicheren Blick für Paare kommt man dort schwer hin.' },
    ],
  },
  'x-wing': {
    baslik: 'X-Wing: die Technik für die schwersten Sudokus',
    kisaAd: 'X-Wing',
    seviye: 'usta',
    ozet: 'Kann eine Zahl in zwei Zeilen nur in denselben zwei Spalten stehen, wird sie aus dem Rest dieser Spalten gestrichen.',
    giris: 'Der X-Wing ist nach dem Rechteck benannt, das seine vier Ecken bilden. Er betrifft nur eine Zahl; blende beim Suchen die anderen Zahlen aus, dann fällt er dir leichter auf.',
    bolumler: [
      { baslik: 'Das Muster', paragraflar: [
        'Denk an zwei Zeilen. In beiden kann die 3 nur in zwei Felder, und diese Felder liegen in denselben zwei Spalten. Steht die 3 der ersten Zeile in der linken Spalte, muss die der zweiten Zeile in der rechten stehen, oder umgekehrt. In beiden Fällen sind die 3en dieser zwei Spalten für diese zwei Zeilen reserviert.',
        'Ergebnis: Alle Kandidaten 3 in diesen zwei Spalten werden aus den übrigen Zeilen gestrichen.',
      ], sekil: 'xWing', sekilAciklama: 'In zwei Zeilen kann die 3 nur in denselben zwei Spalten stehen (dunkelblaue Ecken). Die 3en dieser Spalten sind für diese Zeilen reserviert; aus dem Rest der Spalten wird die 3 gestrichen.' },
      { baslik: 'Wie findet man ihn?', numarali: true, liste: [
        'Wähle eine Zahl und schau nur auf ihre Kandidaten.',
        'Suche die Zeilen, in denen diese Zahl genau zwei Kandidaten hat.',
        'Liegen die Kandidaten zweier solcher Zeilen in denselben Spalten, hast du einen X-Wing gefunden.',
        'Such auf dieselbe Weise in den Spalten; dann streichst du in den Zeilen.',
      ] },
      { baslik: 'Noch einen Schritt weiter', paragraflar: ['Dieselbe Idee funktioniert mit drei Zeilen und drei Spalten und heißt Swordfish. Extreme Sudokus verlangen manchmal solche Ketten.'] },
    ],
  },
  'sudoku-ipuclari': {
    baslik: 'Sudoku Tipps und Tricks: 10 Tipps, um schneller zu lösen',
    seoBaslik: 'Sudoku Tipps und Tricks: 10 Tipps zum schnelleren Lösen',
    kisaAd: 'Sudoku-Tipps',
    seviye: 'orta',
    ozet: 'Vom Scannen bis zu den Notizen: zehn Gewohnheiten, die deine Zeit verkürzen und Fehler verringern.',
    giris: 'Wer schnell löst, ist nicht klüger, sondern schaut das Gitter in einer anderen Reihenfolge an. Diese Gewohnheiten verkürzen deine Zeit und senken das Risiko, eine falsche Zahl einzutragen.',
    bolumler: [
      { baslik: 'Zum Start', numarali: true, liste: [
        'Fang mit der Zahl an, die am häufigsten vorkommt. Stehen schon sieben 4en im Gitter, findest du den Platz der fehlenden zwei meist in Sekunden.',
        'Geh die Zahlen 1 bis 9 der Reihe nach durch. Wer kreuz und quer schaut, übersieht einen Block oder eine Zahl.',
        'Konzentrier dich zuerst auf die vollsten Zeilen, Spalten und Blöcke. Sind sieben von neun Feldern belegt, bleiben nur zwei Möglichkeiten.',
      ] },
      { baslik: 'Beim Lösen', numarali: true, liste: [
        'Sieh dir nach jeder neuen Zahl ihre Zeile, Spalte und ihren Block noch einmal an. Eine Zahl öffnet oft die nächste.',
        'Siehst du in einem Feld zwei Kandidaten, rate nicht, sondern notiere sie. Auf MaviSudoku schaltest du die Notizen mit der Taste N oder der Schaltfläche Notizen ein.',
        'Halte die Notizen aktuell. Trägst du eine Zahl ein, streich sie aus den Notizen ihrer Zeile, Spalte und ihres Blocks; alte Notizen führen in die Irre.',
        'Achte auf die Dreiergruppen. Kann eine Zahl in einem Block nur in Feldern derselben Zeile stehen, kannst du sie aus dem Rest dieser Zeile streichen. Das ist die Technik der [Blockade](yazi:isaretleme).',
      ] },
      { baslik: 'Wenn du nicht weiterkommst', numarali: true, liste: [
        'Wechsle die Perspektive. Hast du auf Zeilen geschaut, nimm die Spalten; hast du auf Felder geschaut, nimm die Zahlen.',
        'Such nach Kandidatenpaaren. Bleiben in zwei Feldern derselben Zeile nur 3 und 7, kann kein anderes Feld dieser Zeile 3 oder 7 sein.',
        'Mach eine kurze Pause. Kommst du ein paar Minuten später zurück, siehst du die fehlende Zahl oft sofort.',
      ] },
      { baslik: 'Tempo oder Genauigkeit?', paragraflar: [
        'In der Rangliste zählt die Zeit, aber eine falsch eingetragene Zahl kostet dich einen Fehler und führt dich auf eine falsche Spur. Nichts einzutragen, was du nicht sicher weißt, ist auf Dauer immer schneller.',
        'Jeden Tag das [Sudoku des Tages](gunluk) zu lösen ist der einfachste Weg, diese Gewohnheiten zu festigen. Deine Zeit kommt in die Tagesrangliste, und du siehst deinen Fortschritt von Tag zu Tag.',
      ] },
    ],
  },
  'cocuklar-icin-sudoku': {
    baslik: 'Sudoku für Kinder: der Einstieg nach Alter',
    kisaAd: 'Sudoku für Kinder',
    seviye: 'mini4',
    ozet: 'Mit 4×4 anfangen und bis 9×9 kommen: welches Gitter für welches Alter, mit Tipps für Eltern und Lehrkräfte.',
    giris: 'Auch wenn Zahlen vorkommen, ist Sudoku kein Rechenspiel, sondern ein Spiel aus Ordnung und Logik. Deshalb kann sogar ein Kind, das noch nicht rechnen kann, mit einem kleinen Gitter problemlos anfangen.',
    bolumler: [
      { baslik: 'Welches Gitter für welches Alter?', paragraflar: ['Jedes Kind hat sein eigenes Tempo; die Altersangaben unten sind nur ein grober Anhaltspunkt. Wichtig ist, dass das Kind früh und oft erlebt, wie schön es ist, ein Rätsel zu schaffen.'], liste: [
        '5–7 Jahre: [Sudoku 4×4](seviye:mini4). Nur 1, 2, 3 und 4: vier Zeilen, vier Spalten und vier kleine Blöcke.',
        '7–9 Jahre: [Sudoku 6×6](seviye:mini6). Sechs Zahlen und 2×3-Blöcke. Jedes Kind, das das 4×4 mühelos schafft, ist bereit.',
        'Ab 9 Jahren: [leichtes 9×9-Sudoku](seviye:kolay). Rätsel mit großen Feldern und vielen vorgegebenen Zahlen sind ideal für den ersten Schritt.',
      ] },
      { baslik: 'Das erste gemeinsam lösen', paragraflar: [
        'Erklärt die Regel in einem Satz: In jeder Zeile, jeder Spalte und jedem Block jede Zahl nur einmal. Lest dann gemeinsam eine Zeile: Welche Zahlen stehen da, und welche fehlt?',
        'Für die Kleinsten funktionieren Farben oder Tiersticker statt Zahlen gut. Die Logik bleibt gleich, nur die Symbole ändern sich.',
      ] },
      { baslik: 'Tipps für Eltern und Lehrkräfte', liste: [
        'Kurz halten. Ein oder zwei Rätsel bringen mehr als zehn lustlos gelöste.',
        'Fehler nicht bestrafen. Die Frage „Stehen in dieser Zeile zwei 3en?“ lehrt mehr als die Antwort.',
        'Papier ist so gut wie der Bildschirm. [Sudokus zum Ausdrucken](yazdir) eignen sich für den Unterricht, für Reisen und für bildschirmfreie Tage.',
        'Erfolge sichtbar machen. Gelöste Rätsel in einer Mappe zu sammeln motiviert sehr.',
      ] },
      { baslik: 'Wo anfangen?', paragraflar: ['Auf MaviSudoku könnt ihr Mini 4×4 und Mini 6×6 kostenlos und ohne Anmeldung spielen. Wer lieber Papier mag, lädt auf der Seite [Sudoku zum Ausdrucken](yazdir) PDFs mit Lösungen herunter.'], not: 'Wenn dein Kind das 4×4 schon in wenigen Minuten schafft, ist es Zeit für das 6×6.' },
    ],
  },
};
