/**
 * Modèle « électrisation et courant » : baguette frottée, interaction de deux baguettes, deux électroscopes
 * reliés par un barreau, solution placée dans un circuit. Charges en nanocoulombs (nC), courant en ampères.
 */
export const VERSION_MODELE_ELECTRISATION = '1.0.0';
/** Charge de l'électron, en valeur absolue (C). */
export const E_CHARGE = 1.6e-19;
export type Poste = 'frotter' | 'interaction' | 'electroscope' | 'solutions';
export type Baguette = 'ebonite' | 'pvc' | 'verre' | 'acier';
export type Chiffon = 'laine' | 'soie';
export type Suspendue = 'ebonite' | 'verre' | 'mystere';
export type Approchee = 'ebonite' | 'verre';
export type Barreau = 'aucun' | 'cuivre' | 'acier' | 'verre' | 'bois' | 'pvc';
export type Solution = 'distillee' | 'sucree' | 'huile' | 'robinet' | 'citron' | 'salee';
export type Reponse = '' | '+' | '-';

export const BAGUETTES: Record<Baguette, { nom: string; signe: -1 | 0 | 1; rendement: Record<Chiffon, number> }> = {
  ebonite: { nom: 'Ébonite', signe: -1, rendement: { laine: 1, soie: 0.7 } },
  pvc: { nom: 'Tuyau de PVC', signe: -1, rendement: { laine: 0.8, soie: 0.5 } },
  verre: { nom: 'Verre', signe: 1, rendement: { laine: 0.5, soie: 1 } },
  acier: { nom: 'Acier tenu à la main', signe: 0, rendement: { laine: 0, soie: 0 } },
};
export const CHIFFONS: Record<Chiffon, string> = { laine: 'Laine', soie: 'Soie' };
/** Charge maximale d'une baguette bien frottée (nC) et part gardée dans l'air humide. */
export const Q_MAX = 50;
const HUMIDE = 0.25;
export const SIGNES: Record<Suspendue, 1 | -1> = { ebonite: -1, verre: 1, mystere: 1 };
/** Charge des baguettes du poste « interaction » (nC). */
export const Q_INTER = 40;
export const BARREAUX: Record<Barreau, { nom: string; conducteur: boolean }> = {
  aucun: { nom: 'Aucun', conducteur: false },
  cuivre: { nom: 'Cuivre', conducteur: true },
  acier: { nom: 'Acier', conducteur: true },
  verre: { nom: 'Verre', conducteur: false },
  bois: { nom: 'Bois sec', conducteur: false },
  pvc: { nom: 'PVC', conducteur: false },
};
/** Intensité (A) avec la même pile et les mêmes électrodes ; ions représentés. */
export const SOLUTIONS: Record<Solution, { nom: string; I: number; plus: string; moins: string }> = {
  distillee: { nom: 'Eau distillée', I: 0, plus: '', moins: '' },
  sucree: { nom: 'Eau sucrée', I: 0, plus: '', moins: '' },
  huile: { nom: 'Huile d’arachide', I: 0, plus: '', moins: '' },
  robinet: { nom: 'Eau du robinet', I: 0.002, plus: 'Ca²⁺', moins: 'HCO₃⁻' },
  citron: { nom: 'Jus de citron', I: 0.008, plus: 'H⁺', moins: 'ion citrate' },
  salee: { nom: 'Eau salée', I: 0.02, plus: 'Na⁺', moins: 'Cl⁻' },
};
export interface Electro {
  poste: Poste;
  baguette: Baguette;
  chiffon: Chiffon;
  air: 'sec' | 'humide';
  /** Allers-retours du chiffon. */
  frottements: number;
  /** La baguette est approchée des confettis. */
  pres: boolean;
  suspendue: Suspendue;
  approchee: Approchee;
  /** Distance entre les bouts frottés (cm). */
  distance: number;
  reponse: Reponse;
  barreau: Barreau;
  /** Signe de la charge apportée sur l'électroscope de gauche. */
  apport: -1 | 0 | 1;
  solution: Solution;
  ferme: boolean;
  /** Durée de passage du courant (s). */
  duree: number;
  resolues: string[];
}
export const electroDepart = (poste: Poste = 'frotter', patch: Partial<Electro> = {}): Electro => ({
  poste, baguette: 'ebonite', chiffon: 'laine', air: 'sec', frottements: 0, pres: false, suspendue: 'ebonite', approchee: 'ebonite', distance: 12, reponse: '', barreau: 'aucun', apport: 0, solution: 'distillee', ferme: false, duree: 60, resolues: [], ...patch,
});
const arr = (x: number, d = 1) => Math.round(x * 10 ** d) / 10 ** d;
const borner = (x: number, a: number, b: number) => Math.min(b, Math.max(a, x));

/** Charge de la baguette (nC) ; le chiffon porte la charge opposée. */
export function charge(m: Pick<Electro, 'baguette' | 'chiffon' | 'air' | 'frottements'>): number {
  const b = BAGUETTES[m.baguette];
  return arr(b.signe * Q_MAX * b.rendement[m.chiffon] * (1 - Math.exp(-m.frottements / 6)) * (m.air === 'humide' ? HUMIDE : 1)) || 0;
}
/** Nombre d'électrons transférés, en milliards. */
export const milliards = (Q: number) => arr((Math.abs(Q) * 1e-9) / E_CHARGE / 1e9, 0);
export const CONFETTIS = 40;
export const colles = (Q: number, pres: boolean) => (pres && Math.abs(Q) >= 4 ? Math.min(CONFETTIS, Math.round(Math.abs(Q) * 0.8)) : 0);

/** Interaction de deux baguettes ; force en millinewtons (charges supposées au bout frotté). */
export function interaction(m: Pick<Electro, 'suspendue' | 'approchee' | 'distance'>) {
  const produit = SIGNES[m.suspendue] * SIGNES[m.approchee];
  const F = (9e9 * (Q_INTER * 1e-9) ** 2) / (m.distance / 100) ** 2;
  return { F: arr(F * 1000, 2), effet: (produit > 0 ? 'repulsion' : 'attraction') as 'repulsion' | 'attraction' };
}
/** Charge relative des deux électroscopes (1 = charge déposée). */
export function electroscopes(m: Pick<Electro, 'barreau' | 'apport'>): [number, number] {
  return BARREAUX[m.barreau].conducteur ? [m.apport / 2, m.apport / 2] : [m.apport, 0];
}
/** Écart des feuilles (degrés, de part et d'autre de la tige). */
export const ecart = (q: number) => (q === 0 ? 0 : Math.round(38 * Math.abs(q) ** 0.6));
export function circuit(m: Pick<Electro, 'solution' | 'ferme' | 'duree'>) {
  const I = m.ferme ? SOLUTIONS[m.solution].I : 0;
  const Q = I * m.duree;
  return { I, Q: arr(Q, 2), n: Q / E_CHARGE };
}

/* ---------- Gestes ---------- */
export const changerPoste = (m: Electro, poste: Poste): Electro => ({ ...m, poste });
export function regler(m: Electro, r: Partial<Electro>): Electro {
  const n = { ...m, ...r };
  // Une autre baguette, un autre chiffon ou un autre air : on repart d'une baguette neutre.
  if ('baguette' in r || 'chiffon' in r || 'air' in r) Object.assign(n, { frottements: 0, pres: false });
  return { ...n, frottements: borner(Math.round(n.frottements), 0, 20), distance: borner(Math.round(n.distance), 4, 20), duree: borner(Math.round(n.duree / 10) * 10, 10, 300) };
}
export const frotter = (m: Electro): Electro => ({ ...m, frottements: Math.min(20, m.frottements + 2), pres: false });
