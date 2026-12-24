/**
 * Structure de la matière : zoom d'un verre d'eau jusqu'à l'atome, modèle particulaire des trois états,
 * molécules à assembler, solides ioniques neutres. Les tailles sont des ordres de grandeur.
 */
export const VERSION_MODELE_MATIERE = '1.0.0';
export type Poste = 'zoom' | 'etats' | 'molecules' | 'ions';

// ——— Zoom ———————————————————————————————————————————————————————————————————————————————————————
/** À l'étape e, la vue mesure 3 × 10^e m de large. */
export const ZOOM = { max: -1, min: -10 };
export const ETAPES: { e: number; nom: string; taille: string; dit: string }[] = [
  { e: -1, nom: 'verre d’eau', taille: '12 cm', dit: 'L’eau paraît continue, sans trou ni grain.' },
  { e: -2, nom: 'graine', taille: '4 mm', dit: 'Une petite graine flotte dans l’eau.' },
  { e: -3, nom: 'grain de sable', taille: '0,5 mm', dit: 'Le grain de sable paraît maintenant gros.' },
  { e: -4, nom: 'cheveu', taille: '0,07 mm', dit: 'Le cheveu est large comme un tronc d’arbre. L’eau est toujours lisse.' },
  { e: -5, nom: 'algue d’une seule cellule', taille: '10 µm', dit: 'Il faut un microscope pour la voir.' },
  { e: -6, nom: 'bactérie', taille: '2 µm', dit: 'Une bactérie est une seule cellule, très petite.' },
  { e: -7, nom: 'virus', taille: '0,1 µm', dit: 'Même un bon microscope de lycée ne le montre pas.' },
  { e: -8, nom: 'très grosse molécule', taille: '6 nm', dit: 'Cette molécule contient des milliers d’atomes.' },
  { e: -9, nom: 'molécules d’eau', taille: '0,3 nm', dit: 'L’eau est faite de molécules, toutes pareilles, qui bougent sans arrêt.' },
  { e: -10, nom: 'atome d’hydrogène', taille: '0,1 nm', dit: 'Un atome : environ 10⁻¹⁰ m de diamètre.' },
];
const HAUT = '⁰¹²³⁴⁵⁶⁷⁸⁹';
const BAS = '₀₁₂₃₄₅₆₇₈₉';
export const puissance = (e: number) => `10${e < 0 ? '⁻' : ''}${String(Math.abs(e)).replace(/\d/g, (c) => HAUT[+c])}`;
export const indice = (n: number) => (n === 1 ? '' : String(n).replace(/\d/g, (c) => BAS[+c]));

// ——— Trois états ————————————————————————————————————————————————————————————————————————————————
export type Etat = 'solide' | 'liquide' | 'gaz';
export const N_PARTICULES = 64;
export const T_MIN = -20;
export const T_MAX = 120;
export const V_MIN = 0.4;
export const etatDe = (T: number): Etat => (T < 0 ? 'solide' : T < 100 ? 'liquide' : 'gaz');
export const DESCRIPTIONS: { id: Etat; nom: string }[] = [
  { id: 'solide', nom: 'serrées et rangées' },
  { id: 'liquide', nom: 'serrées et désordonnées' },
  { id: 'gaz', nom: 'très éloignées, en désordre' },
];

// ——— Molécules ——————————————————————————————————————————————————————————————————————————————————
export const SYMBOLES = ['H', 'C', 'N', 'O', 'S', 'Cl'] as const;
export type Symbole = (typeof SYMBOLES)[number];
export type Compte = Record<Symbole, number>;
/** r : rayon du modèle éclaté ; rc : rayon du modèle compact ; liaison : rayon de covalence (en 10⁻¹⁰ m). */
export const ATOMES: Record<Symbole, { nom: string; couleur: string; teinte: string; r: number; rc: number; liaison: number }> = {
  H: { nom: 'hydrogène', couleur: '#f6f6f3', teinte: 'blanc', r: 0.24, rc: 0.78, liaison: 0.31 },
  C: { nom: 'carbone', couleur: '#2f3338', teinte: 'noir', r: 0.36, rc: 1.1, liaison: 0.76 },
  N: { nom: 'azote', couleur: '#2f62d0', teinte: 'bleu', r: 0.35, rc: 1.0, liaison: 0.71 },
  O: { nom: 'oxygène', couleur: '#d92e2a', teinte: 'rouge', r: 0.34, rc: 0.98, liaison: 0.66 },
  S: { nom: 'soufre', couleur: '#f0c51f', teinte: 'jaune', r: 0.42, rc: 1.2, liaison: 1.05 },
  Cl: { nom: 'chlore', couleur: '#38a845', teinte: 'vert', r: 0.41, rc: 1.18, liaison: 1.02 },
};
export type Place = [Symbole, number, number, number];
const rad = Math.PI / 180;
const coude = (c: Symbole, b: Symbole, d: number, angle: number): Place[] => {
  const a = (angle / 2) * rad;
  return [[c, 0, 0.25, 0], [b, d * Math.sin(a), 0.25 - d * Math.cos(a), 0], [b, -d * Math.sin(a), 0.25 - d * Math.cos(a), 0]];
};
const paire = (a: Symbole, b: Symbole, d: number): Place[] => [[a, -d / 2, 0, 0], [b, d / 2, 0, 0]];
/** Chaîne d'atomes en zigzag dans le plan, complétée par des hydrogènes à la place des liaisons manquantes. */
function chaine(squelette: Symbole[]): Place[] {
  const h = 0.51;
  const pas = 1.26;
  const x0 = (-(squelette.length - 1) * pas) / 2;
  const p: Place[] = squelette.map((s, i) => [s, x0 + i * pas, i % 2 ? h / 2 : -h / 2, 0]);
  const plus: Place[] = [];
  p.forEach(([s, x, y], i) => {
    const sens = i % 2 ? 1 : -1;
    const bout = i === 0 ? -1 : i === p.length - 1 ? 1 : 0;
    if (s === 'C') {
      plus.push(['H', x - bout * 0.1, y + sens * 0.63, 0.89], ['H', x - bout * 0.1, y + sens * 0.63, -0.89]);
      if (bout) plus.push(['H', x + bout * 1.03, y - sens * 0.36, 0]);
    } else plus.push(['H', x + bout * 0.91, y - sens * 0.3, 0]);
  });
  return [...p, ...plus];
}
const tetra = 1.09 / Math.sqrt(3);
export interface Molecule {
  id: string;
  nom: string;
  ou: string;
  places: Place[];
}
export const MOLECULES: Molecule[] = [
  { id: 'eau', nom: 'eau', ou: 'la mer, la pluie, ton corps', places: coude('O', 'H', 0.96, 104.5) },
  { id: 'dioxygene', nom: 'dioxygène', ou: 'l’air que tu respires', places: paire('O', 'O', 1.21) },
  { id: 'dihydrogene', nom: 'dihydrogène', ou: 'l’électrolyse de l’eau', places: paire('H', 'H', 0.74) },
  { id: 'diazote', nom: 'diazote', ou: 'environ quatre cinquièmes de l’air', places: paire('N', 'N', 1.1) },
  { id: 'dioxyde-carbone', nom: 'dioxyde de carbone', ou: 'l’air que tu expires', places: [['C', 0, 0, 0], ['O', 1.16, 0, 0], ['O', -1.16, 0, 0]] },
  { id: 'monoxyde-carbone', nom: 'monoxyde de carbone', ou: 'un feu qui manque d’air : gaz mortel', places: paire('C', 'O', 1.13) },
  { id: 'methane', nom: 'méthane', ou: 'le gaz naturel et le biogaz', places: [['C', 0, 0, 0], ['H', tetra, tetra, tetra], ['H', -tetra, -tetra, tetra], ['H', -tetra, tetra, -tetra], ['H', tetra, -tetra, -tetra]] },
  { id: 'ammoniac', nom: 'ammoniac', ou: 'la fabrication des engrais', places: [['N', 0, 0.2, 0], ...[90, 210, 330].map((a): Place => ['H', 0.94 * Math.cos(a * rad), -0.18, 0.94 * Math.sin(a * rad)])] },
  { id: 'ozone', nom: 'ozone', ou: 'une couche haute de l’atmosphère', places: coude('O', 'O', 1.28, 117) },
  { id: 'dichlore', nom: 'dichlore', ou: 'un gaz toxique', places: paire('Cl', 'Cl', 1.99) },
  { id: 'chlorure-hydrogene', nom: 'chlorure d’hydrogène', ou: 'un gaz qui donne l’acide chlorhydrique', places: paire('H', 'Cl', 1.27) },
  { id: 'dioxyde-soufre', nom: 'dioxyde de soufre', ou: 'la combustion du soufre', places: coude('S', 'O', 1.43, 119) },
  { id: 'ethanol', nom: 'éthanol', ou: 'l’alcool des pharmacies', places: chaine(['C', 'C', 'O']) },
  { id: 'butane', nom: 'butane', ou: 'les bouteilles de gaz de cuisine', places: chaine(['C', 'C', 'C', 'C']) },
];
export const moleculeDe = (id: string | null) => MOLECULES.find((m) => m.id === id) ?? null;
export const VIDE: Compte = { H: 0, C: 0, N: 0, O: 0, S: 0, Cl: 0 };
export const N_MAX = 10;
export const compter = (p: Place[]): Compte => p.reduce((c, [s]) => ({ ...c, [s]: c[s] + 1 }), { ...VIDE });
export const total = (c: Compte) => SYMBOLES.reduce((n, s) => n + c[s], 0);
/** Ordre d'écriture usuel des symboles dans une formule. */
const ORDRE: Record<string, Symbole[]> = { ammoniac: ['N', 'H'] };
export function formule(c: Compte, id?: string | null): string {
  const o = ORDRE[id ?? ''] ?? (['C', 'S', 'N', 'H', 'Cl', 'O'] as Symbole[]);
  return o.filter((s) => c[s]).map((s) => `${s}${indice(c[s])}`).join('');
}
export const formuleDe = (m: Molecule) => formule(compter(m.places), m.id);
export const trouver = (c: Compte) => MOLECULES.find((m) => SYMBOLES.every((s) => compter(m.places)[s] === c[s])) ?? null;
export const natureDe = (m: Molecule): 'simple' | 'compose' => (new Set(m.places.map((p) => p[0])).size === 1 ? 'simple' : 'compose');
/** Paires d'atomes liés, trouvées par la distance. */
export function liaisons(p: Place[]): [number, number][] {
  const l: [number, number][] = [];
  for (let i = 0; i < p.length; i++)
    for (let j = i + 1; j < p.length; j++) {
      const d = Math.hypot(p[i][1] - p[j][1], p[i][2] - p[j][2], p[i][3] - p[j][3]);
      if (d < (ATOMES[p[i][0]].liaison + ATOMES[p[j][0]].liaison) * 1.22) l.push([i, j]);
    }
  return l;
}

// ——— Ions ———————————————————————————————————————————————————————————————————————————————————————
export interface Ion {
  id: string;
  nom: string;
  symbole: string;
  q: number;
  couleur: string;
  r: number;
}
export const CATIONS: Ion[] = [
  { id: 'Na', nom: 'ion sodium', symbole: 'Na', q: 1, couleur: '#8e5bd6', r: 0.24 },
  { id: 'Cu', nom: 'ion cuivre II', symbole: 'Cu', q: 2, couleur: '#c8703a', r: 0.22 },
  { id: 'Fe2', nom: 'ion fer II', symbole: 'Fe', q: 2, couleur: '#7f8f6a', r: 0.23 },
  { id: 'Fe3', nom: 'ion fer III', symbole: 'Fe', q: 3, couleur: '#a5482e', r: 0.21 },
  { id: 'Al', nom: 'ion aluminium', symbole: 'Al', q: 3, couleur: '#9fb0c4', r: 0.19 },
];
export const ANIONS: Ion[] = [
  { id: 'Cl', nom: 'ion chlorure', symbole: 'Cl', q: -1, couleur: '#38a845', r: 0.36 },
  { id: 'OH', nom: 'ion hydroxyde', symbole: 'OH', q: -1, couleur: '#d92e2a', r: 0.32 },
];
export const ionDe = (id: string) => [...CATIONS, ...ANIONS].find((i) => i.id === id) as Ion;
export const chargeTexte = (q: number) => `${Math.abs(q) === 1 ? '' : HAUT[Math.abs(q)]}${q > 0 ? '⁺' : '⁻'}`;
export const ecrireIon = (i: Ion) => `${i.symbole}${chargeTexte(i.q)}`;
export const NC_MAX = 4;
export const NA_MAX = 12;
const pgcd = (a: number, b: number): number => (b ? pgcd(b, a % b) : a);
export const charge = (m: Pick<Matiere, 'cation' | 'anion' | 'nc' | 'na'>) => m.nc * ionDe(m.cation).q + m.na * ionDe(m.anion).q;
/** Formule du solide neutre fait avec ces deux ions. */
export function formuleIonique(c: string, a: string): string {
  const [C, A] = [ionDe(c), ionDe(a)];
  const g = pgcd(C.q, -A.q);
  const [x, y] = [-A.q / g, C.q / g];
  const an = A.id === 'OH' && y > 1 ? `(OH)${indice(y)}` : `${A.symbole}${indice(y)}`;
  return `${C.symbole}${indice(x)}${an}`;
}

// ——— Montage ————————————————————————————————————————————————————————————————————————————————————
export interface Matiere {
  poste: Poste;
  e: number;
  visites: number[];
  /** réponse de l'élève : ordre de grandeur du diamètre d'un atome (exposant) */
  atome: number | null;
  T: number;
  V: number;
  descriptions: Partial<Record<Etat, Etat>>;
  essaisPiston: Etat[];
  compte: Compte;
  assemblee: string | null;
  faites: string[];
  compact: boolean;
  classement: Record<string, 'simple' | 'compose'>;
  cation: string;
  anion: string;
  nc: number;
  na: number;
  /** solides neutres obtenus : formule et nombre total d'ions */
  neutres: { formule: string; ions: number }[];
}
export const matiereDepart = (p: Partial<Matiere> = {}): Matiere => ({
  poste: 'zoom',
  e: -1,
  visites: [-1],
  atome: null,
  T: 20,
  V: 1,
  descriptions: {},
  essaisPiston: [],
  compte: { ...VIDE },
  assemblee: null,
  faites: [],
  compact: false,
  classement: {},
  cation: 'Na',
  anion: 'Cl',
  nc: 1,
  na: 0,
  neutres: [],
  ...p,
});
const borne = (x: number, a: number, b: number) => Math.min(b, Math.max(a, x));
export function zoomer(m: Matiere, e: number): Matiere {
  const x = borne(Math.round(e), ZOOM.min, ZOOM.max);
  const visites = [...m.visites];
  // en glissant le curseur, on traverse toutes les étapes
  for (let i = Math.min(x, m.e); i <= Math.max(x, m.e); i++) if (!visites.includes(i)) visites.push(i);
  return { ...m, e: x, visites };
}
export function chauffer(m: Matiere, T: number): Matiere {
  const t = borne(T, T_MIN, T_MAX);
  return { ...m, T: t, V: etatDe(t) === 'gaz' ? m.V : 1 };
}
export function pousser(m: Matiere, V?: number): Matiere {
  const e = etatDe(m.T);
  const essaisPiston = m.essaisPiston.includes(e) ? m.essaisPiston : [...m.essaisPiston, e];
  return { ...m, essaisPiston, V: e === 'gaz' ? borne(V ?? (m.V > 0.6 ? 0.5 : 1), V_MIN, 1) : 1 };
}
export function ajouter(m: Matiere, s: Symbole, n = 1): Matiere {
  const base = m.assemblee ? { ...VIDE } : m.compte;
  return { ...m, assemblee: null, compte: { ...base, [s]: borne(base[s] + n, 0, N_MAX) } };
}
export function assembler(m: Matiere): Matiere {
  const x = trouver(m.compte);
  return x ? { ...m, assemblee: x.id, faites: m.faites.includes(x.id) ? m.faites : [...m.faites, x.id] } : m;
}
export function poserIons(m: Matiere, p: Partial<Pick<Matiere, 'cation' | 'anion' | 'nc' | 'na'>>): Matiere {
  const n = { ...m, ...p };
  n.nc = borne(n.nc, 0, NC_MAX);
  n.na = borne(n.na, 0, NA_MAX);
  if (n.nc > 0 && n.na > 0 && charge(n) === 0) {
    const x = { formule: formuleIonique(n.cation, n.anion), ions: n.nc + n.na };
    if (!n.neutres.some((y) => y.formule === x.formule && y.ions === x.ions)) n.neutres = [...n.neutres, x];
  }
  return n;
}
