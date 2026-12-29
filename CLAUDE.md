# Mathe — Aufgaben mit Tipps, Lösungen und Karteikarten

Statische Seite (Vanilla JS, ES-Module, kein Framework) auf GitHub Pages:
https://kiliankochfun.github.io/Mathe/. Alles ist ohne Konto lesbar und nutzbar.
Direkt auf `main` arbeiten; ein Push ist live.

## Aufgaben hinzufügen

**Nur einpflegen, was Kilian ausdrücklich nennt** (25.12.2026). Nichts von selbst
aus den Obsidian-Notizen übernehmen, keine persönlichen Notizen oder Fehlerlisten.

1. Datei `aufgaben/<id>.md` anlegen (Vorlage: `aufgaben/benford-1.md`).
   Kopf: `titel`, `studium` (Bachelor/Master/Forschung, auf der Seite „Niveau“; Forschung = folgt einem aktuellen Paper), `gebiet` und `thema` (aus
   `js/gebiete.js`), `umfang` (kurz/mittel/lang), optional `reihe` + `nummer`.
   Danach Einleitung, je Teil `## (a)` mit Frage, `### Tipp`, `### Ergebnis`,
   `### Lösung` (Lösung ist Pflicht).
2. `npm run bauen` schreibt `aufgaben.json`, das lädt die Seite.
3. `npm test` prüft Aufbau und jede Formel.

- Die `id` und der Teil-Name (`benford-1:a`) sind der Schlüssel im Lernstand:
  nie umbenennen, sonst geht der Stand der Nutzer verloren.
- Jeder Teil ist eine Karteikarte. Er muss mit der Einleitung allein
  verständlich sein.
- Lange Formeln mit `aligned` umbrechen: Am Handy sind etwa 300 px Platz.
- Stil: rigoros, Idee zuerst, wenige Schritte, keine überflüssigen Variablen.
  Zahlen vorher nachrechnen.
- Neues Thema: in `js/gebiete.js` eintragen. Leere Themen zeigt die Seite nicht.

## Übersicht (Kilian, 29.12.2026: „sehr unübersichtlich, wenn man einfach hoch und runter scrollen soll“)

- Oben Gebiet anklicken, darunter Thema, dann zugeklappte Reihen. Eine Reihe bleibt
  immer ganz: Sie erscheint in jedem Thema, zu dem eine ihrer Aufgaben gehört, unter
  „Alle“ einmal beim Thema ihrer Aufgabe 1. Logik in `js/reihen.js`.
- Jede Auswahl hat eine Adresse: `#/g/differentialgleichungen/variationsrechnung`.
  „← Übersicht“ führt zur letzten Auswahl zurück, die Reihe bleibt offen.

## Bedienung

- Pedale nach Lage: links A, Mitte B, rechts C (Tasten a, b, c).
  Aufgabe: A/C voriger/nächster Teil, B klappt Tipp → Ergebnis → Lösung auf.
  Karte: B aufdecken, dann A richtig, C falsch und sofort weiter; auf der
  nächsten Karte holt C die letzte zurück (wie auf der Mandarin-Seite).
- Karten: Abstände 1, 3, 7, 14, 30, 90, 180 Tage (`js/karten.js`), falsch → Stufe 1.
  Nur die erste Antwort einer Runde zählt.

## Lernstand und Konto

- Ohne Konto: localStorage `mathe-stand`, es wird nichts nach außen geschickt.
- Mit Konto: **dieselben Zugänge wie auf der Mandarin-Seite** (gleiches
  Supabase-Projekt, Kilian 25.12.2026). Keine Registrierung, sie ist im Projekt
  gesperrt und soll es bleiben: Wer ein Konto hat, sieht dort auch die Vokabeln.
- Beide Seiten liegen unter derselben Adresse und teilen sich die Anmeldung im
  Browser. An- und Abmelden gilt also für beide.
- Tabelle `mathe_stand` (`supabase/migrations/`), jeder sieht nur eigene Zeilen.
  Migrationen im Ordner `../Russisch` einspielen, dort liegt der Zugang:
  `node scripts/migrate.mjs ../Mathe/supabase/migrations/<datei>.sql`
- Abgleich je Teilaufgabe, die spätere Änderung gewinnt. Ohne Netz bleibt alles
  lokal und wird nachgereicht.
- Test mit Browser und Testkonto (nicht gleichzeitig mit dem der Mandarin-Seite):
  `node --env-file=../Russisch/.env tests/konto.mjs`

## Dateien

`js/app.js` Seiten · `js/reihen.js` Gebiete, Themen, Reihen · `js/text.js` Markdown + KaTeX · `js/karten.js` Abstände ·
`js/stand.js` Lernstand als Daten · `js/speicher.js` Lernstand im Browser ·
`js/konto.js` Login und Abgleich · `js/gebiete.js` Einteilung · `scripts/bauen.mjs`
liest die Aufgaben · `vendor/katex/` KaTeX 0.19.2 (MIT).
