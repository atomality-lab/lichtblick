# Lichtblick v0.3.0

## Start
ZIP entpacken und den gesamten Inhalt mit index.html direkt im gewünschten Verzeichnis auf einem statischen HTTPS-Webserver bereitstellen. Keine Installation von Paketen, keine Schlüssel. Zum Testen am PC im entpackten Ordner mit Python 3 „python -m http.server 8000“ starten und http://localhost:8000/ aufrufen. Ein Doppelklick auf index.html reicht für die Offline-Funktion nicht aus.

Am iPhone oder iPad die HTTPS-Adresse in Safari öffnen, Teilen und „Zum Home-Bildschirm“ wählen. Auf Android in Chrome im Menü die App installieren. Zuerst die installierte App online öffnen, damit alle Bilder zwischengespeichert werden. Dann offline erneut öffnen.

## Bedienung
Links speicherst du einen Favoriten, mittig wechselst du den Tagesgedanken. Rechts öffnest du die freiwillige Challenge. Das Herz zeigt in Gold an, dass du sie angesehen hast. Ein gefülltes Herz bedeutet erledigt. Tippe auf das Bild für die Ruheansicht und erneut zum Einblenden.

Unter dem Zahnrad kannst du Fotos, Gedanken und Challenges hinzufügen. Eigene Fotos werden als JPEG mit maximal 1920 Pixeln Kantenlänge gespeichert. Die Schalter für die mitgelieferten Inhalte erscheinen, sobald du eigene Einträge hast. Mit nur einem aktiven Eintrag bleibt dieser erhalten. Der Tag richtet sich nach dem lokalen Kalender. Eigene Inhalte und Favoriten bleiben im lokalen Browserprofil. Sichere Originale separat, denn beim Löschen der Websitedaten können deine Einträge verloren gehen.

## Inhalt und Ausblick
130 Gedanken einschließlich 20 literarischer Auszüge (Autor und Werk jeweils am Text, Zeilenumbrüche und Schreibweisen teils angepasst), 50 Challenges, sechs Kartenformen und zehn KI-generierte Naturmotive. Die Hintergrundmotive sind für kleine Bildschirme gedacht. Für größere Displays kannst du eigene hochauflösende Fotos verwenden.

Geplant sind Datensicherung, Push-Erinnerungen, Journal-Export und „Heute brauche ich …“ mit Impulsen nach Stimmung. Bei späteren Änderungen auch die Cache-Version in sw.js erhöhen.

## Update von v0.1.0
Alle App-Dateien am bisherigen Ort ersetzen. Adresse, Pfad und Browserprofil beibehalten. Die Websitedaten behalten. Einmal online öffnen, kurz warten, alle Lichtblick-Fenster und Tabs schließen und erneut öffnen. Die Version steht unten in den Einstellungen. Eigene Einträge ohne Kategorie erhalten „Eigene“. Fotos nutzen die bisherige lokale Datenbank.

## Neu in v0.2.0
Unter Meine Gedanken oder Meine Challenges findest du die Suche und den Import. Die Listenfilter wirken nur beim Stöbern. Über „Tägliche Auswahl“ bestimmst du die Kategorien für den nächsten automatischen oder manuellen Wechsel. Neue Kategorien sind zunächst aktiv. Wenn du den letzten passenden Eintrag löschst oder umsortierst, wird die Auswahl wieder geöffnet. Favoriten lassen sich anzeigen, durchsuchen und kopieren.

Unter „Importieren“ kannst du Text einfügen oder eine lokale Datei wählen. Gedanken.csv und Challenges.txt sind Beispiele und müssen nicht auf den Server. Eigene Dateien bitte nur direkt in der App auswählen. Eine TXT-Datei enthält einen Eintrag je Zeile. Für Excel nutze CSV UTF-8 mit Kopfzeile Text, Kategorie und Autor, getrennt durch Komma oder Semikolon. Nur Text ist Pflicht. Höchstens 160 Zeichen für den Text, 35 für die Kategorie und 50 für Autor oder Quelle. Maximal 2 MB pro Datei. Die Vorschau zeigt vier Beispiele und zählt doppelte sowie ungültige Einträge. Gleicher Text wird auch bei anderer Kategorie oder Quelle übersprungen. Erst „Übernehmen“ speichert die gültigen neuen Einträge lokal.

## Neu in v0.3.0 · Gestaltung
Ersetze für das Update von v0.2.0 die Dateien im gleichen Webverzeichnis. Öffne Lichtblick online, schließe danach alle Lichtblick-Fenster und öffne die App erneut. In den Einstellungen steht unten v0.3.0. Behalte deine Websitedaten. Der Speicherort für Texte, Favoriten und Fotos bleibt gleich.

Öffne das Zahnrad und „Gestaltung“. Du kannst unter fünf Schriftstilen, sechs Farbkombinationen und neun Formen wählen. Die Schriften kommen vom Gerät und können je nach System anders aussehen. Der Regler legt die maximale Schriftgröße fest. Für lange Texte reduziert die App die Schriftgröße. Die Deckkraft reicht von 65 bis 100 Prozent. Auf unruhigen Fotos empfiehlt sich eine hohe Deckkraft.

Wähle mehrere Formen für zufällige Wechsel oder eine feste Form über das Auswahlfeld. Die Vorschau zeigt den heutigen Text auf deinem Foto. Mit dem Formnamen unten blätterst du durch die Auswahl. „‹ Gestaltung“ führt zurück. Speichern übernimmt das Design und die zuletzt betrachtete Form. Die nächste zufällige Form erscheint beim erneuten Öffnen. Abbrechen verwirft den Entwurf. „Standard wiederherstellen“ setzt nur die Gestaltung zurück und wird erst mit Speichern wirksam. Die Tageschallenge behält ihre vertraute Darstellung.
