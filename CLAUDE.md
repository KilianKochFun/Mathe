# Mathe — Aufgaben mit Tipps, Lösungen und Karteikarten

Statische Seite (Vanilla JS, ES-Module, kein Framework) auf GitHub Pages:
https://kiliankochfun.github.io/Mathe/. Alles ist ohne Konto lesbar und nutzbar.
Direkt auf `main` arbeiten; ein Push ist live.

## Aufgaben hinzufügen

**Nur einpflegen, was Kilian ausdrücklich nennt** (25.12.2026). Nichts von selbst
aus den Obsidian-Notizen übernehmen, keine persönlichen Notizen oder Fehlerlisten.

1. Datei `aufgaben/<id>.md` anlegen (Vorlage: `aufgaben/benford-1.md`).
   Kopf: `titel`, `studium` (Bachelor/Master), `gebiet` und `thema` (aus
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

## Bedienung

- Pedale nach Lage: links A, Mitte B, rechts C (Tasten a, b, c).
  Aufgabe: A/C voriger/nächster Teil, B klappt Tipp → Ergebnis → Lösung auf.
  Karte: B aufdecken, dann A richtig, C falsch und sofort weiter; auf der
  nächsten Karte holt C die letzte zurück (wie auf der Mandarin-Seite).
- Karten: Abstände 1, 3, 7, 14, 30, 90, 180 Tage (`js/karten.js`), falsch → Stufe 1.
  Nur die erste Antwort einer Runde zählt.
- Lernstand: localStorage `mathe-stand` (`js/speicher.js`).

## Dateien

`js/app.js` Seiten · `js/text.js` Markdown + KaTeX · `js/karten.js` Abstände ·
`js/speicher.js` Lernstand · `js/gebiete.js` Einteilung · `scripts/bauen.mjs`
liest die Aufgaben · `vendor/katex/` KaTeX 0.19.2 (MIT).
