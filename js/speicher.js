// Lernstand im Browser (localStorage), ohne Konto unter „mathe-stand“, mit Konto
// unter „mathe-stand:<Nutzer>“. Das Hochladen macht js/konto.js.
import { geaendert, zusammen, ausAlt } from './stand.js';

const NAME = 'mathe-stand';
let ort = NAME;

const lies = name => { try { return ausAlt(JSON.parse(localStorage.getItem(name)), Date.now()); } catch { return {}; } };
const schreib = (name, stand) => { try { localStorage.setItem(name, JSON.stringify(stand)); return true; } catch { return false; } };

let stand = lies(ort);
let beiAenderung = () => {};
export const setzeBeiAenderung = f => { beiAenderung = f; };
export const hole = () => stand;

// Vor jeder Änderung neu lesen: Ein zweiter Tab kann inzwischen gespeichert haben.
export function aendere(teile, felder) {
  stand = lies(ort);
  for (const t of [teile].flat()) stand = geaendert(stand, t, felder, Date.now());
  const gespeichert = schreib(ort, stand);
  beiAenderung();
  return gespeichert;
}

// Stand vom Server dazunehmen. Gibt zurück, ob sich hier etwas geändert hat.
export function nimm(anderer) {
  const vorher = JSON.stringify(stand);
  stand = zusammen(lies(ort), anderer);
  schreib(ort, stand);
  return JSON.stringify(stand) !== vorher;
}

// Konto wechseln (null = ohne). Beim Anmelden zieht der Stand ohne Konto mit um.
export function wechsle(nutzer) {
  ort = nutzer ? `${NAME}:${nutzer}` : NAME;
  stand = lies(ort);
  if (!nutzer) return;
  const ohne = lies(NAME);
  if (Object.keys(ohne).length) { stand = zusammen(stand, ohne); if (schreib(ort, stand)) localStorage.removeItem(NAME); }
}

addEventListener('storage', ev => { if (ev.key === ort) stand = lies(ort); });
