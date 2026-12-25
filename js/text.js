// Kleines Markdown mit Formeln: Absätze, Listen (- …), **fett**, *kursiv*,
// [Link](https://…), $…$ und $$…$$. Alles andere wird als Text ausgegeben.

const esc = s => s.replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

export function html(md, katex, streng = false) {
  const formeln = [];
  const merke = (tex, displayMode) => {
    formeln.push(katex.renderToString(tex.trim(), { displayMode, throwOnError: streng, strict: streng ? 'error' : 'ignore' }));
    return `\u0000${formeln.length - 1}\u0000`;
  };
  const zeile = t => esc(t)
    .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')
    .replace(/\*([^*\n]+)\*/g, '<em>$1</em>')
    .replace(/\[([^\]]+)\]\((https:\/\/[^)\s]+)\)/g, '<a href="$2" rel="noopener">$1</a>');
  return String(md || '')
    // Satzzeichen hinter einer Formel gehören mit hinein, sonst rutschen sie allein in die nächste Zeile.
    .replace(/\$\$([\s\S]+?)\$\$|\$([^$]+?)\$([.,;:?!)]*)/g, (_, gross, klein, zeichen) =>
      (gross ? merke(gross, true) : merke(klein + (zeichen ? `\\text{${zeichen}}` : ''), false)))
    .split(/\n{2,}/).map(b => b.trim()).filter(Boolean)
    .map(b => (b.split('\n').every(z => z.startsWith('- '))
      ? `<ul>${b.split('\n').map(z => `<li>${zeile(z.slice(2))}</li>`).join('')}</ul>`
      : `<p>${zeile(b)}</p>`))
    .join('')
    .replace(/\u0000(\d+)\u0000/g, (_, i) => formeln[i]);
}
