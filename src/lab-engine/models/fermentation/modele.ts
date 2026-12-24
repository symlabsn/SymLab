/**
 * La fermentation (SVT 3e, L5). Quatre postes : flacon de levures, pâte à pain, lait et ferments, comptage de levures.
 * Hypothèses et sources : docs/lab/modeles/fermentation-levures.md. Contenu original SymLab.
 */
export const VERSION_FERMENTATION = '1.0.0';
export type Poste = 'flacon' | 'pate' | 'lait' | 'comptage';
export type Levures = 'vivantes' | 'tuees' | 'aucune';
export type Test = 'glucose' | 'alcool';
export type Cote = 'air' | 'sansAir';

const borne = (x: number, a: number, b: number) => Math.min(b, Math.max(a, x));
/** Activité d'un microbe selon la température, de 0 à 1 (modèle des températures cardinales : minimum, optimum, maximum). */
export function activite(T: number, [min, opt, max]: readonly [number, number, number]): number {
  if (T <= min || T >= max) return 0;
  return ((T - max) * (T - min) ** 2) / ((opt - min) * ((opt - min) * (T - opt) - (opt - max) * (opt + min - 2 * T)));
}
export const T_LEVURE = [2, 35, 47] as const;
export const T_FERMENTS = [15, 43, 52] as const;

// ——— Flacon : 200 mL d'eau, 2 g de glucose
export const GLUCOSE_0 = 2;
export const VOLUME_FLACON = 0.2;
/** Glucose utilisé en une heure à 35 °C (g). */
export const VITESSE = { sansAir: 1, air: 0.4 };
/** Pour 1 g de glucose (180 g pour 1 mol) : alcool, gaz carbonique, eau, dioxygène en g. */
export const BILAN = { alcool: 92 / 180, co2F: 88 / 180, co2R: 264 / 180, eauR: 108 / 180, o2R: 192 / 180 };
/** Volume de gaz carbonique (L) pour 1 g de glucose, à 24 L par mole. */
export const GAZ = { sansAir: (2 * 24) / 180, air: (6 * 24) / 180 };
/** Énergie libérée par gramme de glucose (kJ). */
export const ENERGIE = { air: 16, sansAir: 1.2 };
export const LEVURES: Record<Levures, { nom: string; dit: string }> = {
  vivantes: { nom: 'Levures vivantes', dit: 'des levures vivantes' },
  tuees: { nom: 'Levures bouillies (mortes)', dit: 'des levures tuées par l’ébullition' },
  aucune: { nom: 'Aucune levure', dit: 'aucune levure' },
};
export function flacon(m: Pick<Fermentation, 'levures' | 'glucose' | 'air' | 'T'>, t: number) {
  const actif = m.levures === 'vivantes' && m.glucose;
  const vitesse = actif ? (m.air ? VITESSE.air : VITESSE.sansAir) * activite(m.T, T_LEVURE) : 0;
  const depart = m.glucose ? GLUCOSE_0 : 0;
  const utilise = Math.min(depart, vitesse * t);
  const alcool = m.air ? 0 : utilise * BILAN.alcool;
  const co2 = utilise * (m.air ? GAZ.air : GAZ.sansAir);
  return { vitesse, utilise, reste: depart - utilise, alcool, co2, o2: m.air ? utilise * BILAN.o2R : 0, energie: utilise * (m.air ? ENERGIE.air : ENERGIE.sansAir), trouble: borne((co2 - 0.004) / 0.12, 0, 1), fini: actif && utilise >= depart - 1e-9 };
}
/** Résultat d'une bandelette : + si la substance dépasse 0,1 g/L. */
export const bandelette = (masse: number) => masse / VOLUME_FLACON > 0.1;

// ——— Pâte à pain : cinq éprouvettes de 40 mL de pâte
export const BAINS = [5, 20, 35, 45, 60];
export const PATE_0 = 40;
export const volumePate = (T: number, minutes: number) => PATE_0 * (1 + 1.9 * (1 - Math.exp(-0.0166 * activite(T, T_LEVURE) * minutes)));

// ——— Lait
export const PH_LAIT = 6.6;
export const PH_CAILLE = 4.6;
export const LACTOSE_0 = 48;
/** Part de la transformation accomplie, de 0 à 1. */
export function avancement(T: number, h: number): number {
  const u = activite(T, T_FERMENTS) * h;
  const s = (x: number) => 1 / (1 + Math.exp(-(x - 3.2) / 0.55));
  return (s(u) - s(0)) / (1 - s(0));
}
export function lait(T: number, h: number, seme: boolean) {
  const x = seme ? avancement(T, h) : 0;
  const pH = PH_LAIT - 2.4 * x;
  const acide = 9 * x;
  return { x, pH, acide, lactose: LACTOSE_0 - (acide * 342) / 360, pris: pH <= PH_CAILLE + 1e-9 };
}
/** Heure à laquelle le lait prend, ou null. */
export function heurePrise(T: number): number | null {
  const a = activite(T, T_FERMENTS);
  if (a <= 0) return null;
  const s0 = 1 / (1 + Math.exp(3.2 / 0.55));
  const cible = ((PH_LAIT - PH_CAILLE) / 2.4) * (1 - s0) + s0;
  return (3.2 + 0.55 * Math.log(cible / (1 - cible))) / a;
}

// ——— Comptage : deux cultures identiques au départ, l'une avec air, l'autre sans air
export const CULTURES: Record<Cote, { nom: string; k: number; mu: number }> = {
  air: { nom: 'avec air', k: 135, mu: 0.6 },
  sansAir: { nom: 'sans air', k: 35, mu: 0.45 },
};
export const N0 = 10;
/** Millions de levures par millilitre après t heures. */
export const population = (c: Cote, t: number) => CULTURES[c].k / (1 + (CULTURES[c].k / N0 - 1) * Math.exp(-CULTURES[c].mu * t));
/** Une levure comptée dans le rectangle vaut 2 millions de levures par mL (rectangle de 0,01 mm³, culture diluée 20 fois). */
export const PAR_LEVURE = 2;
export const dansRectangle = (c: Cote, t: number) => Math.round(population(c, t) / PAR_LEVURE);
export const glucoseUtilise = (c: Cote, t: number) => (GLUCOSE_0 * (population(c, t) - N0)) / (CULTURES[c].k - N0);

export interface Fermentation {
  poste: Poste;
  levures: Levures;
  glucose: boolean;
  air: boolean;
  T: number;
  /** Heures dans le flacon. */
  tf: number;
  tests: Partial<Record<Test, { t: number; plus: boolean }>>;
  /** Minutes dans les bains. */
  tp: number;
  cuit: boolean;
  seme: boolean;
  Tl: number;
  tl: number;
  penche: boolean;
  tc: number;
  /** Nombre de levures proposé pour chaque rectangle, levures déjà marquées, et comptage validé ou non. */
  propose: Record<Cote, number>;
  marques: Record<Cote, number[]>;
  valide: boolean;
  essais: number;
  marche: boolean;
  geste: string;
  n: number;
  refus: string;
}
const VIERGE = { propose: { air: 0, sansAir: 0 }, marques: { air: [], sansAir: [] }, valide: false };
export const FIN: Record<Poste, number> = { flacon: 8, pate: 120, lait: 8, comptage: 12 };
const TEMPS: Record<Poste, 'tf' | 'tp' | 'tl' | 'tc'> = { flacon: 'tf', pate: 'tp', lait: 'tl', comptage: 'tc' };
export const tempsDe = (m: Fermentation) => m[TEMPS[m.poste]];
export const fermentationDepart = (poste: Poste = 'flacon', p: Partial<Fermentation> = {}): Fermentation => ({ poste, levures: 'vivantes', glucose: true, air: false, T: 35, tf: 0, tests: {}, tp: 0, cuit: false, seme: false, Tl: 43, tl: 0, penche: false, tc: 0, ...VIERGE, essais: 0, marche: false, geste: '', n: 0, refus: '', ...p });
const faire = (m: Fermentation, geste: string, p: Partial<Fermentation> = {}): Fermentation => ({ ...m, refus: '', geste, n: m.n + 1, ...p });
const refuser = (m: Fermentation, refus: string): Fermentation => ({ ...m, refus, geste: 'refus', n: m.n + 1, marche: false });

export const changerPoste = (m: Fermentation, poste: Poste): Fermentation => (poste === m.poste ? m : { ...m, poste, marche: false, refus: '', geste: '', n: m.n + 1 });
/** Nouvelle expérience dans le flacon : le temps repart de zéro. */
export function preparer(m: Fermentation, p: Partial<Pick<Fermentation, 'levures' | 'glucose' | 'air' | 'T'>>): Fermentation {
  const q = { ...p, ...(p.T === undefined ? {} : { T: borne(Math.round(p.T), 0, 60) }) };
  return faire(m, 'preparer', { ...q, tf: 0, tests: {}, marche: false });
}
export function lancer(m: Fermentation): Fermentation {
  if (m.marche) return faire(m, 'pause', { marche: false });
  if (m.poste === 'pate' && m.cuit) return refuser(m, 'Les pains sont cuits. Remets les pâtes à zéro pour recommencer.');
  if (tempsDe(m) >= FIN[m.poste]) return refuser(m, 'L’expérience est arrivée à sa fin. Remets l’horloge à zéro pour recommencer.');
  return faire(m, 'lancer', { marche: true, ...(m.poste === 'lait' ? { penche: false } : {}), ...(m.poste === 'comptage' ? VIERGE : {}) });
}
export function placer(m: Fermentation, t: number): Fermentation {
  if (m.poste === 'pate' && m.cuit) return refuser(m, 'Les pains sont cuits. Remets les pâtes à zéro pour recommencer.');
  const x = borne(t, 0, FIN[m.poste]);
  return faire(m, 'placer', { [TEMPS[m.poste]]: x, marche: false, ...(m.poste === 'comptage' ? VIERGE : {}), ...(m.poste === 'flacon' ? { tests: {} } : {}) } as Partial<Fermentation>);
}
export function remettre(m: Fermentation): Fermentation {
  return faire(m, 'remettre', { [TEMPS[m.poste]]: 0, marche: false, ...(m.poste === 'flacon' ? { tests: {} } : m.poste === 'pate' ? { cuit: false } : m.poste === 'lait' ? { seme: false, penche: false } : { ...VIERGE, essais: 0 }) } as Partial<Fermentation>);
}
export function tester(m: Fermentation, quoi: Test): Fermentation {
  const f = flacon(m, m.tf);
  return faire(m, `test-${quoi}`, { marche: false, tests: { ...m.tests, [quoi]: { t: m.tf, plus: bandelette(quoi === 'glucose' ? f.reste : f.alcool) } } });
}
export function cuire(m: Fermentation): Fermentation {
  if (m.cuit) return refuser(m, 'Les pains sont déjà cuits.');
  if (m.tp < 15) return refuser(m, 'Laisse d’abord lever la pâte : au moins un quart d’heure.');
  return faire(m, 'cuire', { cuit: true, marche: false });
}
export function semer(m: Fermentation): Fermentation {
  if (m.seme) return refuser(m, 'Le pot A contient déjà des ferments.');
  return faire(m, 'semer', { seme: true, tl: 0, penche: false, marche: false });
}
export const chaufferLait = (m: Fermentation, T: number): Fermentation => faire(m, 'temperature', { Tl: borne(Math.round(T), 4, 60), tl: 0, penche: false, marche: false });
export const pencher = (m: Fermentation): Fermentation => faire(m, m.penche ? 'redresser' : 'pencher', { penche: !m.penche, marche: false });
export const bonCompte = (m: Fermentation, c: Cote) => { const n = dansRectangle(c, m.tc); return Math.abs(m.propose[c] - n) <= Math.max(1, Math.round(n * 0.04)); };
export const compteJuste = (m: Fermentation, c: Cote) => m.valide && bonCompte(m, c);
/** Marque ou efface une levure : le nombre proposé suit les marques. */
export function marquer(m: Fermentation, c: Cote, i: number): Fermentation {
  if (m.marche) return refuser(m, 'Mets l’horloge en pause pour compter : les levures se multiplient.');
  if (i < 0 || i >= dansRectangle(c, m.tc)) return m;
  const l = m.marques[c].includes(i) ? m.marques[c].filter((x) => x !== i) : [...m.marques[c], i];
  return faire(m, 'marquer', { marques: { ...m.marques, [c]: l }, propose: { ...m.propose, [c]: l.length }, valide: false });
}
export const proposer = (m: Fermentation, c: Cote, x: number): Fermentation => faire(m, 'proposer', { marche: false, propose: { ...m.propose, [c]: borne(Math.round(x), 0, 99) }, valide: false });
export function valider(m: Fermentation): Fermentation {
  if (!m.propose.air || !m.propose.sansAir) return refuser(m, 'Compte d’abord les levures des deux rectangles : touche-les une par une, ou règle les deux nombres.');
  return faire(m, 'valider', { marche: false, valide: true, essais: m.essais + 1 });
}
export function tic(m: Fermentation, dt: number): Fermentation {
  if (!m.marche) return m;
  const cle = TEMPS[m.poste];
  const t = Math.min(FIN[m.poste], m[cle] + (FIN[m.poste] / 14) * dt);
  return { ...m, [cle]: t, marche: t < FIN[m.poste], refus: '' };
}
