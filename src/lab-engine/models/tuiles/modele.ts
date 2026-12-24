/**
 * Modèle « carreaux algébriques » (Maths 4e, A2 : calcul algébrique). Un carreau carré de côté x,
 * des bandes de x sur 1 et des petits carreaux de 1 sur 1. L'aire d'une même terrasse s'écrit comme
 * un produit (longueur × largeur) ou comme une somme (les carreaux comptés un par un).
 * - `developper` : terrasse (c·x + a) sur (d·x + b), a et b pouvant être négatifs (on retire) ;
 * - `factoriser` : un lot x² + p·x + q à ranger en rectangle (x + a)(x + p − a) ;
 * - `difference` : x² − n², découpé puis réarrangé en (x + n)(x − n).
 */
export const VERSION_MODELE_TUILES = '1.0.0';
export type Scene = 'developper' | 'factoriser' | 'difference';
export type Genre = 'x2' | 'x' | '1';
export interface Piece {
  genre: Genre;
  x: number;
  y: number;
  l: number;
  h: number;
  /** −1 : aire retirée */
  signe: 1 | -1;
}
export interface Reponse {
  A: number;
  B: number;
  C: number;
  juste: boolean;
  produit: string;
}
export interface Chantier {
  scene: Scene;
  /** longueur du côté x, en décimètres */
  x: number;
  c: number;
  a: number;
  d: number;
  b: number;
  reponse: Reponse | null;
  justes: string[];
  lot: number;
  /** bandes rangées sur le côté droit ; les autres vont en bas */
  rangees: number;
  rangements: string[];
  n: number;
  coupe: boolean;
}
export const X = { min: 3, max: 7, pas: 0.5 };
export const TERME = { min: -3, max: 6 };
/** Lots à ranger : x² + p·x + q. */
export const LOTS: [number, number][] = [[5, 6], [7, 12], [6, 9], [6, 5], [8, 12], [9, 20]];

export const chantierDepart = (p: Partial<Chantier> = {}): Chantier => ({ scene: 'developper', x: 5, c: 1, a: 3, d: 1, b: 2, reponse: null, justes: [], lot: 0, rangees: 1, rangements: [], n: 3, coupe: false, ...p });

/** « x + 3 », « 2x − 1 », « x ». */
export function binome(c: number, a: number) {
  const cx = `${c === 1 ? '' : c}x`;
  return a ? `${cx} ${a < 0 ? '−' : '+'} ${Math.abs(a)}` : cx;
}
/** « x² + 5x + 6 » ; les termes nuls ne s'écrivent pas. */
export function trinome(A: number, B: number, C: number) {
  const t = [[A, 'x²'], [B, 'x'], [C, '']].filter(([k]) => k) as [number, string][];
  return t.map(([k, s], i) => `${i ? (k < 0 ? ' − ' : ' + ') : k < 0 ? '−' : ''}${s && Math.abs(k) === 1 ? '' : Math.abs(k)}${s}`).join('') || '0';
}
export function produitEcrit(m: Chantier) {
  const [p, q] = [binome(m.c, m.a), binome(m.d, m.b)];
  if (p === q) return `(${p})²`;
  return `${m.a ? `(${p})` : p}${m.b ? `(${q})` : ` × ${q}`}`;
}
export const developpement = (m: Chantier) => ({ A: m.c * m.d, B: m.c * m.b + m.a * m.d || 0, C: m.a * m.b || 0 });
export const dimensions = (m: Chantier): [number, number] => (m.scene === 'developper' ? [m.c * m.x + m.a, m.d * m.x + m.b] : m.scene === 'factoriser' ? [m.x + m.rangees, m.x + LOTS[m.lot][0] - m.rangees] : m.coupe ? [m.x + m.n, m.x - m.n] : [m.x, m.x]);
export const aireProduit = (m: Chantier) => {
  if (m.scene === 'difference') return m.x * m.x - m.n * m.n;
  const [l, h] = dimensions(m);
  return l * h;
};
export const aireSomme = (m: Chantier) => {
  if (m.scene === 'factoriser') return m.x * m.x + LOTS[m.lot][0] * m.x + LOTS[m.lot][1];
  if (m.scene === 'difference') return m.x * m.x - m.n * m.n;
  const { A, B, C } = developpement(m);
  return A * m.x * m.x + B * m.x + C;
};

function grille(largeurs: [number, 'x' | '1'][], hauteurs: [number, 'x' | '1'][]): Piece[] {
  const l: Piece[] = [];
  let x = 0;
  for (const [w, gx] of largeurs) {
    let y = 0;
    for (const [h, gy] of hauteurs) {
      l.push({ genre: gx === 'x' && gy === 'x' ? 'x2' : gx === '1' && gy === '1' ? '1' : 'x', x, y, l: w, h, signe: 1 });
      y += h;
    }
    x += w;
  }
  return l;
}
const cote = (x: number, k: number, u: number): [number, 'x' | '1'][] => [...Array.from({ length: k }, (): [number, 'x' | '1'] => [x, 'x']), ...Array.from({ length: Math.max(0, u) }, (): [number, 'x' | '1'] => [1, '1'])];
/** Bandes d'une longueur `n` prises dans un côté fait de k fois x, puis de `u` unités, en partant du bout des x. */
const retirees = (x: number, k: number, n: number): [number, number][] => Array.from({ length: n }, (_, i) => [k * x - n + i, 1]);

/** Carreaux posés (signe +) et carreaux retirés (signe −) ; la somme des aires signées est l'aire. */
export function pieces(m: Chantier): Piece[] {
  if (m.scene === 'factoriser') {
    const [p, q] = LOTS[m.lot];
    const b = p - m.rangees;
    const l = grille(cote(m.x, 1, m.rangees), cote(m.x, 1, b));
    // Seuls q petits carreaux sont dans le lot ; ceux en trop attendent sur le côté.
    const petits = l.filter((t) => t.genre === '1');
    const reste = Array.from({ length: Math.max(0, q - petits.length) }, (_, i): Piece => ({ genre: '1', x: m.x + m.rangees + 1 + (i % 3) * 1.25, y: 0.3 + Math.floor(i / 3) * 1.25, l: 1, h: 1, signe: 1 }));
    return [...l.filter((t) => t.genre !== '1'), ...petits.slice(0, q), ...reste];
  }
  if (m.scene === 'difference') {
    const { x, n } = m;
    if (!m.coupe) return [{ genre: 'x2', x: 0, y: 0, l: x, h: x, signe: 1 }, { genre: '1', x: x - n, y: x - n, l: n, h: n, signe: -1 }];
    return [{ genre: 'x2', x: 0, y: 0, l: x, h: x - n, signe: 1 }, { genre: 'x', x, y: 0, l: n, h: x - n, signe: 1 }];
  }
  const L = cote(m.x, m.c, m.a);
  const H = cote(m.x, m.d, m.b);
  const l = grille(L, H);
  const moinsX = m.a < 0 ? retirees(m.x, m.c, -m.a) : [];
  const moinsY = m.b < 0 ? retirees(m.x, m.d, -m.b) : [];
  let y = 0;
  for (const [h, g] of H) {
    for (const [x0, w] of moinsX) l.push({ genre: g, x: x0, y, l: w, h, signe: -1 });
    y += h;
  }
  let x = 0;
  for (const [w, g] of L) {
    for (const [y0, h] of moinsY) l.push({ genre: g, x, y: y0, l: w, h, signe: -1 });
    x += w;
  }
  // Le coin a été retiré deux fois : on le rend une fois.
  for (const [x0] of moinsX) for (const [y0] of moinsY) l.push({ genre: '1', x: x0, y: y0, l: 1, h: 1, signe: 1 });
  return l;
}
/** Compte signé des carreaux : ce que l'élève doit trouver. */
export function compter(l: Piece[]) {
  const k = { x2: 0, x: 0, '1': 0 };
  for (const p of l) k[p.genre] += p.signe;
  return k;
}
/** Petits carreaux manquants (+) ou en trop (−) pour fermer le rectangle. */
export const manque = (m: Chantier) => m.rangees * (LOTS[m.lot][0] - m.rangees) - LOTS[m.lot][1];
export const range = (m: Chantier) => m.scene === 'factoriser' && manque(m) === 0;

const borne = (v: number, a: number, b: number) => Math.min(b, Math.max(a, v));
export const reglerX = (m: Chantier, x: number): Chantier => ({ ...m, x: borne(Math.round(x / X.pas) * X.pas, X.min, X.max) });
export const reglerTerme = (m: Chantier, k: 'a' | 'b', v: number): Chantier => ({ ...m, [k]: borne(Math.round(v), TERME.min, TERME.max), reponse: null });
export const reglerCoef = (m: Chantier, k: 'c' | 'd', v: number): Chantier => ({ ...m, [k]: borne(Math.round(v), 1, 2), reponse: null });
export const allerScene = (m: Chantier, scene: Scene): Chantier => (m.scene === scene ? m : { ...m, scene, reponse: null });
export function repondre(m: Chantier, A: number, B: number, C: number): Chantier {
  const v = developpement(m);
  const juste = v.A === A && v.B === B && v.C === C;
  const produit = produitEcrit(m);
  return { ...m, reponse: { A, B, C, juste, produit }, justes: juste && !m.justes.includes(produit) ? [...m.justes, produit] : m.justes };
}
export function ranger(m: Chantier, k: number): Chantier {
  const n = { ...m, rangees: borne(k, 0, LOTS[m.lot][0]) };
  if (!range(n)) return n;
  const [p, q] = LOTS[n.lot];
  const e = `${p};${q}`;
  return n.rangements.includes(e) ? n : { ...n, rangements: [...n.rangements, e] };
}
export const choisirLot = (m: Chantier, i: number): Chantier => ({ ...m, lot: borne(i, 0, LOTS.length - 1), rangees: 0 });
export const reglerN = (m: Chantier, n: number): Chantier => ({ ...m, n: borne(Math.round(n), 1, 2.5 < m.x ? Math.floor(m.x - 1) : 1), coupe: false });
export const couper = (m: Chantier): Chantier => ({ ...m, coupe: !m.coupe });
