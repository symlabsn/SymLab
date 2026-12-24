/**
 * Transmission des caractères héréditaires (SVT 4e, L9) : caractères, arbre généalogique du goût du
 * PTC, transfert de noyau, caryotypes, loterie des naissances. Fonctions pures, sans affichage.
 */
export const VERSION_MODELE_HEREDITE = '1.0.0';

// ——— Caractères
export type Bac = 'espece' | 'famille' | 'vie';
export const BACS: Record<Bac, string> = { espece: 'commun à tous les humains', famille: 'héréditaire, varie d’une personne à l’autre', vie: 'dû aux conditions de vie' };
export const CARACTERES: { id: string; court: string; bac: Bac; note: string }[] = [
  { id: 'debout', court: 'marcher debout', bac: 'espece', note: 'tous les humains marchent sur deux jambes' },
  { id: 'cicatrice', court: 'cicatrice', bac: 'vie', note: 'elle vient d’une blessure et ne se transmet pas' },
  { id: 'nez', court: 'forme du nez', bac: 'famille', note: 'elle se retrouve souvent dans une même famille' },
  { id: 'pouce', court: 'pouce opposable', bac: 'espece', note: 'tous les humains peuvent pincer avec le pouce' },
  { id: 'sang', court: 'groupe sanguin', bac: 'famille', note: 'il dépend des parents et ne change jamais' },
  { id: 'muscles', court: 'gros muscles', bac: 'vie', note: 'ils viennent de l’entraînement' },
  { id: 'doigts', court: 'cinq doigts par main', bac: 'espece', note: 'c’est un caractère de l’espèce humaine' },
  { id: 'langue', court: 'langue parlée', bac: 'vie', note: 'on l’apprend, on ne naît pas avec' },
  { id: 'peau', court: 'couleur de la peau', bac: 'famille', note: 'elle vient des parents ; le soleil la modifie un peu' },
];

// ——— Famille : goût du PTC. Deux versions par personne ; une seule version S suffit pour sentir.
export interface Personne { id: string; nom: string; sexe: 'f' | 'h'; gen: 1 | 2 | 3; versions: 'SS' | 'Ss' | 'ss'; pere?: string; mere?: string; x: number }
export const FAMILLE: Personne[] = [
  { id: 'ibra', nom: 'Ibra', sexe: 'h', gen: 1, versions: 'ss', x: -0.5 },
  { id: 'coumba', nom: 'Coumba', sexe: 'f', gen: 1, versions: 'Ss', x: 0.5 },
  { id: 'malick', nom: 'Malick', sexe: 'h', gen: 2, versions: 'ss', x: -3 },
  { id: 'aminata', nom: 'Aminata', sexe: 'f', gen: 2, versions: 'ss', pere: 'ibra', mere: 'coumba', x: -2 },
  { id: 'sokhna', nom: 'Sokhna', sexe: 'f', gen: 2, versions: 'Ss', pere: 'ibra', mere: 'coumba', x: 0 },
  { id: 'ousmane', nom: 'Ousmane', sexe: 'h', gen: 2, versions: 'Ss', pere: 'ibra', mere: 'coumba', x: 2 },
  { id: 'ndeye', nom: 'Ndèye', sexe: 'f', gen: 2, versions: 'Ss', x: 3 },
  { id: 'fatim', nom: 'Fatim', sexe: 'f', gen: 3, versions: 'ss', pere: 'malick', mere: 'aminata', x: -3 },
  { id: 'cheikh', nom: 'Cheikh', sexe: 'h', gen: 3, versions: 'ss', pere: 'malick', mere: 'aminata', x: -2 },
  { id: 'baye', nom: 'Baye', sexe: 'h', gen: 3, versions: 'Ss', pere: 'ousmane', mere: 'ndeye', x: 1.5 },
  { id: 'astou', nom: 'Astou', sexe: 'f', gen: 3, versions: 'ss', pere: 'ousmane', mere: 'ndeye', x: 2.5 },
  { id: 'pape', nom: 'Pape', sexe: 'h', gen: 3, versions: 'SS', pere: 'ousmane', mere: 'ndeye', x: 3.5 },
];
export const personne = (id: string) => FAMILLE.find((p) => p.id === id) as Personne;
export const sensible = (v: string) => v.includes('S');
/** Enfant qui ne sent rien alors que ses deux parents sentent : la version cachée a été transmise. */
export const enfantSurprise = () => FAMILLE.find((p) => p.pere && p.mere && !sensible(p.versions) && sensible(personne(p.pere).versions) && sensible(personne(p.mere).versions)) as Personne;

// ——— Transfert de noyau
export type Robe = 'blanche' | 'grise';
export const ROBES: Record<Robe, string> = { blanche: 'blanc', grise: 'gris' };
export const ETAPES_NOYAU = ['Enlever le noyau de la cellule-œuf', 'Prélever le noyau de l’autre cellule-œuf', 'Injecter ce noyau', 'Placer dans l’utérus et attendre'];
/** La robe du petit suit le noyau reçu, pas le cytoplasme. */
export const robeDuPetit = (noyau: Robe): Robe => noyau;

// ——— Caryotypes
/** Longueurs des chromosomes humains (millions de paires de bases, arrondies) et place du centromère. */
export const CHROMOSOMES: Record<string, [number, number]> = { 1: [249, 0.5], 2: [242, 0.39], 3: [198, 0.46], 4: [190, 0.26], 5: [182, 0.27], 6: [171, 0.36], 7: [159, 0.38], 8: [145, 0.31], 9: [138, 0.35], 10: [134, 0.3], 11: [135, 0.4], 12: [133, 0.27], 13: [114, 0.16], 14: [107, 0.16], 15: [102, 0.19], 16: [90, 0.41], 17: [83, 0.29], 18: [80, 0.21], 19: [59, 0.45], 20: [64, 0.44], 21: [47, 0.25], 22: [51, 0.29], X: [156, 0.39], Y: [57, 0.22] };
export type Dossier = 'a' | 'b' | 'c';
export type Verdict = 'femme' | 'homme' | 'plus';
export const VERDICTS: Record<Verdict, string> = { femme: 'femme, 46 chromosomes', homme: 'homme, 46 chromosomes', plus: 'un chromosome en plus' };
export const DOSSIERS: Record<Dossier, { nom: string; sexe: string; tri: string | null; reponse: Verdict }> = {
  a: { nom: 'Dossier A', sexe: 'XY', tri: null, reponse: 'homme' },
  b: { nom: 'Dossier B', sexe: 'XX', tri: null, reponse: 'femme' },
  c: { nom: 'Dossier C', sexe: 'XX', tri: '21', reponse: 'plus' },
};
/** Liste des chromosomes d'un dossier, dans l'ordre du classement. */
export function chromosomes(d: Dossier): string[] {
  const { sexe, tri } = DOSSIERS[d];
  return [...Array.from({ length: 22 }, (_, i) => `${i + 1}`).flatMap((n) => (n === tri ? [n, n, n] : [n, n])), ...sexe];
}
/** Chromosomes sortis du classement : l'élève les remet à leur place. */
export const A_RANGER = ['13', '1', '19', '4', '16'];

// ——— Loterie des naissances : deux parents qui sentent le PTC et portent la version cachée.
/** Tirage fixé d'avance (même suite à chaque séance), entre 0 et 1. */
export function hasard(n: number): number { let a = (n * 0x6d2b79f5 + 0x5bd1e995) | 0; a = Math.imul(a ^ (a >>> 15), a | 1); a ^= a + Math.imul(a ^ (a >>> 7), a | 61); return ((a ^ (a >>> 14)) >>> 0) / 4294967296; }
/** Début de la suite tirée : 10 naissances s'écartent de la moitié, 200 s'en approchent. */
const DEBUT = 12621;
export interface Enfant { sexe: 'f' | 'h'; mere: 'S' | 's'; pere: 'S' | 's' }
export const enfant = (i: number): Enfant => ({ sexe: hasard(3 * (i + DEBUT) + 1) < 0.5 ? 'f' : 'h', mere: hasard(3 * (i + DEBUT) + 2) < 0.5 ? 'S' : 's', pere: hasard(3 * (i + DEBUT) + 3) < 0.5 ? 'S' : 's' });
export const NAISSANCES_MAX = 200;
export function compter(n: number) {
  let [filles, sans] = [0, 0];
  for (let i = 0; i < n; i++) { const e = enfant(i); if (e.sexe === 'f') filles += 1; if (e.mere === 's' && e.pere === 's') sans += 1; }
  return { filles, garcons: n - filles, sans, avec: n - sans };
}

// ——— État de l'atelier
export type Poste = 'caracteres' | 'famille' | 'noyau' | 'caryotype' | 'loterie';
export interface Heredite {
  poste: Poste;
  carte: number;
  classement: Partial<Record<string, Bac>>;
  testes: string[];
  choisie: string | null;
  surprise: boolean;
  noyau: Robe;
  etape: number;
  avance: number;
  prevision: Robe | null;
  petits: Robe[];
  dossier: Dossier;
  ranges: string[];
  pris: string | null;
  verdicts: Partial<Record<Dossier, Verdict>>;
  naissances: number;
  marche: boolean;
}
export const herediteDepart = (p: Partial<Heredite> = {}): Heredite => ({
  poste: 'caracteres', carte: 0, classement: {}, testes: [], choisie: null, surprise: false, noyau: 'blanche', etape: 0, avance: 0, prevision: null,
  petits: [], dossier: 'a', ranges: [], pris: null, verdicts: {}, naissances: 0, marche: false, ...p,
});
export const bienClasses = (m: Heredite) => CARACTERES.filter((c) => m.classement[c.id] === c.bac).length;
export const verdictsJustes = (m: Heredite) => (Object.keys(DOSSIERS) as Dossier[]).filter((d) => m.verdicts[d] === DOSSIERS[d].reponse).length;
/** `avance` rejoint `etape` (transfert) ; les naissances s'ajoutent une à une (loterie). */
export function passer(m: Heredite, dt: number): Heredite {
  if (m.poste === 'noyau') { const a = Math.min(m.etape, m.avance + dt * 0.55); return { ...m, avance: a, marche: a < m.etape }; }
  if (m.poste === 'loterie') { const n = Math.min(NAISSANCES_MAX, m.naissances + Math.max(1, Math.round(dt * 14))); return { ...m, naissances: n, marche: n < NAISSANCES_MAX }; }
  return { ...m, marche: false };
}
