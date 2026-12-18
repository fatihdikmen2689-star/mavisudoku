/** Almanca gizlilik ve çerez metinleri: Türkçe metindeki uygulamaların DSGVO çerçevesinde anlatımı */
import type { Icerik } from './tip.ts';
import { VERI_SORUMLUSU as V } from '../../icerik/yasal.ts';

const sorumlu = [V.ad || 'MaviSudoku', V.adres ? `Anschrift: ${V.adres} (Türkei)` : ''].filter(Boolean).join(', ');

export const DE_YASAL: Pick<Icerik, 'gizlilik' | 'cerezler'> = {
  gizlilik: {
    baslik: 'Datenschutzerklärung',
    aciklama: 'Welche Daten MaviSudoku verarbeitet, zu welchem Zweck und auf welcher Rechtsgrundlage, wie lange sie gespeichert werden und welche Rechte du nach der DSGVO hast.',
    h1: 'Datenschutzerklärung',
    ozet: 'Hier erklären wir, welche Daten wir verarbeiten, wenn du MaviSudoku nutzt, warum und wie, gemäß der Datenschutz-Grundverordnung (DSGVO).',
    bolumler: [
      { id: 'kurz', baslik: 'Kurz gesagt', liste: [
        'Du kannst ohne Anmeldung spielen. Wir fragen weder nach Name, Telefonnummer noch Geburtsdatum. Meldest du dich mit E-Mail an, speichern wir nur **deine E-Mail-Adresse** und einen nicht umkehrbaren Hash deines Passworts; wir schicken dir keine Werbung und keine Newsletter.',
        'Mit deinem ersten Sudoku bekommst du einen zufälligen **Spitznamen** und eine Spieler-ID, die in deinem Browser gespeichert wird; damit funktionieren Rangliste und Spielräume.',
        'Wählst du „Mit Google fortfahren“, erhalten wir von Google nur die feste Kennnummer deines Kontos. **Deine E-Mail und deinen Namen erhalten wir nicht.**',
        'Statistiken wie Seitenaufrufe speichern wir in unserem System nur als Tagessummen. Außerdem nutzen wir Google Analytics; dessen Cookies werden nur gesetzt, wenn du „Alle akzeptieren“ wählst.',
        'Wir verkaufen deine Daten nicht. Du kannst dein Konto jederzeit auf der Profilseite löschen.',
      ] },
      { id: 'verantwortlicher', baslik: 'Verantwortlicher', paragraflar: [`Verantwortlich: **${sorumlu}**. Für Fragen zum Datenschutz: **${V.kvkkEposta}**.`] },
      { id: 'daten', baslik: 'Welche Daten wir verarbeiten', tablo: { basliklar: ['Daten', 'Wann'], satirlar: [
        ['**Spielerdaten:** zufällige ID, Spitzname, Hash des Sitzungsschlüssels (nicht der Schlüssel selbst), Erstellungsdatum und letzter Besuch', 'Wenn du dein erstes Sudoku beendest, einen Raum betrittst oder einen Spitznamen wählst'],
        ['**E-Mail und Passwort-Hash** (nie das Passwort selbst; es wird mit scrypt und Salt gehasht) sowie der Hash eines Einmal-Links, der 1 Stunde gilt, wenn du das Zurücksetzen anforderst', 'Nur wenn du dich mit E-Mail und Passwort anmeldest oder das Zurücksetzen anforderst'],
        ['**Google-Kennnummer** (nur die sogenannte „sub“, fest für dein Konto)', 'Nur wenn du „Mit Google fortfahren“ wählst'],
        ['**Ergebnisse:** Sudoku-Nummer, Stufe, Zeit, Fehler, Tipps, Punkte und Datum', 'Wenn du ein Sudoku beendest'],
        ['**Spielräume mit Freunden:** Raumcode, Teilnahme, ausgefüllte Felder, Endzeit, Chatnachrichten im Raum und Emoji-Reaktionen', 'Wenn du einen Raum betrittst oder darin schreibst'],
        ['**Technische Daten:** IP-Adresse, Browser, Zeit und Adresse der Anfrage', 'Bei jeder Anfrage, in den Serverprotokollen des Hosting-Anbieters, um Missbrauch zu verhindern'],
      ] }, paragraflar: ['Die Zahlen zu Seitenaufrufen, gestarteten Spielen und heruntergeladenen PDFs werden nur als Tagessummen gespeichert, ohne Bezug zu einer Person; sie sind keine personenbezogenen Daten.'] },
      { id: 'zwecke', baslik: 'Zwecke und Rechtsgrundlagen', tablo: { basliklar: ['Zweck', 'Rechtsgrundlage (Art. 6 DSGVO)'], satirlar: [
        ['Das Spiel anbieten, Ergebnisse speichern, Punkte und Ranglisten berechnen, Räume betreiben, auf mehreren Geräten als derselbe Spieler weiterspielen, Anmeldung und Versand der E-Mail zum Zurücksetzen des Passworts', 'Erfüllung des von dir gewünschten Dienstes (Art. 6 Abs. 1 lit. b)'],
        ['Betrug und Missbrauch verhindern, unangemessene Spitznamen ändern und die Sicherheit der Website schützen', 'Berechtigtes Interesse (Art. 6 Abs. 1 lit. f)'],
        ['Gesetzliche Pflichten erfüllen (zum Beispiel Anfragen von Behörden)', 'Rechtliche Verpflichtung (Art. 6 Abs. 1 lit. c)'],
        ['Personalisierte Werbung und Statistiken mit Cookies', 'Einwilligung (Art. 6 Abs. 1 lit. a, § 25 TDDDG): nur wenn du im Cookie-Hinweis „Alle akzeptieren“ wählst'],
      ] } },
      { id: 'geraet', baslik: 'Auf deinem Gerät gespeicherte Daten', paragraflar: ['Angefangene Sudokus, Bestzeiten und deine Serie liegen im lokalen Speicher deines Browsers (localStorage) und werden nicht an uns gesendet; gesendet wird nur das Ergebnis beendeter Sudokus. Die Cookies, die wir nutzen, findest du in der [Cookie-Richtlinie](cerezler).'] },
      { id: 'empfaenger', baslik: 'An wen wir Daten weitergeben', liste: [
        '**Hosting- und Datenbankanbieter:** Die Website läuft bei Railway, die Daten liegen in einer über Vercel bereitgestellten PostgreSQL-Datenbank. Deren Server können außerhalb des Europäischen Wirtschaftsraums liegen; Daten werden nur übermittelt, soweit es für den Dienst nötig ist, und mit den von der DSGVO verlangten Garantien (etwa Standardvertragsklauseln).',
        '**E-Mail-Versanddienst (Resend oder Hostinger):** nur um dir die E-Mail zum Zurücksetzen des Passworts zu schicken.',
        '**Google:** für die Anmeldung, wenn du „Mit Google fortfahren“ wählst; für die Werbedienste von Google, wenn Anzeigen erscheinen (personalisiert nur mit deiner Einwilligung); und für die Statistiken von Google Analytics (Cookies nur mit deiner Einwilligung).',
        '**Behörden:** nur wenn das Gesetz es verlangt.',
      ], paragraflar: ['Wir verkaufen oder vermieten deine Daten nicht zu kommerziellen Zwecken an Dritte.'] },
      { id: 'sichtbar', baslik: 'Für alle sichtbare Angaben', paragraflar: ['In Ranglisten und Räumen sind nur dein **Spitzname**, deine Punkte und deine Zeit zu sehen; was du im Chat eines Raums schreibst, sehen die Spieler dieses Raums. Links, Telefonnummern, E-Mail-Adressen und Social-Media-Konten werden im Chat blockiert. Wir empfehlen, nicht deinen echten Namen als Spitznamen zu verwenden.'] },
      { id: 'kinder', baslik: 'Kinder', paragraflar: ['Die Stufen Mini 4×4 und 6×6 sowie die Seiten zum Ausdrucken sind für Kinder gedacht und zeigen keine Werbung. Zum Spielen fragen wir weder nach Alter, Name noch Kontaktdaten; die Anmeldung mit E-Mail ist freiwillig, und wir empfehlen, dass Kinder unter 16 Jahren dies nur mit Wissen ihrer Eltern tun.'] },
      { id: 'speicherdauer', baslik: 'Speicherdauer und Löschung', liste: [
        'Spielerdaten und Ergebnisse werden gespeichert, bis du dein Konto löschst oder bis wir feststellen, dass es 2 Jahre nicht genutzt wurde.',
        'Mit **„Mein Konto löschen“** auf der Profilseite werden dein Spitzname, deine E-Mail, dein Passwort-Hash, deine Google-Verknüpfung und alle Ergebnisse endgültig gelöscht.',
        'Spielräume werden nach 7 Tagen automatisch gelöscht, zusammen mit ihren Nachrichten.',
        'Serverprotokolle werden für die Dauer des Hosting-Anbieters aufbewahrt (meist einige Wochen).',
      ] },
      { id: 'sicherheit', baslik: 'Sicherheit', paragraflar: ['Die Verbindungen sind verschlüsselt (HTTPS). Von deinem Sitzungsschlüssel speichern wir nur einen Hash. Der Zugriff auf die Datenbank ist auf berechtigte Personen beschränkt.'] },
      { id: 'rechte', baslik: 'Deine Rechte', paragraflar: [
        'Nach der DSGVO hast du das Recht auf Auskunft, Berichtigung, Löschung, Einschränkung der Verarbeitung, Datenübertragbarkeit und Widerspruch. Eine Einwilligung kannst du jederzeit widerrufen; die bis dahin erfolgte Verarbeitung bleibt davon unberührt.',
        `Schreib uns an **${V.kvkkEposta}**; zur Identifizierung reicht dein Spitzname. Wir antworten kostenlos innerhalb eines Monats. Bist du nicht zufrieden, kannst du dich bei einer Datenschutz-Aufsichtsbehörde beschweren, in Deutschland etwa bei der Behörde deines Bundeslandes.`,
      ] },
      { id: 'aenderungen', baslik: 'Änderungen', paragraflar: ['Wenn wir diesen Text aktualisieren, ändern wir das Datum bei „Zuletzt aktualisiert“. Wichtige Änderungen kündigen wir auf der Website an.'] },
    ],
  },
  cerezler: {
    baslik: 'Cookie-Richtlinie',
    aciklama: 'Die Cookies und der Browser-Speicher, die MaviSudoku nutzt: wofür sie da sind, wie lange sie gelten und wie du deine Auswahl änderst.',
    h1: 'Cookie-Richtlinie',
    ozet: 'Wir nutzen wenige Cookies, die für den Betrieb der Website nötig sind. Cookies für Werbung und Statistik nutzen wir nur, wenn du zustimmst.',
    bolumler: [
      { id: 'was', baslik: 'Was ist ein Cookie?', paragraflar: ['Ein Cookie ist eine kleine Textdatei, die eine Website in deinem Browser speichert. Sie dient dazu, dich wiederzuerkennen, deine Einstellungen zu speichern oder die Sicherheit zu schützen.'] },
      { id: 'notwendig', baslik: 'Notwendige Cookies', paragraflar: ['Ohne diese Cookies funktioniert die Website nicht richtig; sie hängen nicht von deiner Einwilligung ab.'], tablo: { basliklar: ['Cookie', 'Zweck', 'Dauer'], satirlar: [
        ['ms_oyuncu', 'Deine Spieler-ID: erkennt, dass deine Ergebnisse und Punkte dir gehören', '400 Tage'],
        ['ms_cerez', 'Speichert deine Cookie-Auswahl', '180 Tage'],
        ['ms_google_durum', 'Verhindert gefälschte Anfragen bei der Anmeldung mit Google (nur während der Anmeldung)', '10 Minuten'],
        ['ms_yonetim', 'Sitzung im Verwaltungsbereich, nur für die Betreiber der Website', '12 Stunden'],
      ] } },
      { id: 'speicher', baslik: 'Browser-Speicher', paragraflar: ['Angefangene Sudokus, Bestzeiten und die tägliche Serie werden im lokalen Speicher deines Browsers gespeichert (localStorage, Einträge, die mit „ms:“ beginnen). Sie werden nicht an uns gesendet; du kannst sie löschen, indem du die Browserdaten entfernst.'] },
      { id: 'werbung', baslik: 'Werbe-Cookies', paragraflar: ['Die Website finanziert sich über Werbung. Wenn Anzeigen erscheinen, können die Werbedienste von Google Cookies verwenden. Wählst du **„Alle akzeptieren“**, werden Anzeigen nach deinen Interessen personalisiert; wählst du **„Nur notwendige“**, werden nicht personalisierte Anzeigen angefordert. Bevor du wählst, wird keine Anzeige angefordert. Auf den Kinderseiten gibt es keine Werbung.'] },
      { id: 'statistik', baslik: 'Statistik (Google Analytics)', paragraflar: ['Wir nutzen Google Analytics, um zu verstehen, wie die Website genutzt wird (welche Seiten aufgerufen werden, aus welchem Land oder welcher Stadt und mit welchem Gerät, in zusammengefassten Daten). Wählst du **„Alle akzeptieren“**, setzt Google Analytics die Cookies _ga und _ga_* (bis zu 2 Jahre). Wählst du **„Nur notwendige“** oder hast du noch nicht gewählt, wird kein Cookie gesetzt, und Google erhält nur cookielose Zählsignale ohne Kennungen. Wir identifizieren dich mit diesen Daten nicht und verkaufen sie nicht für Werbung.'] },
      { id: 'auswahl', baslik: 'Auswahl ändern', paragraflar: ['Du kannst deine Auswahl jederzeit mit dieser Schaltfläche oder über den Link „Cookies“ unten auf jeder Seite ändern.'], tercihDugmesi: true },
    ],
  },
};
