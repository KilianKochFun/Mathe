import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { createRequire } from 'node:module';
import { alle, alsJson, parse } from '../scripts/bauen.mjs';
import { html } from '../js/text.js';
import { geaendert, zusammen, neuerAls, kartenAus, ausZeile, alsZeile, ausAlt } from '../js/stand.js';
import { bewerte, neueKarte, faellige, TAGE } from '../js/karten.js';

const katex = createRequire(import.meta.url)('../vendor/katex/katex.min.js');
const liste = alle();

test('aufgaben.json ist aktuell (sonst: npm run bauen)', () => {
  assert.equal(fs.readFileSync(new URL('../aufgaben.json', import.meta.url), 'utf8'), alsJson(liste));
});

test('Jede Formel lässt sich setzen, kein $ bleibt übrig', () => {
  for (const a of liste) {
    for (const [wo, md] of [['Titel', a.titel], ['Einleitung', a.einleitung], ...a.teile.flatMap(t => ['frage', 'tipp', 'ergebnis', 'loesung'].map(f => [`${t.id} ${f}`, t[f]]))]) {
      if (!md) continue;
      let h;
      assert.doesNotThrow(() => { h = html(md, katex, true); }, `${a.id} ${wo}`);
      assert.ok(!h.replace(/<annotation[\s\S]*?<\/annotation>/g, '').includes('$') && !h.includes('**'), `${a.id} ${wo}`);
    }
  }
});

test('Falsche Angaben im Kopf fallen beim Bauen auf', () => {
  const gut = fs.readFileSync(new URL('../aufgaben/benford-1.md', import.meta.url), 'utf8');
  assert.throws(() => parse('x', gut.replace('studium: Bachelor', 'studium: Schule')), /studium/);
  assert.throws(() => parse('x', gut.replace('thema: Wahrscheinlichkeitstheorie', 'thema: Würfeln')), /gebiete/);
  assert.throws(() => parse('x', gut.replace('### Tipp', '### Hinweis')), /unbekannt/);
});

test('Text: HTML wird nicht durchgereicht', () => {
  assert.equal(html('<b>x</b> **fett**', katex), '<p>&lt;b&gt;x&lt;/b&gt; <strong>fett</strong></p>');
  assert.equal(html('- eins\n- zwei', katex), '<ul><li>eins</li><li>zwei</li></ul>');
});

test('Karten: richtig eine Stufe hoch, falsch auf 1, fällig zu Tagesbeginn', () => {
  const jetzt = new Date(2026, 11, 25, 22, 30).getTime();
  const k = neueKarte(jetzt);
  assert.deepEqual(faellige({ 'x:a': k }, jetzt), ['x:a']);
  const eins = bewerte(k, true, jetzt);
  assert.equal(eins.stufe, 1);
  assert.equal(eins.faellig, new Date(2026, 11, 26).getTime());
  assert.deepEqual(faellige({ 'x:a': eins }, jetzt), []);
  assert.equal(bewerte({ stufe: 4 }, false, jetzt).stufe, 1);
  assert.equal(bewerte({ stufe: TAGE.length - 1 }, true, jetzt).stufe, TAGE.length - 1);
  // über die Zeitumstellung hinweg bleibt es Mitternacht
  assert.equal(bewerte({ stufe: 3 }, true, new Date(2027, 2, 20, 12).getTime()).faellig, new Date(2027, 3, 3).getTime());
});

test('Stand: neuere Änderung gewinnt, auch das Herausnehmen', () => {
  const laptop = geaendert({}, 'x:a', { stufe: 3, faellig: 100 }, 10);
  const handy = geaendert(geaendert(laptop, 'x:a', { stufe: null, faellig: null }, 20), 'x:b', { geloest: 5 }, 15);
  for (const z of [zusammen(laptop, handy), zusammen(handy, laptop)]) {
    assert.deepEqual(kartenAus(z), {});
    assert.equal(z['x:b'].geloest, 5);
  }
  assert.deepEqual(neuerAls(handy, laptop), ['x:a', 'x:b']);
  assert.deepEqual(neuerAls(laptop, handy), []);
});

test('Stand übersteht den Weg über die Datenbank auf die Millisekunde', () => {
  const x = { stufe: 2, faellig: 1798153200000, geloest: null, zeit: 1798150000123 };
  assert.deepEqual(ausZeile(alsZeile('u', 'x:a', x)), ['x:a', x]);
});

test('Stand der ersten Fassung wird übernommen', () => {
  const neu = ausAlt({ version: 1, karten: { 'x:a': { stufe: 1, faellig: 9 } }, geloest: { 'x:a': 3, 'x:b': 4 } }, 50);
  assert.deepEqual(neu, { 'x:a': { stufe: 1, faellig: 9, geloest: 3, zeit: 50 }, 'x:b': { stufe: null, faellig: null, geloest: 4, zeit: 50 } });
  assert.deepEqual(ausAlt(null, 50), {});
});
