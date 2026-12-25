// Liest aufgaben/*.md und schreibt aufgaben.json (das lädt die Seite).
//   npm run bauen
// Aufbau einer Datei: siehe CLAUDE.md, Beispiel aufgaben/benford-1.md.

import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL, fileURLToPath } from 'node:url';
import { STUDIUM, GEBIETE, UMFANG } from '../js/gebiete.js';

const WURZEL = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const ABSCHNITTE = { Tipp: 'tipp', Ergebnis: 'ergebnis', 'Lösung': 'loesung' };

export function parse(id, text) {
  const fehler = t => { throw new Error(`${id}: ${t}`); };
  const m = text.match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/) || fehler('Kopf zwischen --- fehlt');
  const kopf = Object.fromEntries(m[1].split('\n').map(z => { const i = z.indexOf(':'); return [z.slice(0, i).trim(), z.slice(i + 1).trim()]; }));
  for (const k of ['titel', 'studium', 'gebiet', 'thema', 'umfang']) if (!kopf[k]) fehler(`„${k}“ fehlt im Kopf`);
  if (!STUDIUM.includes(kopf.studium)) fehler(`studium „${kopf.studium}“ gibt es nicht (${STUDIUM.join(', ')})`);
  if (!UMFANG.includes(kopf.umfang)) fehler(`umfang „${kopf.umfang}“ gibt es nicht (${UMFANG.join(', ')})`);
  if (!GEBIETE[kopf.gebiet]?.includes(kopf.thema)) fehler(`„${kopf.gebiet} / ${kopf.thema}“ steht nicht in js/gebiete.js`);
  const [einleitung, ...stuecke] = m[2].split(/^## /m);
  if (!stuecke.length) fehler('keine Teilaufgabe (## …)');
  const teile = stuecke.map(s => {
    const [titelZeile] = s.split('\n', 1);
    const [frage, ...rest] = s.slice(titelZeile.length).split(/^### /m);
    const teil = { id: titelZeile.replace(/[()\s]/g, ''), frage: frage.trim() };
    if (!teil.id || !teil.frage) fehler(`Teil „${titelZeile}“ ist leer`);
    for (const r of rest) {
      const [name] = r.split('\n', 1);
      const feld = ABSCHNITTE[name.trim()] || fehler(`Abschnitt „${name}“ unbekannt`);
      teil[feld] = r.slice(name.length).trim();
    }
    if (!teil.loesung) fehler(`Teil (${teil.id}) hat keine Lösung`);
    return teil;
  });
  if (new Set(teile.map(t => t.id)).size !== teile.length) fehler('Teil-Name doppelt');
  return { id, ...kopf, nummer: Number(kopf.nummer) || 0, einleitung: einleitung.trim(), teile };
}

export function alle() {
  const ordner = path.join(WURZEL, 'aufgaben');
  return fs.readdirSync(ordner).filter(f => f.endsWith('.md')).sort()
    .map(f => parse(f.slice(0, -3), fs.readFileSync(path.join(ordner, f), 'utf8')));
}

export const alsJson = liste => JSON.stringify(liste, null, 1) + '\n';

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const liste = alle();
  fs.writeFileSync(path.join(WURZEL, 'aufgaben.json'), alsJson(liste));
  console.log(`aufgaben.json: ${liste.length} Aufgaben, ${liste.reduce((n, a) => n + a.teile.length, 0)} Teile`);
}
