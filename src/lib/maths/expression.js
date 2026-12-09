// Expressions numériques du collège : + − × :, puissances (exposant entier naturel, écrit
// en exposant « 3² » ou après « ^ » : 3^2) et parenthèses, nombres décimaux écrits à la
// française. Valeurs exactes (fractions de BigInt), étapes de calcul selon les priorités :
// d'abord les parenthèses les plus intérieures, puis les puissances, puis × et : de gauche à
// droite, puis + et − de gauche à droite. Fonctions pures, sans React
// (src/components/maths/ArbreCalcul.jsx).
import { ecrireEchelle } from './operations';

const SYMBOLES = { '+': '+', '−': '−', '×': '×', ':': ':' };
const PRIORITE = { '+': 1, '−': 1, '×': 2, ':': 2, '^': 3 };
const MAX_LONGUEUR = 80;
const MAX_OPERATIONS = 12;
export const MAX_EXPOSANT = 12;
const MAX_CHIFFRES = 15;

const EXPOSANTS = '⁰¹²³⁴⁵⁶⁷⁸⁹';
/** Écriture en exposant d'un entier naturel : 12 → « ¹² ». */
export const enExposant = (k) => String(k).replace(/\d/g, (c) => EXPOSANTS[Number(c)]);
const lireExposant = (t) => Number(t.replace(/[⁰¹²³⁴⁵⁶⁷⁸⁹]/g, (c) => EXPOSANTS.indexOf(c)));

// --- Fractions exactes --------------------------------------------------------------

const absB = (x) => (x < 0n ? -x : x);
function pgcd(a, b) {
  let x = absB(a);
  let y = absB(b);
  while (y) [x, y] = [y, x % y];
  return x;
}

function fraction(n, d = 1n) {
  if (d === 0n) throw new Error('division par zéro');
  if (d < 0n) {
    n = -n;
    d = -d;
  }
  const g = pgcd(n, d) || 1n;
  return { n: n / g, d: d / g };
}

const OPERER = {
  '+': (a, b) => fraction(a.n * b.d + b.n * a.d, a.d * b.d),
  '−': (a, b) => fraction(a.n * b.d - b.n * a.d, a.d * b.d),
  '×': (a, b) => fraction(a.n * b.n, a.d * b.d),
  ':': (a, b) => fraction(a.n * b.d, a.d * b.n),
  // b est l'exposant : un entier naturel.
  '^': (a, b) => fraction(a.n ** b.n, a.d ** b.n),
};

/** Écriture d'une fraction : décimale exacte si elle tombe juste (au plus 6 décimales), sinon arrondie au millième. */
export function ecrireValeur(f) {
  const signe = f.n < 0n ? '−' : '';
  const n = absB(f.n);
  let d = f.d;
  let k2 = 0;
  let k5 = 0;
  while (d % 2n === 0n) {
    d /= 2n;
    k2 += 1;
  }
  while (d % 5n === 0n) {
    d /= 5n;
    k5 += 1;
  }
  const k = Math.max(k2, k5);
  if (d === 1n && k <= 6) {
    const m = (n * 10n ** BigInt(k)) / f.d;
    return { texte: signe + ecrireEchelle(m, k), exact: true };
  }
  const m = (n * 2000n + f.d) / (2n * f.d); // arrondi au millième
  return { texte: signe + ecrireEchelle(m, 3, { zeros: true }), exact: false };
}

export const valeurNombre = (f) => Number(f.n) / Number(f.d);

// --- Lecture --------------------------------------------------------------------------

function decouper(texte) {
  const s = String(texte ?? '')
    .replace(/\*/g, '×')
    .replace(/[/÷]/g, ':')
    .replace(/[-–—]/g, '−')
    .replace(/\s+/g, '');
  if (!s) return { erreur: 'Écris un calcul, par exemple 3 + 4 × (5 − 2).' };
  if (s.length > MAX_LONGUEUR) return { erreur: 'Ce calcul est trop long : écris-en un plus court.' };
  const jetons = [];
  let i = 0;
  while (i < s.length) {
    const c = s[i];
    const m = /^\d+(?:[.,]\d+)?/.exec(s.slice(i));
    if (m) {
      const [ent, dec = ''] = m[0].split(/[.,]/);
      if (dec.length > 3) return { erreur: `Le nombre ${m[0].replace('.', ',')} a plus de 3 chiffres après la virgule.` };
      if (ent.replace(/^0+/, '').length > 7) return { erreur: `Le nombre ${m[0]} est trop grand.` };
      jetons.push({ type: 'nombre', f: fraction(BigInt(ent + dec), 10n ** BigInt(dec.length)), texte: dec ? `${Number(ent)},${dec}` : String(Number(ent)) });
      i += m[0].length;
    } else if (EXPOSANTS.includes(c) || c === '^') {
      const e = c === '^' ? /^\^(\d+)/.exec(s.slice(i)) : /^[⁰¹²³⁴⁵⁶⁷⁸⁹]+/.exec(s.slice(i));
      if (!e) return { erreur: 'Après « ^ », écris l’exposant : un nombre entier, comme dans 2^3.' };
      jetons.push({ type: 'exposant', k: c === '^' ? Number(e[1]) : lireExposant(e[0]) });
      i += e[0].length;
    } else if (SYMBOLES[c]) {
      jetons.push({ type: 'op', op: c });
      i += 1;
    } else if (c === '(' || c === ')') {
      jetons.push({ type: c });
      i += 1;
    } else if (c === ',' || c === '.') {
      return { erreur: 'Une virgule doit être entre deux chiffres, comme dans 2,5.' };
    } else {
      return { erreur: `Le caractère « ${c} » n’est pas compris. Utilise des nombres, + − × :, des exposants (² ³ ou ^) et des parenthèses.` };
    }
  }
  return { jetons };
}

/**
 * Arbre d'une expression. Nœuds : { id, type: 'nombre', f, texte } ou
 * { id, type: 'op', op, gauche, droite, par } (par : écrit entre parenthèses). Pour une
 * puissance, op vaut '^' et droite est l'exposant (un nombre entier naturel).
 */
export function analyserExpression(texte) {
  const lu = decouper(texte);
  if (lu.erreur) return { ok: false, erreur: lu.erreur };
  const { jetons } = lu;
  let pos = 0;
  let id = 0;
  let operations = 0;
  const voir = () => jetons[pos];
  const erreur = (e) => {
    throw new SyntaxError(e);
  };

  function facteur() {
    const j = voir();
    if (!j) erreur('Le calcul s’arrête trop tôt : il manque un nombre à la fin.');
    if (j.type === 'nombre') {
      pos += 1;
      return { id: id++, type: 'nombre', f: j.f, texte: j.texte };
    }
    // Nombre relatif écrit avec son signe : −3,5 ou +2 (au début d'un calcul ou après « ( »).
    if (j.type === 'op' && (j.op === '−' || j.op === '+') && jetons[pos + 1]?.type === 'nombre') {
      const n = jetons[pos + 1];
      pos += 2;
      return j.op === '−'
        ? { id: id++, type: 'nombre', f: fraction(-n.f.n, n.f.d), texte: `−${n.texte}` }
        : { id: id++, type: 'nombre', f: n.f, texte: `+${n.texte}` };
    }
    if (j.type === '(') {
      pos += 1;
      const e = somme();
      if (voir()?.type !== ')') erreur('Il manque une parenthèse fermante « ) ».');
      pos += 1;
      if (e.type === 'op') return { ...e, par: true };
      return e;
    }
    if (j.type === ')') erreur('Une parenthèse « ) » est fermée sans avoir été ouverte, ou elle est vide.');
    if (j.type === 'exposant') erreur('Un exposant doit suivre un nombre ou une parenthèse fermée, comme dans 5² ou (2 + 3)².');
    return erreur(`Il manque un nombre avant « ${j.op} ».`);
  }

  // Une base (nombre ou parenthèse) suivie éventuellement d'un exposant.
  function puissance() {
    const debut = voir();
    const base = facteur();
    const e = voir();
    if (e?.type !== 'exposant') return base;
    if (base.type === 'nombre' && debut?.type === 'op' && debut.op === '−') {
      const sans = base.texte.slice(1);
      erreur(`Écris (${base.texte})${enExposant(e.k)} pour élever ${base.texte} à la puissance ${e.k}. Sans parenthèses, ${base.texte}${enExposant(e.k)} désigne l’opposé de ${sans}${enExposant(e.k)}.`);
    }
    pos += 1;
    if (voir()?.type === 'exposant') erreur('Deux exposants à la suite : mets des parenthèses, par exemple (2²)³.');
    if (e.k > MAX_EXPOSANT) erreur(`L’exposant ${e.k} est trop grand : ${MAX_EXPOSANT} au plus.`);
    operations += 1;
    if (operations > MAX_OPERATIONS) erreur(`Ce calcul a trop d’opérations : ${MAX_OPERATIONS} au plus.`);
    const k = { id: id++, type: 'nombre', f: fraction(BigInt(e.k)), texte: String(e.k), exposant: true };
    return { id: id++, type: 'op', op: '^', gauche: base, droite: k, par: false };
  }

  function binaire(suivant, ops) {
    let g = suivant();
    while (voir()?.type === 'op' && ops.includes(voir().op)) {
      const { op } = voir();
      pos += 1;
      operations += 1;
      if (operations > MAX_OPERATIONS) erreur(`Ce calcul a trop d’opérations : ${MAX_OPERATIONS} au plus.`);
      const d = suivant();
      g = { id: id++, type: 'op', op, gauche: g, droite: d, par: false };
    }
    return g;
  }

  const produit = () => binaire(puissance, ['×', ':']);
  const somme = () => binaire(produit, ['+', '−']);

  try {
    const arbre = somme();
    if (pos < jetons.length) {
      const j = voir();
      if (j.type === ')') erreur('Une parenthèse « ) » est fermée sans avoir été ouverte.');
      erreur('Il manque une opération entre deux nombres ou deux parenthèses.');
    }
    return { ok: true, arbre };
  } catch (e) {
    if (e instanceof SyntaxError) return { ok: false, erreur: e.message };
    throw e;
  }
}

// --- Étapes -----------------------------------------------------------------------------

// Nœud prêt : une opération dont les deux termes sont des nombres. Profondeur : nombre de
// parenthèses qui l'entourent (la sienne comprise).
function candidats(n, profondeur = 0, acc = [], rang = { i: 0 }) {
  if (n.type === 'nombre') {
    rang.i += 1;
    return acc;
  }
  const p = profondeur + (n.par ? 1 : 0);
  candidats(n.gauche, p, acc, rang);
  if (n.gauche.type === 'nombre' && n.droite.type === 'nombre') acc.push({ n, p, rang: rang.i });
  candidats(n.droite, p, acc, rang);
  return acc;
}

function choisir(arbre) {
  const c = candidats(arbre);
  c.sort((a, b) => b.p - a.p || PRIORITE[b.n.op] - PRIORITE[a.n.op] || a.rang - b.rang);
  return c[0] ?? null;
}

function operationsRestantes(n, acc = []) {
  if (n.type === 'op') {
    acc.push(n.op);
    operationsRestantes(n.gauche, acc);
    operationsRestantes(n.droite, acc);
  }
  return acc;
}

function raison({ n, p }, arbre) {
  const ops = operationsRestantes(arbre);
  if (ops.length === 1) return 'Il ne reste qu’une opération.';
  // Une puissance sans parenthèses à elle, mais dans les parenthèses d'un calcul plus grand.
  if (p > 0) return PRIORITE[n.op] === 3 && !n.par ? 'Dans les parenthèses, on calcule d’abord les puissances.' : 'On calcule d’abord ce qui est entre parenthèses.';
  if (PRIORITE[n.op] === 3) return 'On calcule d’abord les puissances.';
  if (PRIORITE[n.op] === 2) {
    return ops.some((o) => PRIORITE[o] === 1)
      ? 'La multiplication et la division passent avant l’addition et la soustraction.'
      : 'Il n’y a que des multiplications et des divisions : on calcule de gauche à droite.';
  }
  return 'Il ne reste que des additions et des soustractions : on calcule de gauche à droite.';
}

function remplacer(n, cible, feuille) {
  if (n === cible) return feuille;
  if (n.type === 'nombre') return n;
  return { ...n, gauche: remplacer(n.gauche, cible, feuille), droite: remplacer(n.droite, cible, feuille) };
}

/** Segments d'écriture de l'arbre : [{ t, actif }], l'opération `actif` (nœud) marquée. */
export function ecrireExpression(arbre, actif = null) {
  const segs = [];
  const premiere = { vue: false };
  const ecrire = (n, marque, base = false) => {
    if (n.type === 'nombre') {
      const t = /^[−+]/.test(n.texte) && (premiere.vue || base) ? `(${n.texte})` : n.texte;
      premiere.vue = true;
      segs.push({ t, actif: marque });
      return;
    }
    const m = marque || n === actif;
    if (n.op === '^') {
      if (n.par) segs.push({ t: '(', actif: marque });
      ecrire(n.gauche, m, true);
      segs.push({ t: enExposant(n.droite.texte), actif: m });
      if (n.par) segs.push({ t: ')', actif: marque });
      return;
    }
    if (n.par) segs.push({ t: '(', actif: marque });
    ecrire(n.gauche, m);
    segs.push({ t: ` ${n.op} `, actif: m });
    ecrire(n.droite, m);
    if (n.par) segs.push({ t: ')', actif: marque });
  };
  ecrire(arbre, false);
  // Fusionne les segments voisins de même état.
  return segs.reduce((acc, s) => {
    const der = acc[acc.length - 1];
    if (der && der.actif === s.actif) der.t += s.t;
    else acc.push({ ...s });
    return acc;
  }, []);
}

export const texteSegments = (segs) => segs.map((s) => s.t).join('');

/**
 * Étapes du calcul : [{ avant (segments, opération marquée), calcul (« 4 × 3 = 12 »), apres
 * (texte), id (nœud calculé), valeur, exact }]. Erreur si une division par 0 apparaît.
 */
export function etapesDeCalcul(arbre) {
  const etapes = [];
  let courant = arbre;
  for (;;) {
    const choix = choisir(courant);
    if (!choix) break;
    const { n } = choix;
    const { gauche: g, droite: d, op } = n;
    if (op === ':' && g && d.f.n === 0n) return { ok: false, erreur: `Division par 0 (${g.texte} : 0) : ce calcul n’a pas de sens.`, etapes };
    if (op === '^' && g.f.n === 0n && d.f.n === 0n) return { ok: false, erreur: 'L’écriture 0⁰ n’est pas utilisée au collège : choisis un autre exposant.', etapes };
    const f = OPERER[op](g.f, d.f);
    if (String(absB(f.n)).length > MAX_CHIFFRES || String(f.d).length > MAX_CHIFFRES) {
      return { ok: false, erreur: 'Ce calcul donne un nombre trop grand pour être écrit en entier ici.', etapes };
    }
    const v = ecrireValeur(f);
    const gt = /^[−+]/.test(g.texte) ? `(${g.texte})` : g.texte;
    const dt = /^[−+]/.test(d.texte) ? `(${d.texte})` : d.texte;
    const texte = v.exact ? v.texte : `${v.texte}…`;
    const feuille = { id: n.id, type: 'nombre', f, texte: v.exact ? v.texte : texte, calcule: true };
    const avant = ecrireExpression(courant, n);
    const pourquoi = raison(choix, courant);
    courant = remplacer(courant, n, feuille);
    // Une puissance s'écrit aussi comme un produit de facteurs égaux : 2⁴ = 2 × 2 × 2 × 2 = 16.
    const k = op === '^' ? Number(d.f.n) : 0;
    const produitDeveloppe = k >= 2 && k <= 6 ? ` = ${Array(k).fill(gt).join(' × ')}` : '';
    etapes.push({
      avant,
      calcul: op === '^' ? `${gt}${enExposant(k)}${produitDeveloppe} ${v.exact ? '=' : '≈'} ${v.texte}` : `${gt} ${op} ${dt} ${v.exact ? '=' : '≈'} ${v.texte}`,
      apres: texteSegments(ecrireExpression(courant)),
      id: n.id,
      valeur: v.texte,
      exact: v.exact,
      raison: pourquoi,
    });
  }
  return { ok: true, etapes, resultat: courant };
}

/** Valeur d'une expression : { ok, texte, exact, nombre } ou { ok: false, erreur }. */
export function valeurExpression(texte) {
  const a = analyserExpression(texte);
  if (!a.ok) return a;
  const e = etapesDeCalcul(a.arbre);
  if (!e.ok) return { ok: false, erreur: e.erreur };
  const f = e.resultat.f;
  const v = ecrireValeur(f);
  return { ok: true, texte: v.texte, exact: v.exact, nombre: valeurNombre(f) };
}

/**
 * Disposition de l'arbre de calcul pour le dessin : feuilles en haut, dans l'ordre de
 * l'écriture, chaque opération sous ses deux termes ; le résultat final est en bas.
 * Renvoie { noeuds: [{ id, x, y, feuille, texte, op }], liens: [[parent, enfant]], colonnes, rangs }.
 */
export function disposerArbre(arbre) {
  const noeuds = [];
  const liens = [];
  let colonne = 0;
  const placer = (n) => {
    if (n.type === 'nombre') {
      const p = { id: n.id, x: colonne++, h: 0, feuille: true, texte: n.texte };
      noeuds.push(p);
      return p;
    }
    const g = placer(n.gauche);
    if (n.op === '^') {
      // L'exposant n'est pas une colonne : la puissance se place sous sa base.
      const p = { id: n.id, x: g.x, h: g.h + 1, feuille: false, texte: enExposant(n.droite.texte), op: n.op };
      noeuds.push(p);
      liens.push([n.id, n.gauche.id]);
      return p;
    }
    const d = placer(n.droite);
    const p = { id: n.id, x: (g.x + d.x) / 2, h: Math.max(g.h, d.h) + 1, feuille: false, texte: n.op, op: n.op };
    noeuds.push(p);
    liens.push([n.id, n.gauche.id], [n.id, n.droite.id]);
    return p;
  };
  const racine = placer(arbre);
  return { noeuds: noeuds.map(({ h, ...p }) => ({ ...p, y: h })), liens, colonnes: colonne, rangs: racine.h + 1 };
}
