/**
 * Modèle « arbre de calcul » (Maths 6e, A7 : organisation d'un calcul).
 * Une expression en ligne (nombres, + − × :, parenthèses) se calcule étape par étape : l'élève
 * choisit l'opération à effectuer ; le modèle n'accepte que celle que les règles de priorité
 * désignent (parenthèses les plus intérieures d'abord, puis × et : de gauche à droite, puis + et −
 * de gauche à droite) et compte les choix refusés. Chaque étape ajoute un nœud à l'arbre de calcul.
 */
export const VERSION_MODELE_CALCUL = '1.1.0';

/** '^' : puissance (5e, A1), exposant entier naturel écrit en exposant (5²) ou avec ^ (5^2). */
export type Op = '+' | '−' | '×' | ':' | '^';
export type Jeton = { k: 'n'; v: number; noeud: string } | { k: 'op'; o: Op } | { k: '(' } | { k: ')' };

export interface Noeud {
  id: string;
  /** Feuille (nombre de départ) ou opération effectuée. */
  op: Op | null;
  v: number;
  enfants: string[];
  /** Rang de l'étape (0 pour une feuille). */
  ordre: number;
}

export interface Calcul {
  depart: string;
  ligne: Jeton[];
  noeuds: Noeud[];
  etapes: string[];
  erreurs: number;
  /** Dernier choix refusé (index dans la ligne) et la raison. */
  refus: { i: number; raison: string } | null;
  /** Expressions proposées dans les réglages (sinon EXPRESSIONS). */
  liste?: string[];
}

export const EXPRESSIONS = ['3 + 4 × 5', '(3 + 4) × 5', '20 − 8 − 2', '18 − 6 : 3', '2 × (10 − (3 + 4))', '7,5 + 2,5 × 4 − 6 : 2'];

const arrondi = (x: number) => Math.round(x * 10000) / 10000;
export const texteNb = (x: number) => String(arrondi(x)).replace('.', ',').replace('-', '−');
const EXPOSANTS = '⁰¹²³⁴⁵⁶⁷⁸⁹';
/** 12 → ¹² */
export const exposant = (n: number) => String(n).split('').map((c) => EXPOSANTS[Number(c)] ?? c).join('');
const EXPOSANT_MAX = 12;

/** Lit une expression écrite (chiffres, virgule, + - − × x * : / ÷, parenthèses). Renvoie null si elle est mal formée. */
export function lire(texte: string): Jeton[] | null {
  // 5² → 5^2 ; on garde la suite de chiffres en exposant.
  const t = texte.replace(/\s+/g, '').replace(/[⁰¹²³⁴⁵⁶⁷⁸⁹]+/g, (m) => '^' + m.split('').map((c) => EXPOSANTS.indexOf(c)).join(''));
  if (!t || t.length > 60) return null;
  const jetons: Jeton[] = [];
  let i = 0;
  let n = 0;
  while (i < t.length) {
    const c = t[i];
    const m = /^\d+(?:[.,]\d+)?/.exec(t.slice(i));
    if (m) {
      jetons.push({ k: 'n', v: Number(m[0].replace(',', '.')), noeud: `f${n++}` });
      i += m[0].length;
      continue;
    }
    if ('+'.includes(c)) jetons.push({ k: 'op', o: '+' });
    else if ('-−'.includes(c)) jetons.push({ k: 'op', o: '−' });
    else if ('×x*'.includes(c)) jetons.push({ k: 'op', o: '×' });
    else if (':/÷'.includes(c)) jetons.push({ k: 'op', o: ':' });
    else if (c === '^') jetons.push({ k: 'op', o: '^' });
    else if (c === '(') jetons.push({ k: '(' });
    else if (c === ')') jetons.push({ k: ')' });
    else return null;
    i++;
  }
  if (!bienFormee(jetons)) return null;
  // Après ^ : un entier naturel écrit directement (pas de parenthèse), pas trop grand.
  for (let k = 0; k < jetons.length; k++) {
    const x = jetons[k];
    if (x.k !== 'op' || x.o !== '^') continue;
    const e = jetons[k + 1];
    if (e?.k !== 'n' || !Number.isInteger(e.v) || e.v > EXPOSANT_MAX) return null;
  }
  return jetons;
}

/** nombre (op nombre)*, avec parenthèses équilibrées et non vides. */
function bienFormee(j: Jeton[]) {
  let prof = 0;
  let attendNombre = true;
  for (const x of j) {
    if (x.k === '(') {
      if (!attendNombre) return false;
      prof++;
    } else if (x.k === ')') {
      if (attendNombre || --prof < 0) return false;
    } else if (x.k === 'n') {
      if (!attendNombre) return false;
      attendNombre = false;
    } else {
      if (attendNombre) return false;
      attendNombre = true;
    }
  }
  return prof === 0 && !attendNombre && j.some((x) => x.k === 'n');
}

export function calculDepart(texte = EXPRESSIONS[0], liste?: string[]): Calcul {
  const ligne = lire(texte) ?? lire(liste?.[0] ?? EXPRESSIONS[0])!;
  return {
    ...(liste ? { liste: liste.map(normaliser) } : {}),
    depart: ecrire(ligne),
    ligne: simplifier(ligne),
    noeuds: ligne.filter((x): x is Extract<Jeton, { k: 'n' }> => x.k === 'n').map((x) => ({ id: x.noeud, op: null, v: x.v, enfants: [], ordre: 0 })),
    etapes: [],
    erreurs: 0,
    refus: null,
  };
}

export const ecrire = (ligne: Jeton[]) =>
  ligne
    .map((x, i) => {
      const avant = ligne[i - 1];
      if (x.k === 'n') return avant?.k === 'op' && avant.o === '^' ? exposant(x.v) : texteNb(x.v);
      if (x.k === 'op') return x.o === '^' ? '' : ` ${x.o} `;
      return x.k;
    })
    .join('')
    .trim();

/** Écriture canonique d'une expression (« 5^2 + 1 » → « 5² + 1 »). */
export const normaliser = (texte: string) => {
  const l = lire(texte);
  return l ? ecrire(l) : texte;
};

/** Enlève les parenthèses qui n'entourent plus qu'un nombre. */
function simplifier(l: Jeton[]): Jeton[] {
  const r = [...l];
  for (let i = 0; i + 2 < r.length; i++) {
    if (r[i].k === '(' && r[i + 1].k === 'n' && r[i + 2].k === ')') {
      r.splice(i + 2, 1);
      r.splice(i, 1);
      i = -1;
    }
  }
  return r;
}

/** Index (dans la ligne) de l'opération à effectuer selon les règles de priorité, ou -1 si le calcul est fini. */
export function prochaine(l: Jeton[]): number {
  // Bloc le plus intérieur : entre la première « ) » et la « ( » qui la précède ; sinon toute la ligne.
  let debut = 0;
  let fin = l.findIndex((x) => x.k === ')');
  if (fin < 0) fin = l.length;
  for (let i = 0; i < fin; i++) if (l[i].k === '(') debut = i + 1;
  const ops: number[] = [];
  for (let i = debut; i < fin; i++) if (l[i].k === 'op') ops.push(i);
  if (!ops.length) return -1;
  const puissance = ops.find((i) => {
    const x = l[i];
    return x.k === 'op' && x.o === '^';
  });
  if (puissance !== undefined) return puissance;
  const fort = ops.find((i) => {
    const x = l[i];
    return x.k === 'op' && (x.o === '×' || x.o === ':');
  });
  return fort ?? ops[0];
}

/** Profondeur de parenthèses à l'index i. */
const profondeur = (l: Jeton[], i: number) => l.slice(0, i).reduce((d, x) => d + (x.k === '(' ? 1 : x.k === ')' ? -1 : 0), 0);

export const termine = (c: Calcul) => c.ligne.length === 1;
export const resultat = (c: Calcul) => (c.ligne[0]?.k === 'n' ? c.ligne[0].v : null);

const appliquer = (o: Op, a: number, b: number) => arrondi(o === '+' ? a + b : o === '−' ? a - b : o === '×' ? a * b : o === '^' ? a ** b : a / b);
/** « 5 × 2 » ou « 5² » */
export const texteOperation = (o: Op, a: number, b: number) => (o === '^' ? `${texteNb(a)}${exposant(b)}` : `${texteNb(a)} ${o} ${texteNb(b)}`);

function raisonRefus(l: Jeton[], i: number, bonne: number): string {
  const x = l[i];
  const y = l[bonne];
  if (x.k !== 'op' || y.k !== 'op') return 'Choisis un signe d’opération.';
  if (profondeur(l, bonne) > profondeur(l, i) || (profondeur(l, bonne) > 0 && profondeur(l, i) === profondeur(l, bonne) && !memeBloc(l, i, bonne))) return 'Les calculs entre parenthèses se font en premier, en commençant par les plus intérieures.';
  if (y.o === '^') return 'Les puissances se calculent avant les multiplications, les divisions, les additions et les soustractions.';
  if ((y.o === '×' || y.o === ':') && (x.o === '+' || x.o === '−')) return 'La multiplication et la division sont prioritaires sur l’addition et la soustraction.';
  return 'Ici, on calcule de gauche à droite.';
}
const memeBloc = (l: Jeton[], a: number, b: number) => !l.slice(Math.min(a, b), Math.max(a, b)).some((x) => x.k === '(' || x.k === ')');

/** L'élève choisit l'opération d'index i. */
export function effectuer(c: Calcul, i: number): Calcul {
  const bonne = prochaine(c.ligne);
  if (bonne < 0) return c;
  if (i !== bonne) return { ...c, erreurs: c.erreurs + 1, refus: { i, raison: raisonRefus(c.ligne, i, bonne) } };
  const a = c.ligne[i - 1];
  const o = c.ligne[i];
  const b = c.ligne[i + 1];
  if (a.k !== 'n' || o.k !== 'op' || b.k !== 'n') return c;
  if (o.o === ':' && b.v === 0) return { ...c, refus: { i, raison: 'On ne divise pas par zéro.' } };
  const v = appliquer(o.o, a.v, b.v);
  const id = `e${c.etapes.length + 1}`;
  const ligne = simplifier([...c.ligne.slice(0, i - 1), { k: 'n', v, noeud: id }, ...c.ligne.slice(i + 2)]);
  return {
    ...c,
    ligne,
    noeuds: [...c.noeuds, { id, op: o.o, v, enfants: [a.noeud, b.noeud], ordre: c.etapes.length + 1 }],
    etapes: [...c.etapes, `${texteOperation(o.o, a.v, b.v)} = ${texteNb(v)}`],
    refus: null,
  };
}

/** Dernière opération effectuée (celle du bas de l'arbre). */
export const derniereOperation = (c: Calcul): Op | null => (termine(c) ? (c.noeuds[c.noeuds.length - 1]?.op ?? null) : null);

/** Position des nœuds pour dessiner l'arbre : feuilles en haut (y = 0), dans l'ordre de l'expression. */
export function disposition(c: Calcul) {
  const parId = new Map(c.noeuds.map((n) => [n.id, n]));
  const pos = new Map<string, { x: number; y: number }>();
  let f = 0;
  for (const n of c.noeuds) if (!n.op) pos.set(n.id, { x: f++, y: 0 });
  for (const n of c.noeuds) {
    if (!n.op) continue;
    const ps = n.enfants.map((e) => pos.get(e)!);
    pos.set(n.id, { x: (ps[0].x + ps[1].x) / 2, y: Math.max(ps[0].y, ps[1].y) + 1 });
  }
  return { pos, feuilles: f, profondeur: Math.max(0, ...[...pos.values()].map((p) => p.y)), parId };
}

/** Arbre complet (toutes les étapes faites dans l'ordre des priorités) : sert à cadrer la vue. */
export function calculFini(c: Calcul): Calcul {
  let x = c;
  for (let k = 0; k < 40 && prochaine(x.ligne) >= 0; k++) x = effectuer(x, prochaine(x.ligne));
  return x;
}
