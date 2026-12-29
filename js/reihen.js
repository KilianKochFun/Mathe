// Übersicht als Daten: Aufgaben zu Reihen bündeln und nach Gebiet, Thema, Studium auswählen.
// Eine Reihe bleibt immer ganz. Sie erscheint in jedem Thema, zu dem eine ihrer Aufgaben
// gehört, unter „Alle“ aber nur einmal, beim Thema ihrer ersten Aufgabe.
import { GEBIETE, STUDIUM } from './gebiete.js';

const UMLAUT = { ä: 'ae', ö: 'oe', ü: 'ue', ß: 'ss' };
export const kurz = s => s.toLowerCase().replace(/[äöüß]/g, c => UMLAUT[c]).normalize('NFD').replace(/[\u0300-\u036f]/g, '')
  .replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

const platz = Object.entries(GEBIETE).flatMap(([g, themen]) => themen.map(t => `${g}/${t}`));

export function reihen(aufgaben) {
  const m = new Map();
  for (const a of aufgaben) {
    const id = a.reihe ? kurz(a.reihe) : a.id;
    if (!m.has(id)) m.set(id, { id, name: a.reihe || a.titel, aufgaben: [] });
    m.get(id).aufgaben.push(a);
  }
  const alle = [...m.values()];
  for (const r of alle) {
    r.aufgaben.sort((x, y) => (x.nummer || 0) - (y.nummer || 0));
    ({ gebiet: r.gebiet, thema: r.thema } = r.aufgaben[0]);
    r.studium = STUDIUM.filter(s => r.aufgaben.some(a => a.studium === s));
  }
  const ort = r => platz.indexOf(`${r.gebiet}/${r.thema}`);
  return alle.sort((x, y) => ort(x) - ort(y) || x.name.localeCompare(y.name, 'de'));
}

// wahl: { gebiet, thema, studium }, was fehlt, gilt als „Alle“
export const auswahl = (liste, { gebiet, thema, studium } = {}) => liste.filter(r => r.aufgaben.some(a =>
  (!gebiet || a.gebiet === gebiet) && (!thema || a.thema === thema) && (!studium || a.studium === studium)));

// Knöpfe: nur Gebiete und Themen, zu denen es etwas gibt
export const gebiete = liste => Object.keys(GEBIETE).filter(gebiet => auswahl(liste, { gebiet }).length);
export const themen = (liste, gebiet) => (GEBIETE[gebiet] || []).filter(thema => auswahl(liste, { gebiet, thema }).length);

export const adresse = (gebiet, thema) => '#/' + (gebiet ? `g/${kurz(gebiet)}${thema ? `/${kurz(thema)}` : ''}` : '');
export function ausAdresse(g, t) {
  const gebiet = Object.keys(GEBIETE).find(x => kurz(x) === g);
  return { gebiet, thema: gebiet && GEBIETE[gebiet].find(x => kurz(x) === t) };
}
