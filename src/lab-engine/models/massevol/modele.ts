/**
 * Modèle « masse volumique » (PC 4e, P3). Trois postes :
 * - solides : on pèse, on plonge dans une éprouvette (déplacement d'eau), on calcule ρ = m / V ;
 * - liquides : on tare la balance avec le bécher vide, on verse 50 mL, on calcule ρ ;
 * - colonne : quatre liquides superposés, et cinq objets dont on prévoit la place.
 * Masses volumiques en g/cm³ (valeurs usuelles arrondies, voir validation-log).
 */
export const VERSION_MODELE_MASSEVOL = '1.0.0';
export const RHO_EAU = 1;
export const V_EAU = 50;
export const M_BECHER = 62.4;
export const V_VERSE = 50;

export interface Matiere {
  id: string;
  nom: string;
  rho: number;
}
export const TABLE: Matiere[] = [
  { id: 'liege', nom: 'liège', rho: 0.24 },
  { id: 'verre', nom: 'verre', rho: 2.5 },
  { id: 'aluminium', nom: 'aluminium', rho: 2.7 },
  { id: 'fer', nom: 'fer', rho: 7.87 },
  { id: 'laiton', nom: 'laiton', rho: 8.5 },
  { id: 'cuivre', nom: 'cuivre', rho: 8.96 },
  { id: 'argent', nom: 'argent', rho: 10.5 },
  { id: 'plomb', nom: 'plomb', rho: 11.35 },
  { id: 'or', nom: 'or', rho: 19.3 },
];
export const TABLE_LIQUIDES: Matiere[] = [
  { id: 'alcool', nom: 'alcool', rho: 0.79 },
  { id: 'huile', nom: 'huile d’arachide', rho: 0.92 },
  { id: 'eau', nom: 'eau', rho: 1 },
  { id: 'mer', nom: 'eau de mer', rho: 1.03 },
  { id: 'glycerine', nom: 'glycérine', rho: 1.26 },
  { id: 'sirop', nom: 'sirop de sucre', rho: 1.3 },
];
export interface Solide {
  id: string;
  nom: string;
  /** volume (cm³), entier pour se lire sur l'éprouvette */
  V: number;
  rho: number;
  /** matière de la table, ou null si l'objet n'est fait d'aucune matière pure de la table */
  matiere: string | null;
}
export const SOLIDES: Solide[] = [
  { id: 'cylindre', nom: 'cylindre gris clair', V: 16, rho: 2.7, matiere: 'aluminium' },
  { id: 'ecrou', nom: 'écrou', V: 10, rho: 7.87, matiere: 'fer' },
  { id: 'barreau', nom: 'barreau rouge', V: 5, rho: 8.96, matiere: 'cuivre' },
  { id: 'olive', nom: 'olive de pêche', V: 8, rho: 11.35, matiere: 'plomb' },
  { id: 'bille', nom: 'grosse bille', V: 12, rho: 2.5, matiere: 'verre' },
  { id: 'bouchon', nom: 'bouchon', V: 25, rho: 0.24, matiere: 'liege' },
  { id: 'bracelet', nom: 'bracelet doré', V: 6, rho: 8.5, matiere: 'laiton' },
  { id: 'couronne', nom: 'couronne dorée', V: 12, rho: 15.4, matiere: null },
];
export const solideDe = (id: string) => SOLIDES.find((s) => s.id === id) ?? SOLIDES[0];
export const masseDe = (s: Solide) => Number((s.V * s.rho).toFixed(1));
export const LIQUIDES = ['huile', 'alcool', 'eau', 'mer', 'inconnu'];
/** Le liquide X du défi est de la glycérine. */
export const rhoLiquide = (id: string) => TABLE_LIQUIDES.find((l) => l.id === (id === 'inconnu' ? 'glycerine' : id))!.rho;
export const nomLiquide = (id: string) => (id === 'inconnu' ? 'liquide X' : TABLE_LIQUIDES.find((l) => l.id === id)!.nom);

/** Les quatre liquides de la colonne, du plus dense au moins dense. */
export const COUCHES = ['sirop', 'eau', 'huile', 'alcool'];
export interface Lacher {
  id: string;
  nom: string;
  rho: number;
}
export const LACHERS: Lacher[] = [
  { id: 'vis', nom: 'vis en fer', rho: 7.87 },
  { id: 'raisin', nom: 'grain de raisin', rho: 1.08 },
  { id: 'polyethylene', nom: 'bille en polyéthylène', rho: 0.95 },
  { id: 'bougie', nom: 'morceau de bougie', rho: 0.9 },
  { id: 'liege', nom: 'rondelle de liège', rho: 0.24 },
];
/** Couche sur laquelle l'objet s'arrête : la première, de haut en bas, qui est plus dense que lui. */
export const arret = (rho: number, colonne: string[]) => [...COUCHES].reverse().filter((c) => colonne.includes(c)).find((c) => rhoLiquide(c) > rho) ?? 'fond';
export const rangees = (colonne: string[]) => COUCHES.filter((c) => colonne.includes(c));

export interface Reponse {
  V: number;
  rho: number;
  juste: boolean;
  matiere: string | null;
  matiereJuste: boolean;
}
export interface MasseVol {
  poste: 'solides' | 'liquides' | 'colonne';
  objet: string;
  ou: 'table' | 'balance' | 'eprouvette';
  enfonce: boolean;
  pres: boolean;
  /** objets pesés, objets plongés entièrement */
  peses: string[];
  plonges: string[];
  solides: Record<string, Reponse>;
  liquide: string;
  becher: boolean;
  tare: boolean;
  verse: boolean;
  liquides: Record<string, { rho: number; juste: boolean }>;
  nomX: { v: string; juste: boolean } | null;
  colonne: string[];
  lacher: string;
  /** première prévision de chaque objet, puis lâcher */
  previsions: Record<string, { choix: string; juste: boolean }>;
  laches: string[];
}
export const massevolDepart = (s: Partial<MasseVol> = {}): MasseVol => ({
  poste: 'solides',
  objet: 'cylindre',
  ou: 'table',
  enfonce: false,
  pres: false,
  peses: [],
  plonges: [],
  solides: {},
  liquide: 'huile',
  becher: false,
  tare: false,
  verse: false,
  liquides: {},
  nomX: null,
  colonne: [],
  lacher: 'vis',
  previsions: {},
  laches: [],
  ...s,
});
const avec = (l: string[], x: string) => (l.includes(x) ? l : [...l, x]);

/** Volume lu sur l'éprouvette : un objet qui flotte ne déplace que sa masse d'eau. */
export function niveau(m: MasseVol): number {
  if (m.ou !== 'eprouvette') return V_EAU;
  const s = solideDe(m.objet);
  return V_EAU + (s.rho < RHO_EAU && !m.enfonce ? Math.round(masseDe(s) / RHO_EAU) : s.V);
}
export const prendre = (m: MasseVol, objet: string): MasseVol => ({ ...m, poste: 'solides', objet, ou: 'table', enfonce: false });
export function placerObjet(m: MasseVol, ou: MasseVol['ou']): MasseVol {
  const flotte = solideDe(m.objet).rho < RHO_EAU;
  return { ...m, poste: 'solides', ou, enfonce: false, peses: ou === 'balance' ? avec(m.peses, m.objet) : m.peses, plonges: ou === 'eprouvette' && !flotte ? avec(m.plonges, m.objet) : m.plonges };
}
export const enfoncer = (m: MasseVol): MasseVol => (m.ou === 'eprouvette' ? { ...m, enfonce: true, plonges: avec(m.plonges, m.objet) } : m);
const proche = (v: number, x: number, t = 0.03) => Math.abs(v - x) <= Math.max(x * t, 0.011);
export function repondreSolide(m: MasseVol, V: number, rho: number): MasseVol {
  const s = solideDe(m.objet);
  const juste = V === s.V && proche(rho, s.rho) && m.peses.includes(s.id) && m.plonges.includes(s.id);
  const r = m.solides[s.id];
  return { ...m, solides: { ...m.solides, [s.id]: { V, rho, juste, matiere: r?.matiere ?? null, matiereJuste: r?.matiereJuste ?? false } } };
}
export function nommer(m: MasseVol, matiere: string): MasseVol {
  const s = solideDe(m.objet);
  const r = m.solides[s.id];
  return r ? { ...m, solides: { ...m.solides, [s.id]: { ...r, matiere, matiereJuste: (s.matiere ?? 'aucune') === matiere } } } : m;
}
export const prendreLiquide = (m: MasseVol, liquide: string): MasseVol => ({ ...m, poste: 'liquides', liquide, becher: false, tare: false, verse: false });
export const affichageBalance = (m: MasseVol): number =>
  m.poste === 'liquides' ? Number(((m.becher && !m.tare ? M_BECHER : 0) + (m.verse ? V_VERSE * rhoLiquide(m.liquide) : 0)).toFixed(1)) : m.poste === 'solides' && m.ou === 'balance' ? masseDe(solideDe(m.objet)) : 0;
export const repondreLiquide = (m: MasseVol, rho: number): MasseVol => ({ ...m, liquides: { ...m.liquides, [m.liquide]: { rho, juste: m.verse && proche(rho, rhoLiquide(m.liquide), 0.008) } } });
/** Alcool et eau se mélangent : il faut l'huile entre les deux. */
export const versable = (m: MasseVol, c: string) => !m.colonne.includes(c) && !(c === 'alcool' && m.colonne.includes('eau') && !m.colonne.includes('huile')) && !(c === 'eau' && m.colonne.includes('alcool') && !m.colonne.includes('huile'));
export const verserCouche = (m: MasseVol, c: string): MasseVol => (versable(m, c) ? { ...m, poste: 'colonne', colonne: [...m.colonne, c], laches: [] } : { ...m, poste: 'colonne' });
export function prevoir(m: MasseVol, choix: string): MasseVol {
  if (m.previsions[m.lacher]) return m;
  const l = LACHERS.find((x) => x.id === m.lacher)!;
  return { ...m, previsions: { ...m.previsions, [m.lacher]: { choix, juste: arret(l.rho, m.colonne) === choix } } };
}
export const lacher = (m: MasseVol): MasseVol => ({ ...m, laches: avec(m.laches, m.lacher) });
