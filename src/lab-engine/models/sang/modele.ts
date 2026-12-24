/**
 * Le sang : vaisseau en coupe, frottis au microscope, sédimentation et coagulation, analyse de sang de
 * quatre patients fictifs (sain, anémie, drépanocytose, leucémie).
 */
export const VERSION_MODELE_SANG = '1.0.0';
export type Poste = 'vaisseau' | 'frottis' | 'tubes' | 'analyse';
export type Maladie = 'sain' | 'anemie' | 'drepanocytose' | 'leucemie';
export type Patient = 'A' | 'B' | 'C' | 'D';
export const PATIENTS: Patient[] = ['A', 'B', 'C', 'D'];
export const NOM_MALADIE: Record<Maladie, string> = { sain: 'sang normal', anemie: 'anémie', drepanocytose: 'drépanocytose', leucemie: 'leucémie' };
export interface Analyse { hematies: number; leucocytes: number; plaquettes: number; hemoglobine: number; hematocrite: number; blancs: number }
/** Par mm³ de sang ; hémoglobine en g pour 100 mL ; part du volume occupée par les hématies et par les globules blancs. */
export const DOSSIERS: Record<Patient, { maladie: Maladie; signes: string; analyse: Analyse }> = {
  A: { maladie: 'sain', signes: 'visite de contrôle, aucune gêne', analyse: { hematies: 4.9e6, leucocytes: 6800, plaquettes: 250000, hemoglobine: 14, hematocrite: 0.45, blancs: 0.01 } },
  B: { maladie: 'anemie', signes: 'fatigue, pâleur, essoufflement à l’effort', analyse: { hematies: 3.0e6, leucocytes: 7000, plaquettes: 230000, hemoglobine: 7.5, hematocrite: 0.26, blancs: 0.01 } },
  C: { maladie: 'drepanocytose', signes: 'crises douloureuses dans les os, fatigue, yeux jaunes', analyse: { hematies: 2.8e6, leucocytes: 11000, plaquettes: 330000, hemoglobine: 8, hematocrite: 0.25, blancs: 0.012 } },
  D: { maladie: 'leucemie', signes: 'pâleur, fièvre, saignements, grande fatigue', analyse: { hematies: 3.1e6, leucocytes: 95000, plaquettes: 60000, hemoglobine: 8.5, hematocrite: 0.27, blancs: 0.07 } },
};
export type Mesurable = 'hematies' | 'leucocytes' | 'plaquettes' | 'hemoglobine';
export const NORMES: Record<Mesurable, { nom: string; min: number; max: number; unite: string }> = {
  hematies: { nom: 'hématies', min: 4.6e6, max: 6e6, unite: 'par mm³' },
  leucocytes: { nom: 'leucocytes', min: 4000, max: 10000, unite: 'par mm³' },
  plaquettes: { nom: 'plaquettes', min: 150000, max: 400000, unite: 'par mm³' },
  hemoglobine: { nom: 'hémoglobine', min: 12, max: 17, unite: 'g pour 100 mL' },
};
export const avis = (k: Mesurable, v: number) => (v < NORMES[k].min ? 'trop bas' : v > NORMES[k].max ? 'trop haut' : 'normal');

// ——— Frottis ————————————————————————————————————————————————————————————————————————————————————
export type TypeCellule = 'hematie' | 'faucille' | 'polynucleaire' | 'lymphocyte' | 'monocyte' | 'blaste' | 'plaquette';
export const CELLULES: Record<TypeCellule, { nom: string; d: number; texte: string }> = {
  hematie: { nom: 'Hématie', d: 7.5, texte: 'disque creux au centre, sans noyau, rouge grâce à l’hémoglobine' },
  faucille: { nom: 'Hématie en faucille', d: 10, texte: 'déformée par une hémoglobine anormale, elle bouche les petits vaisseaux' },
  polynucleaire: { nom: 'Polynucléaire', d: 13, texte: 'globule blanc au noyau en plusieurs lobes, cytoplasme granuleux' },
  lymphocyte: { nom: 'Lymphocyte', d: 9, texte: 'petit globule blanc, noyau rond qui remplit presque la cellule' },
  monocyte: { nom: 'Monocyte', d: 17, texte: 'le plus grand globule blanc, noyau en forme de haricot' },
  blaste: { nom: 'Globule blanc immature', d: 15, texte: 'cellule cancéreuse, trop jeune pour défendre le corps' },
  plaquette: { nom: 'Plaquette', d: 3, texte: 'petit fragment de cellule, sans noyau ; elle aide à arrêter les saignements' },
};
export interface Cellule { type: TypeCellule; x: number; y: number; a: number; s: number; g: number }
const hasard = (n: number) => { let t = (n + 0x6d2b79f5) | 0; return () => { t = (t + 0x6d2b79f5) | 0; let r = Math.imul(t ^ (t >>> 15), 1 | t); r = (r + Math.imul(r ^ (r >>> 7), 61 | r)) ^ r; return ((r ^ (r >>> 14)) >>> 0) / 4294967296; }; };
/** Carreau de 60 µm de côté. Les globules blancs sont environ cinq fois trop nombreux, pour en trouver vite. */
export const CARREAU = 60;
const REGLES: Record<Patient, { rouges: number; faucilles: number; blancs: number; blastes: number; plaquettes: number }> = {
  A: { rouges: 1, faucilles: 0, blancs: 0.16, blastes: 0, plaquettes: 1.8 },
  B: { rouges: 0.6, faucilles: 0, blancs: 0.16, blastes: 0, plaquettes: 1.7 },
  C: { rouges: 0.62, faucilles: 0.42, blancs: 0.2, blastes: 0, plaquettes: 2 },
  D: { rouges: 0.55, faucilles: 0, blancs: 0.12, blastes: 1.7, plaquettes: 0.4 },
};
export function carreau(p: Patient, i: number, j: number): Cellule[] {
  const r = hasard(((i + 500) * 73856093) ^ ((j + 500) * 19349663) ^ (PATIENTS.indexOf(p) * 83492791));
  const R = REGLES[p];
  const l: Cellule[] = [];
  const grands: Cellule[] = [];
  const poser = (type: TypeCellule) => { const d = CELLULES[type].d / 2; grands.push({ type, x: (i + 0.5) * CARREAU + (r() - 0.5) * (CARREAU - 2 * d), y: (j + 0.5) * CARREAU + (r() - 0.5) * (CARREAU - 2 * d), a: r() * 6.283, s: 0.92 + r() * 0.16, g: Math.floor(r() * 1e6) }); };
  if (r() < R.blancs) { const u = r(); poser(u < 0.6 ? 'polynucleaire' : u < 0.9 ? 'lymphocyte' : 'monocyte'); }
  for (let k = 0; k < Math.floor(R.blastes + r()); k++) if (R.blastes) poser('blaste');
  for (let a = 0; a < 6; a++) for (let b = 0; b < 6; b++) {
    const [u, v, w, f, t, g] = [r(), r(), r(), r(), r(), r()];
    if (w > R.rouges * 0.94) continue;
    const x = i * CARREAU + (a + 0.5 + (b % 2) * 0.32 - 0.16) * 10 + (u - 0.5) * 4.2;
    const y = j * CARREAU + (b + 0.5) * 10 + (v - 0.5) * 4.2;
    if (grands.some((c) => Math.hypot(c.x - x, c.y - y) < CELLULES[c.type].d / 2 + 4)) continue;
    l.push({ type: f < R.faucilles ? 'faucille' : 'hematie', x, y, a: t * 6.283, s: (p === 'B' ? 0.84 : 1) * (0.93 + t * 0.14), g: Math.floor(g * 1e6) });
  }
  for (let k = 0; k < Math.floor(R.plaquettes + r()); k++) l.push({ type: 'plaquette', x: (i + r()) * CARREAU, y: (j + r()) * CARREAU, a: r() * 6, s: 0.7 + r() * 0.6, g: Math.floor(r() * 1e6) });
  return [...l, ...grands];
}
export type Objectif = 10 | 40 | 100;
export const OBJECTIFS: Objectif[] = [10, 40, 100];
/** Diamètre du champ observé (µm). */
export const CHAMP: Record<Objectif, number> = { 10: 1800, 40: 450, 100: 180 };
export const CIBLE: Record<Objectif, number> = { 10: 42, 40: 55, 100: 60 };
export const LIMITE = 900;
export function cellulesDans(p: Patient, cx: number, cy: number, d: number): Cellule[] {
  const l: Cellule[] = [];
  const [a, b] = [Math.floor((cx - d / 2) / CARREAU) - 1, Math.floor((cx + d / 2) / CARREAU) + 1];
  const [c, e] = [Math.floor((cy - d / 2) / CARREAU) - 1, Math.floor((cy + d / 2) / CARREAU) + 1];
  for (let i = a; i <= b; i++) for (let j = c; j <= e; j++) for (const x of carreau(p, i, j)) if (Math.hypot(x.x - cx, x.y - cy) < d / 2 + 12) l.push(x);
  return l;
}
/** Cellule touchée au point (x, y) de la lame, en µm. */
export const celluleEn = (p: Patient, x: number, y: number): Cellule | null => {
  const l = cellulesDans(p, x, y, 24).map((c) => ({ c, d: Math.hypot(c.x - x, c.y - y) - (CELLULES[c.type].d / 2) * c.s })).sort((a, b) => a.d - b.d);
  return l.length && l[0].d < 1.4 ? l[0].c : null;
};

// ——— Tubes ——————————————————————————————————————————————————————————————————————————————————————
export const HEURES_MAX = 24;
/** Sédimentation : part de la chute des hématies accomplie après h heures. */
export const chute = (h: number) => 1 - Math.exp(-h / 3.2);
/** Coagulation : prise en quelques minutes, puis le caillot se rétracte et laisse sortir le sérum. */
export const prise = (h: number) => Math.min(1, h / 0.15);
export const serum = (h: number) => 0.52 * (1 - Math.exp(-Math.max(0, h - 0.3) / 2.5));

// ——— Vaisseau ———————————————————————————————————————————————————————————————————————————————————
export const partFaucilles = (p: Patient, o2: boolean) => (p === 'C' ? (o2 ? 0.18 : 0.75) : 0);
/** Débit dans un petit vaisseau, par rapport à la normale. */
export const debit = (p: Patient, o2: boolean) => (p === 'C' ? (o2 ? 0.75 : 0.08) : 1);

export interface Sang {
  poste: Poste;
  patient: Patient;
  o2: boolean;
  objectif: Objectif;
  vis: number;
  cx: number;
  cy: number;
  trouvees: TypeCellule[];
  touchee: Cellule | null;
  heures: number;
  lus: Patient[];
  conclusions: Partial<Record<Patient, Maladie>>;
}
export const sangDepart = (p: Partial<Sang> = {}): Sang => ({
  poste: 'vaisseau', patient: 'A', o2: true, objectif: 10, vis: 20, cx: 90, cy: 60, trouvees: [], touchee: null, heures: 0, lus: [], conclusions: {}, ...p,
});
export const ecart = (m: Pick<Sang, 'vis' | 'objectif'>) => Math.abs(m.vis - CIBLE[m.objectif]);
export const nette = (m: Pick<Sang, 'vis' | 'objectif'>) => ecart(m) <= 3;
export const nbJustes = (m: Sang) => PATIENTS.filter((p) => m.conclusions[p] === DOSSIERS[p].maladie).length;
const borne = (x: number, a: number, b: number) => Math.min(b, Math.max(a, x));
export const deplacer = (m: Sang, dx: number, dy: number): Sang => ({ ...m, cx: borne(m.cx + dx, -LIMITE, LIMITE), cy: borne(m.cy + dy, -LIMITE, LIMITE), touchee: null });
