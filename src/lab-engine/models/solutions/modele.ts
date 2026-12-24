/**
 * Modèle « solutions aqueuses » : dissolution dans une fiole jaugée, dilution à la pipette, saturation dans un
 * bécher. Masses en grammes, volumes en millilitres, concentrations en g/L et en mol/L. Eau à 20 °C.
 */
export const VERSION_MODELE_SOLUTIONS = '1.0.0';
export type Poste = 'dissoudre' | 'diluer' | 'saturer';
export type Solute = 'cuivre' | 'sel' | 'sucre';
export const SOLUTES: Record<Solute, { nom: string; formule: string; M: number; sature: number; couleur: string }> = {
  cuivre: { nom: 'Sulfate de cuivre', formule: 'CuSO₄·5H₂O', M: 249.5, sature: 320, couleur: '#1f6fe0' },
  sel: { nom: 'Sel (chlorure de sodium)', formule: 'NaCl', M: 58.5, sature: 360, couleur: '#fbfbf8' },
  sucre: { nom: 'Sucre (saccharose)', formule: 'C₁₂H₂₂O₁₁', M: 342, sature: 2000, couleur: '#fffaf0' },
};
export const FIOLES = [50, 100, 250] as const;
export const PIPETTES = [5, 10, 20] as const;
export const BECHERS = [50, 100, 200] as const;
/** Masse de la coupelle vide (g). */
export const COUPELLE = 12.4;
/** Solution mère de sulfate de cuivre (mol/L) et solution du flacon mystère. */
export const MERE = 0.5;
export const MYSTERE = 0.05;
/** Échelle de teintes (mol/L). */
export const ECHELLE = [0.5, 0.2, 0.1, 0.05, 0.02];
/** Écart accepté entre le bas du ménisque et le trait de jauge (mL). */
export const TOLERANCE = 0.25;

export interface Solutions {
  poste: Poste;
  solute: Solute;
  fiole: number;
  /** Solide sur la coupelle (g) et tare faite. */
  coupelle: number;
  tare: boolean;
  /** Solide versé dans la fiole (g), eau (mL), tout dissous, solution homogène. */
  verse: number;
  eau: number;
  dissous: boolean;
  homogene: boolean;
  pipette: number;
  fille: number;
  /** Pipette pleine ; volume de solution mère versé (mL) ; niveau dans la fiole fille (mL). */
  pleine: boolean;
  preleve: number;
  niveau: number;
  melange: boolean;
  /** Volume d'eau du bécher (mL), masse ajoutée (g), agitation faite. */
  becher: number;
  ajout: number;
  remue: boolean;
  /** Le flacon mystère est posé à côté de l'échelle. */
  mystere: boolean;
  /** Dernier geste et son numéro : la scène joue le mouvement une fois. */
  geste: string;
  n: number;
  resolues: string[];
}
export const solutionsDepart = (poste: Poste = 'dissoudre', patch: Partial<Solutions> = {}): Solutions => ({
  poste, solute: 'cuivre', fiole: 100, coupelle: 0, tare: false, verse: 0, eau: 0, dissous: false, homogene: false,
  pipette: 10, fille: 100, pleine: false, preleve: 0, niveau: 0, melange: false, becher: 100, ajout: 0, remue: false, mystere: false,
  geste: '', n: 0, resolues: [], ...patch,
});
const arr = (x: number, d = 2) => Math.round(x * 10 ** d) / 10 ** d;
export type Repere = 'vide' | 'sous' | 'juste' | 'dessus';
export const repere = (eau: number, V: number): Repere => (eau === 0 ? 'vide' : Math.abs(eau - V) <= TOLERANCE + 1e-9 ? 'juste' : eau < V ? 'sous' : 'dessus');

/** Poste « dissoudre » : la concentration tient compte du volume réel, même si le trait est dépassé. */
export function dissolution(m: Solutions) {
  const s = SOLUTES[m.solute];
  const etat = repere(m.eau, m.fiole);
  const max = (s.sature * m.eau) / 1000;
  const dissous = m.dissous ? Math.min(m.verse, max) : 0;
  const Cm = m.eau ? (dissous / m.eau) * 1000 : 0;
  const pret = m.verse > 0 && m.dissous && m.homogene && etat === 'juste';
  return {
    affichee: arr(m.coupelle + (m.tare ? 0 : COUPELLE), 1),
    etat, pret, dissous: arr(dissous), reste: arr(m.verse - dissous), sature: m.dissous && m.verse > max + 1e-9,
    n: arr(dissous / s.M, 4), Cm: arr(Cm), C: arr(Cm / s.M, 4),
    /** Concentration attendue si la fiole était remplie jusqu'au trait. */
    visee: arr((m.verse / m.fiole) * 1000),
  };
}
/** Poste « diluer » : la quantité de matière prélevée se retrouve dans la fiole fille. */
export function dilution(m: Solutions) {
  const etat = repere(m.niveau, m.fille);
  const n = (MERE * m.preleve) / 1000;
  const C = m.niveau ? (n / m.niveau) * 1000 : 0;
  return { etat, pret: m.preleve > 0 && m.melange && etat === 'juste', n: arr(n, 5), C: arr(C, 4), Cm: arr(C * SOLUTES.cuivre.M), facteur: m.preleve ? arr(m.niveau / m.preleve, 1) : 0 };
}
/** Poste « saturer » : au-delà de la solubilité, le solide reste au fond. */
export function saturation(m: Solutions) {
  const s = SOLUTES[m.solute];
  const max = (s.sature * m.becher) / 1000;
  const dissous = m.remue ? Math.min(m.ajout, max) : 0;
  return { max: arr(max), dissous: arr(dissous), depot: arr(m.ajout - dissous), sature: m.remue && m.ajout > max + 1e-9, Cm: arr((dissous / m.becher) * 1000), C: arr((dissous / m.becher) * 1000 / s.M, 3) };
}
/** Teinte d'une solution de sulfate de cuivre selon sa concentration (mol/L), sur fond blanc. */
export function teinte(C: number): string {
  const k = 1 - Math.exp(-9 * C);
  const c = [[223, 241, 248], [16, 84, 205]];
  return `#${[0, 1, 2].map((i) => Math.round(c[0][i] + (c[1][i] - c[0][i]) * k).toString(16).padStart(2, '0')).join('')}`;
}
/** Opacité du liquide : une solution foncée laisse moins passer la lumière. */
export const opacite = (C: number) => arr(0.42 + 0.46 * (1 - Math.exp(-9 * C)), 2);

/* ---------- Gestes ---------- */
const geste = (m: Solutions, g: string, p: Partial<Solutions>): Solutions => ({ ...m, ...p, geste: g, n: m.n + 1 });
export const changerPoste = (m: Solutions, poste: Poste): Solutions => ({ ...m, poste, geste: '' });
const VIDE = { coupelle: 0, verse: 0, eau: 0, dissous: false, homogene: false };
export const recommencer = (m: Solutions): Solutions =>
  geste(m, 'rincer', m.poste === 'dissoudre' ? VIDE : m.poste === 'diluer' ? { pleine: false, preleve: 0, niveau: 0, melange: false } : { ajout: 0, remue: false });
export function regler(m: Solutions, r: Partial<Solutions>): Solutions {
  const n = { ...m, ...r };
  if ('solute' in r || 'fiole' in r) Object.assign(n, VIDE);
  if ('solute' in r || 'becher' in r) Object.assign(n, { ajout: 0, remue: false });
  if ('pipette' in r || 'fille' in r) Object.assign(n, { pleine: false, preleve: 0, niveau: 0, melange: false });
  return { ...n, geste: '' };
}
export const tarer = (m: Solutions): Solutions => geste(m, 'tare', { tare: true });
/** Ajoute (ou retire) du solide sur la coupelle, 20 g au plus. */
export const peser = (m: Solutions, dm: number): Solutions => geste(m, dm > 0 ? 'spatule' : 'retirer', { coupelle: arr(Math.min(20, Math.max(0, m.coupelle + dm)), 1) });
export const verser = (m: Solutions): Solutions => (m.coupelle ? geste(m, 'verser', { verse: arr(m.verse + m.coupelle, 1), coupelle: 0, dissous: false, homogene: false }) : m);
/** Eau de la pissette. On ne peut pas en retirer. */
export function eau(m: Solutions, v: number): Solutions {
  if (m.poste === 'diluer') return geste(m, 'eau', { niveau: arr(Math.min(m.fille * 1.04, m.niveau + v), 1), melange: false });
  return geste(m, 'eau', { eau: arr(Math.min(m.fiole * 1.04, m.eau + v), 1), homogene: false });
}
/** Remplit aux trois quarts de la fiole. */
export function troisQuarts(m: Solutions): Solutions {
  const [V, v] = m.poste === 'diluer' ? [m.fille, m.niveau] : [m.fiole, m.eau];
  return v >= V * 0.75 ? m : eau(m, V * 0.75 - v);
}
export function agiter(m: Solutions): Solutions {
  if (m.poste === 'diluer') return m.niveau ? geste(m, 'agiter', { melange: true }) : m;
  if (m.poste === 'saturer') return geste(m, 'agiter', { remue: true });
  return m.eau ? geste(m, 'agiter', { dissous: m.verse > 0, homogene: true }) : m;
}
export const prelever = (m: Solutions): Solutions => geste(m, 'prelever', { pleine: true });
export const vider = (m: Solutions): Solutions => (m.pleine ? geste(m, 'vider', { pleine: false, preleve: arr(m.preleve + m.pipette), niveau: arr(m.niveau + m.pipette, 1), melange: false }) : m);
export const ajouter = (m: Solutions, dm: number): Solutions => geste(m, 'cuillere', { ajout: Math.min(500, m.ajout + dm), remue: false });
