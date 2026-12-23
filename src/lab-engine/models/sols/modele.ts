/**
 * Diversité des sols (SVT 5e, L9). Quatre postes : profils de trois sols du Sénégal, bocaux de
 * sédimentation, texture d'une motte à composer, colonnes d'infiltration. Règles, valeurs et sources :
 * voir docs/lab/modeles/sols.md. Fonctions pures.
 */
import { FRACTIONS_SOL, HAUTEUR_EPROUVETTE, tempsDeDepot } from '../../../lib/svt/sol.js';

export const VERSION_MODELE_SOLS = '1.0.0';

export type Poste = 'profil' | 'bocal' | 'texture' | 'eau';
export const POSTES: Poste[] = ['profil', 'bocal', 'texture', 'eau'];
export type IdSol = 'dior' | 'hollalde' | 'niayes';
export type IdEchantillon = IdSol | 'melange';
const borne = (x: number, a: number, b: number) => Math.min(b, Math.max(a, x));

/** Sable + limon + argile = 100 % de la terre minérale ; humus en % de la masse sèche. */
export interface Composition {
  sable: number;
  limon: number;
  argile: number;
  humus: number;
}

// ——— Trois sols, leurs horizons ———————————————————————————————————————————————————————————————————

export interface Horizon {
  id: string;
  nom: string;
  /** Profondeurs (cm). */
  de: number;
  a: number;
  couleur: string;
  /** Eau et matière organique, en % de la masse (valeurs d'exemple). */
  eau: number;
  humus: number;
  texte: string;
}
export interface TypeSol {
  id: IdSol;
  nom: string;
  type: string;
  lieu: string;
  composition: Composition;
  horizons: Horizon[];
}
export const PROFONDEUR = 150;
export const SOLS: Record<IdSol, TypeSol> = {
  dior: {
    id: 'dior',
    nom: 'Sol dior',
    type: 'sableux',
    lieu: 'un champ de mil du bassin arachidier',
    composition: { sable: 91, limon: 5, argile: 4, humus: 1 },
    horizons: [
      { id: 'dior-1', nom: 'Couche de surface', de: 0, a: 22, couleur: '#9c7f58', eau: 4, humus: 1, texte: 'Du sable gris-beige, avec très peu d’humus. Les grains roulent entre les doigts et crissent.' },
      { id: 'dior-2', nom: 'Sable ocre', de: 22, a: 80, couleur: '#c08a52', eau: 6, humus: 0.3, texte: 'Du sable un peu coloré par le fer. Les racines du mil le traversent facilement.' },
      { id: 'dior-3', nom: 'Sable de l’ancienne dune', de: 80, a: 150, couleur: '#d9b27c', eau: 5, humus: 0, texte: 'Le sable clair apporté par le vent il y a très longtemps. Le sol s’est formé à partir de lui.' },
    ],
  },
  hollalde: {
    id: 'hollalde',
    nom: 'Sol hollaldé',
    type: 'argileux',
    lieu: 'une cuvette de la vallée du fleuve Sénégal',
    composition: { sable: 10, limon: 32, argile: 58, humus: 2 },
    horizons: [
      { id: 'hollalde-1', nom: 'Couche fendillée', de: 0, a: 30, couleur: '#5b4e42', eau: 18, humus: 2, texte: 'De l’argile gris foncé. En séchant, elle se rétracte et de larges fentes s’ouvrent.' },
      { id: 'hollalde-2', nom: 'Argile compacte', de: 30, a: 95, couleur: '#6e5a48', eau: 30, humus: 0.8, texte: 'Une argile lourde et collante. L’eau la traverse très lentement : on y cultive le riz.' },
      { id: 'hollalde-3', nom: 'Dépôts du fleuve', de: 95, a: 150, couleur: '#8f7657', eau: 26, humus: 0.3, texte: 'Des argiles et des limons déposés par les crues, avec des taches couleur de rouille.' },
    ],
  },
  niayes: {
    id: 'niayes',
    nom: 'Sol des Niayes',
    type: 'humifère',
    lieu: 'une cuvette maraîchère du littoral nord',
    composition: { sable: 70, limon: 18, argile: 12, humus: 8 },
    horizons: [
      { id: 'niayes-1', nom: 'Couche noire', de: 0, a: 45, couleur: '#2f241a', eau: 28, humus: 8, texte: 'Une terre noire et grumeleuse, riche en humus. Les vers y creusent des galeries.' },
      { id: 'niayes-2', nom: 'Sable gris', de: 45, a: 100, couleur: '#8f8674', eau: 20, humus: 1.5, texte: 'Un sable humide, taché par l’humus descendu de la couche noire.' },
      { id: 'niayes-3', nom: 'Sable noyé', de: 100, a: 150, couleur: '#7d8482', eau: 34, humus: 0.3, texte: 'Tous les vides entre les grains sont pleins d’eau : c’est la nappe, tout près de la surface.' },
    ],
  },
};
export const IDS_SOLS = Object.keys(SOLS) as IdSol[];
export const HORIZONS = IDS_SOLS.flatMap((s) => SOLS[s].horizons);
export const vusDuSol = (s: Sols, id: IdSol) => SOLS[id].horizons.filter((h) => s.vus.includes(h.id)).length;
export type Vue = 'naturel' | 'eau' | 'humus';

// ——— Bocaux de sédimentation ——————————————————————————————————————————————————————————————————————

export const INSTANTS_BOCAL = [
  { t: 0, nom: 'juste après l’agitation' },
  { t: 5, nom: '5 secondes' },
  { t: 60, nom: '1 minute' },
  { t: 600, nom: '10 minutes' },
  { t: 1800, nom: '30 minutes' },
  { t: 21600, nom: '6 heures' },
  { t: 86400, nom: '1 jour' },
  { t: 172800, nom: '2 jours' },
];
/** Épaisseur totale déposée (mm) quand tout est tombé. */
export const DEPOT_TOTAL = 40;
/** Hauteur de chute dans l'eau (cm), celle du modèle de sédimentation. */
export const HAUTEUR_EAU = 100 * HAUTEUR_EPROUVETTE;
export type Fraction = 'sable' | 'limon' | 'argile';
const FRACTION = { sable: 'sables', limon: 'limons', argile: 'argiles' } as const;
export const COULEURS: Record<Fraction, string> = { sable: FRACTIONS_SOL[1].couleur, limon: FRACTIONS_SOL[2].couleur, argile: FRACTIONS_SOL[3].couleur };
/** Part déposée de la fraction après `t` secondes : le dépôt est régulier jusqu'au temps de chute. */
export const partDeposee = (f: Fraction, t: number) => borne(t / tempsDeDepot(FRACTION[f]), 0, 1);
export interface Bocal {
  /** Épaisseurs déposées (mm). */
  sable: number;
  limon: number;
  argile: number;
  /** Trouble de l'eau, de 0 (claire) à 1. */
  trouble: number;
}
export function bocal(c: Composition, t: number): Bocal {
  const e = (f: Fraction) => (DEPOT_TOTAL * c[f] * partDeposee(f, t)) / 100;
  const reste = (f: Fraction) => c[f] * (1 - partDeposee(f, t));
  return { sable: e('sable'), limon: e('limon'), argile: e('argile'), trouble: borne((reste('limon') + reste('sable') * 0.6 + reste('argile') * 2.2) / 60, 0, 1) };
}

// ——— Texture ——————————————————————————————————————————————————————————————————————————————————————

export type Toucher = 'coule' | 'boule' | 'casse' | 'anneau';
export const SEUILS = { boule: 10, casse: 20, anneau: 35 };
/** Ce que devient la terre mouillée que l'on roule entre les mains. */
export const toucher = (c: Composition): Toucher => (c.argile >= SEUILS.anneau ? 'anneau' : c.argile >= SEUILS.casse ? 'casse' : c.argile >= SEUILS.boule ? 'boule' : 'coule');
export const TOUCHERS: Record<Toucher, { nom: string; texte: string }> = {
  coule: { nom: 'Elle s’effrite', texte: 'La terre mouillée ne tient pas : elle s’effrite entre les doigts et crisse.' },
  boule: { nom: 'Une boule fragile', texte: 'La terre tient en boule, mais on ne peut pas en faire un boudin.' },
  casse: { nom: 'Un boudin qui casse', texte: 'On roule un boudin, mais il se fend quand on le courbe.' },
  anneau: { nom: 'Un anneau', texte: 'Le boudin se courbe en anneau sans casser : la terre contient beaucoup d’argile.' },
};
export const HUMIFERE = 5;
export function nomTexture(c: Composition) {
  const t = c.argile >= SEUILS.anneau ? 'argileux' : c.sable >= 70 ? 'sableux' : c.limon >= 50 ? 'limoneux' : 'équilibré';
  return c.humus >= HUMIFERE ? `${t} et humifère` : t;
}

// ——— Infiltration —————————————————————————————————————————————————————————————————————————————————

/** Eau versée (mL) sur 500 g de terre sèche. */
export const EAU_VERSEE = 250;
/** Eau que la terre garde (mL), sans dépasser l'eau versée. */
export const retenue = (c: Composition) => Math.min(EAU_VERSEE, 5 * (8 + 0.35 * c.argile + 0.15 * c.limon + 2.2 * c.humus));
/** Vitesse d'infiltration (mL/min). */
export const debit = (c: Composition) => 40 * Math.exp(-0.05 * c.argile - 0.03 * c.limon) * (1 + 0.04 * c.humus);
export const INSTANTS_EAU = [0, 1, 2, 3, 4, 5, 6, 8, 10, 12, 15, 20, 30, 45, 60, 90, 120, 180, 240, 300];
export interface Colonne {
  surface: number;
  terre: number;
  becher: number;
  /** Part de la colonne déjà mouillée (0 à 1). */
  front: number;
  finie: boolean;
}
export function colonne(c: Composition, minutes: number): Colonne {
  const entree = Math.min(EAU_VERSEE, debit(c) * minutes);
  const r = retenue(c);
  const terre = Math.min(entree, r);
  return { surface: EAU_VERSEE - entree, terre, becher: entree - terre, front: Math.min(1, terre / r), finie: entree >= EAU_VERSEE - 1e-9 };
}

// ——— Tableau de comparaison ———————————————————————————————————————————————————————————————————————

export type Ligne = 'toucher' | 'passe' | 'garde' | 'culture';
export const TABLEAU: Record<Ligne, { question: string; options: string[]; reponse: Record<IdSol, number> }> = {
  toucher: { question: 'Mouillé, au toucher', options: ['il crisse et s’effrite', 'il colle et se modèle', 'il fait des grumeaux doux'], reponse: { dior: 0, hollalde: 1, niayes: 2 } },
  passe: { question: 'L’eau le traverse', options: ['très vite', 'assez vite', 'très lentement'], reponse: { dior: 0, hollalde: 2, niayes: 1 } },
  garde: { question: 'Il garde', options: ['peu d’eau', 'beaucoup d’eau'], reponse: { dior: 0, hollalde: 1, niayes: 1 } },
  culture: { question: 'On y cultive surtout', options: ['le mil et l’arachide', 'le riz', 'des légumes'], reponse: { dior: 0, hollalde: 1, niayes: 2 } },
};
export const LIGNES = Object.keys(TABLEAU) as Ligne[];

// ——— Montage ——————————————————————————————————————————————————————————————————————————————————————

export interface Sols {
  poste: Poste;
  sol: IdSol;
  vus: string[];
  vue: Vue;
  /** Indice dans INSTANTS_BOCAL. */
  instant: number;
  /** Nombre d'agitations. */
  agite: number;
  melange: Composition;
  /** Échantillon posé au poste « texture ». */
  echantillon: IdEchantillon;
  verse: boolean;
  /** Indice dans INSTANTS_EAU. */
  temps: number;
  tableau: Record<string, number>;
}
export const solsInitiaux = (): Sols => ({ poste: 'profil', sol: 'dior', vus: [], vue: 'naturel', instant: 0, agite: 0, melange: { sable: 50, limon: 30, argile: 20, humus: 2 }, echantillon: 'melange', verse: false, temps: 0, tableau: {} });

export const composition = (s: Pick<Sols, 'melange'>, id: IdEchantillon): Composition => (id === 'melange' ? s.melange : SOLS[id].composition);
export const minutes = (s: Sols) => (s.verse ? INSTANTS_EAU[s.temps] : 0);

export const changerPoste = (s: Sols, poste: Poste): Sols => ({ ...s, poste });
export const choisirSol = (s: Sols, sol: IdSol): Sols => ({ ...s, sol });
export const toucherHorizon = (s: Sols, id: string): Sols => (SOLS[s.sol].horizons.some((h) => h.id === id) && !s.vus.includes(id) ? { ...s, vus: [...s.vus, id] } : s);
export const changerVue = (s: Sols, vue: Vue): Sols => ({ ...s, vue });
export const changerInstant = (s: Sols, i: number): Sols => ({ ...s, instant: borne(Math.round(i), 0, INSTANTS_BOCAL.length - 1) });
export const agiter = (s: Sols): Sols => ({ ...s, instant: 0, agite: s.agite + 1 });
/** Le sable et l'argile se règlent ; le limon complète jusqu'à 100 %. Changer la terre vide la colonne. */
export function changerMelange(s: Sols, x: Partial<Pick<Composition, 'sable' | 'argile' | 'humus'>>): Sols {
  let sable = borne(Math.round(x.sable ?? s.melange.sable), 0, 100);
  let argile = borne(Math.round(x.argile ?? s.melange.argile), 0, 100);
  if (sable + argile > 100) {
    if (x.sable !== undefined) argile = 100 - sable;
    else sable = 100 - argile;
  }
  const humus = borne(Math.round(x.humus ?? s.melange.humus), 0, 10);
  return { ...s, melange: { sable, argile, limon: 100 - sable - argile, humus }, echantillon: 'melange', verse: false, temps: 0 };
}
export const poserEchantillon = (s: Sols, echantillon: IdEchantillon): Sols => ({ ...s, echantillon });
export const verser = (s: Sols): Sols => (s.verse ? s : { ...s, verse: true, temps: 0 });
export const changerTemps = (s: Sols, i: number): Sols => (s.verse ? { ...s, temps: borne(Math.round(i), 0, INSTANTS_EAU.length - 1) } : s);
export const viderColonnes = (s: Sols): Sols => ({ ...s, verse: false, temps: 0 });
export const noterTableau = (s: Sols, l: Ligne, sol: IdSol, v: number): Sols => ({ ...s, tableau: { ...s.tableau, [`${l}-${sol}`]: v } });
export const tableauJuste = (s: Sols) => LIGNES.every((l) => IDS_SOLS.every((x) => s.tableau[`${l}-${x}`] === TABLEAU[l].reponse[x]));
