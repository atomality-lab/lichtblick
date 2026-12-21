# Lichtblick v0.5.0

## Start
ZIP entpacken und den gesamten Inhalt mit index.html direkt im gewünschten Verzeichnis auf einem statischen HTTPS-Webserver bereitstellen. Keine Installation von Paketen, keine Schlüssel. Zum Testen am PC im entpackten Ordner mit Python 3 „python -m http.server 8000“ starten und http://localhost:8000/ aufrufen. Ein Doppelklick auf index.html reicht für die Offline-Funktion nicht aus.

Am iPhone oder iPad die HTTPS-Adresse in Safari öffnen, Teilen und „Zum Home-Bildschirm“ wählen. Auf Android in Chrome im Menü die App installieren. Zuerst die installierte App online öffnen, damit alle Bilder zwischengespeichert werden. Dann offline erneut öffnen.

## Bedienung
Links speicherst du einen Favoriten, mittig wechselst du den Tagesgedanken. Rechts öffnest du die freiwillige Challenge. Das Herz zeigt in Gold an, dass du sie angesehen hast. Ein gefülltes Herz bedeutet erledigt. Tippe auf das Bild für die Ruheansicht und erneut zum Einblenden.

Unter dem Zahnrad kannst du Fotos, Gedanken und Challenges hinzufügen. Eigene Fotos werden als JPEG mit maximal 1920 Pixeln Kantenlänge gespeichert. Die Schalter für die mitgelieferten Inhalte erscheinen, sobald du eigene Einträge hast. Mit nur einem aktiven Eintrag bleibt dieser erhalten. Der Tag richtet sich nach dem lokalen Kalender. Eigene Inhalte und Favoriten bleiben im lokalen Browserprofil. Sichere Originale separat, denn beim Löschen der Websitedaten können deine Einträge verloren gehen.

## Inhalt und Ausblick
130 Gedanken einschließlich 20 literarischer Auszüge (Autor und Werk jeweils am Text, Zeilenumbrüche und Schreibweisen teils angepasst), 50 Challenges, sechs Kartenformen und zehn KI-generierte Naturmotive. Die Hintergrundmotive sind für kleine Bildschirme gedacht. Für größere Displays kannst du eigene hochauflösende Fotos verwenden.


## Update von v0.1.0
Alle App-Dateien am bisherigen Ort ersetzen. Adresse, Pfad und Browserprofil beibehalten. Die Websitedaten behalten. Einmal online öffnen, kurz warten, alle Lichtblick-Fenster und Tabs schließen und erneut öffnen. Die Version steht unten in den Einstellungen. Eigene Einträge ohne Kategorie erhalten „Eigene“. Fotos nutzen die bisherige lokale Datenbank.

## Neu in v0.2.0
Unter Meine Gedanken oder Meine Challenges findest du die Suche und den Import. Die Listenfilter wirken nur beim Stöbern. Über „Tägliche Auswahl“ bestimmst du die Kategorien für den nächsten automatischen oder manuellen Wechsel. Neue Kategorien sind zunächst aktiv. Wenn du den letzten passenden Eintrag löschst oder umsortierst, wird die Auswahl wieder geöffnet. Favoriten lassen sich anzeigen, durchsuchen und kopieren.

Unter „Importieren“ kannst du Text einfügen oder eine lokale Datei wählen. Gedanken.csv und Challenges.txt sind Beispiele und müssen nicht auf den Server. Eigene Dateien bitte nur direkt in der App auswählen. Eine TXT-Datei enthält einen Eintrag je Zeile. Für Excel nutze CSV UTF-8 mit Kopfzeile Text, Kategorie und Autor, getrennt durch Komma oder Semikolon. Nur Text ist Pflicht. Höchstens 160 Zeichen für den Text, 35 für die Kategorie und 50 für Autor oder Quelle. Maximal 2 MB pro Datei. Die Vorschau zeigt vier Beispiele und zählt doppelte sowie ungültige Einträge. Gleicher Text wird auch bei anderer Kategorie oder Quelle übersprungen. Erst „Übernehmen“ speichert die gültigen neuen Einträge lokal.

## Neu in v0.3.0 · Gestaltung
Ersetze für das Update von v0.2.0 die Dateien im gleichen Webverzeichnis. Öffne Lichtblick online, schließe danach alle Lichtblick-Fenster und öffne die App erneut. In den Einstellungen steht unten v0.3.0. Behalte deine Websitedaten. Der Speicherort für Texte, Favoriten und Fotos bleibt gleich.

Öffne das Zahnrad und „Gestaltung“. Du kannst unter fünf Schriftstilen, sechs Farbkombinationen und neun Formen wählen. Die Schriften kommen vom Gerät und können je nach System anders aussehen. Der Regler legt die maximale Schriftgröße fest. Für lange Texte reduziert die App die Schriftgröße. Die Deckkraft reicht von 65 bis 100 Prozent. Auf unruhigen Fotos empfiehlt sich eine hohe Deckkraft.

Wähle mehrere Formen für zufällige Wechsel oder eine feste Form über das Auswahlfeld. Die Vorschau zeigt den heutigen Text auf deinem Foto. Mit dem Formnamen unten blätterst du durch die Auswahl. „‹ Gestaltung“ führt zurück. Speichern übernimmt das Design und die zuletzt betrachtete Form. Die nächste zufällige Form erscheint beim erneuten Öffnen. Abbrechen verwirft den Entwurf. „Standard wiederherstellen“ setzt nur die Gestaltung zurück und wird erst mit Speichern wirksam. Die Tageschallenge behält ihre vertraute Darstellung.

## Neu in v0.4.0 · Datensicherung

Ersetze die Dateien am bisherigen Ort, öffne die App online, schließe nach dem Laden alle Lichtblick-Fenster und öffne sie erneut. Prüfe unten in den Einstellungen die Version v0.5.0. Behalte beim Update den Browser, die Webadresse und die Websitedaten bei.

1. Wähle im Zahnrad „Datensicherung“ und dann „Sicherung erstellen“.
2. Tippe auf „Datei speichern“. Bewahre die Datei mit der Endung .lichtblick privat auf, möglichst auch auf einem zweiten Gerät. Sie ist unverschlüsselt. Fertige nach wichtigen Änderungen eine neue Sicherung an.
3. Zum Prüfen wählst du die gespeicherte Datei unter „Wiederherstellen“ aus. Lichtblick prüft die Integrität der Daten und Fotos. Vergleiche Datum, Anzahl der Inhalte und Farbwelt. Du kannst die Vorschau ohne Änderungen schließen.
4. Zum Übertragen auf ein anderes Gerät öffnest du dort Lichtblick v0.5.0 und wählst dieselbe Datei aus. Sichere bei Bedarf zuerst den dortigen Stand. Schließe weitere Lichtblick-Fenster. Erst „Stand ersetzen“ und die anschließende Bestätigung ersetzen alle bisherigen Daten. Es gibt keine Zusammenführung.
5. Die Fotos werden vor dem Umschalten separat gespeichert. Halte dafür zusätzlich freien Speicherplatz in Größe der Fotos bereit. Lass Lichtblick währenddessen geöffnet.

Enthalten sind eigene Gedanken und Challenges mit Kategorien, eigene Fotos in der von Lichtblick gespeicherten Qualität, Favoriten, Filter, Gestaltung, zuletzt verwendete Inhalte und der Tagesstand. Mitgelieferte Texte und Bilder gehören zur App und werden über ihre Kennungen zugeordnet. Bei einer älteren Sicherung beginnt nach dem Einlesen ein neuer Tag. Die Sicherung ist manuell und funktioniert ohne Benutzerkonto. Verwende nur vertrauenswürdige eigene Sicherungen. Die Prüfsummen erkennen Beschädigungen, bestätigen aber keine Herkunft.

## v0.5.0 · Lenk mich ab

Sichere vor dem Update den bisherigen Stand über die Datensicherung. Ersetze die Dateien im gleichen Webverzeichnis und behalte die Websitedaten. Schließe nach dem ersten Online-Aufruf alle Fenster von Lichtblick und öffne die App erneut.

Das Funkeln rechts neben dem Herzen öffnet eine kurze Aufgabe. Weiß bedeutet ungeöffnet, Gold angesehen und ausgefüllt erledigt. „Andere Idee“ wechselt nur die Ablenkung. Jede neue Idee lässt sich unabhängig von der Challenge erledigen. Am Folgetag beginnt die Auswahl neu.

Im Zahnrad unter „Lenk mich ab“ kannst du die Aufgaben durchsuchen, Kategorien auswählen und deine eigenen Ideen ergänzen. Der CSV-Export enthält nur deine eigenen Ideen. Diese Datei kannst du im gleichen Bereich wieder importieren. Die vollständige Datensicherung enthält auch deine Ablenkungen und deren Status. Sicherungen aus v0.4.0 lassen sich übernehmen.

## Icon vor dem Hochladen auswählen

Abendrot ist voreingestellt. Für einen anderen Verlauf kopiere beide PNG-Dateien aus Icons/Nachtblau, Icons/Rosa oder Icons/Salbei in den Hauptordner neben index.html und ersetze dort 192.png und 512.png. Der Ordner Icons muss nicht auf den Server. Bereits installierte Verknüpfungen können zunächst das alte Symbol behalten. Die Darstellung der Ecken hängt vom Gerät ab.
