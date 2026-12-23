/**
 * Modèle « triangle rectangle » (Maths 4e, G4). Cuves de Pythagore (dm et litres), échelle contre
 * un mur, corde à nœuds, arène de lutte (cercle circonscrit), équerrage de trois murs et poteau
 * d'une charpente (hauteur relative à l'hypoténuse). Mètres sauf pour les cuves.
 */
import { angleEn, auPas, borner, dist, distDroite, pt, scal, unite, normale, plus, fois, type P } from '../commun/plan';

export const VERSION_MODELE_RECTANGLE = '1.0.0';
export type PosteG = 'cuves' | 'echelle' | 'corde' | 'arene' | 'murs' | 'poteau' | 'pompiers';
export const POSTES_G: [PosteG, string][] = [
  ['cuves', 'Les cuves de Pythagore'],
  ['echelle', 'L’échelle du peintre'],
  ['corde', 'La corde à nœuds'],
  ['arene', 'L’arène de lutte'],
  ['murs', 'Trois murs à vérifier'],
  ['poteau', 'Le poteau du toit'],
  ['pompiers', 'La grande échelle'],
];
/** Échelle et hauteur de l'appui de fenêtre, en mètres. */
export const ECHELLES: Partial<Record<PosteG, { l: number; h: number }>> = { echelle: { l: 5, h: 4.8 }, pompiers: { l: 6.5, h: 6.3 } };
/** Coins de bâtiment mesurés : deux murs puis la diagonale. */
export const MURS: [string, [number, number, number]][] = [
  ['Mur de la cuisine', [2.4, 3.2, 4]],
  ['Mur de la cour', [3, 4, 5.2]],
  ['Mur de la chambre', [2, 2.1, 2.9]],
];
export const TOIT = { ab: 3.6, ac: 4.8, bc: 6 };
export const RAYON = 5;
export const CADRE_G = [-6.6, -5.6, 6.6, 5.8];
export interface Rectangle {
  poste: PosteG;
  /** Cuves : côtés de l'angle A (dm) et mesure de cet angle (degrés). */
  ab: number;
  ac: number;
  angle: number;
  retourne: boolean;
  /** Distance du pied de l'échelle au mur. */
  d: number;
  /** Corde à nœuds : nombre d'intervalles de 1 m de chaque côté (total 12). */
  noeuds: [number, number, number];
  a: P;
  releves: { poste: PosteG; p: P; angle: number }[];
  mur: number;
  verdicts: Record<number, string>;
  verdict: { choix: string; juste: boolean } | null;
  resolues: string[];
}
export const rectangleDepart = (poste: PosteG = 'cuves', p: Partial<Rectangle> = {}): Rectangle => ({ poste, ab: 3, ac: 4, angle: 90, retourne: false, d: 3, noeuds: [4, 4, 4], a: pt(-1.5, 2.6), releves: [], mur: 0, verdicts: {}, verdict: null, resolues: [], ...p });
export const changer = (m: Rectangle, poste: PosteG): Rectangle => rectangleDepart(poste, { resolues: m.resolues, releves: m.releves, verdicts: m.verdicts });

export const troisieme = (b: number, c: number, deg: number) => Math.sqrt(b * b + c * c - 2 * b * c * (deg === 90 ? 0 : Math.cos((deg * Math.PI) / 180)));
/** Triangle posé sur [BC], B à gauche, A au-dessus. */
export function poser(ab: number, ac: number, bc: number, y = 0): { A: P; B: P; C: P } | null {
  const x = (ab * ab + bc * bc - ac * ac) / (2 * bc);
  const h2 = ab * ab - x * x;
  return h2 > 1e-9 ? { A: pt(x - bc / 2, y + Math.sqrt(h2)), B: pt(-bc / 2, y), C: pt(bc / 2, y) } : null;
}
/** Carré construit sur [pq], du côté opposé au point o. */
export function carre(p: P, q: P, o: P): P[] {
  const n = normale(unite(p, q));
  const s = scal(n, { x: o.x - p.x, y: o.y - p.y }) > 0 ? -1 : 1;
  const v = fois(s * dist(p, q), n);
  return [p, q, plus(q, v), plus(p, v)];
}
/** Contours des cuves : triangle, puis carrés sur [BC], [AB] et [AC]. */
export function cuves(m: Rectangle) {
  const t = poser(m.ab, m.ac, troisieme(m.ab, m.ac, m.angle))!;
  return { t, tri: [t.A, t.B, t.C], bc: carre(t.B, t.C, t.A), ab: carre(t.A, t.B, t.C), ac: carre(t.A, t.C, t.B) };
}
/** Eau (litres, cuves de 1 dm d'épaisseur) dans [BC], [AB], [AC] quand la fraction f a coulé. */
export function eaux(m: Rectangle, f: number): [number, number, number] {
  const [b2, c2] = [m.ab ** 2, m.ac ** 2];
  const a2 = troisieme(m.ab, m.ac, m.angle) ** 2;
  const k = Math.min(1, a2 / (b2 + c2)) * f;
  return [a2 - k * (b2 + c2), k * b2, k * c2];
}
const aire = (l: P[]) => Math.abs(l.reduce((s, p, i) => s + p.x * l[(i + 1) % l.length].y - p.y * l[(i + 1) % l.length].x, 0)) / 2;
const sousNiveau = (l: P[], y: number): P[] =>
  l.flatMap((p, i) => {
    const q = l[(i + 1) % l.length];
    const r = p.y <= y ? [p] : [];
    if (p.y <= y !== q.y <= y) r.push(pt(p.x + ((y - p.y) / (q.y - p.y)) * (q.x - p.x), y));
    return r;
  });
/** Partie d'une cuve convexe occupée par une quantité d'eau d'aire s (surface libre horizontale). */
export function remplir(l: P[], s: number): P[] {
  if (s < 1e-4) return [];
  if (s > aire(l) - 1e-4) return l;
  let [bas, haut] = [Math.min(...l.map((p) => p.y)), Math.max(...l.map((p) => p.y))];
  for (let i = 0; i < 36; i++) {
    const y = (bas + haut) / 2;
    if (aire(sousNiveau(l, y)) < s) bas = y;
    else haut = y;
  }
  return sousNiveau(l, haut);
}
export const hauteurEchelle = (m: Rectangle) => Math.sqrt(Math.max(0, ECHELLES[m.poste]!.l ** 2 - m.d ** 2));
export const B_ARENE = pt(-RAYON, 0);
export const C_ARENE = pt(RAYON, 0);
export const triangleCorde = (m: Rectangle) => poser(m.noeuds[0], m.noeuds[1], m.noeuds[2], -2);
/** Plus grand angle d'un triangle de côtés donnés, en degrés (180 s'il est aplati). */
export function grandAngle(l: number[]) {
  const [a, b, c] = [...l].sort((x, y) => x - y);
  if (a + b <= c) return 180;
  const k = a * a + b * b - c * c;
  return Math.abs(k) < 1e-9 ? 90 : (Math.acos(k / (2 * a * b)) * 180) / Math.PI;
}
export const egalite = (l: number[]) => {
  const [a, b, c] = [...l].sort((x, y) => x - y);
  return { somme: a * a + b * b, carre: c * c, vraie: Math.abs(a * a + b * b - c * c) < 1e-9 && a + b > c };
};
export function deplacer(m: Rectangle, id: string, x: number, y: number): Rectangle {
  if (id === 'P' && ECHELLES[m.poste]) return { ...m, d: Math.min(ECHELLES[m.poste]!.l - 1, Math.max(0.5, auPas(x, 0.05))), verdict: null };
  if (id === 'A' && m.poste === 'arene') {
    let a = borner(pt(auPas(x, 0.05), auPas(y, 0.05)), [-5.8, 0.6, 5.8, 5.6]);
    const r = Math.hypot(a.x, a.y);
    if (Math.abs(r - RAYON) < 0.24) a = fois(RAYON / r, a);
    return { ...m, a };
  }
  return m;
}
export const angleArene = (m: Rectangle) => {
  const g = angleEn(B_ARENE, m.a, C_ARENE);
  return Math.abs(g - 90) < 1e-6 ? 90 : g;
};
export function noeud(m: Rectangle, i: 0 | 1, n: number): Rectangle {
  const l = [...m.noeuds] as [number, number, number];
  l[i] = Math.min(5, Math.max(2, n));
  l[2] = 12 - l[0] - l[1];
  return { ...m, noeuds: l, verdict: null };
}
const avec = (l: string[], k: string) => (l.includes(k) ? l : [...l, k]);
export const nature = (m: Rectangle) => (m.angle === 90 ? 'rectangle' : m.angle > 90 ? 'obtus' : 'aigu');
export function retourner(m: Rectangle): Rectangle {
  const retourne = !m.retourne;
  return { ...m, retourne, resolues: retourne ? avec(m.resolues, `cuves:${nature(m)}`) : m.resolues };
}
export const eloignes = (m: Pick<Rectangle, 'releves'>) => m.releves.filter((r) => r.poste === 'arene' && r.angle === 90).reduce<P[]>((l, r) => (l.every((p) => dist(p, r.p) > 1.5) ? [...l, r.p] : l), []);
export function noter(m: Rectangle): Rectangle {
  if (m.poste === 'arene') {
    const s = { ...m, releves: [...m.releves, { poste: m.poste, p: m.a, angle: angleArene(m) }].slice(-14) };
    return eloignes(s).length >= 3 ? { ...s, resolues: avec(s.resolues, 'arene') } : s;
  }
  if (ECHELLES[m.poste]) {
    const s = { ...m, releves: [...m.releves, { poste: m.poste, p: pt(m.d, 0), angle: 90 }].slice(-14) };
    const l = s.releves.filter((r) => r.poste === 'echelle').map((r) => r.p.x);
    return l.some((v) => Math.abs(v - l[0]) > 0.2) ? { ...s, resolues: avec(s.resolues, 'deux-positions') } : s;
  }
  return m;
}
/** Réponse numérique : distance du pied de l'échelle ou hauteur du poteau. */
export const attendu = (m: Rectangle) => (ECHELLES[m.poste] ? Math.sqrt(ECHELLES[m.poste]!.l ** 2 - ECHELLES[m.poste]!.h ** 2) : (TOIT.ab * TOIT.ac) / TOIT.bc);
export function repondre(m: Rectangle, v: number): Rectangle {
  const juste = Math.abs(v - attendu(m)) < 0.021;
  return { ...m, d: ECHELLES[m.poste] ? Math.min(ECHELLES[m.poste]!.l - 0.5, Math.max(0.4, v)) : m.d, verdict: { choix: String(v), juste }, resolues: juste ? avec(m.resolues, m.poste) : m.resolues };
}
export function juger(m: Rectangle, choix: string): Rectangle {
  const l = m.poste === 'murs' ? MURS[m.mur][1] : m.noeuds;
  const juste = choix === (egalite(l).vraie ? 'oui' : 'non');
  const verdicts = m.poste === 'murs' && juste ? { ...m.verdicts, [m.mur]: choix } : m.verdicts;
  let { resolues } = m;
  if (m.poste === 'corde' && juste) resolues = avec(resolues, `corde:${choix}`);
  if (m.poste === 'murs' && Object.keys(verdicts).length === MURS.length) resolues = avec(resolues, 'murs');
  return { ...m, verdicts, resolues, verdict: { choix, juste } };
}
export const pointsToit = () => poser(TOIT.ab, TOIT.ac, TOIT.bc, 2.4)!;
export const poteau = () => {
  const { A, B, C } = pointsToit();
  return distDroite(A, B, C);
};
