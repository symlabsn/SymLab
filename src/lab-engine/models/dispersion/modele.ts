/**
 * Modèle « dispersion de la lumière » : prisme (loi de Descartes et indice qui dépend de la longueur
 * d'onde), objets colorés sous une lumière colorée, disque de Newton, arc-en-ciel.
 * Angles en degrés, longueurs d'onde en nanomètres, longueurs en unités de côté du prisme (10 cm).
 */
export const VERSION_MODELE_DISPERSION = '1.0.0';
export type Poste = 'prisme' | 'newton' | 'objets' | 'arc';
export type Source = 'blanche' | 'laser' | 'sodium';
export type Filtre = 'aucun' | 'rouge' | 'vert' | 'bleu';
export type Lumiere = 'blanche' | 'rouge' | 'verte' | 'bleue';
export type IdObjet = 'tomate' | 'citron' | 'feuille' | 'pagne' | 'boubou' | 'pantalon' | 'drapeau';

const RAD = Math.PI / 180;
/** Les sept couleurs, du rouge au violet : bornes et centre en nm. */
export const COULEURS = [
  { id: 'rouge', nom: 'rouge', de: 625, a: 700, lambda: 660 },
  { id: 'orange', nom: 'orange', de: 590, a: 625, lambda: 608 },
  { id: 'jaune', nom: 'jaune', de: 565, a: 590, lambda: 580 },
  { id: 'vert', nom: 'vert', de: 490, a: 565, lambda: 530 },
  { id: 'bleu', nom: 'bleu', de: 455, a: 490, lambda: 472 },
  { id: 'indigo', nom: 'indigo', de: 430, a: 455, lambda: 443 },
  { id: 'violet', nom: 'violet', de: 400, a: 430, lambda: 415 },
] as const;
export type Couleur = (typeof COULEURS)[number]['id'];
export const couleurDe = (l: number) => COULEURS.find((c) => l >= c.de && l <= c.a) ?? COULEURS[l > 650 ? 0 : 6];
export const lambdaDe = (id: Couleur) => COULEURS.find((c) => c.id === id)!.lambda;

/** Couleur d'écran d'une lumière d'une seule longueur d'onde (approximation courante). */
export function rvb(l: number): [number, number, number] {
  const t = (a: number, b: number) => (l - a) / (b - a);
  const [r, v, b] = l < 440 ? [1 - t(400, 440) * 1 + 0.0, 0, 1] : l < 490 ? [0, t(440, 490), 1] : l < 510 ? [0, 1, 1 - t(490, 510)] : l < 580 ? [t(510, 580), 1, 0] : l < 645 ? [1, 1 - t(580, 645), 0] : [1, 0, 0];
  const k = l < 420 ? 0.45 + 0.55 * t(400, 420) : l > 660 ? 1 - 0.6 * t(660, 700) : 1;
  return [(l < 440 ? r * 0.75 : r) * k, v * k, b * k];
}

export interface Dispersion {
  poste: Poste;
  source: Source;
  filtre: Filtre;
  /** Angle d'incidence sur la première face. */
  i: number;
  visee: Couleur;
  vitesse: number;
  objet: IdObjet;
  lumiere: Lumiere;
  soleil: number;
  pluie: boolean;
  regard: 'oppose' | 'soleil';
  resolues: string[];
}
export const dispersionDepart = (poste: Poste = 'prisme', patch: Partial<Dispersion> = {}): Dispersion => ({ poste, source: 'blanche', filtre: 'aucun', i: 45, visee: 'rouge', vitesse: 0, objet: 'tomate', lumiere: 'blanche', soleil: 55, pluie: false, regard: 'oppose', resolues: [], ...patch });

/* ---------- Prisme ---------- */
export const A = 60;
/** Verre flint très dispersif (type SF11), formule de Cauchy ajustée sur les raies F, d et C. */
export const indice = (l: number) => 1.7387 + 15900 / (l * l);
type P2 = [number, number];
export interface Trajet {
  entree: P2;
  sortie: P2;
  /** Déviation totale ; null quand la lumière ne sort pas par la seconde face. */
  D: number | null;
}
/** Centre de gravité du prisme à l'origine, lumière le long de +x ; l'axe z du plan pointe vers la pointe du prisme. */
export const SOMMETS = (i: number): P2[] => {
  // La face d'entrée a pour normale (−cos i, sin i) : les sommets en découlent.
  const nn = 180 - i;
  return [nn - 60, nn + 60, nn + 180].map((a) => [Math.cos(a * RAD) / Math.sqrt(3), Math.sin(a * RAD) / Math.sqrt(3)]) as P2[];
};
/** Hauteur du faisceau : il frappe le milieu de la face d'entrée pour l'angle du minimum de déviation. */
export const ZB = (Math.sin(63 * RAD) / (2 * Math.sqrt(3))) * 0.9;
export function dansLePrisme(i: number, l: number): Trajet {
  const n = indice(l);
  const r1 = Math.asin(Math.sin(i * RAD) / n) / RAD;
  const s2 = n * Math.sin((A - r1) * RAD);
  const nn: P2 = [-Math.cos(i * RAD), Math.sin(i * RAD)];
  const a = 1 / (2 * Math.sqrt(3));
  // Intersection du faisceau z = ZB avec la face d'entrée, puis du rayon intérieur avec la face de sortie.
  const entree: P2 = [(a - ZB * nn[1]) / nn[0], ZB];
  const d1 = (i - r1) * RAD;
  const dir: P2 = [Math.cos(d1), -Math.sin(d1)];
  const ns: P2 = [Math.cos((60 - i) * RAD), Math.sin((60 - i) * RAD)];
  const t = (a - (entree[0] * ns[0] + entree[1] * ns[1])) / (dir[0] * ns[0] + dir[1] * ns[1]);
  const sortie: P2 = [entree[0] + dir[0] * t, entree[1] + dir[1] * t];
  return { entree, sortie, D: s2 < 1 ? i + Math.asin(s2) / RAD - A : null };
}
/** Trajet d'un rayon qui sort par la seconde face ; null s'il est entièrement réfléchi dans le verre. */
export function traverser(i: number, l: number): (Trajet & { D: number }) | null {
  const t = dansLePrisme(i, l);
  return t.D === null ? null : { ...t, D: t.D };
}
/** Longueurs d'onde présentes dans la lumière qui sort de la lampe, puis du filtre. */
export function contient(m: Pick<Dispersion, 'source' | 'filtre'>, l: number): number {
  const s = m.source === 'blanche' ? 1 : Math.abs(l - (m.source === 'laser' ? 650 : 589)) <= 2 ? 1 : 0;
  const f = m.filtre === 'aucun' ? 1 : m.filtre === 'rouge' ? +(l > 610) : m.filtre === 'vert' ? +(l > 500 && l < 565) : +(l < 490 && l > 435);
  return s * f;
}
const ECHELLE = Array.from({ length: 151 }, (_, k) => 400 + 2 * k);
export const raies = (m: Pick<Dispersion, 'source' | 'filtre'>) => [...ECHELLE, 589].filter((l) => contient(m, l) > 0).sort((a, b) => a - b);
/** Couleurs que l'on distingue sur l'écran, du rouge au violet. */
export function spectre(m: Dispersion): Couleur[] {
  const l = raies(m).filter((x) => traverser(m.i, x));
  return COULEURS.filter((c) => l.some((x) => x > c.de + 3 && x < c.a - 3)).map((c) => c.id);
}
/** Déviation de la couleur visée ; null si elle n'arrive pas sur l'écran. */
export function deviation(m: Dispersion, id: Couleur = m.visee): number | null {
  const c = COULEURS.find((x) => x.id === id)!;
  const l = m.source === 'blanche' ? c.lambda : m.source === 'laser' ? 650 : 589;
  if (!contient(m, l) || l < c.de || l > c.a) return null;
  return traverser(m.i, l)?.D ?? null;
}

/* ---------- Objets colorés ---------- */
/** Part de lumière rouge, verte et bleue renvoyée. */
export const OBJETS: Record<IdObjet, { nom: string; renvoie: [number, number, number][] }> = {
  tomate: { nom: 'Tomate', renvoie: [[0.8, 0.05, 0.04]] },
  citron: { nom: 'Citron', renvoie: [[0.9, 0.78, 0.06]] },
  feuille: { nom: 'Feuille de manguier', renvoie: [[0.06, 0.5, 0.05]] },
  pagne: { nom: 'Pagne bleu', renvoie: [[0.03, 0.07, 0.65]] },
  boubou: { nom: 'Tissu blanc', renvoie: [[0.92, 0.92, 0.92]] },
  pantalon: { nom: 'Tissu noir', renvoie: [[0.03, 0.03, 0.03]] },
  drapeau: { nom: 'Drapeau du Sénégal', renvoie: [[0.02, 0.5, 0.05], [0.95, 0.85, 0.05], [0.8, 0.05, 0.06]] },
};
export const LUMIERES: Record<Lumiere, { nom: string; c: [number, number, number] }> = { blanche: { nom: 'blanche', c: [1, 1, 1] }, rouge: { nom: 'rouge', c: [1, 0, 0] }, verte: { nom: 'verte', c: [0, 1, 0] }, bleue: { nom: 'bleue', c: [0, 0, 1] } };
/** Nom de la couleur vue : quelles composantes l'œil reçoit-il ? */
export function vue(renvoie: [number, number, number], lumiere: Lumiere): string {
  const [r, v, b] = renvoie.map((x, k) => x * LUMIERES[lumiere].c[k] > 0.3);
  return r && v && b ? 'blanc' : r && v ? 'jaune' : r && b ? 'magenta' : v && b ? 'cyan' : r ? 'rouge' : v ? 'vert' : b ? 'bleu' : 'noir';
}
export const couleursVues = (m: Pick<Dispersion, 'objet' | 'lumiere'>) => OBJETS[m.objet].renvoie.map((x) => vue(x, m.lumiere));
/** Part de la lumière de la lampe absorbée par l'objet (le reste est renvoyé). */
export function absorbee(m: Pick<Dispersion, 'objet' | 'lumiere'>): number {
  const c = LUMIERES[m.lumiere].c;
  const total = c[0] + c[1] + c[2];
  const o = OBJETS[m.objet].renvoie;
  return 1 - o.reduce((s, x) => s + (x[0] * c[0] + x[1] * c[1] + x[2] * c[2]) / total, 0) / o.length;
}

/* ---------- Disque de Newton ---------- */
/** Durée pendant laquelle l'œil garde une image (s). */
export const PERSISTANCE = 0.06;
/** Part de tour balayée pendant que l'œil garde l'image ; à 1, les sept couleurs se superposent. */
export const melange = (v: number) => Math.min(1, v * PERSISTANCE);
export const parait = (v: number) => (melange(v) >= 1 ? 'blanc' : v === 0 ? 'sept couleurs' : v < 5 ? 'des couleurs qui défilent' : 'des couleurs qui se mélangent');

/* ---------- Arc-en-ciel ---------- */
/** Angle entre la direction opposée au Soleil et l'arc : rouge à l'extérieur, violet à l'intérieur. */
/** Trajet dans une goutte ronde : entrée, réflexion au fond, sortie. Indice de l'eau : 1,331 (rouge), 1,344 (violet). */
export function goutte(n: number) {
  const i = Math.acos(Math.sqrt((n * n - 1) / 3));
  const r = Math.asin(Math.sin(i) / n);
  const point = (a: number): P2 => [Math.cos(a), Math.sin(a)];
  // Lumière vers +x ; elle entre en haut à gauche, se réfléchit au fond et ressort en bas à gauche.
  const a0 = Math.PI - i;
  const pas = -(Math.PI - 2 * r);
  return { angle: (4 * r - 2 * i) / RAD, points: [point(a0), point(a0 + pas), point(a0 + 2 * pas)] };
}
const ANGLE = (n: number) => Math.round(goutte(n).angle * 10) / 10;
export const ARC = { rouge: ANGLE(1.331), violet: ANGLE(1.344) };
export const sommetArc = (soleil: number) => ARC.rouge - soleil;
export const arcVisible = (m: Pick<Dispersion, 'soleil' | 'pluie' | 'regard'>) => m.pluie && m.regard === 'oppose' && sommetArc(m.soleil) > 1;

/* ---------- Gestes ---------- */
const borner = (x: number, a: number, b: number) => Math.min(b, Math.max(a, x));
export const changerPoste = (m: Dispersion, poste: Poste): Dispersion => ({ ...m, poste });
export const regler = (m: Dispersion, r: Partial<Dispersion>): Dispersion => {
  const n = { ...m, ...r };
  return { ...n, i: borner(Math.round(n.i), 40, 78), vitesse: borner(Math.round(n.vitesse), 0, 30), soleil: borner(Math.round(n.soleil), 5, 70) };
};
