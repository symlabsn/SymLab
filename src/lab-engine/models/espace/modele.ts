/**
 * Modèle « géométrie dans l'espace » (Maths 4e, G8). Un abri de marché en forme de pavé droit, un
 * mât à redresser avec une équerre, une pastèque coupée par un plan. Repère : x vers la droite,
 * y vers le fond, z vers le haut.
 */
export const VERSION_MODELE_ESPACE = '1.0.0';
export type V3 = readonly [number, number, number];
export type PosteE = 'droites' | 'faces' | 'mat' | 'pasteque' | 'orthogonale' | 'diagonale' | 'tranche';
export const POSTES_E: [PosteE, string][] = [
  ['droites', 'Deux droites de l’abri'],
  ['faces', 'Deux plans de l’abri'],
  ['mat', 'Le mât bien droit'],
  ['pasteque', 'La pastèque coupée'],
  ['orthogonale', 'Orthogonale à (BD)'],
  ['diagonale', 'La plus longue perche'],
  ['tranche', 'Une tranche de 9 cm'],
];
const vers = (a: V3, b: V3): V3 => [b[0] - a[0], b[1] - a[1], b[2] - a[2]];
const scal = (a: V3, b: V3) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
const croix = (a: V3, b: V3): V3 => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
export const norme = (a: V3) => Math.hypot(...a);
const nul = (v: number) => Math.abs(v) < 1e-9;

// ——— Abri : pavé droit ABCDEFGH ————————————————————————————————————————————————————————————————
/** Longueur AB, profondeur AE et hauteur BC, en mètres. */
export const ABRI = { l: 6, p: 3, h: 2 };
const [u, v, w] = [ABRI.l / 2, ABRI.p / 2, ABRI.h];
export const SOMMETS: Record<string, V3> = { A: [-u, -v, 0], B: [u, -v, 0], C: [u, -v, w], D: [-u, -v, w], E: [-u, v, 0], F: [u, v, 0], G: [u, v, w], H: [-u, v, w] };
/** Douze arêtes, puis deux barres de renfort en diagonale. */
export const DROITES = ['AB', 'BC', 'CD', 'AD', 'EF', 'FG', 'GH', 'EH', 'AE', 'BF', 'CG', 'DH', 'BD', 'BG'];
export const PLANS: [string, string, string][] = [
  ['ABC', 'ABCD', 'devant'],
  ['EFG', 'EFGH', 'derrière'],
  ['ABF', 'ABFE', 'sol'],
  ['DCG', 'DCGH', 'toit'],
  ['ADH', 'ADHE', 'gauche'],
  ['BCG', 'BCGF', 'droite'],
  ['BDH', 'BDHF', 'panneau oblique'],
];
export type Relation = 'secantes' | 'paralleles' | 'non-coplanaires';
export const bouts = (d: string): [V3, V3] => [SOMMETS[d[0]], SOMMETS[d[1]]];
export const direction = (d: string) => vers(...bouts(d));
export function relation(d1: string, d2: string): Relation {
  const [a, b] = [direction(d1), direction(d2)];
  const n = croix(a, b);
  if (nul(norme(n))) return 'paralleles';
  return nul(scal(vers(bouts(d1)[0], bouts(d2)[0]), n)) ? 'secantes' : 'non-coplanaires';
}
export const orthogonales = (d1: string, d2: string) => nul(scal(direction(d1), direction(d2)));
export const angleDroites = (d1: string, d2: string) => {
  const [a, b] = [direction(d1), direction(d2)];
  return (Math.acos(Math.min(1, Math.abs(scal(a, b)) / (norme(a) * norme(b)))) * 180) / Math.PI;
};
/** Sommet commun de deux droites sécantes de l'abri. */
export const commun = (d1: string, d2: string) => [...d1].find((s) => d2.includes(s)) ?? null;
const contour = (p: string) => PLANS.find(([id]) => id === p)![1];
export const sommetsPlan = (p: string) => [...contour(p)].map((s) => SOMMETS[s]);
export const normalePlan = (p: string): V3 => {
  const [a, b, c] = sommetsPlan(p);
  return croix(vers(a, b), vers(a, c));
};
export const plansParalleles = (p: string, q: string) => nul(norme(croix(normalePlan(p), normalePlan(q))));
/** Droite commune à deux plans sécants : les deux sommets partagés. */
export const intersection = (p: string, q: string) => [...contour(p)].filter((s) => contour(q).includes(s)).join('');
export const DIAGONALE = norme(vers(SOMMETS.A, SOMMETS.G));

// ——— Mât et équerre ————————————————————————————————————————————————————————————————————————————
export interface Mesure {
  dir: number;
  angle: number;
}
const rad = (d: number) => (d * Math.PI) / 180;
export const directionMat = (ix: number, iy: number): V3 => {
  const k: V3 = [Math.tan(rad(ix)), Math.tan(rad(iy)), 1];
  const n = norme(k);
  return [k[0] / n, k[1] / n, k[2] / n];
};
/** Angle entre le mât et la droite du sol de direction `dir`, tracée depuis son pied. */
export const angleMat = (ix: number, iy: number, dir: number) => {
  const c = scal(directionMat(ix, iy), [Math.cos(rad(dir)), Math.sin(rad(dir)), 0]);
  return Math.round((Math.acos(c) * 1800) / Math.PI) / 10;
};
/** Deux droites sécantes du sol déjà trouvées perpendiculaires au mât. */
export const preuve = (l: Mesure[]) => l.some((a) => a.angle === 90 && l.some((b) => b.angle === 90 && (a.dir - b.dir) % 180 !== 0));

// ——— Pastèque ——————————————————————————————————————————————————————————————————————————————————
/** Rayon de la pastèque, en centimètres. */
export const R = 15;
export const rayonSection = (d: number) => Math.sqrt(Math.max(0, R * R - d * d));

export interface Espace {
  poste: PosteE;
  d1: string;
  d2: string;
  p1: string;
  p2: string;
  /** Inclinaisons du mât (degrés), direction de l'équerre, angles relevés. */
  ix: number;
  iy: number;
  dir: number;
  mesures: Mesure[];
  /** Distance du plan de coupe au centre (cm). */
  d: number;
  coupee: boolean;
  transparent: boolean;
  releves: number[];
  verdict: { juste: boolean; choix: string } | null;
  resolues: string[];
}
export const espaceDepart = (poste: PosteE = 'droites', p: Partial<Espace> = {}): Espace => ({ poste, d1: poste === 'orthogonale' ? 'BD' : 'AB', d2: 'BC', p1: 'ABC', p2: 'BCG', ix: 0, iy: 8, dir: 0, mesures: [], d: poste === 'tranche' ? 5 : 9, coupee: false, transparent: false, releves: [], verdict: null, resolues: [], ...p });
export const changer = (m: Espace, poste: PosteE): Espace => espaceDepart(poste, { resolues: m.resolues });
export const surAbri = (p: PosteE) => p === 'droites' || p === 'faces' || p === 'orthogonale' || p === 'diagonale';
export const surFruit = (p: PosteE) => p === 'pasteque' || p === 'tranche';
const ajouter = (m: Espace, ...ids: string[]) => [...m.resolues, ...ids.filter((x) => !m.resolues.includes(x))];

/** Choisit une droite : la plus ancienne des deux est remplacée. */
export function choisirDroite(m: Espace, d: string): Espace {
  if (d === m.d1 || d === m.d2) return m;
  return m.poste === 'orthogonale' ? { ...m, d2: d, verdict: null } : m.poste === 'droites' ? { ...m, d1: m.d2, d2: d, verdict: null } : m;
}
export const choisirPlan = (m: Espace, p: string): Espace => (m.poste !== 'faces' || p === m.p1 || p === m.p2 ? m : { ...m, p1: m.p2, p2: p, verdict: null });
export const regler = (m: Espace, k: 'd1' | 'd2' | 'p1' | 'p2', v: string): Espace => (v === (k === 'd1' ? m.d2 : k === 'd2' ? m.d1 : k === 'p1' ? m.p2 : m.p1) ? m : { ...m, [k]: v, verdict: null });
export function juger(m: Espace, choix: string): Espace {
  if (m.poste === 'droites') {
    const juste = relation(m.d1, m.d2) === choix;
    return { ...m, verdict: { juste, choix }, resolues: juste ? ajouter(m, choix) : m.resolues };
  }
  if (m.poste === 'faces') {
    const juste = plansParalleles(m.p1, m.p2) === (choix === 'paralleles');
    return { ...m, verdict: { juste, choix }, resolues: juste ? ajouter(m, `plans-${choix}`) : m.resolues };
  }
  if (m.poste === 'orthogonale') {
    const juste = relation(m.d1, m.d2) === 'non-coplanaires' && orthogonales(m.d1, m.d2);
    return { ...m, verdict: { juste, choix: `(${m.d2})` }, resolues: juste ? ajouter(m, 'orthogonale') : m.resolues };
  }
  return m;
}
export const incliner = (m: Espace, k: 'ix' | 'iy', a: number): Espace => ({ ...m, [k]: Math.min(10, Math.max(-10, Math.round(a))), mesures: [], verdict: null });
export function mesurerAngle(m: Espace): Espace {
  if (m.poste !== 'mat') return m;
  const angle = angleMat(m.ix, m.iy, m.dir);
  const mesures = [...m.mesures.filter((x) => x.dir !== m.dir), { dir: m.dir, angle }];
  const juste = preuve(mesures);
  return { ...m, mesures, verdict: { juste, choix: `${angle}°` }, resolues: juste ? ajouter(m, 'mat') : m.resolues };
}
export const placerCouteau = (m: Espace, d: number): Espace => ({ ...m, d: Math.min(R, Math.max(0, Math.round(d * 2) / 2)), coupee: false, verdict: null });
/** Coupe la pastèque ; au défi, la tranche doit avoir 9 cm de rayon. */
export function couper(m: Espace): Espace {
  if (!surFruit(m.poste) || m.d >= R) return m;
  if (m.poste === 'pasteque') return { ...m, coupee: true };
  const juste = rayonSection(m.d) === 9;
  return { ...m, coupee: true, verdict: { juste, choix: 'coupe' }, resolues: juste ? ajouter(m, 'tranche') : m.resolues };
}
export function repondre(m: Espace, x: number): Espace {
  if (m.poste === 'pasteque') {
    const juste = Math.abs(x - rayonSection(m.d)) <= 0.05;
    const releves = juste && !m.releves.includes(m.d) ? [...m.releves, m.d] : m.releves;
    return { ...m, coupee: m.d < R, releves, verdict: { juste, choix: `${x} cm` }, resolues: releves.length >= 2 ? ajouter(m, 'pasteque') : m.resolues };
  }
  if (m.poste === 'diagonale') {
    const juste = Math.abs(x - DIAGONALE) <= 0.01;
    return { ...m, verdict: { juste, choix: `${x} m` }, resolues: juste ? ajouter(m, 'diagonale') : m.resolues };
  }
  return m;
}
