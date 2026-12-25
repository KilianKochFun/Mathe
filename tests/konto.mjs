// Login und Abgleich im echten Browser, mit dem Testkonto der Mandarin-Seite
// (dasselbe wie in deren tests/browser.mjs, deshalb nie beide gleichzeitig).
// Aufruf: node --env-file=../Russisch/.env tests/konto.mjs
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { createRequire } from 'node:module';
import { SUPABASE_URL } from '../js/config.js';

const WURZEL = path.resolve(new URL('..', import.meta.url).pathname);
const { chromium } = createRequire(path.join(WURZEL, '../Russisch/package.json'))('playwright-core');
const KEY = process.env.SUPABASE_SECRET_KEY, MAIL = 'test-harness@example.invalid', BILDER = process.env.TEST_BILDER;
if (!KEY) { console.error('SUPABASE_SECRET_KEY fehlt (Aufruf siehe oben)'); process.exit(1); }

const api = async (p, method = 'GET', body) => {
  const r = await fetch(SUPABASE_URL + p, { method, headers: { apikey: KEY, Authorization: 'Bearer ' + KEY, 'Content-Type': 'application/json' }, body: body && JSON.stringify(body) });
  if (!r.ok) throw new Error(`${method} ${p.split('?')[0]}: ${r.status}`);
  return r.json().catch(() => null);
};
const passwort = 'T-' + crypto.randomBytes(18).toString('base64url');
const { users } = await api('/auth/v1/admin/users?per_page=200');
const alt = users.find(u => u.email === MAIL);
const { id } = alt ? await api(`/auth/v1/admin/users/${alt.id}`, 'PUT', { password: passwort, email_confirm: true })
  : await api('/auth/v1/admin/users', 'POST', { email: MAIL, password: passwort, email_confirm: true });
const zeilen = () => api(`/rest/v1/mathe_stand?user_id=eq.${id}&select=teil,stufe,geloest&order=teil`);
const leere = () => api(`/rest/v1/mathe_stand?user_id=eq.${id}`, 'DELETE');
await leere();

const TYPEN = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.svg': 'image/svg+xml', '.woff2': 'font/woff2' };
const server = http.createServer((q, r) => {
  let p = decodeURIComponent(q.url.split('?')[0]); if (p.endsWith('/')) p += 'index.html';
  const f = path.join(WURZEL, p);
  if (!f.startsWith(WURZEL + path.sep) || !fs.existsSync(f)) { r.writeHead(404); return r.end(); }
  r.writeHead(200, { 'Content-Type': TYPEN[path.extname(f)] || 'application/octet-stream' }); fs.createReadStream(f).pipe(r);
});
await new Promise(r => server.listen(0, '127.0.0.1', r));
const URL0 = `http://127.0.0.1:${server.address().port}/`;

let schlecht = 0;
const ok = (x, t) => { if (!x) schlecht++; console.log((x ? '  ✓ ' : '  ✗ ') + t); };
const browser = await chromium.launch(), konsole = [];
async function geraet(breite) {
  const s = await (await browser.newContext({ viewport: { width: breite, height: 800 } })).newPage();
  s.fremd = 0;
  s.on('request', r => { if (!r.url().startsWith(URL0)) s.fremd++; });
  s.on('pageerror', e => konsole.push(e.message));
  await s.goto(URL0); await s.waitForSelector('.eintrag');
  return s;
}
const gehe = async (s, hash, warte) => { await s.evaluate(h => { location.hash = h; }, hash); await s.waitForSelector(warte); };
const fuss = (s, text) => s.waitForFunction(t => document.querySelector('.fuss')?.textContent.includes(t), text, { timeout: 15000 });
async function anmelden(s, pw) {
  await gehe(s, '#/konto', 'form');
  await s.fill('[name=mail]', MAIL); await s.fill('[name=passwort]', pw); await s.click('form button');
}
const stapel = s => s.textContent('.stapel');
const bild = async (s, n) => { if (BILDER) { fs.mkdirSync(BILDER, { recursive: true }); await s.screenshot({ path: `${BILDER}/konto-${n}.png`, fullPage: true }); } };

try {
  const laptop = await geraet(900);
  await gehe(laptop, '#/a/benford-1', '.teil');
  await laptop.click('[data-geloest=a]'); await laptop.click('[data-stapel]');
  ok(laptop.fremd === 0, 'ohne Konto geht keine Anfrage nach außen');
  await anmelden(laptop, 'falsch-' + passwort);
  await laptop.waitForSelector('.fehler');
  ok((await laptop.textContent('.fehler')).includes('stimmt nicht') && await laptop.inputValue('[name=mail]') === MAIL, 'falsches Passwort: Meldung, E-Mail bleibt stehen');
  await bild(laptop, 'fehler');
  await anmelden(laptop, passwort);
  await laptop.waitForSelector('.eintrag'); await fuss(laptop, 'im Konto gespeichert');
  let z = await zeilen();
  ok(z.length === 4 && z.every(x => x.stufe === 0) && z[0].geloest, 'Stand ohne Konto ist mit umgezogen: 4 Karten, (a) gelöst');
  await bild(laptop, 'start');

  const handy = await geraet(390);
  await gehe(handy, '#/konto', 'form'); await bild(handy, 'handy');
  ok(await handy.evaluate(() => document.documentElement.scrollWidth <= innerWidth), 'Anmeldeseite passt aufs Handy');
  await anmelden(handy, passwort); await handy.waitForSelector('.eintrag'); await fuss(handy, 'im Konto gespeichert');
  ok((await stapel(handy)).includes('4 von 4 heute dran'), 'zweites Gerät sieht denselben Stapel');

  await gehe(handy, '#/lernen', '.karte');
  await handy.keyboard.press('b'); await handy.keyboard.press('a');
  await handy.waitForTimeout(3000);
  ok((await zeilen()).filter(x => x.stufe === 1).length === 1, 'eine gelernte Karte landet im Konto');
  await laptop.reload(); await laptop.waitForSelector('.eintrag'); await fuss(laptop, 'im Konto gespeichert');
  ok((await stapel(laptop)).includes('3 von 4 heute dran'), 'nach dem Neuladen weiß der Laptop davon, noch angemeldet');

  await laptop.context().setOffline(true);
  await gehe(laptop, '#/a/benford-1', '.teil'); await laptop.click('[data-geloest=b]');
  await gehe(laptop, '#/', '.eintrag'); await fuss(laptop, 'sobald wieder Verbindung');
  ok(!(await zeilen()).find(x => x.teil === 'benford-1:b').geloest, 'ohne Netz bleibt die Änderung erst einmal hier');
  await laptop.context().setOffline(false); await fuss(laptop, 'im Konto gespeichert');
  ok((await zeilen()).find(x => x.teil === 'benford-1:b').geloest, 'mit Netz wird sie nachgereicht');

  await gehe(laptop, '#/konto', '[data-ab]'); await bild(laptop, 'konto'); await laptop.click('[data-ab]');
  await laptop.waitForSelector('.eintrag'); await fuss(laptop, 'nur in diesem Browser');
  ok((await stapel(laptop)).includes('heute dran') === false || (await stapel(laptop)).includes('0 von 0'), 'nach dem Abmelden ist der Stapel hier leer');
  await laptop.reload(); await laptop.waitForSelector('.eintrag');
  ok((await laptop.textContent('.kopf')).includes('Anmelden'), 'und bleibt abgemeldet');
  ok((await zeilen()).length === 4, 'im Konto ist noch alles da');

  await handy.context().setOffline(true);
  await gehe(handy, '#/konto', '[data-ab]'); await handy.click('[data-ab]'); await handy.waitForSelector('.eintrag');
  await handy.context().setOffline(false); await handy.reload(); await handy.waitForSelector('.eintrag');
  ok((await handy.textContent('.kopf')).includes('Anmelden'), 'Abmelden geht auch ohne Netz');
} catch (err) { schlecht++; console.log('  ✗ Abbruch:', err.message.split('\n')[0]); }

await leere(); await browser.close(); server.close();
if (konsole.length) console.log('Fehler im Browser:', konsole.slice(0, 5));
console.log(schlecht || konsole.length ? `FEHLER: ${schlecht}` : 'Alles grün.');
process.exit(schlecht || konsole.length ? 1 : 0);
