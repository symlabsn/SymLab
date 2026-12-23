/**
 * Reproduction de la poule, de la vache et du criquet (SVT 5e, L6). Quatre postes : reconnaître le
 * mâle et la femelle, suivre la fécondation, suivre le développement jour après jour, ranger et
 * comparer les cycles sur trois lignes du temps. Durées, tailles et sources : voir
 * docs/lab/modeles/reproduction.md. Fonctions pures.
 */
export const VERSION_MODELE_REPRODUCTION = '1.0.0';

export type Espece = 'poule' | 'vache' | 'criquet';
export type Poste = 'couples' | 'fecondation' | 'developpement' | 'frise';
export type Sexe = 'male' | 'femelle';
export type Individu = 'a' | 'b';
export type Vue = 'dehors' | 'mirage' | 'dedans';
export type Gamete = 'ovule' | 'spermatozoide';
export type Mode = 'ovipare' | 'vivipare';
export type Developpement = 'direct' | 'indirect';
export const ESPECES: Espece[] = ['poule', 'vache', 'criquet'];

// ——— Mâle et femelle ——————————————————————————————————————————————————————————————————————————

export interface Indice {
  id: string;
  nom: string;
  porteur: Individu;
  /** Sexe reconnu par ce caractère ; null : les deux sexes l'ont, il ne sert pas à trier. */
  sexe: Sexe | null;
  texte: string;
}
export const COUPLES: Record<Espece, { a: Sexe; b: Sexe; noms: Record<Sexe, string>; indices: Indice[] }> = {
  poule: {
    a: 'femelle',
    b: 'male',
    noms: { male: 'le coq', femelle: 'la poule' },
    indices: [
      { id: 'crete', nom: 'Grande crête', porteur: 'b', sexe: 'male', texte: 'Crête haute et longs barbillons : c’est un caractère sexuel secondaire du coq.' },
      { id: 'faucilles', nom: 'Queue en faucilles', porteur: 'b', sexe: 'male', texte: 'De longues plumes recourbées retombent de la queue du coq. Celle de la poule est courte.' },
      { id: 'ergots', nom: 'Ergots', porteur: 'b', sexe: 'male', texte: 'L’ergot est une pointe dure à l’arrière de la patte du coq. Il s’en sert pour se battre.' },
      { id: 'petite-crete', nom: 'Petite crête', porteur: 'a', sexe: 'femelle', texte: 'Petite crête, queue courte, plumage plus terne : c’est une poule.' },
      { id: 'bec', nom: 'Bec', porteur: 'a', sexe: null, texte: 'Le coq et la poule ont tous les deux un bec : il ne permet pas de les distinguer.' },
    ],
  },
  vache: {
    a: 'male',
    b: 'femelle',
    noms: { male: 'le taureau', femelle: 'la vache' },
    indices: [
      { id: 'cou', nom: 'Bosse et cou épais', porteur: 'a', sexe: 'male', texte: 'Le taureau est plus massif : bosse haute, cou épais, poitrail large.' },
      { id: 'bourses', nom: 'Bourses', porteur: 'a', sexe: 'male', texte: 'Les bourses contiennent les testicules, organes reproducteurs du mâle : c’est un caractère sexuel primaire.' },
      { id: 'mamelle', nom: 'Mamelle', porteur: 'b', sexe: 'femelle', texte: 'La mamelle de la vache donne le lait qui nourrit le veau : caractère sexuel secondaire de la femelle.' },
      { id: 'cornes', nom: 'Cornes', porteur: 'b', sexe: null, texte: 'Chez le zébu gobra, le taureau et la vache portent tous les deux des cornes : ce n’est pas un bon indice.' },
    ],
  },
  criquet: {
    a: 'femelle',
    b: 'male',
    noms: { male: 'le criquet mâle', femelle: 'le criquet femelle' },
    indices: [
      { id: 'tariere', nom: 'Tarière', porteur: 'a', sexe: 'femelle', texte: 'L’abdomen de la femelle se termine par quatre pointes dures, la tarière : elle creuse le sol pour y pondre.' },
      { id: 'taille', nom: 'Grande taille', porteur: 'a', sexe: 'femelle', texte: 'La femelle (5 à 6 cm) est plus grande que le mâle (4,5 à 5 cm).' },
      { id: 'bout', nom: 'Abdomen arrondi', porteur: 'b', sexe: 'male', texte: 'L’abdomen du mâle se termine sans pointes : pas de tarière.' },
      { id: 'antennes', nom: 'Antennes', porteur: 'b', sexe: null, texte: 'Les deux ont des antennes courtes : elles ne permettent pas de distinguer les sexes.' },
    ],
  },
};
export const cleSexe = (e: Espece, i: Individu) => `${e}-${i}`;

// ——— Gamètes et fécondation ————————————————————————————————————————————————————————————————————

/** Étapes : 0 gamètes à nommer, 1 nommés, 2 fécondation faite, puis cellule-œuf divisée (3, 4, 5). */
export const ETAPE_MAX = 5;
export const CELLULES = (etape: number) => (etape < 2 ? 0 : 2 ** (etape - 2));
export const GAMETES: Record<Espece, { ovule: string; spermatozoide: string; lieu: string; ovuleMm: number; spermeMm: number | null }> = {
  poule: { ovule: 'L’ovule de la poule est le jaune de l’œuf : une seule cellule géante, chargée de réserves.', spermatozoide: 'Les spermatozoïdes du coq sont minuscules et mobiles : ils nagent grâce à leur flagelle.', lieu: 'dans le corps de la poule, avant que le blanc et la coquille se forment', ovuleMm: 32, spermeMm: 0.1 },
  vache: { ovule: 'L’ovule de la vache est rond, immobile, et tout juste visible à l’œil nu.', spermatozoide: 'Les spermatozoïdes du taureau sont bien plus petits que l’ovule. Ils nagent vers lui.', lieu: 'dans le corps de la vache, dans un conduit qui mène à l’utérus', ovuleMm: 0.13, spermeMm: 0.07 },
  criquet: { ovule: 'L’ovule du criquet est allongé, avec un petit passage à un bout pour le spermatozoïde.', spermatozoide: 'Les spermatozoïdes du criquet sont très fins. La femelle les garde en réserve dans son corps.', lieu: 'dans le corps de la femelle, juste avant la ponte', ovuleMm: 7, spermeMm: null },
};

// ——— Développement —————————————————————————————————————————————————————————————————————————————

const interp = (t: [number, number][], x: number) => {
  if (x <= t[0][0]) return t[0][1];
  for (let i = 1; i < t.length; i++) if (x <= t[i][0]) return t[i - 1][1] + ((t[i][1] - t[i - 1][1]) * (x - t[i - 1][0])) / (t[i][0] - t[i - 1][0]);
  return t[t.length - 1][1];
};
/** Même chose sur une courbe de croissance : on interpole les logarithmes. */
const interpLog = (t: [number, number][], x: number) => Math.exp(interp(t.map(([a, b]) => [a, Math.log(b)]), x));

export const COUVAISON = 21;
export const JOURS_POULE = 25;
export const GESTATION = 285;
export const JOURS_VACHE = 300;
/** Couveuse : entre ces températures, l'embryon se développe. */
export const COUVEUSE = { min: 20, max: 42, basse: 36.5, haute: 38.8, normale: 37.5 };
/** Jour où un embryon trop froid ou trop chaud s'arrête. */
export const JOUR_ARRET = 3;
export const couveuseBonne = (t: number) => t >= COUVEUSE.basse && t <= COUVEUSE.haute;

/** Masse de l'embryon de poulet (g), pour un œuf d'environ 55 g. */
export const masseEmbryon = (j: number) => (j < 3 ? 0 : interpLog([[3, 0.02], [6, 0.25], [10, 2.2], [13, 5.8], [18, 23], [21, 36], [25, 45]], j));
/** Longueur du fœtus de vache (cm), du sommet de la tête à la base de la queue. */
export const longueurFoetus = (j: number) => (j < 15 ? 0 : interpLog([[15, 0.2], [30, 1], [60, 6.5], [91, 14], [122, 24], [152, 35], [183, 50], [213, 70], [244, 90], [285, 95]], j));

/** Durée d'incubation des œufs de criquet dans le sol (jours), selon la température du sol. */
export const SOL_CRIQUET = { min: 14, max: 36, seuil: 15, somme: 200 };
export const incubationCriquet = (t: number) => (t <= SOL_CRIQUET.seuil ? Infinity : SOL_CRIQUET.somme / (t - SOL_CRIQUET.seuil));
/** Durée des cinq stades larvaires (jours) et taille du criquet à chaque stade, puis adulte (mm). */
export const LARVES = [6, 6, 6, 7, 10];
export const DUREE_LARVE = LARVES.reduce((a, b) => a + b, 0);
export const TAILLES_CRIQUET = [10, 14, 20, 28, 40, 55];
export const JOURS_CRIQUET = 120;

export const joursMax: Record<Espece, number> = { poule: JOURS_POULE, vache: JOURS_VACHE, criquet: JOURS_CRIQUET };

export interface Stade {
  id: string;
  nom: string;
  texte: string;
}
export interface EtatCriquet {
  phase: 'oeuf' | 'larve' | 'adulte' | 'arrete';
  /** Avancée de l'œuf (0 à 1), numéro de larve (1 à 5), avancée dans le stade (0 à 1). */
  part: number;
  larve: number;
}
export function etatCriquet(j: number, t: number): EtatCriquet {
  const d = incubationCriquet(t);
  if (!Number.isFinite(d)) return { phase: 'arrete', part: 0, larve: 0 };
  if (j < d) return { phase: 'oeuf', part: j / d, larve: 0 };
  let r = j - d;
  for (let k = 0; k < LARVES.length; k++) {
    if (r < LARVES[k]) return { phase: 'larve', part: r / LARVES[k], larve: k + 1 };
    r -= LARVES[k];
  }
  return { phase: 'adulte', part: Math.min(1, r / 20), larve: 0 };
}
export function stadePoule(j: number, temperature: number, feconde = true): Stade {
  if (!feconde) return { id: 'clair', nom: 'Œuf non fécondé', texte: 'Pas de fécondation, pas de cellule-œuf : rien ne se développe. L’œuf reste clair.' };
  if (!couveuseBonne(temperature) && j > JOUR_ARRET) return { id: 'arrete', nom: 'Développement arrêté', texte: `À ${String(temperature).replace('.', ',')} °C, l’embryon ne se développe plus. La poule qui couve garde ses œufs vers 37,5 °C.` };
  if (j < 2) return { id: 'disque', nom: 'Disque germinatif', texte: 'Les cellules se multiplient dans la petite tache claire, à la surface du jaune.' };
  if (j < 4) return { id: 'coeur', nom: 'Le cœur bat', texte: 'Le cœur bat dès le 2e jour. Des vaisseaux s’étalent sur le jaune et y prennent les réserves.' };
  if (j < 8) return { id: 'bourgeons', nom: 'Jeune embryon', texte: 'Gros œil sombre, bourgeons des ailes et des pattes : l’embryon flotte dans une poche de liquide.' };
  if (j < 14) return { id: 'membres', nom: 'Embryon formé', texte: 'Bec, ailes et pattes sont reconnaissables. Le duvet commence à pousser vers le 10e jour.' };
  if (j < 20) return { id: 'duvet', nom: 'Poussin en duvet', texte: 'Le poussin remplit peu à peu la coquille. Le blanc a disparu, le jaune diminue.' };
  if (j < COUVAISON) return { id: 'beche', nom: 'Il bêche la coquille', texte: 'Le bec perce la chambre à air, puis la coquille : le poussin respire avec ses poumons.' };
  return { id: 'poussin', nom: 'Éclosion', texte: 'Le poussin ressemble déjà à une petite poule : c’est un développement direct.' };
}
export function stadeVache(j: number): Stade {
  if (j < 15) return { id: 'cellules', nom: 'Amas de cellules', texte: 'La cellule-œuf se divise et arrive dans l’utérus. Elle est encore presque invisible.' };
  if (j < 45) return { id: 'embryon', nom: 'Embryon', texte: 'Le cœur bat vers le 21e jour. Le placenta commence à relier l’embryon à sa mère.' };
  if (j < 150) return { id: 'foetus', nom: 'Fœtus', texte: 'Tous les organes sont formés. Le fœtus grandit, nourri par la mère à travers le placenta.' };
  if (j < GESTATION) return { id: 'poils', nom: 'Fœtus de plus de 5 mois', texte: 'Il grossit très vite. Les poils apparaissent, puis recouvrent tout le corps.' };
  return { id: 'veau', nom: 'Naissance du veau', texte: 'Le veau naît vivant, se lève et tète sa mère. Il ressemble à un petit adulte : développement direct.' };
}
export function stadeCriquet(j: number, t: number): Stade {
  const e = etatCriquet(j, t);
  if (e.phase === 'arrete') return { id: 'arrete', nom: 'Œufs au repos', texte: 'Le sol est trop froid (15 °C ou moins) : les œufs ne se développent pas.' };
  if (e.phase === 'oeuf') return e.part < 0.12 ? { id: 'ponte', nom: 'Ponte dans le sol', texte: 'La femelle enfonce son abdomen à une dizaine de centimètres et pond ses œufs groupés, coiffés d’un bouchon de mousse.' } : { id: 'oeuf', nom: 'Œufs dans le sol humide', texte: 'Les œufs absorbent de l’eau et gonflent. Plus le sol est chaud, plus l’éclosion est rapide.' };
  if (e.phase === 'larve') return e.larve < 4 ? { id: 'larve', nom: `Larve, stade ${e.larve}`, texte: 'La larve n’a pas d’ailes. Sa cuticule rigide ne grandit pas : elle doit muer pour grossir.' } : { id: 'moignons', nom: `Larve, stade ${e.larve}`, texte: 'De petits moignons d’ailes sont visibles sur le dos. Encore une ou deux mues avant l’adulte.' };
  return { id: 'adulte', nom: 'Adulte ailé', texte: 'Après la dernière mue, l’adulte vole. Il pourra se reproduire quelques semaines plus tard.' };
}

export interface Structure {
  id: string;
  nom: string;
  role: string;
  /** Jours où la structure est visible, pour l'œuf et la vache. */
  de?: number;
  a?: number;
}
export const STRUCTURES: Record<Espece, Structure[]> = {
  poule: [
    { id: 'coquille', nom: 'Coquille', role: 'Dure et percée de pores : elle protège l’embryon et laisse passer les gaz.', a: COUVAISON },
    { id: 'chambre', nom: 'Chambre à air', role: 'Réserve d’air au gros bout, qui grandit pendant la couvaison.', a: COUVAISON },
    { id: 'blanc', nom: 'Blanc', role: 'Réserve d’eau et de protides ; il amortit les chocs.', a: 14 },
    { id: 'jaune', nom: 'Jaune', role: 'Réserves de lipides et de protides : il nourrit l’embryon.', a: 20 },
    { id: 'vaisseaux', nom: 'Vaisseaux', role: 'Ils apportent à l’embryon la nourriture du jaune et le dioxygène.', de: 3, a: 14 },
    { id: 'embryon', nom: 'Embryon', role: 'Le futur poussin.', de: 2, a: COUVAISON },
  ],
  vache: [
    { id: 'uterus', nom: 'Utérus', role: 'Organe de la mère où se développe le petit. Sa paroi s’étire pendant la gestation.', a: GESTATION },
    { id: 'placenta', nom: 'Placenta', role: 'Zone d’échanges : la nourriture et le dioxygène passent du sang de la mère à celui du fœtus, sans que les sangs se mélangent.', de: 25, a: GESTATION },
    { id: 'cordon', nom: 'Cordon ombilical', role: 'Ses vaisseaux relient le fœtus au placenta.', de: 25, a: GESTATION },
    { id: 'liquide', nom: 'Poche de liquide', role: 'Le fœtus y flotte, à l’abri des chocs.', de: 20, a: GESTATION },
    { id: 'foetus', nom: 'Fœtus', role: 'Le futur veau.', de: 15, a: GESTATION },
  ],
  criquet: [
    { id: 'oeufs', nom: 'Œufs groupés', role: 'De 60 à 150 œufs allongés, collés ensemble : la ponte.' },
    { id: 'bouchon', nom: 'Bouchon de mousse', role: 'Il ferme le trou de ponte, garde l’humidité et sert de sortie aux larves.' },
    { id: 'cuticule', nom: 'Ancienne cuticule', role: 'Enveloppe vide laissée par la larve à chaque mue.' },
    { id: 'moignons', nom: 'Moignons d’ailes', role: 'Futures ailes, repliées dans un étui jusqu’à la dernière mue.' },
    { id: 'ailes', nom: 'Ailes', role: 'L’adulte seul a de vraies ailes : il peut voler.' },
  ],
};
/** Structures visibles en ce moment, pour l'espèce suivie. */
export function structuresVisibles(r: Reproduction): string[] {
  const j = r.jours[r.espece];
  if (r.espece === 'criquet') {
    const e = etatCriquet(j, r.sol);
    if (e.phase === 'oeuf' || e.phase === 'arrete') return ['oeufs', 'bouchon'];
    if (e.phase === 'adulte') return ['ailes', 'cuticule'];
    return [...(e.larve > 1 ? ['cuticule'] : []), ...(e.larve >= 4 ? ['moignons'] : [])];
  }
  if (r.espece === 'poule') {
    if (r.vue === 'dehors') return j < COUVAISON ? ['coquille'] : [];
    const vivant = couveuseBonne(r.temperature);
    const jj = vivant ? j : Math.min(j, JOUR_ARRET);
    return STRUCTURES.poule.filter((s) => j < COUVAISON && jj >= (s.de ?? 0) && jj < (s.a ?? 999)).map((s) => s.id).filter((s) => r.vue === 'dedans' || s === 'chambre' || s === 'coquille' || s === 'vaisseaux' || s === 'embryon');
  }
  return r.vue === 'dedans' ? STRUCTURES.vache.filter((s) => j >= (s.de ?? 0) && j < (s.a ?? 999)).map((s) => s.id) : [];
}

// ——— Lignes du temps ———————————————————————————————————————————————————————————————————————————

export interface Carte {
  id: string;
  nom: string;
  /** Jour après la fécondation, pour la mise à l'échelle. */
  jour: number;
}
export const CYCLES: Record<Espece, Carte[]> = {
  poule: [
    { id: 'fecondation', nom: 'Fécondation', jour: 0 },
    { id: 'ponte', nom: 'Ponte de l’œuf', jour: 1 },
    { id: 'embryon', nom: 'Embryon dans l’œuf couvé', jour: 8 },
    { id: 'eclosion', nom: 'Éclosion du poussin', jour: 22 },
    { id: 'jeune', nom: 'Jeune poulet', jour: 75 },
    { id: 'adulte', nom: 'Adultes', jour: 197 },
  ],
  vache: [
    { id: 'fecondation', nom: 'Fécondation', jour: 0 },
    { id: 'embryon', nom: 'Embryon dans l’utérus', jour: 30 },
    { id: 'foetus', nom: 'Fœtus dans l’utérus', jour: 150 },
    { id: 'naissance', nom: 'Naissance du veau', jour: 285 },
    { id: 'tetee', nom: 'Le jeune grandit', jour: 550 },
    { id: 'adulte', nom: 'Adultes', jour: 1015 },
  ],
  criquet: [
    { id: 'fecondation', nom: 'Fécondation', jour: 0 },
    { id: 'ponte', nom: 'Ponte dans le sol', jour: 1 },
    { id: 'larve', nom: 'Éclosion : larve sans ailes', jour: 15 },
    { id: 'mue', nom: 'Mues : moignons d’ailes', jour: 38 },
    { id: 'imago', nom: 'Dernière mue : ailes', jour: 50 },
    { id: 'adulte', nom: 'Adultes qui se reproduisent', jour: 110 },
  ],
};
/** Ordre dans lequel les maquettes attendent sur la table (mélangées, toujours les mêmes). */
export const MELANGE: Record<Espece, number[]> = { poule: [3, 0, 5, 2, 4, 1], vache: [2, 5, 3, 0, 4, 1], criquet: [4, 1, 5, 2, 0, 3] };
/** Phases du cycle (jours) : dans la mère, dans l'œuf pondu, jeune. */
export const PHASES: Record<Espece, { mere: number; oeuf: number; jeune: number }> = {
  poule: { mere: 1, oeuf: 21, jeune: 175 },
  vache: { mere: 285, oeuf: 0, jeune: 730 },
  criquet: { mere: 1, oeuf: 14, jeune: 95 },
};
export const dureeCycle = (e: Espece) => PHASES[e].mere + PHASES[e].oeuf + PHASES[e].jeune;
export const BILAN: Record<Espece, { mode: Mode; developpement: Developpement }> = {
  poule: { mode: 'ovipare', developpement: 'direct' },
  vache: { mode: 'vivipare', developpement: 'direct' },
  criquet: { mode: 'ovipare', developpement: 'indirect' },
};

// ——— Montage ————————————————————————————————————————————————————————————————————————————————————

export interface Reproduction {
  poste: Poste;
  espece: Espece;
  /** Indices touchés, sous la forme « poule:crete ». */
  indices: string[];
  /** Sexe noté pour chaque individu (clé « poule-a »). */
  sexes: Record<string, Sexe>;
  /** Étape de la fécondation, par espèce. */
  etapes: Record<Espece, number>;
  jours: Record<Espece, number>;
  vue: Vue;
  temperature: number;
  sol: number;
  /** Œuf désigné comme non fécondé (1 ou 2) après le mirage ; le témoin est l'œuf 2. */
  designe: 1 | 2 | null;
  /** Structures touchées, sous la forme « vache:placenta ». */
  structures: string[];
  /** Cartes bien placées, par espèce, et nombre d'essais faux. */
  ordre: Record<Espece, number>;
  erreurs: Record<Espece, number>;
  echelle: boolean;
  bilan: Record<string, string>;
}
export const reproductionInitiale = (): Reproduction => ({
  poste: 'couples',
  espece: 'poule',
  indices: [],
  sexes: {},
  etapes: { poule: 0, vache: 0, criquet: 0 },
  jours: { poule: 0, vache: 0, criquet: 0 },
  vue: 'dehors',
  temperature: COUVEUSE.normale,
  sol: 29,
  designe: null,
  structures: [],
  ordre: { poule: 0, vache: 0, criquet: 0 },
  erreurs: { poule: 0, vache: 0, criquet: 0 },
  echelle: false,
  bilan: {},
});
const borne = (x: number, a: number, b: number) => Math.min(b, Math.max(a, x));
const ajouter = (l: string[], x: string) => (l.includes(x) ? l : [...l, x]);

export const changerPoste = (r: Reproduction, poste: Poste): Reproduction => ({ ...r, poste });
export const choisirEspece = (r: Reproduction, espece: Espece): Reproduction => ({ ...r, espece, vue: espece === 'criquet' || r.espece === espece ? r.vue : 'dehors' });
export const toucherIndice = (r: Reproduction, id: string): Reproduction => (COUPLES[r.espece].indices.some((i) => i.id === id) ? { ...r, indices: ajouter(r.indices, `${r.espece}:${id}`) } : r);
export const noterSexe = (r: Reproduction, i: Individu, sexe: Sexe): Reproduction => ({ ...r, sexes: { ...r.sexes, [cleSexe(r.espece, i)]: sexe } });
export const sexeJuste = (r: Reproduction, e: Espece, i: Individu) => r.sexes[cleSexe(e, i)] === COUPLES[e][i];
export const indicesUtiles = (r: Reproduction, e: Espece) => COUPLES[e].indices.filter((i) => i.sexe && r.indices.includes(`${e}:${i.id}`)).length;
export const coupleReconnu = (r: Reproduction, e: Espece) => sexeJuste(r, e, 'a') && sexeJuste(r, e, 'b') && indicesUtiles(r, e) >= 2;

export const nommerGametes = (r: Reproduction): Reproduction => (r.etapes[r.espece] === 0 ? { ...r, etapes: { ...r.etapes, [r.espece]: 1 } } : r);
export const feconder = (r: Reproduction): Reproduction => (r.etapes[r.espece] === 1 ? { ...r, etapes: { ...r.etapes, [r.espece]: 2 } } : r);
export const diviser = (r: Reproduction): Reproduction => (r.etapes[r.espece] >= 2 ? { ...r, etapes: { ...r.etapes, [r.espece]: Math.min(ETAPE_MAX, r.etapes[r.espece] + 1) } } : r);
export const refaireFecondation = (r: Reproduction): Reproduction => ({ ...r, etapes: { ...r.etapes, [r.espece]: 0 } });

export const changerJour = (r: Reproduction, j: number): Reproduction => ({ ...r, jours: { ...r.jours, [r.espece]: borne(Math.round(j), 0, joursMax[r.espece]) } });
export const changerVue = (r: Reproduction, vue: Vue): Reproduction => ({ ...r, vue: r.espece === 'vache' && vue === 'mirage' ? 'dedans' : vue });
export const changerTemperature = (r: Reproduction, t: number): Reproduction => ({ ...r, temperature: borne(Math.round(t * 2) / 2, COUVEUSE.min, COUVEUSE.max) });
export const changerSol = (r: Reproduction, t: number): Reproduction => ({ ...r, sol: borne(Math.round(t), SOL_CRIQUET.min, SOL_CRIQUET.max) });
export const designer = (r: Reproduction, n: 1 | 2): Reproduction => ({ ...r, designe: n });
/** Le mirage ne tranche qu'une fois les vaisseaux développés, dans une bonne couveuse. */
export const mirageLisible = (r: Reproduction) => r.vue !== 'dehors' && r.jours.poule >= 4 && r.jours.poule < COUVAISON && couveuseBonne(r.temperature);
export const toucherStructure = (r: Reproduction, id: string): Reproduction => (structuresVisibles(r).includes(id) ? { ...r, structures: ajouter(r.structures, `${r.espece}:${id}`) } : r);

/** Pose une carte sur la ligne : juste si c'est la suivante, sinon un essai faux de plus. */
export function poserCarte(r: Reproduction, id: string): Reproduction {
  const n = r.ordre[r.espece];
  const i = CYCLES[r.espece].findIndex((c) => c.id === id);
  if (i < n) return r;
  return i === n ? { ...r, ordre: { ...r.ordre, [r.espece]: n + 1 } } : { ...r, erreurs: { ...r.erreurs, [r.espece]: r.erreurs[r.espece] + 1 } };
}
export const melanger = (r: Reproduction): Reproduction => ({ ...r, ordre: { ...r.ordre, [r.espece]: 0 }, erreurs: { ...r.erreurs, [r.espece]: 0 }, echelle: false });
export const cycleComplet = (r: Reproduction, e: Espece) => r.ordre[e] === CYCLES[e].length;
export const basculerEchelle = (r: Reproduction): Reproduction => ({ ...r, echelle: !r.echelle });
export const noterBilan = (r: Reproduction, e: Espece, quoi: 'mode' | 'developpement', v: string): Reproduction => ({ ...r, bilan: { ...r.bilan, [`${e}-${quoi}`]: v } });
export const bilanJuste = (r: Reproduction, e: Espece) => r.bilan[`${e}-mode`] === BILAN[e].mode && r.bilan[`${e}-developpement`] === BILAN[e].developpement;

/** Taille ou masse mesurée au jour choisi : valeur, unité, précision d'affichage. */
export function tailleDuJour(r: Reproduction): { valeur: number; unite: 'g' | 'cm' | 'mm'; quoi: string } | null {
  const j = r.jours[r.espece];
  if (r.espece === 'poule') {
    if (!couveuseBonne(r.temperature) && j > JOUR_ARRET) return null;
    const m = masseEmbryon(j);
    return m ? { valeur: Number(m.toPrecision(2)), unite: 'g', quoi: j < COUVAISON ? 'masse de l’embryon' : 'masse du poussin' } : null;
  }
  if (r.espece === 'vache') {
    const l = longueurFoetus(j);
    return l ? { valeur: l < 10 ? Math.round(l * 10) / 10 : Math.round(l), unite: 'cm', quoi: j < GESTATION ? 'longueur du fœtus' : 'longueur du veau' } : null;
  }
  const e = etatCriquet(j, r.sol);
  if (e.phase === 'oeuf' || e.phase === 'arrete') return { valeur: Math.round((7 + 2 * Math.min(1, e.part * 2)) * 10) / 10, unite: 'mm', quoi: 'longueur d’un œuf' };
  return { valeur: TAILLES_CRIQUET[e.phase === 'adulte' ? 5 : e.larve - 1], unite: 'mm', quoi: e.phase === 'adulte' ? 'longueur de l’adulte' : 'longueur de la larve' };
}
export const stadeDuJour = (r: Reproduction): Stade => (r.espece === 'poule' ? stadePoule(r.jours.poule, r.temperature) : r.espece === 'vache' ? stadeVache(r.jours.vache) : stadeCriquet(r.jours.criquet, r.sol));
