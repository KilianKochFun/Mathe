// Lernstand als reine Daten: { 'benford-1:a': { stufe, faellig, geloest, zeit } }
// stufe null = nicht im Stapel, geloest null = nicht gelöst, zeit = letzte Änderung (ms).

export const LEER = { stufe: null, faellig: null, geloest: null, zeit: 0 };

export const geaendert = (stand, teil, felder, jetzt) => ({ ...stand, [teil]: { ...LEER, ...stand[teil], ...felder, zeit: jetzt } });

// Zwei Stände zusammenführen: je Teil gewinnt die spätere Änderung.
export function zusammen(a, b) {
  const neu = { ...a };
  for (const [teil, x] of Object.entries(b)) if (!neu[teil] || x.zeit > neu[teil].zeit) neu[teil] = x;
  return neu;
}

// Was hier neuer ist als dort (und deshalb hochgeladen werden muss).
export const neuerAls = (hier, dort) => Object.keys(hier).filter(t => !dort[t] || hier[t].zeit > dort[t].zeit);

export const kartenAus = stand => Object.fromEntries(Object.entries(stand).filter(([, x]) => x.stufe != null).map(([t, x]) => [t, { stufe: x.stufe, faellig: x.faellig }]));

// Erste Fassung vom 25.12.2026: { version: 1, karten: {…}, geloest: {…} }
export function ausAlt(alt, jetzt) {
  if (alt?.version !== 1) return alt || {};
  let neu = {};
  for (const [t, k] of Object.entries(alt.karten || {})) neu = geaendert(neu, t, k, jetzt);
  for (const [t, z] of Object.entries(alt.geloest || {})) neu = geaendert(neu, t, { geloest: z }, jetzt);
  return neu;
}

const ms = t => (t == null ? null : Date.parse(t)), iso = t => (t == null ? null : new Date(t).toISOString());
export const ausZeile = z => [z.teil, { stufe: z.stufe, faellig: ms(z.faellig), geloest: ms(z.geloest), zeit: ms(z.zeit) }];
export const alsZeile = (user_id, teil, x) => ({ user_id, teil, stufe: x.stufe, faellig: iso(x.faellig), geloest: iso(x.geloest), zeit: iso(x.zeit) });
