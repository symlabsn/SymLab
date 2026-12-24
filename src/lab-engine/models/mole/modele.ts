/**
 * Mole et grandeurs molaires : compter en pesant (riz), peser une quantité de matière, volume molaire et
 * densité des gaz. Masses molaires atomiques du chapitre ; masses volumiques apparentes choisies.
 */
import { composition, ecrireFormule, masseMolaire, ELEMENTS } from '../../../lib/pc/chimie';

export const VERSION_MODELE_MOLE = '1.0.0';
export type Poste = 'riz' | 'balance' | 'gaz';
export const AVOGADRO = 6.02e23;

// ——— Riz ————————————————————————————————————————————————————————————————————————————————————————
/** Masse moyenne d'un grain (g) et masse du sac (g). */
export const GRAIN = 0.025;
export const SAC = 1000;
export const GRAINS_MAX = 200;

// ——— Corps à peser ——————————————————————————————————————————————————————————————————————————————
export interface Corps {
  id: string;
  nom: string;
  f: string;
  /** masse volumique apparente du tas (g/cm³) */
  rho: number;
  aspect: 'liquide' | 'poudre' | 'grains' | 'metal' | 'morceaux';
  couleur: string;
}
export const CORPS: Corps[] = [
  { id: 'eau', nom: 'eau', f: 'H2O', rho: 1, aspect: 'liquide', couleur: '#bfe2f2' },
  { id: 'sel', nom: 'sel', f: 'NaCl', rho: 1.2, aspect: 'grains', couleur: '#fbfbf8' },
  { id: 'fer', nom: 'fer', f: 'Fe', rho: 4.2, aspect: 'metal', couleur: '#8b9096' },
  { id: 'cuivre', nom: 'cuivre', f: 'Cu', rho: 4.8, aspect: 'metal', couleur: '#c8703a' },
  { id: 'aluminium', nom: 'aluminium', f: 'Al', rho: 1.5, aspect: 'metal', couleur: '#d5dae0' },
  { id: 'soufre', nom: 'soufre', f: 'S', rho: 1.1, aspect: 'poudre', couleur: '#f0cf2e' },
  { id: 'carbone', nom: 'carbone', f: 'C', rho: 0.6, aspect: 'morceaux', couleur: '#26282c' },
  { id: 'sucre', nom: 'sucre', f: 'C12H22O11', rho: 0.85, aspect: 'grains', couleur: '#fffdf6' },
];
export const corpsDe = (id: string) => CORPS.find((c) => c.id === id) as Corps;
/** « de fer », « d’eau ». */
export const deCorps = (id: string) => (/^[aeiouyéè]/.test(corpsDe(id).nom) ? `d’${corpsDe(id).nom}` : `de ${corpsDe(id).nom}`);
export const molaire = (f: string) => masseMolaire(f) as number;
export const ecrire = (f: string) => ecrireFormule(f) as string;
export const M_MAX = 400;
/** Table affichée au mur. */
export const TABLE = (['H', 'C', 'N', 'O', 'Na', 'Al', 'S', 'Cl', 'Fe', 'Cu'] as const).map((s) => ({ s: s as string, nom: (ELEMENTS as Record<string, { nom: string; M: number }>)[s].nom, M: (ELEMENTS as Record<string, { nom: string; M: number }>)[s].M }));
/** Détail du calcul de la masse molaire : « 2 × 1 + 16 ». */
export function detailMolaire(f: string): string {
  const E = ELEMENTS as Record<string, { M: number }>;
  return Object.entries(composition(f) as Record<string, number>)
    .map(([e, n]) => `${n > 1 ? `${n} × ` : ''}${String(E[e].M).replace('.', ',')}`)
    .join(' + ');
}
/** Un paquet dessiné vaut 0,1 mol. */
export const PAQUET = 0.1;

// ——— Gaz ————————————————————————————————————————————————————————————————————————————————————————
export const GAZ = [
  { id: 'dihydrogene', nom: 'dihydrogène', f: 'H2', couleur: '#e4574a' },
  { id: 'methane', nom: 'méthane', f: 'CH4', couleur: '#e0a21c' },
  { id: 'dioxygene', nom: 'dioxygène', f: 'O2', couleur: '#3f7fd0' },
  { id: 'dioxyde-carbone', nom: 'dioxyde de carbone', f: 'CO2', couleur: '#5b6570' },
  { id: 'butane', nom: 'butane', f: 'C4H10', couleur: '#2f8f5b' },
] as const;
export type IdGaz = (typeof GAZ)[number]['id'];
export const gazDe = (id: string) => GAZ.find((g) => g.id === id) as (typeof GAZ)[number];
export const M_AIR = 29;
export const N_GAZ_MAX = 2;
export const T_GAZ = { min: 0, max: 60 };
/** Volume molaire (L/mol) à la pression atmosphérique normale. */
export const volumeMolaire = (T: number) => (22.4 * (T + 273)) / 273;
export const densite = (f: string) => molaire(f) / M_AIR;
export const sensBallon = (f: string): 'monte' | 'descend' => (molaire(f) < M_AIR ? 'monte' : 'descend');

// ——— Montage ————————————————————————————————————————————————————————————————————————————————————
export interface Mole {
  poste: Poste;
  grains: number;
  /** réponse : nombre de grains du sac */
  sac: { v: number; juste: boolean } | null;
  corps: string;
  m: number;
  /** corps dont l'élève a trouvé la masse molaire, et quantités bien calculées */
  molaires: string[];
  calculs: { corps: string; m: number; n: number }[];
  gaz: IdGaz;
  n: number;
  T: number;
  /** ballon : gaz lâché, ou null s'il est attaché */
  lache: boolean;
  previsions: { gaz: IdGaz; sens: 'monte' | 'descend'; juste: boolean }[];
}
export const moleDepart = (p: Partial<Mole> = {}): Mole => ({
  poste: 'riz',
  grains: 0,
  sac: null,
  corps: 'eau',
  m: 0,
  molaires: [],
  calculs: [],
  gaz: 'dioxygene',
  n: 0.5,
  T: 20,
  lache: false,
  previsions: [],
  ...p,
});
const borne = (x: number, a: number, b: number) => Math.min(b, Math.max(a, x));
const arrondi = (x: number, p: number) => Math.round(x / p) * p;
export const compterRiz = (m: Mole, grains: number): Mole => ({ ...m, grains: borne(Math.round(grains), 0, GRAINS_MAX) });
export const repondreSac = (m: Mole, v: number): Mole => ({ ...m, sac: { v, juste: Math.abs(v - SAC / GRAIN) <= 0.05 * (SAC / GRAIN) } });
export const peser = (m: Mole, masse: number): Mole => ({ ...m, m: borne(Number(arrondi(masse, 0.1).toFixed(1)), 0, M_MAX) });
export const changerCorps = (m: Mole, corps: string): Mole => ({ ...m, corps, m: 0 });
export function repondreMolaire(m: Mole, v: number): Mole {
  const juste = Math.abs(v - molaire(corpsDe(m.corps).f)) < 0.05;
  return juste && !m.molaires.includes(m.corps) ? { ...m, molaires: [...m.molaires, m.corps] } : m;
}
export const quantite = (m: Pick<Mole, 'corps' | 'm'>) => m.m / molaire(corpsDe(m.corps).f);
export function repondreQuantite(m: Mole, v: number): Mole {
  const n = quantite(m);
  const juste = m.m > 0 && Math.abs(v - n) <= Math.max(0.005, n * 0.02);
  return juste && !m.calculs.some((c) => c.corps === m.corps && c.m === m.m) ? { ...m, calculs: [...m.calculs, { corps: m.corps, m: m.m, n }] } : m;
}
export const reglerGaz = (m: Mole, p: Partial<Pick<Mole, 'gaz' | 'n' | 'T'>>): Mole => {
  const x = { ...m, ...p };
  return { ...x, n: borne(Number(arrondi(x.n, 0.05).toFixed(2)), 0, N_GAZ_MAX), T: borne(x.T, T_GAZ.min, T_GAZ.max), lache: p.gaz && p.gaz !== m.gaz ? false : m.lache };
};
export function prevoir(m: Mole, sens: 'monte' | 'descend'): Mole {
  const juste = sensBallon(gazDe(m.gaz).f) === sens;
  return { ...m, lache: true, previsions: [...m.previsions.filter((p) => p.gaz !== m.gaz), { gaz: m.gaz, sens, juste }] };
}
/** Nombre écrit en puissances de dix : « 3,01 × 10²³ ». */
export function scientifique(x: number, d = 2): string {
  if (!x) return '0';
  let e = Math.floor(Math.log10(x));
  let a = Number((x / 10 ** e).toFixed(d));
  if (a >= 10) [a, e] = [a / 10, e + 1];
  const haut = '⁰¹²³⁴⁵⁶⁷⁸⁹';
  return `${String(a).replace('.', ',')} × 10${String(e).replace(/\d/g, (c) => haut[+c])}`;
}
