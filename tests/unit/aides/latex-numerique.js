// Lit les calculs écrits en LaTeX dans les chapitres du lycée et vérifie chaque « = » et chaque « ≈ ».
// Les expressions qui contiennent une lettre inconnue (x, U, R…) sont laissées de côté.
// Contrôlé par tests/unit/lycee.test.js.

/** Évalue une expression LaTeX purement numérique ; null sinon. Les angles suivis de « ° » sont en degrés. */
export function evaluer(source) {
  const s = source
    .replace(/\{,\}/g, '.')
    .replace(/\\(?:left|right|displaystyle|bigl?|bigr?|quad|qquad)(?![a-z])/g, '')
    .replace(/\\[,;!: ]|~/g, ' ')
    .replace(/[−–]/g, '-')
    .replace(/(\d) (?=\d{3}(?!\d))/g, '$1')
    .trim();
  let i = 0;
  const saut = () => { while (s[i] === ' ') i += 1; };
  const lit = (t) => { saut(); if (s.startsWith(t, i)) { i += t.length; return true; } return false; };
  const cmd = (t) => { saut(); if (s.startsWith(t, i) && !/[a-zA-Z]/.test(s[i + t.length] || '')) { i += t.length; return true; } return false; };
  const non = () => { throw new Error('non numérique'); };
  const attendre = (t) => { if (!lit(t)) non(); };
  // Argument d'une commande : « {…} » ou un seul caractère.
  const arg = () => {
    saut();
    if (lit('{')) { const v = somme(); attendre('}'); return v; }
    if (/\d/.test(s[i] || '')) { i += 1; return +s[i - 1]; }
    if (cmd('\\pi')) return Math.PI;
    return non();
  };
  const angle = () => { const v = facteur(); return lit('°') || lit('^\\circ') ? (v * Math.PI) / 180 : v; };
  function atome() {
    saut();
    const nb = /^\d+(?:\.\d+)?/.exec(s.slice(i));
    if (nb) { i += nb[0].length; return +nb[0]; }
    if (lit('(') || lit('[')) { const v = somme(); if (!lit(')') && !lit(']')) non(); return v; }
    if (cmd('\\lvert')) { const v = somme(); attendre('\\rvert'); return Math.abs(v); }
    if (/^\\[dt]?frac/.test(s.slice(i))) { i += /^\\[dt]?frac/.exec(s.slice(i))[0].length; const n = arg(); return n / arg(); }
    if (cmd('\\sqrt') || lit('\\sqrt')) { saut(); let n = 2; if (lit('[')) { n = somme(); attendre(']'); } return arg() ** (1 / n); }
    if (cmd('\\pi')) return Math.PI;
    if (s[i] === 'e' && s[i + 1] === '^') { i += 1; return Math.E; }
    for (const [n, f] of [['cos', Math.cos], ['sin', Math.sin], ['tan', Math.tan]]) {
      if (cmd(`\\${n}`)) { const p = lit('^') ? arg() : 1; return f(angle()) ** p; }
    }
    if (cmd('\\ln')) return Math.log(facteur());
    if (cmd('\\log')) return Math.log10(facteur());
    if (cmd('\\binom')) { const n = arg(); const p = arg(); let r = 1; for (let k = 1; k <= p; k += 1) r = (r * (n - p + k)) / k; return r; }
    return non();
  }
  function facteur() {
    let v = atome();
    for (;;) {
      if (s[i] === '^' && !s.startsWith('^\\circ', i)) { i += 1; v **= arg(); }
      else if (s[i] === '!') { i += 1; let r = 1; for (let k = 2; k <= v; k += 1) r *= k; v = r; }
      else if (lit('\\%')) v /= 100;
      else return v;
    }
  }
  const signe = () => { saut(); if (lit('-')) return -signe(); if (lit('+')) return signe(); return facteur(); };
  function produit() {
    let v = signe();
    for (;;) {
      saut();
      if (cmd('\\times') || cmd('\\cdot') || lit('×')) v *= signe();
      else if (cmd('\\div') || lit(':') || lit('/')) v /= signe();
      else if (/^(?:[([\d]|\\[dt]?frac|\\sqrt|\\pi|\\cos|\\sin|\\tan|\\ln|\\lvert|e\^)/.test(s.slice(i))) v *= facteur();
      else if (s[i] === '°') i += 1;
      else return v;
    }
  }
  function somme() {
    let v = produit();
    for (;;) {
      if (lit('+')) v += produit();
      else if (lit('-')) v -= produit();
      else return v;
    }
  }
  try {
    const v = somme();
    saut();
    return i === s.length && Number.isFinite(v) ? v : null;
  } catch {
    return null;
  }
}

/** Précision d'un résultat arrondi : une unité du dernier chiffre écrit, « 1{,}7 \\times 10^{-3} » → 10⁻⁴. */
function unite(t) {
  const m = /(\d[\d ]*)(?:\{?,\}?(\d+))?(?:\s*\\times\s*10\^\{?(-?\d+)\}?)?/.exec(t);
  return m ? 10 ** ((m[3] ? +m[3] : 0) - (m[2] ? m[2].length : 0)) : 0;
}

/** Coupe aux signes = et ≈ qui ne sont pas dans des accolades ou des parenthèses. */
function couper(t) {
  const p = [];
  let n = 0;
  let debut = 0;
  let lien = null;
  const poser = (fin, l, suite) => { p.push({ t: t.slice(debut, fin), lien }); lien = l; debut = suite; };
  for (let i = 0; i < t.length; i += 1) {
    if ('{(['.includes(t[i])) n += 1;
    else if ('})]'.includes(t[i])) n -= 1;
    else if (n > 0) continue;
    else if (t[i] === '=') poser(i, '=', i + 1);
    else if (t.startsWith('\\approx', i)) { poser(i, '≈', i + 7); i += 6; }
    else if (/^\\(?:ne|neq|leqslant|geqslant|le|ge|leq|geq|iff|Rightarrow|quad|qquad|text\{ (?:et|ou|donc) )(?![a-z])|^[<>;]/.test(t.slice(i))) poser(i, null, i + (/^\\[a-zA-Z]+|^./.exec(t.slice(i))[0].length));
  }
  poser(t.length, null, t.length);
  return p;
}

const uniteEcrite = (t) => (t.match(/\\text\{([^}]*)\}|\\(?:Omega|mu)\b|\\%/g) || []).join('').replace(/\\text|[{}\s]/g, '');

/** Renvoie les égalités fausses d'un texte et le nombre d'égalités vérifiées. */
export function verifierCalculs(source) {
  const texte = source.replace(/\u00a0/g, ' ');
  // « $x = 2 \times 3 =$ **6 V** » : le résultat en gras termine la chaîne.
  const t = texte
    .replace(/(=|\\approx)\s*\$\s*\*\*\$([^$]+)\$/g, '$1 $2$')
    .replace(/(=|\\approx)\s*\$\s*\*\*([−-]?\d[\d ]*(?:,\d+)?)( ?%)?/g, (_, l, v, p) => `${l} ${v.trim().replace(',', '{,}')}${p ? '\\%' : ''}$`);
  const fautes = [];
  let nombre = 0;
  for (const [, , , math] of t.matchAll(/(\$\$?)(?:(?=)())([^$]+)\1/g)) {
    let avant = null;
    for (const { t: morceau, lien } of couper(math)) {
      if (lien === null) avant = null;
      const u = uniteEcrite(morceau);
      const net = morceau.replace(/\\text\{[^}]*\}/g, '').replace(/[.,;]\s*$/, '').trim();
      let v = evaluer(net);
      // « \\dfrac{16}{18} \\times 100 = 88{,}9 \\% » : écriture d'usage du pourcentage.
      if (v !== null && /\\%/.test(net) && avant && /\\times 100(?!\d)/.test(avant.t)) v *= 100;
      if (v === null) { if (lien === '≈') avant = null; continue; }
      if (avant && !(u && avant.u && u !== avant.u)) {
        nombre += 1;
        // « 60° = \\dfrac{\\pi}{3} » : conversion en radians.
        const rad = (x, y, w) => (/°/.test(x) && !/°/.test(y) && /\\pi/.test(y) ? (w * Math.PI) / 180 : w);
        const e = Math.abs(rad(net, avant.t, v) - rad(avant.t, net, avant.v));
        // « ≈ » : arrondi du dernier chiffre écrit ; 0,4 % couvre les arrondis intermédiaires.
        const tol = lien === '≈' || avant.approche ? Math.max(0.55 * unite(net), 0.55 * avant.unite, 0.004 * Math.abs(v)) : 1e-9 * Math.max(1e-300, Math.abs(v)) + (Math.abs(v) < 1e-9 && Math.abs(avant.v) < 1e-12 ? 1e-12 : 0);
        if (e > tol) fautes.push(`${avant.t} ${lien} ${net}  (${avant.v} / ${v})`);
      }
      avant = { v, t: net, u, approche: lien === '≈' || (avant?.approche ?? false), unite: lien === '≈' ? unite(net) : (avant?.unite ?? 0) };
    }
  }
  return { fautes, nombre };
}
