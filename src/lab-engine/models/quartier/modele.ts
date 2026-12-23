/**
 * Modèle « quartier et santé » (SVT 6e, L9 paludisme, L10 ascaridiase, L11 choléra).
 * Un quartier fictif de 60 habitants (12 maisons de 5) ; l'élève installe des mesures de prévention
 * lieu par lieu (maison, gîte, poste de santé), fait passer le temps et compte les malades. Simulation individu par individu, tirée au hasard de façon
 * reproductible.
 * Les règles suivent le cours (vecteur et eaux stagnantes ; œufs qui mûrissent dans le sol ; eau
 * souillée par les selles) ; TOUS les nombres (probabilités, durées, effets des mesures) sont des
 * hypothèses illustratives choisies pour montrer des tendances, pas des données épidémiologiques.
 */
import { alea } from '../choix/modele';
import { atelierDepart, type Atelier } from './atelier';
import { chaineDepart, type Chaine } from './chaine';

export const VERSION_MODELE_QUARTIER = '2.0.0';
export const HABITANTS = 60;
export const MAISONS_QUARTIER = 12;
export const maisonDe = (i: number) => Math.floor(i / (HABITANTS / MAISONS_QUARTIER));
/** Gîtes d'eau stagnante : huit récipients et flaques que l'on peut vider, deux mares qui restent. */
export const GITES_QUARTIER = 10;
export type Maladie = 'paludisme' | 'ascaridiase' | 'cholera';

export interface Mesure {
  id: string;
  nom: string;
  court: string;
  /** Nombre de lieux à équiper. */
  lieux: number;
  /** Nom d'un lieu (au pluriel). */
  unite: string;
}
export const MESURES: Record<Maladie, Mesure[]> = {
  paludisme: [
    { id: 'moustiquaires', nom: 'Moustiquaires imprégnées chaque nuit', court: 'moustiquaires', lieux: 12, unite: 'maisons' },
    { id: 'eaux', nom: 'Supprimer les eaux stagnantes', court: 'eaux stagnantes supprimées', lieux: 8, unite: 'gîtes' },
    { id: 'soins', nom: 'Consulter et se soigner vite', court: 'soins rapides', lieux: 1, unite: 'poste de santé' },
  ],
  ascaridiase: [
    { id: 'latrines', nom: 'Utiliser des latrines', court: 'latrines', lieux: 12, unite: 'maisons' },
    { id: 'mains', nom: 'Se laver les mains au savon', court: 'mains lavées', lieux: 12, unite: 'maisons' },
    { id: 'legumes', nom: 'Laver fruits et légumes à l’eau potable', court: 'légumes lavés', lieux: 12, unite: 'maisons' },
    { id: 'deparasitage', nom: 'Déparasitage de tous au jour 28', court: 'déparasitage', lieux: 1, unite: 'poste de santé' },
  ],
  cholera: [
    { id: 'eau', nom: 'Boire de l’eau traitée (bouillie ou javellisée)', court: 'eau traitée', lieux: 12, unite: 'maisons' },
    { id: 'mains', nom: 'Se laver les mains au savon', court: 'mains lavées', lieux: 12, unite: 'maisons' },
    { id: 'latrines', nom: 'Utiliser des latrines', court: 'latrines', lieux: 12, unite: 'maisons' },
  ],
};
export const DUREE: Record<Maladie, number> = { paludisme: 56, ascaridiase: 84, cholera: 28 };
export const PAS: Record<Maladie, number> = { paludisme: 7, ascaridiase: 7, cholera: 2 };
export const NOM_MALADIE: Record<Maladie, string> = { paludisme: 'paludisme', ascaridiase: 'ascaridiase', cholera: 'choléra' };
export const NOM_MALADES: Record<Maladie, string> = { paludisme: 'malades (fièvre)', ascaridiase: 'porteurs de vers', cholera: 'malades (diarrhée)' };

export interface Quartier {
  maladie: Maladie;
  /** Pour chaque mesure, les lieux équipés (rangs). */
  poses: Record<string, number[]>;
  jour: number;
  graine: number;
  chaine: Chaine;
  atelier: Atelier;
}

export const quartierDepart = (maladie: Maladie): Quartier => ({ maladie, poses: Object.fromEntries(MESURES[maladie].map((m) => [m.id, []])), jour: 0, graine: 1, chaine: chaineDepart(maladie), atelier: atelierDepart(maladie) });
/** Part des lieux équipés (0 à 1) ; mesure complète partout. */
export const part = (q: Pick<Quartier, 'maladie' | 'poses'>, id: string) => (q.poses[id]?.length ?? 0) / (MESURES[q.maladie].find((m) => m.id === id)?.lieux ?? 1);
export const complete = (q: Pick<Quartier, 'maladie' | 'poses'>, id: string) => part(q, id) >= 1;

export type EtatPersonne = 'sain' | 'malade' | 'gueri';
export interface Jour {
  jour: number;
  sains: number;
  malades: number;
  gueris: number;
  /** Cas apparus depuis le début. */
  cas: number;
  /** Paludisme : gîtes ; ascaridiase : œufs mûrs dans le sol ; choléra : souillure de l'eau. */
  milieu: number;
}

/** Facteur de risque d'une maison selon ce qui y est installé (1 : aucune protection). */
export function protection(q: Pick<Quartier, 'maladie' | 'poses'>, maison: number) {
  const ici = (id: string) => q.poses[id]?.includes(maison) ?? false;
  if (q.maladie === 'paludisme') return ici('moustiquaires') ? 0.3 : 1;
  if (q.maladie === 'ascaridiase') return (ici('mains') ? 0.3 : 1) * (ici('legumes') ? 0.5 : 1);
  return (ici('eau') ? 0.05 : 1) * (ici('mains') ? 0.6 : 1);
}

/** Simulation du jour 0 au jour `fin` ; renvoie l'état de chaque habitant et l'historique. */
export function simuler(q: Quartier, fin = q.jour): { personnes: EtatPersonne[]; historique: Jour[] } {
  const r = alea(q.graine * 9_973 + ['paludisme', 'ascaridiase', 'cholera'].indexOf(q.maladie) * 31);
  const ici = (id: string, lieu: number) => q.poses[id]?.includes(lieu) ?? false;
  const soins = ici('soins', 0);
  const N = HABITANTS;
  // jour d'infection (-1 : jamais), jour de guérison
  const infecte = new Array<number>(N).fill(-1);
  const gueri = new Array<number>(N).fill(-1);
  const incub = q.maladie === 'paludisme' ? 10 : q.maladie === 'cholera' ? 2 : 0;
  const duree = q.maladie === 'paludisme' ? (soins ? 3 : 14) : q.maladie === 'cholera' ? 5 : 10_000;
  const depart = q.maladie === 'ascaridiase' ? 10 : q.maladie === 'paludisme' ? 4 : 2;
  for (let i = 0; i < depart; i++) infecte[i] = -incub;
  const etat = (i: number, t: number): EtatPersonne => (infecte[i] < 0 && infecte[i] !== -incub ? 'sain' : gueri[i] >= 0 && t >= gueri[i] ? 'gueri' : infecte[i] !== -1 && t >= infecte[i] + incub ? 'malade' : 'sain');
  const historique: Jour[] = [];
  const depots: number[] = [];
  let eau = 0;
  let cas = depart;
  const gites = q.maladie === 'paludisme' ? GITES_QUARTIER - q.poses.eaux.length : 0;
  for (let t = 0; t <= fin; t++) {
    let malades = 0;
    // Rejets : une personne malade dont la maison a des latrines souille beaucoup moins le milieu.
    let rejets = 0;
    for (let i = 0; i < N; i++)
      if (etat(i, t) === 'malade') {
        malades++;
        rejets += ici('latrines', maisonDe(i)) ? (q.maladie === 'cholera' ? 0.35 : 0.1) : 1;
      }
    let milieu = 0;
    let lambda = 0;
    if (q.maladie === 'paludisme') {
      milieu = gites;
      lambda = 0.2 * (gites / 10) * (malades / N);
    } else if (q.maladie === 'ascaridiase') {
      depots.push(rejets);
      let L = 0;
      for (let k = 0; k <= t - 21; k++) L += depots[k] * Math.pow(0.98, t - k);
      milieu = Math.round(L);
      lambda = 0.0003 * L;
      if (ici('deparasitage', 0) && t === 28) for (let i = 0; i < N; i++) if (etat(i, t) === 'malade') gueri[i] = t;
    } else {
      eau = eau * 0.6 + rejets;
      milieu = Math.round(eau * 10) / 10;
      lambda = 0.004 * eau;
    }
    for (let i = 0; i < N; i++) {
      const tirage = r();
      const p = 1 - Math.exp(-lambda * protection(q, maisonDe(i)));
      const e = etat(i, t);
      const libre = e === 'sain' && (infecte[i] === -1 || (gueri[i] >= 0 && t >= gueri[i]));
      if (e === 'gueri' && q.maladie === 'ascaridiase' && tirage < p) {
        infecte[i] = t;
        gueri[i] = -1;
        cas++;
      } else if (libre && infecte[i] === -1 && tirage < p) {
        infecte[i] = t;
        cas++;
      }
      if (infecte[i] !== -1 && gueri[i] < 0 && q.maladie !== 'ascaridiase' && t >= infecte[i] + incub + duree) gueri[i] = t;
    }
    const etats = Array.from({ length: N }, (_, i) => etat(i, t));
    historique.push({ jour: t, sains: etats.filter((x) => x === 'sain').length, malades: etats.filter((x) => x === 'malade').length, gueris: etats.filter((x) => x === 'gueri').length, cas, milieu });
  }
  return { personnes: Array.from({ length: N }, (_, i) => etat(i, fin)), historique };
}

/** Équipe tous les lieux d'une mesure, ou les retire tous si elle est déjà complète. */
export const basculer = (q: Quartier, id: string): Quartier => {
  const m = MESURES[q.maladie].find((x) => x.id === id);
  if (q.jour > 0 || !m) return q;
  return { ...q, poses: { ...q.poses, [id]: complete(q, id) ? [] : Array.from({ length: m.lieux }, (_, i) => i) } };
};
/** Équipe ou retire un seul lieu (une maison, un gîte, le poste de santé). */
export const poser = (q: Quartier, id: string, lieu: number): Quartier => {
  const m = MESURES[q.maladie].find((x) => x.id === id);
  if (q.jour > 0 || !m || lieu < 0 || lieu >= m.lieux) return q;
  const l = q.poses[id];
  return { ...q, poses: { ...q.poses, [id]: l.includes(lieu) ? l.filter((x) => x !== lieu) : [...l, lieu].sort((a, b) => a - b) } };
};
export const avancer = (q: Quartier, n: number): Quartier => ({ ...q, jour: Math.min(DUREE[q.maladie], q.jour + n) });
export const recommencer = (q: Quartier): Quartier => ({ ...q, jour: 0, graine: q.graine + 1 });
export const texteMesures = (q: Pick<Quartier, 'maladie' | 'poses'>) => {
  const l = MESURES[q.maladie].filter((x) => q.poses[x.id]?.length).map((x) => (complete(q, x.id) ? x.nom.toLowerCase() : `${x.court} (${q.poses[x.id].length} ${x.unite} sur ${x.lieux})`));
  return l.length ? l.join(' + ') : 'aucune mesure';
};
