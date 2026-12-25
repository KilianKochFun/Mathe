// Konto: dieselben Zugänge wie auf der Mandarin-Seite (gleiches Supabase-Projekt).
// Beide Seiten liegen unter derselben Adresse (kiliankochfun.github.io), deshalb
// teilen sie sich im Browser auch die Anmeldung: einmal anmelden gilt für beide,
// abmelden auch. Ohne Konto wird von Supabase nichts geladen.
import { SUPABASE_URL, SUPABASE_ANON_KEY } from './config.js';
import { hole, nimm, wechsle, setzeBeiAenderung } from './speicher.js';
import { neuerAls, ausZeile, alsZeile } from './stand.js';

const SITZUNG = `sb-${new URL(SUPABASE_URL).hostname.split('.')[0]}-auth-token`;
let nutzer = null;            // { id, email }
let zustand = 'aus';          // 'aus' | 'läuft' | 'gleich' | 'fehler'
let melde = () => {};         // (neuerStand) → Seite neu zeichnen
let clientLaedt = null;

export const konto = () => nutzer && { ...nutzer, zustand };

function client() {
  clientLaedt ||= import('https://esm.sh/@supabase/supabase-js@2').then(({ createClient }) => {
    const c = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
    c.auth.onAuthStateChange(ev => { if (ev === 'SIGNED_OUT' && nutzer) { setze(null); melde(true); } });
    return c;
  }).catch(err => { clientLaedt = null; throw err; });
  return clientLaedt;
}

function setze(u) {
  nutzer = u && { id: u.id, email: u.email };
  zustand = u ? 'läuft' : 'aus';
  wechsle(nutzer?.id || null);
}

// Sofort aus dem Browser lesen, wer angemeldet ist; abgeglichen wird im Hintergrund.
export function start(beiNeuem) {
  melde = beiNeuem;
  try { const u = JSON.parse(localStorage.getItem(SITZUNG))?.user; if (u?.id) setze(u); } catch {}
  setzeBeiAenderung(() => spaeter(1500));
  addEventListener('online', () => spaeter(0));
  document.addEventListener('visibilitychange', () => spaeter(0));   // beim Weggehen und beim Zurückkommen
  spaeter(0);
}

let uhr = null, laeuft = null, nochmal = false;
function spaeter(ms) { if (!nutzer) return; clearTimeout(uhr); uhr = setTimeout(() => abgleich(), ms); }

// Holen, zusammenführen, hochladen, was hier neuer ist. Nie zwei gleichzeitig.
export function abgleich() {
  if (!nutzer) return Promise.resolve();
  if (laeuft) { nochmal = true; return laeuft; }
  laeuft = einmal().finally(() => { laeuft = null; if (nochmal) { nochmal = false; spaeter(0); } });
  return laeuft;
}

async function einmal() {
  const { id } = nutzer;
  let neu = false;
  try {
    const c = await client();
    const { data: { session }, error: sitzungsfehler } = await c.auth.getSession();
    if (sitzungsfehler) throw sitzungsfehler;      // etwa kein Netz: angemeldet bleiben
    if (session?.user.id !== id) {                 // in einem anderen Tab ab- oder umgemeldet
      if (nutzer?.id === id) { setze(session?.user || null); melde(true); spaeter(0); }
      return;
    }
    const server = {};
    for (let von = 0; ; von += 1000) {
      const { data, error } = await c.from('mathe_stand').select('teil, stufe, faellig, geloest, zeit').order('teil').range(von, von + 999);
      if (error) throw error;
      for (const z of data) { const [t, x] = ausZeile(z); server[t] = x; }
      if (data.length < 1000) break;
    }
    if (nutzer?.id !== id) return;
    neu = nimm(server);
    const hoch = neuerAls(hole(), server).map(t => alsZeile(id, t, hole()[t]));
    if (hoch.length) { const { error } = await c.from('mathe_stand').upsert(hoch); if (error) throw error; }
    zustand = 'gleich';
  } catch (err) { console.warn('Abgleich:', err.message || err); if (nutzer?.id === id) zustand = 'fehler'; }
  melde(neu);
}

export async function anmelden(email, password) {
  let c;
  try { c = await client(); } catch { throw new Error('Keine Verbindung. Bitte später nochmal versuchen.'); }
  const { data, error } = await c.auth.signInWithPassword({ email, password });
  if (error) throw new Error(/invalid login/i.test(error.message) ? 'E-Mail oder Passwort stimmt nicht.' : /fetch|network/i.test(error.message) ? 'Keine Verbindung. Bitte später nochmal versuchen.' : error.message);
  setze(data.user);
  await abgleich();
}

export async function abmelden() {
  await abgleich();
  try { await (await client()).auth.signOut({ scope: 'local' }); } catch {}
  localStorage.removeItem(SITZUNG);                // ohne Netz räumt signOut nicht selbst auf
  setze(null);
}
