/**
 * Modèle « nutrition » (SVT 5e, L4) : tests des constituants, apports des repas d'une journée
 * comparés aux besoins d'un personnage fictif, effets d'un manque ou d'un excès sur un organe.
 * Compositions et besoins : repères arrondis pour l'exercice, documentés dans docs/lab/modeles/nutrition.md.
 */
import { ALIMENTS as ECHANTILLONS_SIMPLES, valeurEnergetique } from '@/lib/svt/aliments';

export const VERSION_MODELE_NUTRITION = '1.0.0';

// ——— Aliments d'une journée ————————————————————————————————————————————————————————————————————

export type Famille = 'energetique' | 'batisseur' | 'protecteur' | 'eau';
export const NOM_FAMILLE: Record<Famille, string> = { energetique: 'Énergétiques', batisseur: 'Bâtisseurs', protecteur: 'Protecteurs', eau: 'Eau' };
/** Composition pour 100 g : g pour glucides, lipides, protides, sucre ajouté, eau ; mg pour calcium, fer, vitamine C ; µg pour vitamine A. */
export interface FicheAliment {
  nom: string;
  famille: Famille;
  portion: string;
  masse: number;
  g: number;
  l: number;
  p: number;
  ca: number;
  fe: number;
  va: number;
  vc: number;
  eau: number;
  sucre: number;
}
const f = (nom: string, famille: Famille, portion: string, masse: number, [g, l, p, ca, fe, va, vc, eau, sucre = 0]: number[]): FicheAliment => ({ nom, famille, portion, masse, g, l, p, ca, fe, va, vc, eau, sucre });
export const INFO_ALIMENT = {
  riz: f('Riz cuit', 'energetique', '1 louche', 200, [28, 0.3, 2.7, 10, 0.2, 0, 0, 68]),
  mil: f('Couscous de mil', 'energetique', '1 louche', 200, [26, 1.2, 3.5, 6, 2, 0, 0, 68]),
  pain: f('Pain', 'energetique', '1/3 de baguette', 80, [55, 1.3, 8.5, 25, 1.2, 0, 0, 33]),
  huile: f('Huile d’arachide', 'energetique', '1 cuillère', 15, [0, 100, 0, 0, 0, 0, 0, 0]),
  arachide: f('Arachides grillées', 'energetique', '1 poignée', 30, [14, 49, 25, 55, 2.2, 0, 0, 2]),
  sucre: f('Sucre', 'energetique', '2 morceaux', 10, [100, 0, 0, 0, 0, 0, 0, 0, 100]),
  soda: f('Boisson sucrée', 'energetique', '1 bouteille', 330, [10.6, 0, 0, 0, 0, 0, 0, 89, 10.6]),
  poisson: f('Poisson grillé', 'batisseur', '1 part', 120, [0, 4, 24, 40, 1, 10, 0, 70]),
  viande: f('Viande grillée', 'batisseur', '1 brochette', 80, [0, 12, 27, 12, 2.6, 0, 0, 58]),
  oeuf: f('Œuf dur', 'batisseur', '1 œuf', 55, [1, 11, 13, 50, 1.7, 150, 0, 75]),
  lait: f('Lait caillé', 'batisseur', '1 bol', 250, [4.7, 3.4, 3.4, 120, 0.1, 45, 1, 88]),
  niebe: f('Niébé cuit', 'batisseur', '1 petite louche', 150, [16, 0.6, 8, 30, 2.4, 2, 0, 70]),
  tomate: f('Tomates', 'protecteur', '1 tomate', 100, [3, 0.2, 0.9, 10, 0.3, 45, 17, 94]),
  carotte: f('Carottes', 'protecteur', '1 carotte', 80, [7, 0.2, 0.8, 33, 0.3, 830, 6, 89]),
  nebeday: f('Feuilles de nébéday', 'protecteur', '1 louche', 80, [5, 1, 5, 150, 2.3, 350, 30, 82]),
  mangue: f('Mangue', 'protecteur', '1 mangue', 200, [14, 0.3, 0.7, 11, 0.2, 55, 35, 83]),
  orange: f('Orange', 'protecteur', '1 orange', 150, [9, 0.1, 0.9, 40, 0.1, 11, 50, 87]),
  eau: f('Eau potable', 'eau', '1 verre', 250, [0, 0, 0, 0, 0, 0, 0, 100]),
} satisfies Record<string, FicheAliment>;
export type Aliment = keyof typeof INFO_ALIMENT;
export const ALIMENTS = Object.keys(INFO_ALIMENT) as Aliment[];
export const deFamille = (x: Famille) => ALIMENTS.filter((a) => INFO_ALIMENT[a].famille === x);

export const REPAS = ['matin', 'midi', 'gouter', 'soir'] as const;
export type Repas = (typeof REPAS)[number];
export const NOM_REPAS: Record<Repas, string> = { matin: 'Petit déjeuner', midi: 'Déjeuner', gouter: 'Goûter', soir: 'Dîner' };
export const PORTIONS_MAX = 4;
export type Plateau = Partial<Record<Aliment, number>>;
export type Journee = Record<Repas, Plateau>;

// ——— Apports et besoins ————————————————————————————————————————————————————————————————————————

export const JAUGES = ['energie', 'protides', 'calcium', 'fer', 'vitA', 'vitC', 'eau', 'sucre'] as const;
export type Jauge = (typeof JAUGES)[number];
export const INFO_JAUGE: Record<Jauge, { nom: string; court: string; unite: string; role: string }> = {
  energie: { nom: 'Énergie', court: 'Énergie', unite: 'kJ', role: 'fait fonctionner le corps, bouger et garder sa température' },
  protides: { nom: 'Protides', court: 'Protides', unite: 'g', role: 'construisent et réparent le corps' },
  calcium: { nom: 'Calcium', court: 'Calcium', unite: 'mg', role: 'durcit les os et les dents' },
  fer: { nom: 'Fer', court: 'Fer', unite: 'mg', role: 'permet au sang de transporter le dioxygène' },
  vitA: { nom: 'Vitamine A', court: 'Vit. A', unite: 'µg', role: 'aide à bien voir quand la lumière baisse' },
  vitC: { nom: 'Vitamine C', court: 'Vit. C', unite: 'mg', role: 'garde les gencives et la peau en bon état' },
  eau: { nom: 'Eau (boissons et aliments)', court: 'Eau', unite: 'L', role: 'remplace l’eau perdue par l’urine, la sueur et la respiration' },
  sucre: { nom: 'Sucre ajouté', court: 'Sucre (max)', unite: 'g', role: 'à limiter : énergie seule, sans autre nutriment' },
};
export type Apports = Record<Jauge, number> & { glucides: number; lipides: number };

const arr = (v: number, n = 0) => Math.round(v * 10 ** n) / 10 ** n;
/** Apports d'un ensemble de portions. L'énergie suit la règle du cours : 17, 38 et 17 kJ par gramme. */
export function apports(plateaux: Plateau[]): Apports {
  const s = { g: 0, l: 0, p: 0, ca: 0, fe: 0, va: 0, vc: 0, eau: 0, sucre: 0 };
  for (const pl of plateaux)
    for (const [a, n] of Object.entries(pl) as [Aliment, number][]) {
      const i = INFO_ALIMENT[a];
      for (const k of Object.keys(s) as (keyof typeof s)[]) s[k] += (i[k] * i.masse * n) / 100;
    }
  return { energie: Math.round(valeurEnergetique({ glucides: s.g, lipides: s.l, protides: s.p })), glucides: arr(s.g, 1), lipides: arr(s.l, 1), protides: arr(s.p, 1), calcium: Math.round(s.ca), fer: arr(s.fe, 1), vitA: Math.round(s.va), vitC: Math.round(s.vc), eau: arr(s.eau / 1000, 2), sucre: Math.round(s.sucre) };
}
export const apportsJour = (j: Journee) => apports(REPAS.map((r) => j[r]));
export const apportsPortion = (a: Aliment) => apports([{ [a]: 1 }]);

export const PERSONNES = ['awa', 'ibra', 'mame'] as const;
export type Personne = (typeof PERSONNES)[number];
export const ACTIVITES = ['calme', 'moyenne', 'forte'] as const;
export type Activite = (typeof ACTIVITES)[number];
/** Multiplie la dépense au repos. */
export const FACTEUR: Record<Activite, number> = { calme: 1.5, moyenne: 1.8, forte: 2.1 };
/** Eau en plus quand l'effort fait transpirer (L). */
const EAU_PLUS: Record<Activite, number> = { calme: 0, moyenne: 0, forte: 0.6 };
export const INFO_PERSONNE: Record<Personne, { nom: string; qui: string; age: number; repos: number; activites: Record<Activite, string>; besoins: Omit<Record<Jauge, number>, 'energie' | 'sucre'> }> = {
  awa: { nom: 'Modou', qui: '12 ans, élève de 5e', age: 12, repos: 5500, activites: { calme: 'reste à la maison', moyenne: 'va au collège à pied', forte: 'joue un match de basket' }, besoins: { protides: 50, calcium: 1300, fer: 12, vitA: 600, vitC: 50, eau: 2 } },
  ibra: { nom: 'Ibra', qui: '32 ans, maçon', age: 32, repos: 7000, activites: { calme: 'se repose', moyenne: 'conduit un camion', forte: 'porte des briques toute la journée' }, besoins: { protides: 60, calcium: 1000, fer: 10, vitA: 650, vitC: 50, eau: 2.5 } },
  mame: { nom: 'Mame Coumba', qui: '70 ans, retraitée', age: 70, repos: 5000, activites: { calme: 'reste assise', moyenne: 'marche et jardine un peu', forte: 'cultive son champ' }, besoins: { protides: 55, calcium: 1300, fer: 9, vitA: 600, vitC: 50, eau: 2 } },
};
/** Besoins de la journée. Le sucre ajouté est une limite : au plus 10 % de l'énergie. */
export function besoins(p: Personne, a: Activite): Record<Jauge, number> {
  const i = INFO_PERSONNE[p];
  const energie = Math.round((i.repos * FACTEUR[a]) / 100) * 100;
  return { energie, ...i.besoins, eau: arr(i.besoins.eau + EAU_PLUS[a], 1), sucre: Math.round((energie * 0.1) / 17 / 5) * 5 };
}

export type Niveau = 'manque' | 'juste' | 'trop';
/** L'énergie est juste entre 90 et 115 % du besoin ; les autres dès 90 % ; le sucre sous sa limite. */
export function niveau(j: Jauge, apport: number, besoin: number): Niveau {
  const k = apport / besoin;
  if (j === 'sucre') return k > 1 ? 'trop' : 'juste';
  if (k < 0.9) return 'manque';
  return j === 'energie' && k > 1.15 ? 'trop' : 'juste';
}
export type Bilan = Record<Jauge, { apport: number; besoin: number; part: number; niveau: Niveau }>;
export function bilan(ap: Apports, be: Record<Jauge, number>): Bilan {
  return Object.fromEntries(JAUGES.map((j) => [j, { apport: ap[j], besoin: be[j], part: Math.round((ap[j] / be[j]) * 100), niveau: niveau(j, ap[j], be[j]) }])) as Bilan;
}
export const famillesDe = (l: Plateau[]) => (['energetique', 'batisseur', 'protecteur'] as Famille[]).filter((x) => l.some((p) => deFamille(x).some((a) => (p[a] ?? 0) > 0)));
/** Ration équilibrée : toutes les jauges justes et les trois familles présentes. */
export const equilibree = (b: Bilan, j: Journee) => JAUGES.every((x) => b[x].niveau === 'juste') && famillesDe(REPAS.map((r) => j[r])).length === 3;

// ——— Tests des constituants ————————————————————————————————————————————————————————————————————

export const REACTIFS = ['eau-iodee', 'fehling', 'biuret', 'nitrate-argent', 'papier'] as const;
export type Reactif = (typeof REACTIFS)[number];
export type Constituant = 'amidon' | 'sucres' | 'protides' | 'chlorures' | 'lipides';
export const CIBLE: Record<Reactif, Constituant> = { 'eau-iodee': 'amidon', fehling: 'sucres', biuret: 'protides', 'nitrate-argent': 'chlorures', papier: 'lipides' };
export const NOM_CONSTITUANT: Record<Constituant, string> = { amidon: 'amidon', sucres: 'sucres réducteurs (glucose, lactose)', protides: 'protides', chlorures: 'chlorures (sels minéraux)', lipides: 'lipides' };
export const ECHANTILLONS = ['eau', 'lait', 'huile', 'glucose', 'amidon', 'sel', 'riz', 'niebe', 'arachide'] as const;
export type Echantillon = (typeof ECHANTILLONS)[number];
export const INFO_ECHANTILLON: Record<Echantillon, { nom: string; couleur: string; constituants: Constituant[] }> = {
  eau: { nom: 'Eau distillée (témoin)', couleur: '#e6f3f9', constituants: [] },
  lait: { nom: 'Lait', couleur: '#fbfaf3', constituants: ECHANTILLONS_SIMPLES.lait.constituants as Constituant[] },
  huile: { nom: 'Huile d’arachide', couleur: '#ecc94b', constituants: ['lipides'] },
  glucose: { nom: 'Glucose dissous', couleur: '#eef6f8', constituants: ['sucres'] },
  amidon: { nom: 'Amidon délayé', couleur: '#f3f3ee', constituants: ['amidon'] },
  sel: { nom: 'Sel dissous', couleur: '#e9f3f7', constituants: ['chlorures'] },
  riz: { nom: 'Riz cuit écrasé', couleur: '#f6f2e6', constituants: ['amidon'] },
  niebe: { nom: 'Niébé cuit écrasé', couleur: '#d9c3a0', constituants: ['amidon', 'protides'] },
  arachide: { nom: 'Arachide pilée', couleur: '#d8b27c', constituants: ['lipides', 'protides'] },
};
export const positif = (e: Echantillon, r: Reactif) => INFO_ECHANTILLON[e].constituants.includes(CIBLE[r]);

// ——— Manques et excès ——————————————————————————————————————————————————————————————————————————

export const EFFETS = ['fer', 'calcium', 'iode', 'vitA', 'vitC', 'protides', 'sucre', 'graisses'] as const;
export type Effet = (typeof EFFETS)[number];
export interface FicheEffet {
  nom: string;
  sens: 'manque' | 'excès';
  organe: string;
  /** Ce que la loupe montre quand les apports conviennent, puis au dernier stade. */
  normal: string;
  signes: string;
  maladie: string;
  duree: string;
  /** Propositions de l'élève : une seule corrige vraiment. */
  choix: { id: string; nom: string }[];
  remede: string;
  explication: string;
}
const c = (id: string, nom: string) => ({ id, nom });
export const INFO_EFFET: Record<Effet, FicheEffet> = {
  fer: { nom: 'Manque de fer', sens: 'manque', organe: 'le sang', normal: 'Beaucoup de globules rouges bien colorés.', signes: 'Globules rouges moins nombreux et pâles : fatigue, pâleur, essoufflement.', maladie: 'anémie', duree: 'en plusieurs mois', choix: [c('niebe', 'niébé, viande, feuilles'), c('sucre', 'sucre et sodas'), c('huile', 'huile')], remede: 'niebe', explication: 'La viande, le poisson, le niébé et les feuilles vertes apportent du fer. Les fruits riches en vitamine C aident à l’absorber.' },
  calcium: { nom: 'Manque de calcium', sens: 'manque', organe: 'un os', normal: 'Os dense : des travées épaisses et serrées.', signes: 'Travées fines et espacées : os fragile, croissance gênée.', maladie: 'os fragiles', duree: 'en plusieurs années', choix: [c('riz', 'riz et pain'), c('lait', 'lait, nébéday, petits poissons'), c('sucre', 'bonbons')], remede: 'lait', explication: 'Lait, petits poissons mangés avec leurs arêtes et feuilles de nébéday sont riches en calcium. La vitamine D, faite par la peau au soleil, aide à le fixer.' },
  iode: { nom: 'Manque d’iode', sens: 'manque', organe: 'la glande thyroïde, dans le cou', normal: 'Une petite glande en forme de papillon.', signes: 'La glande grossit : le cou se gonfle.', maladie: 'goitre', duree: 'en plusieurs mois ou années', choix: [c('soda', 'boissons sucrées'), c('pain', 'pain'), c('sel', 'sel iodé, poisson de mer')], remede: 'sel', explication: 'Le sel iodé et les produits de la mer apportent l’iode. Il en faut très peu, mais tous les jours.' },
  vitA: { nom: 'Manque de vitamine A', sens: 'manque', organe: 'l’œil', normal: 'Au crépuscule, le chemin se voit encore.', signes: 'Dès que la lumière baisse, tout devient noir.', maladie: 'cécité nocturne', duree: 'en quelques mois', choix: [c('carotte', 'carottes, mangues, œufs'), c('riz', 'riz blanc'), c('sel', 'sel')], remede: 'carotte', explication: 'Carottes, mangues, patates douces orange, feuilles vertes, œufs et foie apportent la vitamine A.' },
  vitC: { nom: 'Manque de vitamine C', sens: 'manque', organe: 'les gencives', normal: 'Gencives roses et fermes.', signes: 'Gencives gonflées et rouges, qui saignent.', maladie: 'scorbut', duree: 'en 1 à 3 mois sans fruits ni légumes frais', choix: [c('viande', 'viande'), c('orange', 'oranges, mangues, tomates'), c('huile', 'huile')], remede: 'orange', explication: 'Les fruits et les légumes frais apportent la vitamine C. Une cuisson longue en détruit une grande partie.' },
  protides: { nom: 'Manque de protides', sens: 'manque', organe: 'le muscle', normal: 'Fibres épaisses et serrées.', signes: 'Fibres fines : muscles faibles, croissance ralentie. Chez le petit enfant, le corps peut gonfler.', maladie: 'kwashiorkor chez le jeune enfant', duree: 'en quelques mois', choix: [c('soda', 'boissons sucrées'), c('riz', 'plus de bouillie de mil'), c('niebe', 'poisson, œufs, niébé')], remede: 'niebe', explication: 'Les aliments bâtisseurs apportent les protides. Le niébé et l’arachide complètent bien les céréales, à petit prix.' },
  sucre: { nom: 'Trop de sucre', sens: 'excès', organe: 'une dent', normal: 'Émail lisse et entier.', signes: 'Une tache, puis un trou qui avance vers le nerf : douleur.', maladie: 'carie ; à la longue, obésité et diabète', duree: 'en quelques mois à quelques années', choix: [c('eau', 'eau, et dents brossées'), c('miel', 'du miel'), c('jus', 'des jus sucrés')], remede: 'eau', explication: 'Des bactéries changent le sucre en acide, qui attaque l’émail. Moins de sucre, moins souvent, et un brossage matin et soir. Une carie déjà creusée se soigne chez le dentiste.' },
  graisses: { nom: 'Trop de graisses et de sel', sens: 'excès', organe: 'une artère', normal: 'Le sang passe librement.', signes: 'Un dépôt rétrécit le passage : le cœur force.', maladie: 'maladies du cœur, hypertension', duree: 'en de nombreuses années', choix: [c('friture', 'plus de fritures'), c('legumes', 'moins d’huile et de sel, bouger'), c('sucre', 'plus de sucre')], remede: 'legumes', explication: 'Réduire l’huile, les bouillons en cubes et le sel, manger des légumes et bouger ralentit ces dépôts.' },
};
export const STADES = 3;
export const NOM_STADE = ['Apports suffisants', 'Début', 'Installé', 'Avancé'];

// ——— État de l'atelier ——————————————————————————————————————————————————————————————————————————

export type Poste = 'table' | 'tests' | 'corps';
export interface Nutrition {
  poste: Poste;
  repas: Repas;
  journee: Journee;
  personne: Personne;
  activite: Activite;
  echantillon: Echantillon;
  /** Réaction en cours d'observation, en attente de l'avis de l'élève. */
  reactif: Reactif | null;
  /** Tableau des résultats notés par l'élève : true = positif. */
  notes: Partial<Record<Echantillon, Partial<Record<Reactif, boolean>>>>;
  effet: Effet;
  stade: number;
  /** Effets suivis jusqu'au dernier stade, puis corrigés. */
  suivis: Effet[];
  corriges: Effet[];
}
export const depart = (): Nutrition => ({ poste: 'tests', repas: 'matin', journee: { matin: {}, midi: {}, gouter: {}, soir: {} }, personne: 'awa', activite: 'moyenne', echantillon: 'eau', reactif: null, notes: {}, effet: 'fer', stade: 0, suivis: [], corriges: [] });

export const changerPoste = (n: Nutrition, poste: Poste): Nutrition => (n.poste === poste ? n : { ...n, poste });
export const choisirRepas = (n: Nutrition, repas: Repas): Nutrition => ({ ...n, repas });
export function changerPortion(n: Nutrition, a: Aliment, pas: number): Nutrition {
  const pl = { ...n.journee[n.repas] };
  const v = Math.max(0, Math.min(PORTIONS_MAX, (pl[a] ?? 0) + pas));
  if (v) pl[a] = v;
  else delete pl[a];
  return { ...n, journee: { ...n.journee, [n.repas]: pl } };
}
export const viderRepas = (n: Nutrition): Nutrition => ({ ...n, journee: { ...n.journee, [n.repas]: {} } });
export const choisirPersonne = (n: Nutrition, personne: Personne): Nutrition => ({ ...n, personne });
export const choisirActivite = (n: Nutrition, activite: Activite): Nutrition => ({ ...n, activite });
export const choisirEchantillon = (n: Nutrition, echantillon: Echantillon): Nutrition => (n.echantillon === echantillon ? n : { ...n, echantillon, reactif: null });
export const verser = (n: Nutrition, reactif: Reactif): Nutrition => ({ ...n, reactif });
/** L'élève note + ou − ; le tableau garde son avis, même faux, jusqu'à correction. */
export const noter = (n: Nutrition, plus: boolean): Nutrition => (n.reactif ? { ...n, notes: { ...n.notes, [n.echantillon]: { ...n.notes[n.echantillon], [n.reactif]: plus } } } : n);
export const noteJuste = (n: Nutrition, e: Echantillon, r: Reactif) => n.notes[e]?.[r] === positif(e, r);
export const completJuste = (n: Nutrition, e: Echantillon) => REACTIFS.every((r) => noteJuste(n, e, r));

export const choisirEffet = (n: Nutrition, effet: Effet): Nutrition => (n.effet === effet ? n : { ...n, effet, stade: 0 });
export function changerStade(n: Nutrition, stade: number): Nutrition {
  const s = Math.max(0, Math.min(STADES, Math.round(stade)));
  return { ...n, stade: s, suivis: s === STADES && !n.suivis.includes(n.effet) ? [...n.suivis, n.effet] : n.suivis };
}
/** Changer l'alimentation : le bon choix ramène au premier stade, sauf la dent creusée, qui ne repousse pas. */
export function corriger(n: Nutrition, choix: string): Nutrition {
  if (choix !== INFO_EFFET[n.effet].remede) return n;
  return { ...n, stade: n.effet === 'sucre' || n.effet === 'graisses' ? Math.min(n.stade, 1) : 0, corriges: n.corriges.includes(n.effet) ? n.corriges : [...n.corriges, n.effet] };
}
