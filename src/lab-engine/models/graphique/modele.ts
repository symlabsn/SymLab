/**
 * Modèle « du tableau au graphique » (Maths 5e, A6 : représentation graphique d'un tableau de
 * correspondance). Trois tableaux, un même repère :
 * - `carre` : plaque carrée de côté c (cm) ; périmètre 4 × c, aire c × c ;
 * - `bassin` : un robinet de débit constant (12 L/min) remplit un récipient ; on mesure la hauteur
 *   d'eau (cm) au bout de t minutes. Fût à bords droits de fond 24 dm² : 5 cm par minute ; le même
 *   fût avec 10 cm d'eau au départ ; bassine évasée (rayon 12 cm au fond, + 0,8 cm par cm de haut) ;
 * - `libre` : l'élève saisit son propre tableau de valeurs.
 * L'élève choisit la valeur des carreaux, place, déplace et annote ses points ; le modèle les
 * vérifie. Seul le tableau libre peut être transformé en points d'un seul geste.
 */
export const VERSION_MODELE_GRAPHIQUE = '2.0.0';

export type Scene = 'carre' | 'bassin' | 'libre';
export type Grandeur = 'perimetre' | 'aire';
export type Recipient = 'fut' | 'entame' | 'bassine';
/** Chaque courbe a ses points : deux grandeurs du carré, trois récipients, le tableau libre. */
export type Serie = Grandeur | Recipient | 'libre';
export interface Pt {
  x: number;
  y: number;
  note?: string;
}
export interface Colonne {
  x: number | null;
  y: number | null;
}
export interface Graphique {
  scene: Scene;
  cote: number;
  grandeur: Grandeur;
  recipient: Recipient;
  minutes: number;
  /** valeur d'un carreau sur chaque axe */
  pasX: number;
  pasY: number;
  relie: boolean;
  points: Record<Serie, Pt[]>;
  libre: { nomX: string; nomY: string; colonnes: Colonne[] };
}

export const COTE = { min: 0.5, max: 6, pas: 0.5 };
export const MINUTES = 6;
export const X_MAX = 6;
export const CARREAUX_X = 6;
export const CARREAUX_Y = 10;
export const PAS_Y = [1, 2, 5, 10];
export const PAS_LIBRE = [0.5, 1, 2, 5, 10, 20, 50, 100];
export const COLONNES = 7;
export const NOTE_MAX = 16;
export const SERIES: Record<Serie, { nom: string; unite: string; nomX: string; uniteX: string }> = {
  perimetre: { nom: 'périmètre', unite: 'cm', nomX: 'côté', uniteX: 'cm' },
  aire: { nom: 'aire', unite: 'cm²', nomX: 'côté', uniteX: 'cm' },
  fut: { nom: 'hauteur, fût vide', unite: 'cm', nomX: 'durée', uniteX: 'min' },
  entame: { nom: 'hauteur, fût entamé', unite: 'cm', nomX: 'durée', uniteX: 'min' },
  bassine: { nom: 'hauteur, bassine', unite: 'cm', nomX: 'durée', uniteX: 'min' },
  libre: { nom: 'y', unite: '', nomX: 'x', uniteX: '' },
};
export const DEBIT = 12; // L/min
export const FUT = { fond: 24 /* dm² */, depart: 10 /* cm, fût entamé */, haut: 45 };
export const BASSINE = { r0: 12, pente: 0.8, haut: 36 };

const r2 = (v: number) => Math.round(v * 100) / 100;
export const valeur = (g: Grandeur, c: number) => r2(g === 'perimetre' ? 4 * c : c * c);
/** Hauteur d'eau exacte (cm) après t minutes de robinet. */
export function hauteurExacte(r: Recipient, t: number) {
  if (r !== 'bassine') return (r === 'entame' ? FUT.depart : 0) + ((DEBIT * t) / FUT.fond) * 10;
  // Tronc de cône : V = π/(3p) × ((r0 + p·h)³ − r0³), avec V en cm³.
  const { r0, pente } = BASSINE;
  return (Math.cbrt(r0 ** 3 + (3 * pente * DEBIT * 1000 * t) / Math.PI) - r0) / pente;
}
/** Hauteur lue sur la règle, au demi-centimètre. */
export const hauteur = (r: Recipient, t: number) => Math.round(hauteurExacte(r, t) * 2) / 2;

export const serieCourante = (g: Graphique): Serie => (g.scene === 'carre' ? g.grandeur : g.scene === 'bassin' ? g.recipient : 'libre');
export const seriesDe = (s: Scene): Serie[] => (s === 'carre' ? ['aire', 'perimetre'] : s === 'bassin' ? ['fut', 'entame', 'bassine'] : ['libre']);
export const xMax = (g: Graphique) => g.pasX * CARREAUX_X;
export const yMax = (g: Graphique) => g.pasY * CARREAUX_Y;
export const pasPossibles = (g: Graphique) => (g.scene === 'libre' ? PAS_LIBRE : PAS_Y);

export const graphiqueDepart = (): Graphique => ({
  scene: 'carre',
  cote: 1,
  grandeur: 'aire',
  recipient: 'fut',
  minutes: 0,
  pasX: 1,
  pasY: 1,
  relie: false,
  points: { perimetre: [], aire: [], fut: [], entame: [], bassine: [], libre: [] },
  libre: { nomX: 'x', nomY: 'y', colonnes: Array.from({ length: COLONNES }, () => ({ x: null, y: null })) },
});

export const allerScene = (g: Graphique, scene: Scene): Graphique => (scene === g.scene ? g : { ...g, scene, pasX: 1, pasY: scene === 'carre' ? g.pasY : PAS_Y.includes(g.pasY) ? g.pasY : 1 });

export function reglerCote(g: Graphique, c: number): Graphique {
  const v = Math.round(c / COTE.pas) * COTE.pas;
  return { ...g, cote: Math.min(COTE.max, Math.max(COTE.min, Number.isFinite(v) ? v : COTE.min)) };
}
export const choisirGrandeur = (g: Graphique, x: Grandeur): Graphique => ({ ...g, grandeur: x });
/** Changer de récipient ferme le robinet et repart de zéro minute. */
export const choisirRecipient = (g: Graphique, r: Recipient): Graphique => (r === g.recipient ? g : { ...g, recipient: r, minutes: 0 });
export const couler = (g: Graphique, dt: number): Graphique => ({ ...g, minutes: Math.max(0, Math.min(MINUTES, g.minutes + dt)) });
export const vider = (g: Graphique): Graphique => ({ ...g, minutes: 0 });
export const choisirPas = (g: Graphique, p: number): Graphique => (pasPossibles(g).includes(p) ? { ...g, pasY: p } : g);
export const choisirPasX = (g: Graphique, p: number): Graphique => (g.scene === 'libre' && PAS_LIBRE.includes(p) ? { ...g, pasX: p } : g);
export const relier = (g: Graphique): Graphique => ({ ...g, relie: !g.relie });

const trier = (l: Pt[]) => [...l].sort((a, b) => a.x - b.x);
const avecPoints = (g: Graphique, s: Serie, l: Pt[]): Graphique => ({ ...g, points: { ...g.points, [s]: trier(l) } });

export type Verdict = { ok: true; g: Graphique } | { ok: false; g: Graphique; raison: string };
const texte = (v: number) => String(r2(v)).replace('.', ',');
/** L'élève place le point (x ; y) sur le graphique de la grandeur choisie. */
export function placer(g: Graphique, x: number, y: number): Verdict {
  const s = serieCourante(g);
  if (!Number.isFinite(x) || !Number.isFinite(y)) return { ok: false, g, raison: 'Écris deux nombres.' };
  if (x < 0 || x > xMax(g)) return { ok: false, g, raison: `L’abscisse doit être entre 0 et ${texte(xMax(g))}.` };
  if (y < 0 || y > yMax(g)) return { ok: false, g, raison: `Ce point sort du repère : l’axe des ordonnées va de 0 à ${texte(yMax(g))}. Choisis un carreau qui vaut plus.` };
  const ancien = g.points[s].find((p) => p.x === x);
  const ng = avecPoints(g, s, [...g.points[s].filter((p) => p.x !== x), { ...ancien, x, y }]);
  return { ok: true, g: s === 'libre' ? versTableau(ng) : ng };
}
/** Position la plus proche que l'on peut viser au doigt : demi-carreau en abscisse, dixième en ordonnée. */
export function viser(g: Graphique, x: number, y: number): Pt {
  const [px, py] = [g.pasX / (g.scene === 'libre' ? 10 : 2), g.pasY / 10];
  return { x: r2(Math.min(xMax(g), Math.max(0, Math.round(x / px) * px))), y: r2(Math.min(yMax(g), Math.max(0, Math.round(y / py) * py))) };
}
/** Fait glisser le point d'abscisse x0 ; il ne peut pas prendre la place d'un autre. */
export function deplacer(g: Graphique, x0: number, x: number, y: number): Graphique {
  const s = serieCourante(g);
  const p = g.points[s].find((q) => q.x === x0);
  const v = viser(g, x, y);
  if (!p || (v.x !== x0 && g.points[s].some((q) => q.x === v.x))) return g;
  const ng = avecPoints(g, s, [...g.points[s].filter((q) => q !== p), { ...p, ...v }]);
  return s === 'libre' ? versTableau(ng) : ng;
}
export function annoter(g: Graphique, x: number, note: string): Graphique {
  const s = serieCourante(g);
  const n = note.trim().slice(0, NOTE_MAX);
  return avecPoints(g, s, g.points[s].map((p) => (p.x === x ? { x: p.x, y: p.y, ...(n ? { note: n } : {}) } : p)));
}
export const effacerPoints = (g: Graphique): Graphique => ({ ...g, points: { ...g.points, [serieCourante(g)]: [] } });

// ——— Tableau libre —————————————————————————————————————————————————————————————————————————————

/** Un point déplacé change la colonne correspondante du tableau : les deux disent la même chose. */
function versTableau(g: Graphique): Graphique {
  const pleines: Colonne[] = g.points.libre.slice(0, COLONNES).map((p) => ({ x: p.x, y: p.y }));
  return { ...g, libre: { ...g.libre, colonnes: [...pleines, ...Array.from({ length: COLONNES - pleines.length }, () => ({ x: null, y: null }))] } };
}
export const saisir = (g: Graphique, i: number, k: 'x' | 'y', v: number | null): Graphique => ({ ...g, libre: { ...g.libre, colonnes: g.libre.colonnes.map((c, j) => (j === i ? { ...c, [k]: v } : c)) } });
export const nommer = (g: Graphique, k: 'nomX' | 'nomY', v: string): Graphique => ({ ...g, libre: { ...g.libre, [k]: v.slice(0, 22) } });
export const colonnesPleines = (g: Graphique): Pt[] => g.libre.colonnes.filter((c): c is Pt => c.x !== null && c.y !== null);
/** Transforme le tableau libre en points : une colonne donne un point. */
export function generer(g: Graphique): Verdict {
  const l = colonnesPleines(g);
  if (l.length < 2) return { ok: false, g, raison: 'Remplis au moins deux colonnes du tableau.' };
  if (new Set(l.map((c) => c.x)).size < l.length) return { ok: false, g, raison: 'Deux colonnes ont la même première valeur : garde une seule des deux.' };
  if (l.some((c) => c.x < 0 || c.y < 0)) return { ok: false, g, raison: 'Ici le repère commence à 0 : choisis des valeurs positives.' };
  const [mx, my] = [Math.max(...l.map((c) => c.x)), Math.max(...l.map((c) => c.y))];
  if (mx > xMax(g)) return { ok: false, g, raison: `L’abscisse ${texte(mx)} sort du repère, qui va jusqu’à ${texte(xMax(g))} : augmente la valeur d’un carreau horizontal.` };
  if (my > yMax(g)) return { ok: false, g, raison: `L’ordonnée ${texte(my)} sort du repère, qui va jusqu’à ${texte(yMax(g))} : augmente la valeur d’un carreau vertical.` };
  return { ok: true, g: avecPoints(g, 'libre', l.map((c) => ({ ...g.points.libre.find((p) => p.x === c.x), x: c.x, y: c.y }))) };
}

// ——— Vérifications ——————————————————————————————————————————————————————————————————————————————

/** Le point correspond-il au tableau ? (à un demi-centimètre près pour une hauteur d'eau mesurée) */
export function juste(s: Serie, p: Pt) {
  if (s === 'libre') return true;
  if (s === 'aire' || s === 'perimetre') return Math.abs(valeur(s, p.x) - p.y) < 1e-9;
  return Math.abs(hauteurExacte(s, p.x) - p.y) <= 0.51;
}
/** Les points justes sont-ils alignés avec l'origine ? (au moins 3 points) */
export function alignesOrigine(pts: Pt[]) {
  const p = pts.filter((q) => q.x > 0);
  if (p.length < 3) return null;
  const k = p[0].y / p[0].x;
  return p.every((q) => Math.abs(q.y - k * q.x) < 1e-9);
}
export type Forme = 'origine' | 'droite' | 'courbe';
/** Allure du nuage : aligné avec l'origine, aligné sans l'origine, ou non aligné. */
export function forme(pts: Pt[]): Forme | null {
  if (pts.length < 3) return null;
  const ecart = Math.max(...pts.map((p) => p.y), 1) * 0.02;
  const l = trier(pts);
  const [a, b] = [l[0], l[l.length - 1]];
  const m = (b.y - a.y) / (b.x - a.x);
  if (!l.every((p) => Math.abs(p.y - a.y - m * (p.x - a.x)) <= ecart)) return 'courbe';
  return Math.abs(a.y - m * a.x) <= ecart ? 'origine' : 'droite';
}
