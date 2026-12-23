/**
 * Postes d'observation rapprochée (SVT 6e, L9 à L11), un par maladie :
 * - paludisme : un seau d'eau oublié où se succèdent œufs, larves, nymphes et moustiques adultes ;
 * - ascaridiase : un œuf d'ascaris dans le sol, qui mûrit s'il fait chaud et humide ;
 * - choléra : un échantillon d'eau que l'on filtre, javellise ou fait bouillir, puis que l'on regarde.
 * Ordres et durées du cours ; les effectifs et les pourcentages sont illustratifs.
 */
import type { Maladie } from './modele';

// ——— Gîte à moustiques ————————————————————————————————————————————————————————————————————————
export const JOURS_GITE = 14;
export const OEUFS_GITE = 24;
export type EtatEau = 'libre' | 'couverte' | 'videe';
export interface Gite {
  type: 'gite';
  jour: number;
  eau: EtatEau;
  /** Jour où le seau a été couvert ou vidé. */
  depuis: number;
  essai: number;
  /** Parties de l'anophèle déjà nommées. */
  parties: string[];
  /** Ce que l'élève a vu jusqu'au bout : seau laissé ouvert ('libre'), seau couvert ou vidé à temps ('agi'). */
  acquis: ('libre' | 'agi')[];
}
export type StadeMoustique = 'oeuf' | 'larve' | 'nymphe' | 'adulte';
export const STADES_MOUSTIQUE: { id: StadeMoustique; nom: string; debut: number; texte: string }[] = [
  { id: 'oeuf', nom: 'œufs', debut: 0, texte: 'La femelle pond ses œufs un par un à la surface de l’eau ; de petits flotteurs les empêchent de couler.' },
  { id: 'larve', nom: 'larves', debut: 2, texte: 'Les larves vivent dans l’eau, couchées sous la surface où elles respirent. Elles mangent, grandissent et changent plusieurs fois de peau.' },
  { id: 'nymphe', nom: 'nymphes', debut: 8, texte: 'En forme de virgule, la nymphe ne mange plus. Le futur moustique se forme sous sa peau.' },
  { id: 'adulte', nom: 'adultes', debut: 10, texte: 'La peau de la nymphe s’ouvre à la surface, l’adulte en sort, sèche ses ailes et s’envole.' },
];
export const stadeMoustique = (jour: number) => [...STADES_MOUSTIQUE].reverse().find((s) => jour >= s.debut)!;
/** Combien d'individus à chaque stade (les adultes comptés sont ceux qui se sont envolés). */
export function peuplement(g: Gite) {
  const j = g.eau === 'videe' ? Math.min(g.jour, g.depuis) : g.jour;
  const s = stadeMoustique(j).id;
  // Pertes naturelles : une partie seulement des œufs donne des adultes.
  const vivants = Math.round(OEUFS_GITE * (1 - 0.5 * Math.min(1, j / 10)));
  const vide = { oeuf: 0, larve: 0, nymphe: 0, adulte: 0, prisonniers: 0 };
  if (g.eau === 'couverte' && g.depuis === 0) return vide;
  if (g.eau === 'videe') return { ...vide, adulte: g.depuis >= 10 ? vivants : 0 };
  if (s !== 'adulte') return { ...vide, [s]: vivants };
  // Seau couvert avant l'envol : les adultes ne peuvent pas sortir.
  return g.eau === 'couverte' && g.depuis < 10 ? { ...vide, prisonniers: vivants } : { ...vide, adulte: vivants };
}

// ——— Œuf d'ascaris dans le sol ——————————————————————————————————————————————————————————————————
export const JOURS_SOL = 42;
export interface Sol {
  type: 'sol';
  jour: number;
  humide: boolean;
  chaud: boolean;
  ombre: boolean;
  essai: number;
  /** Organes déjà nommés sur la maquette du corps. */
  parties: string[];
  /** Œuf vu jusqu'à maturité ('mur') ; œuf resté bloqué au moins trois semaines ('bloque'). */
  acquis: ('mur' | 'bloque')[];
}
/** Durée de maturation (jours) selon le sol ; Infinity : l'œuf ne mûrit pas. Trois semaines dans un sol chaud, humide et à l'ombre. */
export const dureeMaturation = (s: Pick<Sol, 'humide' | 'chaud' | 'ombre'>) => (!s.humide || !s.ombre ? Infinity : s.chaud ? 21 : 42);
export const maturation = (s: Sol) => Math.min(1, s.jour / dureeMaturation(s));
export const stadeOeuf = (m: number) => (m <= 0 ? 'œuf qui vient d’être déposé' : m < 0.35 ? 'une seule cellule' : m < 0.7 ? 'l’œuf se divise en plusieurs cellules' : m < 1 ? 'une larve se forme' : 'larve prête : œuf infestant');

// ——— Échantillon d'eau ————————————————————————————————————————————————————————————————————————
export const SOURCES_EAU = {
  marigot: { nom: 'marigot', court: 'marigot', trouble: 0.85, vibrions: 60 },
  puits: { nom: 'puits ouvert, souillé', court: 'puits', trouble: 0.2, vibrions: 40 },
  robinet: { nom: 'robinet (eau potable)', court: 'robinet', trouble: 0, vibrions: 0 },
} as const;
export type SourceEau = keyof typeof SOURCES_EAU;
export const TRAITEMENTS = {
  filtre: { nom: 'Filtrer (tissu, sable, gravier)', geste: 'Filtrer', court: 'filtrée' },
  javel: { nom: 'Javelliser et attendre 30 minutes', geste: 'Javelliser', court: 'javellisée' },
  ebullition: { nom: 'Faire bouillir', geste: 'Faire bouillir', court: 'bouillie' },
} as const;
export type Traitement = keyof typeof TRAITEMENTS;
export interface Eau {
  type: 'eau';
  source: SourceEau;
  traitements: Traitement[];
  /** Échantillons déjà examinés : source, traitements, résultat. */
  essais: EssaiEau[];
  /** L'échantillon tel qu'il est maintenant a été regardé au microscope. */
  vu: boolean;
}
export interface EssaiEau {
  source: SourceEau;
  traitements: Traitement[];
  trouble: number;
  vibrions: number;
  /** Avis de l'élève avant de regarder : potable, non potable, ou aucun avis. */
  avis: boolean | null;
}
/**
 * Qualité de l'eau après les traitements, dans l'ordre choisi. Le filtre rend l'eau claire mais
 * laisse passer beaucoup de microbes ; la javel agit mal dans une eau trouble ; l'ébullition tue
 * les vibrions sans rendre l'eau claire. Vibrions vivants dans le champ du microscope.
 */
export function qualiteEau(e: Pick<Eau, 'source' | 'traitements'>) {
  let { trouble, vibrions }: { trouble: number; vibrions: number } = SOURCES_EAU[e.source];
  for (const t of e.traitements) {
    if (t === 'filtre') {
      trouble *= 0.12;
      vibrions *= 0.6;
    } else if (t === 'javel') vibrions *= trouble > 0.4 ? 0.3 : 0;
    else vibrions = 0;
  }
  const v = Math.round(vibrions);
  const t = Math.round(trouble * 100) / 100;
  return { trouble: t, vibrions: v, sure: v === 0, claire: t <= 0.2 };
}

export type Atelier = Gite | Sol | Eau;
export const atelierDepart = (m: Maladie): Atelier =>
  m === 'paludisme' ? { type: 'gite', jour: 0, eau: 'libre', depuis: 0, essai: 1, parties: [], acquis: [] } : m === 'ascaridiase' ? { type: 'sol', jour: 0, humide: true, chaud: true, ombre: true, essai: 1, parties: [], acquis: [] } : { type: 'eau', source: 'puits', traitements: [], essais: [], vu: false };

// ——— Gestes ——————————————————————————————————————————————————————————————————————————————————————
const ENVOL = STADES_MOUSTIQUE[3].debut;
export const avancerGite = (g: Gite, n: number): Gite => {
  const jour = Math.min(JOURS_GITE, g.jour + n);
  const a = jour < ENVOL ? null : g.eau === 'libre' ? 'libre' : g.depuis < ENVOL ? 'agi' : null;
  return { ...g, jour, acquis: a && !g.acquis.includes(a) ? [...g.acquis, a] : g.acquis };
};
/** Couvrir ou vider le seau : on ne revient en arrière qu'en recommençant. */
export const agirGite = (g: Gite, eau: Exclude<EtatEau, 'libre'>): Gite => (g.eau === 'videe' || g.eau === eau ? g : { ...g, eau, depuis: g.jour });
export const recommencerGite = (g: Gite): Gite => ({ ...g, jour: 0, eau: 'libre', depuis: 0, essai: g.essai + 1 });
export const nommerPartie = <T extends Gite | Sol>(g: T, id: string): T => (g.parties.includes(id) ? g : { ...g, parties: [...g.parties, id] });

export const avancerSol = (s: Sol, n: number): Sol => {
  const t: Sol = { ...s, jour: Math.min(JOURS_SOL, s.jour + n) };
  const a = maturation(t) >= 1 ? 'mur' : t.jour >= 21 && dureeMaturation(t) === Infinity ? 'bloque' : null;
  return a && !t.acquis.includes(a) ? { ...t, acquis: [...t.acquis, a] } : t;
};
/** Les conditions du sol se choisissent au départ. */
export const reglerSol = (s: Sol, x: Partial<Pick<Sol, 'humide' | 'chaud' | 'ombre'>>): Sol => (s.jour > 0 ? s : { ...s, ...x });
export const recommencerSol = (s: Sol): Sol => ({ ...s, jour: 0, essai: s.essai + 1 });

export const choisirSource = (e: Eau, source: SourceEau): Eau => ({ ...e, source, traitements: [], vu: false });
/** Un même traitement ne s'applique qu'une fois à un échantillon. */
export const traiterEau = (e: Eau, t: Traitement): Eau => (e.traitements.includes(t) ? e : { ...e, traitements: [...e.traitements, t], vu: false });
/** Regarde l'échantillon au microscope et note le résultat (une seule fois par état). */
export function examinerEau(e: Eau, avis: boolean | null = null): Eau {
  if (e.vu) return e;
  const { trouble, vibrions } = qualiteEau(e);
  return { ...e, vu: true, essais: [...e.essais, { source: e.source, traitements: e.traitements, trouble, vibrions, avis }] };
}
/** Eau claire et sans vibrion vivant. */
export const potable = (x: Pick<EssaiEau, 'trouble' | 'vibrions'>) => x.vibrions === 0 && x.trouble <= 0.2;
export const nomEau = (e: Pick<Eau, 'source' | 'traitements'>) => [`eau du ${SOURCES_EAU[e.source].court}`, ...e.traitements.map((t) => TRAITEMENTS[t].court)].join(', ');
