/**
 * Réaction chimique : bicarbonate et vinaigre dans une bouteille pesée, fer et soufre chauffés, équations à
 * équilibrer avec des atomes, fourneau à charbon dans une pièce. Réactifs virtuels seulement.
 */
import { EQUATIONS, bilanEquation, composition, ecrireFormule, ferEtSoufre, masseMolaire } from '../../../lib/pc/chimie';
import { MOLECULES } from '../matiere/modele';

export const VERSION_MODELE_REACTION = '1.0.0';
export type Poste = 'bouteille' | 'fer' | 'atomes' | 'fourneau';
const borne = (x: number, a: number, b: number) => Math.min(b, Math.max(a, x));
export const ecrire = (f: string) => ecrireFormule(f) as string;

// ——— Bouteille ——————————————————————————————————————————————————————————————————————————————————
/** Masses (g) : bouteille et bouchon, 100 mL de vinaigre, une pincée de bicarbonate. */
export const BOUTEILLE = 30;
export const VINAIGRE = 101;
export const PINCEE = 0.5;
export const PINCEES_MAX = 4;
/** NaHCO₃ : 84 g/mol ; CO₂ : 44 g/mol. */
export const M_BICARBONATE = 84;
export const DUREE_BOUTEILLE = 8;
// ——— Fer et soufre ——————————————————————————————————————————————————————————————————————————————
export const FE_MAX = 28;
export const S_MAX = 20;
export const DUREE_FER = 9;
// ——— Atomes —————————————————————————————————————————————————————————————————————————————————————
export type IdEquation = 'carbone' | 'ferSoufre' | 'eau' | 'methane' | 'aluminium' | 'ferOxygene';
export interface Equation { nom: string; reactifs: string[]; produits: string[]; attendu: number[] }
export const EQS = EQUATIONS as Record<IdEquation, Equation>;
export const IDS_EQ = Object.keys(EQS) as IdEquation[];
export const COEF_MAX = 6;
export type Atome = [string, number, number, number];
const M3 = (id: string) => MOLECULES.find((m) => m.id === id)!.places as Atome[];
/** Places des atomes de chaque corps (10⁻¹⁰ m). Les solides sont réduits à un petit amas. */
export const MODELES: Record<string, Atome[]> = {
  C: [['C', 0, 0, 0]],
  Fe: [['Fe', 0, 0, 0]],
  S: [['S', 0, 0, 0]],
  Al: [['Al', 0, 0, 0]],
  O2: M3('dioxygene'),
  H2: M3('dihydrogene'),
  H2O: M3('eau'),
  CO2: M3('dioxyde-carbone'),
  CH4: M3('methane'),
  FeS: [['Fe', -0.62, 0, 0], ['S', 0.62, 0, 0]],
  Al2O3: [['Al', -0.72, 0.2, 0], ['Al', 0.72, 0.2, 0], ['O', 0, -0.2, 0], ['O', -1.45, -0.25, 0], ['O', 1.45, -0.25, 0]],
  Fe3O4: [['Fe', -0.75, -0.35, 0.3], ['Fe', 0.75, -0.35, 0.3], ['Fe', 0, 0.75, -0.2], ['O', 0, -0.55, 0.85], ['O', -0.85, 0.55, 0.55], ['O', 0.85, 0.55, 0.55], ['O', 0, -0.6, -0.75]],
};
/** Couleurs et tailles des atomes dessinés. */
export const STYLE: Record<string, { c: string; r: number }> = {
  H: { c: '#f6f6f3', r: 0.36 },
  C: { c: '#2f3338', r: 0.52 },
  O: { c: '#d92e2a', r: 0.5 },
  S: { c: '#f0c51f', r: 0.62 },
  Fe: { c: '#b5622c', r: 0.66 },
  Al: { c: '#a9b4c2', r: 0.6 },
};
// ——— Fourneau ———————————————————————————————————————————————————————————————————————————————————
export const T_FOURNEAU_MAX = 120;
/** Dioxygène de l'air (%) ; seuil de combustion incomplète choisi pour le modèle. */
export const O2_AIR = 21;
export const O2_SEUIL = 19;

export interface Reaction {
  poste: Poste;
  pincees: number;
  bouchon: boolean;
  melange: boolean;
  xb: number;
  /** dioxyde de carbone sorti de la bouteille (g) */
  perdu: number;
  trouble: boolean;
  fe: number;
  s: number;
  chauffe: boolean;
  xf: number;
  prevision: { v: number; juste: boolean } | null;
  aimant: 'avant' | 'apres' | null;
  eq: IdEquation;
  coefs: number[];
  lance: boolean;
  faites: IdEquation[];
  allume: boolean;
  fenetre: boolean;
  t: number;
  o2: number;
  /** monoxyde de carbone, indice de 0 à 100 */
  co: number;
}
export const reactionDepart = (p: Partial<Reaction> = {}): Reaction => ({
  poste: 'bouteille', pincees: 2, bouchon: true, melange: false, xb: 0, perdu: 0, trouble: false,
  fe: 0, s: 0, chauffe: false, xf: 0, prevision: null, aimant: null,
  eq: 'carbone', coefs: [1, 1, 1], lance: false, faites: [],
  allume: false, fenetre: true, t: 0, o2: O2_AIR, co: 0, ...p,
});
/** Masse de dioxyde de carbone formé (g). */
export const gazForme = (m: Pick<Reaction, 'pincees' | 'xb'>) => ((m.pincees * PINCEE * 44) / M_BICARBONATE) * m.xb;
export const masseBouteille = (m: Reaction) => BOUTEILLE + VINAIGRE + m.pincees * PINCEE - m.perdu;
export function bilanFer(m: Pick<Reaction, 'fe' | 's' | 'xf'>) {
  const f = ferEtSoufre(m.fe, m.s) as { mFeS: number; resteFe: number; resteS: number; limitant: 'Fe' | 'S' | 'aucun' };
  return { mFeS: f.mFeS * m.xf, fe: m.fe - (m.fe - f.resteFe) * m.xf, s: m.s - (m.s - f.resteS) * m.xf, final: f.mFeS, limitant: f.limitant };
}
export interface Bilan { elements: { element: string; gauche: number; droite: number }[]; equilibree: boolean; masseReactifs: number; masseProduits: number }
export function bilanAtomes(eq: IdEquation, coefs: number[]): Bilan {
  const e = EQS[eq];
  const n = e.reactifs.length;
  return bilanEquation(e.reactifs.map((f, i) => [f, coefs[i]]), e.produits.map((f, i) => [f, coefs[n + i]])) as Bilan;
}
/** Équation écrite : « 2 H₂ + O₂ → 2 H₂O ». */
export function ecrireEquation(eq: IdEquation, coefs: number[]): string {
  const e = EQS[eq];
  const t = [...e.reactifs, ...e.produits].map((f, i) => `${coefs[i] > 1 ? `${coefs[i]} ` : ''}${ecrire(f)}`);
  return `${t.slice(0, e.reactifs.length).join(' + ')} → ${t.slice(e.reactifs.length).join(' + ')}`;
}
export const plusPetits = (eq: IdEquation, coefs: number[]) => EQS[eq].attendu.every((c, i) => c === coefs[i]);
export const nbAtomes = (f: string) => Object.values(composition(f) as Record<string, number>).reduce((a, b) => a + b, 0);
export const molaire = (f: string) => masseMolaire(f) as number;
export type Danger = 'aucun' | 'present' | 'mortel';
export const danger = (co: number): Danger => (co < 8 ? 'aucun' : co < 45 ? 'present' : 'mortel');
/** Une fenêtre fermée n'est jamais annoncée comme saine quand le fourneau brûle. */
export const nomAir = (m: Reaction) => ({ aucun: m.allume && !m.fenetre ? 'air qui s’appauvrit' : 'air sain', present: 'monoxyde de carbone détecté', mortel: 'danger de mort' })[danger(m.co)];
export const incomplete = (m: Reaction) => m.allume && m.o2 < O2_SEUIL;
export const enMarche = (m: Reaction) =>
  m.poste === 'bouteille' ? m.melange && m.xb < 1 : m.poste === 'fer' ? m.chauffe && m.xf < 1 : m.poste === 'fourneau' ? m.allume && m.t < T_FOURNEAU_MAX : false;

/** Le temps passe : dt en secondes de l'expérience. Une seconde vaut deux minutes au poste du fourneau. */
export function passer(m: Reaction, dt: number): Reaction {
  if (!enMarche(m)) return m;
  if (m.poste === 'bouteille') {
    const x = { ...m, xb: Math.min(1, m.xb + dt / DUREE_BOUTEILLE) };
    return { ...x, perdu: m.bouchon ? m.perdu : gazForme(x) };
  }
  if (m.poste === 'fer') return { ...m, xf: Math.min(1, m.xf + dt / DUREE_FER) };
  let { o2, co, t } = m;
  for (let reste = Math.min(dt * 2, T_FOURNEAU_MAX - t); reste > 1e-9; ) {
    const h = Math.min(0.5, reste);
    const but = m.fenetre ? 20.6 : 14.5;
    o2 += (but - o2) * h * (m.fenetre ? 0.18 : 0.03);
    co += (Math.max(0, O2_SEUIL - o2) * 3 + 0.05 - co * (m.fenetre ? 0.25 : 0.004)) * h;
    t += h;
    reste -= h;
  }
  return { ...m, o2, co: borne(co, 0, 100), t };
}
export const refaireBouteille = (m: Reaction): Reaction => ({ ...m, melange: false, xb: 0, perdu: 0, bouchon: true, trouble: false });
export const doserBicarbonate = (m: Reaction, n: number): Reaction => ({ ...refaireBouteille(m), pincees: borne(Math.round(n), 1, PINCEES_MAX) });
export const ouvrirFermer = (m: Reaction): Reaction => ({ ...m, bouchon: !m.bouchon, perdu: m.bouchon ? gazForme(m) : m.perdu });
export const doserFer = (m: Reaction, p: Partial<Pick<Reaction, 'fe' | 's'>>): Reaction => {
  const x = { ...m, ...p };
  return { ...x, fe: borne(Math.round(x.fe), 0, FE_MAX), s: borne(Math.round(x.s), 0, S_MAX), chauffe: false, xf: 0, prevision: null, aimant: null };
};
export const prevoirFer = (m: Reaction, v: number): Reaction => ({ ...m, prevision: { v, juste: Math.abs(v - bilanFer(m).final) < 0.06 } });
export const choisirEquation = (m: Reaction, eq: IdEquation): Reaction => ({ ...m, eq, coefs: EQS[eq].attendu.map(() => 1), lance: false });
export const changerCoef = (m: Reaction, i: number, v: number): Reaction => ({ ...m, lance: false, coefs: m.coefs.map((c, j) => (j === i ? borne(Math.round(v), 1, COEF_MAX) : c)) });
export function lancer(m: Reaction): Reaction {
  if (!bilanAtomes(m.eq, m.coefs).equilibree || !plusPetits(m.eq, m.coefs)) return m;
  return { ...m, lance: true, faites: m.faites.includes(m.eq) ? m.faites : [...m.faites, m.eq] };
}
