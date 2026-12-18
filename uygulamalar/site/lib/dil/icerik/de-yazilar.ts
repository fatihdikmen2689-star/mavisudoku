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
  'zor-sudoku-nasil-cozulur': {
    baslik: 'Schwere Sudokus lösen: die Methode, wenn du nicht mehr weiterkommst',
    seoBaslik: 'Schwere Sudokus lösen: Strategien, wenn nichts mehr geht',
    kisaAd: 'Schwere Sudokus lösen',
    seviye: 'zor',
    ozet: 'Schwere Sudokus lösen ohne Raten: vollständige Notizen, Singles, Blockaden, Paare und X-Wing in der richtigen Reihenfolge, dazu die typischen Fehler.',
    giris: 'Schwere Sudokus lösen hat wenig mit Glück und viel mit Ordnung zu tun. Wenn keine Zahl mehr ins Auge springt, hilft dir eine feste Reihenfolge von Techniken weiter, vom nackten Single bis zum X-Wing. Hier ist die Methode, mit der du auch aus scheinbar ausweglosen Stellen wieder herauskommst.',
    bolumler: [
      { baslik: 'Warum schwere Sudokus anders funktionieren', paragraflar: [
        'Leichte Sudokus löst du fast nur durch Scannen: Du wählst eine Zahl, schaust, wo sie im Block noch hin kann, und trägst sie ein. Bei schweren Sudokus kommt irgendwann der Moment, in dem das nicht mehr reicht. Es gibt dann kein Feld, in das du direkt eine Zahl schreiben kannst.',
        'Ab hier ändert sich das Ziel. Statt Zahlen zu suchen, streichst du Kandidaten, also Zahlen, die in einem Feld nicht stehen können. Jede gestrichene Möglichkeit bringt dich näher an das Feld, in dem am Ende nur noch eine Zahl übrig bleibt. Das ist der Kern aller Sudoku-Lösungsstrategien für schwere Rätsel.',
      ] },
      { baslik: 'Schritt 1: alle Kandidaten notieren', paragraflar: [
        'Wenn du hängst, ist der wichtigste Schritt fast immer derselbe: Notiere in jedem leeren Feld alle Zahlen, die dort noch möglich sind. Auf MaviSudoku schaltest du die Notizen mit der Taste N oder der Schaltfläche Notizen ein. Das dauert ein paar Minuten, aber danach siehst du Muster, die vorher unsichtbar waren.',
        'Genauso wichtig ist die Pflege: Trägst du eine Zahl ein, streich sie sofort aus den Notizen ihrer Zeile, ihrer Spalte und ihres Blocks. Unvollständige oder veraltete Notizen sind der häufigste Grund, warum man bei schweren Sudokus nicht weiterkommt oder einen falschen Zug macht.',
      ], not: 'Notiere lieber einmal gründlich alle Kandidaten als nur einzelne Felder. Ein einziger vergessener Kandidat kann dich zu einem Schluss verleiten, der nicht stimmt.' },
      { baslik: 'Sudoku-Lösungsstrategien für schwere Rätsel: die richtige Reihenfolge', paragraflar: [
        'Geh die Techniken immer von der einfachsten zur schwierigsten durch. Findest du etwas, trag die Zahl ein oder streich die Kandidaten und fang wieder oben an. Die einfachen Züge sind schneller zu sehen und öffnen oft den Weg für die nächsten.',
      ], numarali: true, liste: [
        '**Nackter Single:** Ein Feld hat nur noch einen Kandidaten. Mit vollständigen Notizen siehst du ihn sofort; wie du ihn auch ohne Notizen findest, erklärt der Artikel zum [nackten Single](yazi:tek-aday).',
        '**Versteckter Single:** Eine Zahl kann in einer Zeile, Spalte oder einem Block nur noch an einem Platz stehen, auch wenn das Feld selbst mehrere Kandidaten hat. Frag Zahl für Zahl: „Wo kann die 4 in diesem Block hin?“ Mehr dazu beim [versteckten Single](yazi:gizli-tekli).',
        '**Blockade:** Liegen alle Kandidaten einer Zahl in einem Block in derselben Zeile oder Spalte, streichst du sie aus dem Rest dieser Zeile oder Spalte. Die Erklärung mit Beispiel findest du bei der [Blockade](yazi:isaretleme).',
        '**Nackte und versteckte Paare:** Zwei Felder einer Einheit mit denselben zwei Kandidaten reservieren diese Zahlen für sich. Umgekehrt gilt: Können zwei Zahlen nur in dieselben zwei Felder, fallen die übrigen Kandidaten dieser Felder weg. Siehe [nackte Paare](yazi:ciplak-cift).',
        '**X-Wing:** Kann eine Zahl in zwei Zeilen nur in denselben zwei Spalten stehen, streichst du sie aus dem Rest dieser Spalten. Diese Technik brauchst du vor allem auf der Meisterstufe; die Anleitung steht beim [X-Wing](yazi:x-wing).',
      ] },
      { baslik: 'Beispiel: wie ein Paar das Rätsel öffnet', paragraflar: [
        'Paare sind bei schweren Sudokus oft der Schlüssel, weil sie mehrere Kandidaten auf einmal streichen. Im Beispiel erlauben zwei Felder derselben Zeile nur die 2 und die 7. Eine der beiden Zahlen kommt in das eine Feld, die andere in das andere. Welche wohin gehört, ist noch offen, aber für den Rest der Zeile sind 2 und 7 damit verbraucht.',
        'Nach dem Streichen bleibt in zwei weiteren Feldern nur je eine Zahl übrig. Genau so läuft es bei schweren Sudokus fast immer: Eine Streichung führt zu einem Single, und dieser Single bringt die nächste Kette ins Rollen.',
      ], sekil: 'ciplakCift', sekilAciklama: 'In zwei Feldern können nur eine 2 und eine 7 stehen. Diese Zahlen sind für sie reserviert; sie werden aus dem Rest der Zeile gestrichen, und 4 und 9 kommen zum Vorschein.' },
      { baslik: 'Soll man bei Sudoku raten?', paragraflar: [
        'Nein. Jedes Sudoku auf MaviSudoku hat genau eine Lösung und lässt sich allein mit Logik lösen, auch auf den Stufen Experte, Meister und Extrem. Raten bringt dich vielleicht kurz weiter, aber wenn die Zahl falsch war, kostet sie dich einen Fehler, und alle Züge danach stehen auf wackligem Boden.',
        'Wenn du wirklich festsitzt, nutze lieber den Tipp. Er schreibt nicht einfach eine zufällige Zahl ins Gitter, sondern zeigt dir zuerst, welche Zeile, Spalte oder welcher Block wichtig ist, und dann, mit welcher Technik das Feld gelöst wird. So lernst du bei jedem Hänger etwas, das du beim nächsten Rätsel selbst anwenden kannst. Ein Tipp kostet ein paar Punkte, aber das Wissen bleibt.',
      ] },
      { baslik: 'Die häufigsten Fehler bei schweren Sudokus', liste: [
        '**Unvollständige Notizen:** Ein Kandidat fehlt, und schon wirkt ein Feld wie ein Single, obwohl es keiner ist.',
        '**Veraltete Notizen:** Du hast eine Zahl eingetragen, sie aber nicht aus den Notizen der Nachbarfelder gestrichen. Dann übersiehst du Singles, die längst da sind.',
        '**Eine Einheit vergessen:** Viele prüfen Zeile und Spalte, aber nicht den Block, oder umgekehrt. Jede Zahl muss gegen alle drei Einheiten geprüft werden.',
        '**Zu früh zur schweren Technik greifen:** Wer sofort nach einem X-Wing sucht, übersieht oft einen einfachen versteckten Single. Fang immer bei den einfachen Techniken an.',
        '**Ungeduld:** Eine Zahl einzutragen, bei der du nur „ziemlich sicher“ bist, ist bei schweren Sudokus der schnellste Weg in eine Sackgasse.',
      ] },
      { baslik: 'Trainingsplan: von Mittel bis Meister', paragraflar: [
        'Schwere Sudokus lernt man am besten Stufe für Stufe. Dieser Plan hat sich bewährt:',
      ], numarali: true, liste: [
        'Löse [mittlere Sudokus](seviye:orta) mit vollständigen Notizen, auch wenn du sie eigentlich nicht brauchst. So wird das Notieren zur Routine.',
        'Wechsle zur [schweren Stufe](seviye:zor), sobald du mittlere Sudokus ohne Tipps schaffst. Hier übst du Blockaden und nackte Paare.',
        'Auf der [Expertenstufe](seviye:uzman) kommen versteckte Paare und Tripel dazu. Nimm dir Zeit und prüfe jede Streichung zweimal.',
        'Auf der [Meisterstufe](seviye:usta) wartet der X-Wing. Such ihn erst, wenn die einfacheren Techniken nichts mehr bringen.',
      ], not: 'Ein Sudoku pro Tag reicht, um besser zu werden: Das [Sudoku des Tages](gunluk) ist für alle gleich, und in der Rangliste siehst du deinen Fortschritt. Lieber auf Papier? Dann hol dir [schwere Sudokus zum Ausdrucken](yazdir).' },
    ],
  },
  'sudoku-faydalari': {
    baslik: 'Ist Sudoku gut fürs Gehirn? Was Sudoku als Gehirnjogging wirklich bringt',
    seoBaslik: 'Ist Sudoku gut fürs Gehirn? Gehirnjogging im Faktencheck',
    kisaAd: 'Sudoku fürs Gehirn',
    seviye: 'kolay',
    ozet: 'Ist Sudoku gut fürs Gehirn? Was eine große Studie mit über 19.000 Menschen zeigt, was nicht, und wie du Sudoku sinnvoll als Gehirnjogging nutzt.',
    giris: 'Ist Sudoku gut fürs Gehirn? Viele lösen jeden Tag ein Rätsel, weil sie es als Gehirnjogging sehen. Hier erfährst du, was eine große Studie dazu tatsächlich herausgefunden hat, wo ihre Grenzen liegen und wie du Sudoku sinnvoll in deinen Alltag einbaust.',
    bolumler: [
      { baslik: 'Ist Sudoku gut fürs Gehirn? Die kurze Antwort', paragraflar: [
        'Sudoku fordert deinen Kopf: Du hältst mehrere Möglichkeiten gleichzeitig im Blick, prüfst Regeln und ziehst Schlüsse. Dass das Denken dabei arbeitet, spürt jeder, der schon einmal an einem schweren Rätsel saß.',
        'Dazu kommt das gute Gefühl, wenn sich ein schwieriges Gitter Schritt für Schritt öffnet und am Ende die letzte Zahl passt. Viele beschreiben Sudoku deshalb als angenehme Mischung aus Konzentration und Entspannung.',
        'Ob regelmäßiges Rätseln das Gehirn langfristig fitter macht, ist eine andere Frage. Die Forschung zeigt hier einen interessanten Zusammenhang, aber keinen Beweis für eine Wirkung. Beides auseinanderzuhalten ist wichtig, wenn man über Sudoku und Gesundheit spricht.',
      ] },
      { baslik: 'Was die Forschung sagt: die PROTECT-Studie', paragraflar: [
        'Die bekannteste Untersuchung zu diesem Thema stammt von der Universität Exeter und dem King’s College London. Sie wurde 2019 in der Fachzeitschrift International Journal of Geriatric Psychiatry veröffentlicht und ist Teil der Online-Studie PROTECT.',
        'Untersucht wurden 19.078 Menschen zwischen 50 und 93 Jahren. Das Ergebnis: Wer häufiger Zahlenrätsel wie Sudoku löste, schnitt in Tests zu Aufmerksamkeit, logischem Denken und Gedächtnis besser ab als Menschen, die seltener rätselten.',
      ] },
      { baslik: 'Sudoku gegen Demenz? Zusammenhang ist nicht Ursache', paragraflar: [
        'Bei solchen Ergebnissen liest man schnell Schlagzeilen wie „Sudoku schützt vor Demenz“. Das gibt die Studie aber nicht her. Sie zeigt einen Zusammenhang: Häufiges Rätseln und bessere Testergebnisse treten gemeinsam auf. Sie zeigt nicht, dass das eine das andere verursacht.',
        'Es ist zum Beispiel auch möglich, dass Menschen, deren Denken ohnehin gut funktioniert, einfach lieber und öfter zu Rätseln greifen. Die Forschenden selbst sagen ausdrücklich nicht, dass Rätsel Demenz verhindern. Sudoku ist eine schöne Art, den Kopf zu beschäftigen, aber kein Mittel, das vor Krankheiten schützt.',
      ] },
      { baslik: 'Welche Fähigkeiten Sudoku trainiert', paragraflar: [
        'Unabhängig von Studien lässt sich gut beschreiben, was beim Lösen passiert. Ein Sudoku verlangt von dir:',
      ], liste: [
        '**Arbeitsgedächtnis:** Du merkst dir, welche Zahlen in einer Zeile, einer Spalte und einem Block schon stehen, und behältst mehrere Kandidaten gleichzeitig im Kopf.',
        '**Selektive Aufmerksamkeit:** Du konzentrierst dich auf eine Zahl oder einen Block und blendest den Rest des Gitters aus.',
        '**Logisches Schlussfolgern:** Jeder Zug folgt aus den Regeln. Wenn die 5 hier nicht stehen kann und dort auch nicht, muss sie in das dritte Feld.',
        '**Geduld:** Schwere Rätsel lösen sich nicht in einem Zug. Du lernst dranzubleiben, auch wenn es eine Weile nicht vorangeht.',
        '**Umgang mit Fehlern:** Eine falsche Zahl ist kein Drama. Du suchst den Fehler, korrigierst ihn und machst weiter.',
      ] },
      { baslik: 'Für wen ist Sudoku geeignet?', paragraflar: [
        '**Kinder** üben mit Sudoku Ordnung und Logik, ganz ohne Rechnen. Für den Einstieg eignen sich [Sudoku 4×4](seviye:mini4) und [Sudoku 6×6](seviye:mini6); Tipps für Eltern und Lehrkräfte findest du auf der Seite [Sudoku für Kinder](cocuk).',
        '**Erwachsene** nutzen ein kurzes Sudoku oft als Konzentrationspause: ein paar Minuten, in denen der Kopf bei einer einzigen Aufgabe ist, statt zwischen Nachrichten und Terminen hin und her zu springen. Ein [leichtes Sudoku](seviye:kolay) passt gut in eine Mittagspause, ein schweres eher in einen ruhigen Abend.',
        '**Ältere Menschen** schätzen Sudoku als Gehirnjogging, das man jeden Tag machen kann und dessen Schwierigkeit sich anpassen lässt, von leicht bis sehr schwer. Wer lieber auf Papier löst, findet unter [Sudoku zum Ausdrucken](yazdir) kostenlose PDFs, darunter auch 9×9-Sudokus mit großen Feldern, die sich gut lesen lassen.',
      ] },
      { baslik: 'So holst du mehr aus deinem Gehirnjogging heraus', paragraflar: [
        'Ob Sudoku dein Gehirn langfristig schützt, weiß niemand sicher. Damit es dir möglichst viel Freude und geistige Beschäftigung bringt, helfen ein paar einfache Gewohnheiten. Wenn du gerade erst anfängst, lies zuerst die [Sudoku-Anleitung](yazi:sudoku-nasil-oynanir) mit einem gelösten Beispiel.',
      ], numarali: true, liste: [
        '**Jeden Tag ein paar Minuten:** Regelmäßigkeit ist wichtiger als lange Sitzungen. Das [Sudoku des Tages](gunluk) gibt dir jeden Tag ein neues Rätsel, das für alle gleich ist.',
        '**Die Schwierigkeit langsam steigern:** Bleib auf einer Stufe, bis sie dir leichtfällt, und wechsle dann zur nächsten, zum Beispiel von [leicht](seviye:kolay) zu [mittel](seviye:orta).',
        '**Nicht raten:** Wer rät, überspringt genau das logische Denken, um das es geht. Jedes Sudoku auf MaviSudoku lässt sich ohne Raten lösen.',
        '**Für Abwechslung sorgen:** Lerne neue Techniken wie den [versteckten Single](yazi:gizli-tekli), wechsle zwischen Bildschirm und Papier oder probiere eine andere Stufe aus.',
      ], not: 'Sudoku ist ein unterhaltsames Denkspiel. Es ersetzt keine Behandlung und keinen ärztlichen Rat. Wenn du dir Sorgen um dein Gedächtnis oder deine Konzentration machst, sprich mit deiner Ärztin oder deinem Arzt.' },
    ],
  },
  'sudoku-tarihi': {
    baslik: 'Geschichte des Sudoku: wer hat Sudoku erfunden und was bedeutet der Name?',
    seoBaslik: 'Geschichte des Sudoku: Erfinder, Herkunft und Bedeutung',
    kisaAd: 'Geschichte des Sudoku',
    seviye: 'kolay',
    ozet: 'Wer hat Sudoku erfunden? Von Eulers lateinischen Quadraten über „Number Place“ und Japan bis zum weltweiten Boom: die Geschichte des Sudoku.',
    giris: 'Die Geschichte des Sudoku ist erstaunlich international: Die Grundidee geht auf einen Mathematiker des 18. Jahrhunderts zurück, das heutige Rätsel entstand in den USA, seinen Namen bekam es in Japan, und weltberühmt wurde es durch eine Londoner Zeitung. Hier erfährst du, wer Sudoku erfunden hat und was das Wort eigentlich bedeutet.',
    bolumler: [
      { baslik: 'Was bedeutet Sudoku?', paragraflar: [
        'Sudoku ist ein japanisches Wort. Es ist die Kurzform des Namens, unter dem der japanische Verlag Nikoli das Rätsel 1984 herausbrachte: „Sūji wa dokushin ni kagiru“, sinngemäß „Die Ziffern dürfen nur einzeln vorkommen“. Daraus wurde abgekürzt „Sudoku“: „Su“ steht für Zahl, „Doku“ für einzeln oder allein.',
        'Der Name beschreibt also schon die Regel: In jeder Zeile, jeder Spalte und jedem 3×3-Block darf jede Zahl nur einmal stehen. Wie das genau funktioniert, zeigt dir unsere [Sudoku-Anleitung](yazi:sudoku-nasil-oynanir) mit einem gelösten Beispiel.',
      ] },
      { baslik: 'Die Vorläufer: Euler und die lateinischen Quadrate', paragraflar: [
        'Die mathematische Grundidee ist viel älter als der Name. Im 18. Jahrhundert beschäftigte sich Leonhard Euler mit sogenannten lateinischen Quadraten: Gittern, in denen jedes Symbol in jeder Zeile und jeder Spalte genau einmal vorkommt. Ein fertig gelöstes Sudoku ist genau so ein lateinisches Quadrat, mit einer zusätzlichen Regel: Auch jeder 3×3-Block muss jede Zahl einmal enthalten.',
        'Gegen Ende des 19. Jahrhunderts druckten französische Zeitungen Zahlenrätsel, die auf magischen Quadraten beruhten und dem Sudoku schon ähnelten. Das heutige Sudoku waren sie aber noch nicht.',
      ] },
      { baslik: 'Wer hat Sudoku erfunden?', paragraflar: [
        'Das Rätsel, wie wir es heute kennen, erschien 1979 in den USA, in der Zeitschrift Dell Pencil Puzzles and Word Games. Es hieß damals „Number Place“. Als Erfinder gilt meist Howard Garns, ein Architekt im Ruhestand.',
        'Neu an „Number Place“ war die Verbindung zweier Ideen: das lateinische Quadrat mit seinen Zeilen und Spalten und dazu die neun 3×3-Blöcke. Genau diese dritte Regel macht das Rätsel so reizvoll, denn jede Zahl muss nun gleichzeitig drei Bedingungen erfüllen.',
        'Garns starb 1989. Den weltweiten Erfolg seines Rätsels hat er nicht mehr erlebt.',
      ] },
      { baslik: 'Japan gibt dem Rätsel seinen Namen: Nikoli und Maki Kaji', paragraflar: [
        '1984 brachte der japanische Rätselverlag Nikoli das Zahlenrätsel in Japan heraus und gab ihm den langen Namen, aus dem später „Sudoku“ wurde. Nikoli machte Regeln populär, die bis heute als Qualitätsmerkmal gelten: Ein Sudoku hat genau eine Lösung, und die vorgegebenen Zahlen sind symmetrisch angeordnet.',
        'Vor allem die Regel der eindeutigen Lösung prägt das Rätsel bis heute. Sie bedeutet, dass man nie raten muss: Jede Zahl lässt sich logisch herleiten. Auch die Sudokus auf MaviSudoku folgen diesem Prinzip.',
        'Nikoli-Gründer Maki Kaji wird deshalb oft als „Vater des Sudoku“ bezeichnet. Er starb 2021.',
      ] },
      { baslik: 'Der weltweite Durchbruch: Wayne Gould und The Times', paragraflar: [
        'Den Weg in den Westen ebnete Wayne Gould, ein pensionierter Richter aus Neuseeland, der in Hongkong lebte. 1997 stieß er in Tokio auf das Rätsel und schrieb danach ein Computerprogramm, das Sudokus erzeugen konnte.',
        'Am 12. November 2004 begann die Londoner Zeitung The Times, Sudokus zu veröffentlichen. Andere Zeitungen zogen schnell nach, und 2005 erlebte Sudoku einen weltweiten Boom. Im März 2006 fand im italienischen Lucca die erste Sudoku-Weltmeisterschaft statt; gewonnen hat sie die Tschechin Jana Tylová.',
      ] },
      { baslik: 'Sudoku in Zahlen: wie viele Sudokus gibt es?', paragraflar: [
        'Hinter dem einfachen Gitter steckt erstaunlich viel Mathematik. 2005 berechneten Felgenhauer und Jarvis, wie viele vollständig ausgefüllte 9×9-Gitter es gibt, die alle Regeln erfüllen. Die Zahl ist so groß, dass dir die Rätsel nie ausgehen werden.',
        'Eine andere Frage beschäftigte Fachleute lange: Wie wenige Zahlen dürfen vorgegeben sein, damit ein Sudoku trotzdem genau eine Lösung hat? 2012 bewiesen Gary McGuire und sein Team mit Computerhilfe, dass es mindestens 17 sein müssen.',
      ], tablo: { basliklar: ['Frage', 'Antwort'], satirlar: [
        ['Gültige 9×9-Sudoku-Gitter', '6.670.903.752.021.072.936.960 (Felgenhauer und Jarvis, 2005)'],
        ['Mindestzahl an Vorgaben für genau eine Lösung', '17 (Gary McGuire und Team, 2012)'],
        ['Erste Sudoku-Weltmeisterschaft', 'März 2006 in Lucca, Siegerin Jana Tylová'],
      ] } },
      { baslik: 'Sudoku heute', paragraflar: [
        'Heute gehört Sudoku zu den meistgelösten Rätseln der Welt, ob auf Papier, am Handy oder am Computer. Die Regel ist in einem Satz erklärt, und trotzdem reicht die Spannbreite von Rätseln für Kinder bis zu Aufgaben, an denen erfahrene Spieler lange knobeln. Man braucht nur einen Stift oder ein Handy und ein paar freie Minuten; Rechenkünste, Sprachkenntnisse oder Vorwissen sind nicht nötig.',
        'Auf MaviSudoku kannst du jeden Tag das [Sudoku des Tages](gunluk) lösen und dich in der Rangliste vergleichen, zwischen acht Stufen von [leicht](seviye:kolay) bis [extrem](seviye:ekstrem) wählen oder [Sudokus zum Ausdrucken](yazdir) herunterladen. Für die Jüngsten gibt es [Sudoku für Kinder](cocuk) mit kleinen 4×4- und 6×6-Gittern.',
      ] },
    ],
  },
};
