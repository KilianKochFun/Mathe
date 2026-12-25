// Lernstand im Browser (localStorage). Ohne Konto, nur auf diesem Gerät.
const NAME = 'mathe-stand';
const leer = () => ({ version: 1, karten: {}, geloest: {} });

let stand = lies();

function lies() {
  try { return { ...leer(), ...JSON.parse(localStorage.getItem(NAME) || '{}') }; } catch { return leer(); }
}

export const hole = () => stand;

// Vor jeder Änderung neu lesen: Ein zweiter Tab kann inzwischen gespeichert haben.
export function aendere(f) {
  stand = lies();
  f(stand);
  try { localStorage.setItem(NAME, JSON.stringify(stand)); return true; } catch { return false; }
}

addEventListener('storage', ev => { if (ev.key === NAME) stand = lies(); });
