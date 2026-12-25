// Seiten: #/ Übersicht · #/a/<id> Aufgabe · #/lernen Karteikarten · #/ueben frei üben · #/konto
import { html as text } from './text.js';
import { GEBIETE, STUDIUM } from './gebiete.js';
import { hole, aendere } from './speicher.js';
import { kartenAus } from './stand.js';
import { bewerte, neueKarte, kartenVon, faellige } from './karten.js';
import { konto, start, anmelden, abmelden } from './konto.js';

const app = document.getElementById('app');
const t = md => text(md, window.katex);
const zeile = md => t(md).replace(/^<p>|<\/p>$/g, '');
const heute = () => Date.now();
let aufgaben = [];
let studium = 'Alle';
let tasten = null;   // Pedale der aktuellen Seite: { a, b, c }
let neuerStand = null;   // was die Seite tut, wenn der Abgleich fertig ist

// Pedale (und Tasten A, B, C) nach ihrer Lage: links A, Mitte B, rechts C
addEventListener('keydown', ev => {
  if (ev.ctrlKey || ev.metaKey || ev.altKey || ev.repeat || !tasten) return;
  if (/^(INPUT|TEXTAREA|SELECT)$/.test(ev.target.tagName)) return;
  const f = tasten[ev.key.toLowerCase()];
  if (f) { ev.preventDefault(); f(); }
});

const taste = k => `<kbd>${k.toUpperCase()}</kbd>`;
const klick = (wahl, f, in_ = app) => in_.querySelectorAll(wahl).forEach(el => { el.onclick = () => f(el); });
const speichere = (teile, felder) => { if (!aendere(teile, felder)) alert('Der Browser speichert hier nichts (privates Fenster oder voller Speicher).'); };

// ── Übersicht ────────────────────────────────────────────────────────────────

function uebersicht() {
  document.title = 'Matheaufgaben';
  neuerStand = uebersicht;
  const stand = hole(), karten = kartenAus(stand), k = konto();
  const imStapel = Object.keys(karten).length, dran = faellige(karten, heute()).length;
  const liste = aufgaben.filter(a => studium === 'Alle' || a.studium === studium);
  const gebiete = Object.entries(GEBIETE).map(([gebiet, themen]) => {
    const bloecke = themen.map(thema => {
      const l = liste.filter(a => a.gebiet === gebiet && a.thema === thema);
      if (!l.length) return '';
      const reihen = [...new Set(l.map(a => a.reihe || ''))];
      return `<h3>${thema}</h3>${reihen.map(r => `<div class="kachel liste">${r ? `<div class="reihe">${r}</div>` : ''}${
        l.filter(a => (a.reihe || '') === r).sort((x, y) => x.nummer - y.nummer).map(a => {
          const n = kartenVon(a).filter(k => stand[k]?.geloest).length;
          return `<a class="eintrag" href="#/a/${a.id}"><span class="nr">${a.nummer || ''}</span><span class="titel">${zeile(a.titel)}</span>
            <span class="leise">${a.studium} · ${a.umfang}</span><span class="stand${n === a.teile.length ? ' fertig' : ''}">${n} / ${a.teile.length}</span></a>`;
        }).join('')}</div>`).join('')}`;
    }).join('');
    return bloecke ? `<section><h2>${gebiet}</h2>${bloecke}</section>` : '';
  }).join('');
  app.innerHTML = `
    <div class="kopf"><h1>Matheaufgaben</h1><a class="knopf klein" href="#/konto">${k ? 'Konto' : 'Anmelden'}</a></div>
    <section class="kachel stapel">
      <div><b>Karteikarten</b><div class="leise">${imStapel ? `${dran} von ${imStapel} heute dran` : 'Noch keine. In jeder Aufgabe gibt es dafür einen Knopf.'}</div></div>
      ${imStapel ? `<div class="knoepfe"><a class="knopf" href="#/ueben">Alle üben</a><a class="knopf haupt${dran ? '' : ' aus'}" ${dran ? 'href="#/lernen"' : 'aria-disabled="true"'}>Lernen</a></div>` : ''}
    </section>
    <div class="wahl" role="group" aria-label="Studium">${['Alle', ...STUDIUM].map(s => `<button data-studium="${s}" aria-pressed="${s === studium}">${s}</button>`).join('')}</div>
    ${gebiete || '<p class="leise">Hier gibt es noch keine Aufgaben.</p>'}
    <p class="leise fuss">${k ? ({ 'läuft': 'Lernstand wird abgeglichen …', gleich: 'Lernstand ist im Konto gespeichert.', fehler: 'Lernstand ist hier gespeichert und kommt ins Konto, sobald wieder Verbindung da ist.' })[k.zustand] : 'Dein Lernstand liegt nur in diesem Browser.'}</p>`;
  klick('[data-studium]', el => { studium = el.dataset.studium; uebersicht(); app.querySelector(`[data-studium="${studium}"]`).focus(); });
}

// ── Aufgabe ──────────────────────────────────────────────────────────────────

const TEILE = [['tipp', 'Tipp'], ['ergebnis', 'Ergebnis'], ['loesung', 'Lösung']];

function aufgabe(id) {
  const a = aufgaben.find(x => x.id === id);
  if (!a) { location.replace('#/'); return; }
  document.title = `${a.reihe ? a.reihe + ' ' + a.nummer : 'Aufgabe'} · Matheaufgaben`;
  const nachbar = d => a.reihe && aufgaben.find(x => x.reihe === a.reihe && x.nummer === a.nummer + d);
  const vor = nachbar(-1), nach = nachbar(1);
  app.innerHTML = `
    <div class="kopf"><a class="knopf klein" href="#/">← Übersicht</a><span class="leise">${a.gebiet} · ${a.thema} · ${a.studium}</span></div>
    <h1>${a.reihe ? `<span class="leise">${a.reihe} ${a.nummer}</span> ` : ''}${zeile(a.titel)}</h1>
    <div class="text">${t(a.einleitung)}</div>
    <button class="stapel-knopf" data-stapel></button>
    ${a.teile.map((x, i) => `
      <section class="kachel teil" data-teil="${i}" tabindex="-1">
        <div class="teil-kopf"><h2>(${x.id})</h2><button class="klein" data-geloest="${x.id}"></button></div>
        <div class="text">${t(x.frage)}</div>
        <div class="knoepfe">${TEILE.filter(([f]) => x[f]).map(([f, name]) => `<button class="klein" data-auf="${f}" aria-expanded="false">${name}</button>`).join('')}</div>
        ${TEILE.filter(([f]) => x[f]).map(([f, name]) => `<div class="text klappe ${f}" data-klappe="${f}" hidden><div class="art">${name}</div>${t(x[f])}</div>`).join('')}
      </section>`).join('')}
    <div class="knoepfe weiter">${vor ? `<a class="knopf" href="#/a/${vor.id}">← ${zeile(vor.titel)}</a>` : ''}${nach ? `<a class="knopf" href="#/a/${nach.id}">${zeile(nach.titel)} →</a>` : ''}</div>
    <p class="leise fuss">Pedale: ${taste('a')} voriger Teil · ${taste('b')} aufklappen · ${taste('c')} nächster Teil</p>`;

  const imStapel = k => hole()[k]?.stufe != null;
  const zeichneStand = () => {
    const stand = hole();
    app.querySelectorAll('[data-geloest]').forEach(k => {
      const ja = !!stand[`${a.id}:${k.dataset.geloest}`]?.geloest;
      k.textContent = ja ? '✓ Gelöst' : 'Gelöst?';
      k.setAttribute('aria-pressed', ja);
    });
    const drin = kartenVon(a).every(imStapel);
    const s = app.querySelector('[data-stapel]');
    s.textContent = drin ? '✓ In den Karteikarten · herausnehmen' : `Zu den Karteikarten (${a.teile.length})`;
    s.setAttribute('aria-pressed', drin);
  };
  zeichneStand();
  neuerStand = zeichneStand;
  klick('[data-geloest]', el => {
    const k = `${a.id}:${el.dataset.geloest}`;
    speichere(k, { geloest: hole()[k]?.geloest ? null : heute() });
    zeichneStand();
  });
  klick('[data-stapel]', () => {
    const alle = kartenVon(a), drin = alle.every(imStapel);
    if (drin && alle.some(k => hole()[k].stufe) && !confirm('Diese Karten herausnehmen? Ihr Lernstand geht dabei verloren.')) return;
    if (drin) speichere(alle, { stufe: null, faellig: null });
    else speichere(alle.filter(k => !imStapel(k)), neueKarte(heute()));
    zeichneStand();
  });
  const klappe = (teil, feld, auf) => {
    teil.querySelector(`[data-klappe="${feld}"]`).hidden = !auf;
    teil.querySelector(`[data-auf="${feld}"]`).setAttribute('aria-expanded', auf);
  };
  klick('[data-auf]', el => klappe(el.closest('.teil'), el.dataset.auf, el.getAttribute('aria-expanded') !== 'true'));

  let n = -1;
  const geheZu = i => {
    n = Math.max(0, Math.min(a.teile.length - 1, i));
    app.querySelectorAll('.teil').forEach((el, j) => el.classList.toggle('aktiv', j === n));
    app.querySelector(`[data-teil="${n}"]`).scrollIntoView({ block: 'start', behavior: 'smooth' });
  };
  tasten = {
    a: () => geheZu(n - 1),
    c: () => geheZu(n + 1),
    b: () => {
      if (n < 0) return geheZu(0);
      const el = app.querySelector(`[data-teil="${n}"]`);
      const zu = el.querySelector('[data-auf][aria-expanded="false"]');
      if (zu) { klappe(el, zu.dataset.auf, true); el.querySelector(`[data-klappe="${zu.dataset.auf}"]`).scrollIntoView({ block: 'nearest', behavior: 'smooth' }); }
      else el.querySelectorAll('[data-auf]').forEach(k => klappe(el, k.dataset.auf, false));
    },
  };
}

// ── Karteikarten ─────────────────────────────────────────────────────────────
// B deckt auf, danach A richtig, C falsch und sofort weiter. Auf der nächsten
// Karte holt C die letzte zurück. Falsche kommen in derselben Runde noch einmal.

function lernen(frei) {
  document.title = 'Karteikarten · Matheaufgaben';
  const finde = k => { const [id, teil] = k.split(':'); const a = aufgaben.find(x => x.id === id); const x = a?.teile.find(y => y.id === teil); return x && { k, a, x }; };
  const karten = kartenAus(hole());
  const runde = (frei ? Object.keys(karten).sort() : faellige(karten, heute())).map(finde).filter(Boolean);
  const gesamt = runde.length;
  const falsch = new Set();   // schon einmal falsch in dieser Runde
  let letzte = null;

  const ende = () => {
    tasten = { a: () => { location.hash = '#/'; } };
    app.innerHTML = `<div class="kopf"><a class="knopf klein" href="#/">← Übersicht</a></div>
      <section class="kachel mitte"><h1>${gesamt ? 'Runde fertig' : 'Gerade ist nichts dran'}</h1>
      ${gesamt ? `<p>${gesamt - falsch.size} von ${gesamt} beim ersten Mal richtig.</p>` : ''}
      <a class="knopf haupt" href="#/">Zur Übersicht ${taste('a')}</a></section>`;
  };

  const zeige = () => {
    if (!runde.length) return ende();
    const { k, a, x } = runde[0];
    app.innerHTML = `
      <div class="kopf"><a class="knopf klein" href="#/">✕</a><span class="leise">${frei ? 'Alle üben · ' : ''}noch ${runde.length}</span>
        ${letzte ? `<button class="klein" data-zurueck>↩ Zurück ${taste('c')}</button>` : '<span></span>'}</div>
      <section class="kachel karte">
        <div class="leise">${a.reihe ? `${a.reihe} ${a.nummer} · ` : ''}${zeile(a.titel)}</div>
        <div class="text einleitung">${t(a.einleitung)}</div>
        <h2>(${x.id})</h2><div class="text">${t(x.frage)}</div>
        <div class="antwort" hidden>${x.ergebnis ? `<div class="text klappe ergebnis"><div class="art">Ergebnis</div>${t(x.ergebnis)}</div>` : ''}<div class="text klappe loesung"><div class="art">Lösung</div>${t(x.loesung)}</div></div>
      </section>
      <div class="pedale" data-pedale><button class="haupt ganz" data-auf>Aufdecken ${taste('b')}</button></div>`;
    scrollTo(0, 0);

    const werte = gut => {
      const vorher = { runde: [...runde], karte: kartenAus(hole())[k], falsch: falsch.has(k) };
      // Nur die erste Antwort der Runde zählt; Wiederholen in der Runde ändert nichts mehr.
      if (!frei && !falsch.has(k) && vorher.karte) speichere(k, bewerte(vorher.karte, gut, heute()));
      runde.shift();
      if (!gut) { falsch.add(k); runde.splice(Math.min(3, runde.length), 0, { k, a, x }); }
      letzte = () => {
        runde.splice(0, runde.length, ...vorher.runde);
        if (!vorher.falsch) falsch.delete(k);
        if (!frei && vorher.karte) speichere(k, vorher.karte);
        letzte = null;
        zeige();
      };
      zeige();
    };
    const aufdecken = () => {
      app.querySelector('.antwort').hidden = false;
      app.querySelector('[data-zurueck]')?.remove();
      app.querySelector('[data-pedale]').innerHTML = `<button class="gut" data-gut>Richtig ${taste('a')}</button><button data-runter>Weiter unten ${taste('b')}</button><button class="schlecht" data-schlecht>Falsch ${taste('c')}</button>`;
      app.querySelector('.antwort').scrollIntoView({ block: 'nearest', behavior: 'smooth' });
      const runter = () => scrollBy({ top: innerHeight * 0.6, behavior: 'smooth' });
      klick('[data-gut]', () => werte(true)); klick('[data-schlecht]', () => werte(false)); klick('[data-runter]', runter);
      tasten = { a: () => werte(true), b: runter, c: () => werte(false) };
    };
    klick('[data-auf]', aufdecken);
    klick('[data-zurueck]', () => letzte?.());
    tasten = { b: aufdecken, c: () => letzte?.() };
  };
  zeige();
}

// ── Konto ────────────────────────────────────────────────────────────────────

function kontoSeite(fehler = '', mail = '') {
  document.title = 'Konto · Matheaufgaben';
  const k = konto();
  app.innerHTML = `<div class="kopf"><a class="knopf klein" href="#/">← Übersicht</a></div>` + (k ? `
    <h1>Konto</h1>
    <section class="kachel"><p>Angemeldet als <b>${mailText(k.email)}</b>. Dein Lernstand ist auf allen Geräten gleich, auf denen du angemeldet bist.</p>
      <button data-ab>Abmelden</button></section>
    <p class="leise fuss">Abmelden gilt in diesem Browser auch für die Mandarin-Seite.</p>` : `
    <h1>Anmelden</h1>
    <form class="kachel formular">
      <p>Mit deinem Konto der Mandarin-Seite. Der Lernstand aus diesem Browser kommt mit ins Konto.</p>
      <label>E-Mail<input type="email" name="mail" autocomplete="username" required value="${mailText(mail)}"></label>
      <label>Passwort<input type="password" name="passwort" autocomplete="current-password" required></label>
      ${fehler ? `<p class="fehler" role="alert">${mailText(fehler)}</p>` : ''}
      <button class="haupt">Anmelden</button>
    </form>
    <p class="leise fuss">Neue Konten kann man hier nicht anlegen. Aufgaben und Karteikarten gehen auch ohne.</p>`);
  neuerStand = () => { if (!!konto() !== !!k) kontoSeite(); };
  klick('[data-ab]', async el => { el.disabled = true; await abmelden(); location.hash = '#/'; });
  const f = app.querySelector('form');
  if (f) f.onsubmit = async ev => {
    ev.preventDefault();
    const d = new FormData(f), knopf = f.querySelector('button');
    knopf.disabled = true; knopf.textContent = 'Melde an …';
    neuerStand = null;
    try { await anmelden(d.get('mail').trim(), d.get('passwort')); location.hash = '#/'; }
    catch (err) { kontoSeite(err.message, d.get('mail')); }
  };
}
const mailText = s => String(s ?? '').replace(/[&<>"]/g, c => `&#${c.charCodeAt(0)};`);

// ── Start ────────────────────────────────────────────────────────────────────

function zeichne() {
  const [, seite, id] = location.hash.split('/');
  scrollTo(0, 0);
  tasten = null; neuerStand = null;
  if (seite === 'a') aufgabe(decodeURIComponent(id || ''));
  else if (seite === 'lernen') lernen(false);
  else if (seite === 'ueben') lernen(true);
  else if (seite === 'konto') kontoSeite();
  else uebersicht();
}

try {
  const r = await fetch('aufgaben.json', { cache: 'no-cache' });
  if (!r.ok) throw new Error(r.status);
  aufgaben = await r.json();
  start(() => neuerStand?.());
  addEventListener('hashchange', zeichne);
  zeichne();
} catch (err) {
  app.innerHTML = '<h1>Matheaufgaben</h1><p>Die Aufgaben ließen sich nicht laden.</p><button onclick="location.reload()">Nochmal versuchen</button>';
  console.error(err);
}
