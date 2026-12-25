// Karteikarten: jede Teilaufgabe ist eine Karte, Schlüssel „benford-1:a“.
// Stufe 1–7 mit festen Abständen; falsch → zurück auf Stufe 1.

export const TAGE = [0, 1, 3, 7, 14, 30, 90, 180];   // Abstand nach Erreichen der Stufe
const TAG = 86400e3;

// Fällig wird immer zu Tagesbeginn (Ortszeit), nicht zur Uhrzeit der letzten Runde.
const tagesbeginn = zeit => new Date(zeit).setHours(0, 0, 0, 0);

export function bewerte(karte, richtig, jetzt) {
  const stufe = richtig ? Math.min((karte?.stufe || 0) + 1, TAGE.length - 1) : 1;
  return { stufe, faellig: tagesbeginn(tagesbeginn(jetzt) + TAGE[stufe] * TAG + TAG / 2) };
}

export const neueKarte = jetzt => ({ stufe: 0, faellig: tagesbeginn(jetzt) });

export const kartenVon = aufgabe => aufgabe.teile.map(t => `${aufgabe.id}:${t.id}`);

export function faellige(karten, jetzt) {
  return Object.keys(karten).filter(k => karten[k].faellig <= jetzt).sort((a, b) => karten[a].faellig - karten[b].faellig || a.localeCompare(b));
}
