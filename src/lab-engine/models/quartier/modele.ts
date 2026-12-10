/**
 * Modèle « quartier et santé » (SVT 6e, L9 paludisme, L10 ascaridiase, L11 choléra).
 * Un quartier fictif de 60 habitants ; l'élève choisit des mesures de prévention, fait passer le
 * temps et compte les malades. Simulation individu par individu, tirée au hasard de façon
 * reproductible.
 * Les règles suivent le cours (vecteur et eaux stagnantes ; œufs qui mûrissent dans le sol ; eau
 * souillée par les selles) ; TOUS les nombres (probabilités, durées, effets des mesures) sont des
 * hypothèses illustratives choisies pour montrer des tendances, pas des données épidémiologiques.
 */
import { alea } from '../choix/modele';

export const VERSION_MODELE_QUARTIER = '1.0.0';
export const HABITANTS = 60;
export type Maladie = 'paludisme' | 'ascaridiase' | 'cholera';

export const MESURES: Record<Maladie, { id: string; nom: string }[]> = {
  paludisme: [
    { id: 'moustiquaires', nom: 'Moustiquaires imprégnées chaque nuit' },
    { id: 'eaux', nom: 'Supprimer les eaux stagnantes' },
    { id: 'soins', nom: 'Consulter et se soigner vite' },
  ],
  ascaridiase: [
    { id: 'latrines', nom: 'Utiliser des latrines' },
    { id: 'mains', nom: 'Se laver les mains au savon' },
    { id: 'legumes', nom: 'Laver fruits et légumes à l’eau potable' },
    { id: 'deparasitage', nom: 'Déparasitage de tous au jour 28' },
  ],
  cholera: [
    { id: 'eau', nom: 'Boire de l’eau traitée (bouillie ou javellisée)' },
    { id: 'mains', nom: 'Se laver les mains au savon' },
    { id: 'latrines', nom: 'Utiliser des latrines' },
  ],
};
export const DUREE: Record<Maladie, number> = { paludisme: 56, ascaridiase: 84, cholera: 28 };
export const PAS: Record<Maladie, number> = { paludisme: 7, ascaridiase: 7, cholera: 2 };
export const NOM_MALADIE: Record<Maladie, string> = { paludisme: 'paludisme', ascaridiase: 'ascaridiase', cholera: 'choléra' };
export const NOM_MALADES: Record<Maladie, string> = { paludisme: 'malades (fièvre)', ascaridiase: 'porteurs de vers', cholera: 'malades (diarrhée)' };

export interface Quartier {
  maladie: Maladie;
  mesures: Record<string, boolean>;
  jour: number;
  graine: number;
}

export const quartierDepart = (maladie: Maladie): Quartier => ({ maladie, mesures: Object.fromEntries(MESURES[maladie].map((m) => [m.id, false])), jour: 0, graine: 1 });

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

/** Simulation du jour 0 au jour `fin` ; renvoie l'état de chaque habitant et l'historique. */
export function simuler(q: Quartier, fin = q.jour): { personnes: EtatPersonne[]; historique: Jour[] } {
  const r = alea(q.graine * 9_973 + ['paludisme', 'ascaridiase', 'cholera'].indexOf(q.maladie) * 31);
  const m = q.mesures;
  const N = HABITANTS;
  // jour d'infection (-1 : jamais), jour de guérison
  const infecte = new Array<number>(N).fill(-1);
  const gueri = new Array<number>(N).fill(-1);
  const incub = q.maladie === 'paludisme' ? 10 : q.maladie === 'cholera' ? 2 : 0;
  const duree = q.maladie === 'paludisme' ? (m.soins ? 3 : 14) : q.maladie === 'cholera' ? 5 : 10_000;
  const depart = q.maladie === 'ascaridiase' ? 10 : q.maladie === 'paludisme' ? 4 : 2;
  for (let i = 0; i < depart; i++) infecte[i] = -incub;
  const etat = (i: number, t: number): EtatPersonne => (infecte[i] < 0 && infecte[i] !== -incub ? 'sain' : gueri[i] >= 0 && t >= gueri[i] ? 'gueri' : infecte[i] !== -1 && t >= infecte[i] + incub ? 'malade' : 'sain');
  const historique: Jour[] = [];
  const depots: number[] = [];
  let eau = 0;
  let cas = depart;
  const gites = q.maladie === 'paludisme' ? (m.eaux ? 2 : 10) : 0;
  for (let t = 0; t <= fin; t++) {
    const malades = Array.from({ length: N }, (_, i) => etat(i, t) === 'malade').filter(Boolean).length;
    let milieu = 0;
    let lambda = 0;
    if (q.maladie === 'paludisme') {
      milieu = gites;
      lambda = 0.2 * (gites / 10) * (malades / N) * (m.moustiquaires ? 0.3 : 1);
    } else if (q.maladie === 'ascaridiase') {
      depots.push(malades * (m.latrines ? 0.1 : 1));
      let L = 0;
      for (let k = 0; k <= t - 21; k++) L += depots[k] * Math.pow(0.98, t - k);
      milieu = Math.round(L);
      lambda = 0.0003 * L * (m.mains ? 0.3 : 1) * (m.legumes ? 0.5 : 1);
      if (m.deparasitage && t === 28) for (let i = 0; i < N; i++) if (etat(i, t) === 'malade') gueri[i] = t;
    } else {
      eau = eau * 0.6 + malades * (m.latrines ? 0.35 : 1);
      milieu = Math.round(eau * 10) / 10;
      lambda = 0.004 * eau * (m.eau ? 0.05 : 1) * (m.mains ? 0.6 : 1);
    }
    const p = 1 - Math.exp(-lambda);
    for (let i = 0; i < N; i++) {
      const tirage = r();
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

export const basculer = (q: Quartier, id: string): Quartier => (q.jour > 0 || !(id in q.mesures) ? q : { ...q, mesures: { ...q.mesures, [id]: !q.mesures[id] } });
export const avancer = (q: Quartier, n: number): Quartier => ({ ...q, jour: Math.min(DUREE[q.maladie], q.jour + n) });
export const recommencer = (q: Quartier): Quartier => ({ ...q, jour: 0, graine: q.graine + 1 });
export const texteMesures = (q: { maladie: Maladie; mesures: Record<string, boolean> }) => {
  const l = MESURES[q.maladie].filter((x) => q.mesures[x.id]).map((x) => x.nom.toLowerCase());
  return l.length ? l.join(' + ') : 'aucune mesure';
};
