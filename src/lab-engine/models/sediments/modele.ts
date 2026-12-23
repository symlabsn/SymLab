/**
 * Origine des roches sédimentaires (SVT 5e, L11). Quatre postes : le voyage des grains d'une montagne à la
 * mer, l'usure d'un grain de sable, les couches d'un bassin et leur transformation en roches, l'examen de cinq
 * roches. Règles, valeurs et sources : voir docs/lab/modeles/roches-sedimentaires.md. Fonctions pures.
 */
import { ROCHES as FICHES } from '../../../lib/svt/roches.js';

export const VERSION_MODELE_SEDIMENTS = '1.0.0';
export type Poste = 'voyage' | 'grains' | 'bassin' | 'roches';
export const POSTES: Poste[] = ['voyage', 'grains', 'bassin', 'roches'];
const borne = (x: number, a: number, b: number) => Math.min(b, Math.max(a, x));

// ——— Le voyage des grains —————————————————————————————————————————————————————————————————————————

export type Classe = 'galets' | 'graviers' | 'sable' | 'limon' | 'argile';
export interface Grain {
  id: Classe;
  nom: string;
  taille: string;
  /** Vitesse de l'eau sous laquelle le grain se dépose (m/s). */
  seuil: number;
}
export const GRAINS: Grain[] = [
  { id: 'galets', nom: 'Galets', taille: 'plus de 2 cm', seuil: 1.6 },
  { id: 'graviers', nom: 'Graviers', taille: 'de 2 mm à 2 cm', seuil: 0.8 },
  { id: 'sable', nom: 'Sable', taille: 'de 0,05 à 2 mm', seuil: 0.2 },
  { id: 'limon', nom: 'Limon', taille: 'de 2 à 50 µm', seuil: 0.02 },
  { id: 'argile', nom: 'Argile', taille: 'moins de 2 µm', seuil: 0.002 },
];
export const BORNES = { debit: [10, 600], pente: [0.2, 5] } as const;
export const COURS = { debit: 100, pente: 1 };
/** Vitesse relative le long du trajet : 0 la montagne, 1 le large (échelle logarithmique entre les points). */
const FREIN: [number, number][] = [
  [0, 1.5],
  [0.3, 1],
  [0.58, 0.6],
  [0.66, 0.25],
  [0.78, 0.03],
  [0.9, 0.003],
  [1, 0.0006],
];
export type Zone = 'torrent' | 'riviere' | 'embouchure' | 'large';
export const ZONES: { id: Zone; nom: string; de: number; a: number }[] = [
  { id: 'torrent', nom: 'Torrent', de: 0, a: 0.3 },
  { id: 'riviere', nom: 'Rivière', de: 0.3, a: 0.58 },
  { id: 'embouchure', nom: 'Embouchure', de: 0.58, a: 0.76 },
  { id: 'large', nom: 'Large', de: 0.76, a: 1.0001 },
];
export const zone = (s: number) => ZONES.find((z) => s < z.a) ?? ZONES[3];
const force = (debit: number, pente: number) => 1.9 * (debit / 100) ** 0.35 * pente ** 0.35;
export function vitesse(debit: number, pente: number, s: number) {
  const i = Math.max(1, FREIN.findIndex(([x]) => s <= x));
  const [[x0, a], [x1, b]] = [FREIN[i - 1], FREIN[i]];
  return force(debit, pente) * Math.exp(Math.log(a) + (Math.log(b / a) * (s - x0)) / (x1 - x0));
}
/** Endroit (0 à 1) où un grain se dépose : le premier où l'eau est trop lente pour le porter. */
export function depot(debit: number, pente: number, seuil: number) {
  if (vitesse(debit, pente, 0) <= seuil) return 0;
  let [a, b] = [0, 1];
  if (vitesse(debit, pente, 1) > seuil) return 1;
  for (let i = 0; i < 40; i++) {
    const m = (a + b) / 2;
    if (vitesse(debit, pente, m) > seuil) a = m;
    else b = m;
  }
  return (a + b) / 2;
}
export interface Depot {
  s: number;
  zone: Zone;
}
export const trier = (debit: number, pente: number) => Object.fromEntries(GRAINS.map((g) => [g.id, { s: depot(debit, pente, g.seuil), zone: zone(depot(debit, pente, g.seuil)).id }])) as Record<Classe, Depot>;

// ——— L'usure d'un grain ———————————————————————————————————————————————————————————————————————————

export type Agent = 'eau' | 'vent';
export type TypeGrain = 'non-use' | 'peu-use' | 'emousse-luisant' | 'rond-mat';
export const TYPES_GRAIN: Record<TypeGrain, { nom: string; texte: string }> = {
  'non-use': { nom: 'Non usé', texte: 'Arêtes vives, pointes : le grain n’a presque pas voyagé.' },
  'peu-use': { nom: 'Peu usé', texte: 'Les arêtes commencent à s’arrondir. Le voyage continue.' },
  'emousse-luisant': { nom: 'Émoussé-luisant', texte: 'Arrondi et brillant : l’eau l’a roulé et poli longtemps.' },
  'rond-mat': { nom: 'Rond-mat', texte: 'Rond et dépoli : poussé par le vent, il a reçu des milliers de petits chocs.' },
};
export const DISTANCE_MAX = 1000;
/** Usure du grain, de 0 (arêtes vives) à 1 (arrondi). Le vent use plus vite que l'eau. */
export const usure = (agent: Agent, km: number) => 1 - Math.exp(-km / (agent === 'vent' ? 150 : 400));
export function typeGrain(agent: Agent, km: number): TypeGrain {
  const u = usure(agent, km);
  return u < 0.3 ? 'non-use' : u < 0.6 ? 'peu-use' : agent === 'vent' ? 'rond-mat' : 'emousse-luisant';
}
export type IdSable = 'plage' | 'dune' | 'granite';
export const SABLES: { id: IdSable; nom: string; numero: number; reponse: TypeGrain; indice: string }[] = [
  { id: 'plage', nom: 'Sable de la plage', numero: 1, reponse: 'emousse-luisant', indice: 'Ses grains brillent : ils ont été polis.' },
  { id: 'granite', nom: 'Sable pris au pied d’un granite', numero: 2, reponse: 'non-use', indice: 'Ses grains ont encore des pointes.' },
  { id: 'dune', nom: 'Sable d’une dune', numero: 3, reponse: 'rond-mat', indice: 'Ses grains sont ronds mais ne brillent pas.' },
];
export const REPONSES_SABLE: TypeGrain[] = ['non-use', 'emousse-luisant', 'rond-mat'];

// ——— Le bassin ————————————————————————————————————————————————————————————————————————————————————

export type TypeCouche = 'galets' | 'sable' | 'argile' | 'coquilles' | 'sel';
export interface ModeleCouche {
  id: TypeCouche;
  /** Situation qui produit le dépôt. */
  situation: string;
  depot: string;
  roche: string;
  origine: Origine;
  texte: string;
  /** Épaisseur déposée (m), part perdue par tassement, durée du dépôt (milliers d'années). */
  epaisseur: number;
  tassement: number;
  duree: number;
}
export type Origine = 'detritique' | 'biologique' | 'chimique';
export const ORIGINES: { id: Origine; nom: string; texte: string }[] = [
  { id: 'detritique', nom: 'détritique', texte: 'des débris d’autres roches, transportés puis déposés' },
  { id: 'biologique', nom: 'biologique', texte: 'des restes d’êtres vivants' },
  { id: 'chimique', nom: 'chimique', texte: 'des substances dissoutes dans l’eau, qui se déposent' },
];
export const COUCHES: ModeleCouche[] = [
  { id: 'galets', situation: 'Grande crue', depot: 'galets', roche: 'conglomérat', origine: 'detritique', texte: 'Un courant très fort apporte des galets.', epaisseur: 6, tassement: 0.08, duree: 5 },
  { id: 'sable', situation: 'Courant moyen', depot: 'sable', roche: 'grès', origine: 'detritique', texte: 'Le courant porte le sable jusqu’au bassin et le laisse au fond.', epaisseur: 8, tassement: 0.18, duree: 20 },
  { id: 'argile', situation: 'Eau calme', depot: 'boue argileuse', roche: 'argile compacte', origine: 'detritique', texte: 'Dans l’eau presque immobile, les particules les plus fines finissent par tomber.', epaisseur: 9, tassement: 0.5, duree: 60 },
  { id: 'coquilles', situation: 'Mer chaude et claire', depot: 'débris de coquilles', roche: 'calcaire coquillier', origine: 'biologique', texte: 'Des coquillages vivent et meurent ici. Leurs coquilles s’accumulent au fond.', epaisseur: 7, tassement: 0.25, duree: 80 },
  { id: 'sel', situation: 'Évaporation', depot: 'cristaux de sel', roche: 'sel gemme', origine: 'chimique', texte: 'La mer se retire, l’eau s’évapore : le sel dissous forme des cristaux.', epaisseur: 5, tassement: 0.05, duree: 10 },
];
export const COUCHES_MAX = 7;
export const ENFOUISSEMENT_MAX = 3000;
export const couche = (id: TypeCouche) => COUCHES.find((c) => c.id === id)!;
/** Tassement (0 à 1) et cimentation (0 à 1) selon la profondeur d'enfouissement (m). */
export const tasse = (m: number) => 1 - Math.exp(-m / 800);
export const cimente = (m: number) => borne((m - 500) / 1500, 0, 1);
export const estRoche = (m: number) => m >= 2000;
export interface Strate {
  type: TypeCouche;
  /** Base et sommet au-dessus du fond du bassin (m), âge du dépôt (milliers d'années avant la dernière couche). */
  de: number;
  a: number;
  age: number;
}
export function empiler(pile: TypeCouche[], enfoui: number): Strate[] {
  let y = 0;
  const total = pile.reduce((t, id) => t + couche(id).duree, 0);
  let t = 0;
  return pile.map((type) => {
    const c = couche(type);
    const e = c.epaisseur * (1 - c.tassement * tasse(enfoui));
    const s = { type, de: y, a: y + e, age: total - t };
    y += e;
    t += c.duree;
    return s;
  });
}

// ——— Cinq roches ——————————————————————————————————————————————————————————————————————————————————

export type IdRoche = 'gres' | 'argile' | 'calcaire' | 'craie' | 'sel-gemme';
export type Test = 'loupe' | 'acide' | 'acier' | 'eau';
export const TESTS: Test[] = ['loupe', 'acide', 'acier', 'eau'];
export const ROCHES: { id: IdRoche; nom: string; origine: Origine; formation: string }[] = (['gres', 'argile', 'calcaire', 'craie', 'sel-gemme'] as const).map((id) => {
  const f = FICHES[id];
  return { id, nom: f.nom, formation: f.formation, origine: (f.origine === 'détritique' ? 'detritique' : f.origine === 'chimique' ? 'chimique' : 'biologique') as Origine };
});
export const roche = (id: IdRoche) => ROCHES.find((r) => r.id === id)!;

// ——— Montage ——————————————————————————————————————————————————————————————————————————————————————

export interface Sediments {
  poste: Poste;
  debit: number;
  pente: number;
  suivi: Classe;
  lache: boolean;
  agent: Agent;
  km: number;
  /** Réponses données pour les trois sables. */
  sables: Partial<Record<IdSable, TypeGrain>>;
  pile: TypeCouche[];
  enfoui: number;
  roche: IdRoche;
  test: Test;
  /** Tests faits, sous la forme « roche-test ». */
  faits: string[];
  origines: Partial<Record<IdRoche, Origine>>;
}
export const sedimentsInitiaux = (): Sediments => ({ poste: 'voyage', ...COURS, suivi: 'sable', lache: false, agent: 'eau', km: 0, sables: {}, pile: [], enfoui: 0, roche: 'gres', test: 'loupe', faits: [], origines: {} });
export const changerPoste = (s: Sediments, poste: Poste): Sediments => ({ ...s, poste });
/** Changer la rivière emporte les anciens dépôts : il faut lâcher de nouveaux grains. */
export const changerRiviere = (s: Sediments, x: Partial<{ debit: number; pente: number }>): Sediments => ({
  ...s,
  debit: borne(Math.round(x.debit ?? s.debit), ...BORNES.debit),
  pente: borne(Math.round((x.pente ?? s.pente) * 10) / 10, ...BORNES.pente),
  lache: false,
});
export const lacher = (s: Sediments): Sediments => ({ ...s, lache: true });
export const suivre = (s: Sediments, suivi: Classe): Sediments => ({ ...s, suivi });
export const changerAgent = (s: Sediments, agent: Agent): Sediments => (agent === s.agent ? s : { ...s, agent, km: 0 });
export const changerKm = (s: Sediments, km: number): Sediments => ({ ...s, km: borne(Math.round(km / 10) * 10, 0, DISTANCE_MAX) });
export const nommerSable = (s: Sediments, id: IdSable, t: TypeGrain): Sediments => ({ ...s, sables: { ...s.sables, [id]: t } });
export const sablesJustes = (s: Sediments) => SABLES.filter((x) => s.sables[x.id] === x.reponse).length;
/** Un dépôt ne se fait que dans l'eau : un bassin enfoui n'en reçoit plus. */
export const deposer = (s: Sediments, t: TypeCouche): Sediments => (s.enfoui > 0 || s.pile.length >= COUCHES_MAX ? s : { ...s, pile: [...s.pile, t] });
export const retirer = (s: Sediments): Sediments => (s.enfoui > 0 ? s : { ...s, pile: s.pile.slice(0, -1) });
export const viderBassin = (s: Sediments): Sediments => ({ ...s, pile: [], enfoui: 0 });
export const enfouir = (s: Sediments, m: number): Sediments => (s.pile.length ? { ...s, enfoui: borne(Math.round(m / 100) * 100, 0, ENFOUISSEMENT_MAX) } : s);
export const choisirRoche = (s: Sediments, r: IdRoche): Sediments => ({ ...s, roche: r });
export const tester = (s: Sediments, test: Test): Sediments => {
  const cle = `${s.roche}-${test}`;
  return { ...s, test, faits: s.faits.includes(cle) ? s.faits : [...s.faits, cle] };
};
export const testsDe = (s: Sediments, r: IdRoche) => TESTS.filter((t) => s.faits.includes(`${r}-${t}`));
export const dire = (s: Sediments, r: IdRoche, o: Origine): Sediments => ({ ...s, origines: { ...s.origines, [r]: o } });
export const originesJustes = (s: Sediments) => ROCHES.every((r) => s.origines[r.id] === r.origine);
