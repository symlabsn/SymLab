/**
 * Modèle « régimes alimentaires » (SVT 5e, L3) : des outils de la bouche (dents, bec, pièces
 * buccales), les mouvements de la mâchoire, l'effet sur un aliment, le trajet dans le tube digestif
 * et la longueur de l'intestin. Ordres de grandeur, documentés dans docs/lab/modeles/regimes-alimentaires.md.
 */
export const VERSION_MODELE_REGIMES = '1.0.0';

export const ANIMAUX = ['vache', 'lion', 'homme', 'poule', 'epervier', 'criquet', 'moustique'] as const;
export type Animal = (typeof ANIMAUX)[number];
export const REGIMES = ['herbivore', 'carnivore', 'omnivore', 'liquide'] as const;
export type Regime = (typeof REGIMES)[number];
export const ALIMENTS = ['herbe', 'viande', 'graines', 'insecte', 'sang'] as const;
export type Aliment = (typeof ALIMENTS)[number];
export const MOUVEMENTS = ['vertical', 'lateral'] as const;
export type Mouvement = (typeof MOUVEMENTS)[number];
export type Outil = 'incisives' | 'bourrelet' | 'barre' | 'canines' | 'premolaires' | 'molaires' | 'carnassieres' | 'bec' | 'mandibules' | 'palpes' | 'trompe' | 'langue';
export type Poste = 'bouche' | 'digestion' | 'piste' | 'duo';

export interface FicheOutil {
  id: Outil;
  nom: string;
  role: string;
}
export interface FicheAnimal {
  nom: string;
  article: string;
  groupe: 'mammifère' | 'oiseau' | 'insecte';
  regime: Regime;
  menu: string;
  outils: FicheOutil[];
  /** Outil qui caractérise le mieux le régime (réponse du tableau d'adaptation). */
  cle: Outil;
  /** Mouvements permis par l'articulation ; null : la bouche ne mâche pas. */
  mouvements: Mouvement[];
  mouvementCle: Mouvement | 'aucun';
  /** Intestin déroulé et corps (bouche - base de la queue ; tête et tronc chez l'Homme), en mètres. */
  intestin: number | null;
  corps: number;
  digestion: { id: string; nom: string; role: string }[];
  duree: string;
}

const o = (id: Outil, nom: string, role: string): FicheOutil => ({ id, nom, role });
const d = (id: string, nom: string, role: string) => ({ id, nom, role });

export const INFO: Record<Animal, FicheAnimal> = {
  vache: {
    nom: 'Vache',
    article: 'la vache',
    groupe: 'mammifère',
    regime: 'herbivore',
    menu: 'de l’herbe, des feuilles, de la paille',
    outils: [
      o('incisives', 'Incisives du bas', 'Elles pincent l’herbe contre le bourrelet ; il n’y en a pas en haut.'),
      o('bourrelet', 'Bourrelet corné', 'Coussin dur à la place des incisives du haut.'),
      o('barre', 'Barre', 'Espace sans dents : la langue y range l’herbe.'),
      o('molaires', 'Molaires à crêtes', 'Larges râpes aux crêtes d’émail : elles broient l’herbe.'),
    ],
    cle: 'molaires',
    mouvements: ['lateral', 'vertical'],
    mouvementCle: 'lateral',
    intestin: 46,
    corps: 2.3,
    digestion: [
      d('bouche', 'Bouche', 'L’herbe est arrachée et avalée presque sans être mâchée.'),
      d('oesophage', 'Œsophage', 'Il conduit l’herbe vers l’estomac à quatre poches.'),
      d('panse', 'Panse', 'Énorme réserve : des micro-organismes y digèrent la cellulose.'),
      d('bonnet', 'Bonnet', 'Il forme des boulettes d’herbe humide.'),
      d('remontee', 'Retour vers la bouche', 'La boulette remonte par l’œsophage.'),
      d('rumination', 'Rumination', 'La vache, au repos, mâche longuement la boulette.'),
      d('descente', 'Œsophage', 'L’herbe bien broyée redescend.'),
      d('bonnet2', 'Bonnet', 'L’herbe fine passe vers le feuillet.'),
      d('feuillet', 'Feuillet', 'Ses lames absorbent de l’eau.'),
      d('caillette', 'Caillette', 'Le vrai estomac : ses sucs digestifs attaquent les aliments.'),
      d('grele', 'Intestin grêle', 'Très long : la digestion s’y termine et les nutriments passent dans le sang.'),
      d('gros', 'Gros intestin', 'Il récupère l’eau ; les restes forment la bouse.'),
    ],
    duree: '2 à 3 jours',
  },
  lion: {
    nom: 'Lion',
    article: 'le lion',
    groupe: 'mammifère',
    regime: 'carnivore',
    menu: 'de la viande : antilopes, buffles, phacochères',
    outils: [
      o('canines', 'Crocs (canines)', 'Longs et pointus : ils saisissent et tuent la proie.'),
      o('carnassieres', 'Carnassières', 'Deux lames qui se croisent : elles coupent la viande comme des ciseaux.'),
      o('incisives', 'Incisives', 'Petites : elles raclent la viande sur les os.'),
      o('premolaires', 'Prémolaires', 'Pointues : elles retiennent et cassent.'),
    ],
    cle: 'carnassieres',
    mouvements: ['vertical'],
    mouvementCle: 'vertical',
    intestin: 7,
    corps: 1.8,
    digestion: [
      d('bouche', 'Bouche', 'La viande est coupée en gros morceaux, avalés sans être mâchés.'),
      d('oesophage', 'Œsophage', 'Il conduit les morceaux vers l’estomac.'),
      d('estomac', 'Estomac', 'Une seule grande poche : ses sucs très acides attaquent la viande.'),
      d('grele', 'Intestin grêle', 'Court : la viande se digère facilement.'),
      d('gros', 'Gros intestin', 'Court et étroit : il récupère l’eau.'),
    ],
    duree: 'environ un jour',
  },
  homme: {
    nom: 'Homme',
    article: 'l’Homme',
    groupe: 'mammifère',
    regime: 'omnivore',
    menu: 'des végétaux et des animaux : mil, légumes, fruits, poisson, viande',
    outils: [
      o('incisives', 'Incisives', 'En biseau, en haut et en bas : elles coupent.'),
      o('canines', 'Canines', 'À peine pointues : elles aident à déchirer.'),
      o('premolaires', 'Prémolaires', 'Deux bosses : elles écrasent.'),
      o('molaires', 'Molaires à bosses', 'Quatre bosses arrondies : elles écrasent toutes sortes d’aliments.'),
    ],
    cle: 'molaires',
    mouvements: ['vertical', 'lateral'],
    mouvementCle: 'vertical',
    intestin: 7,
    corps: 0.9,
    digestion: [
      d('bouche', 'Bouche', 'Les aliments sont coupés, écrasés et mêlés à la salive.'),
      d('oesophage', 'Œsophage', 'Il conduit la bouchée vers l’estomac.'),
      d('estomac', 'Estomac', 'Une seule poche, qui brasse et mélange aux sucs digestifs.'),
      d('grele', 'Intestin grêle', 'De longueur moyenne : les nutriments passent dans le sang.'),
      d('gros', 'Gros intestin', 'Il récupère l’eau.'),
    ],
    duree: '1 à 2 jours',
  },
  poule: {
    nom: 'Poule',
    article: 'la poule',
    groupe: 'oiseau',
    regime: 'omnivore',
    menu: 'des graines, de l’herbe, des vers et des insectes',
    outils: [o('bec', 'Bec court et pointu', 'Une pince solide pour picorer ; il n’y a pas de dents.')],
    cle: 'bec',
    mouvements: ['vertical'],
    mouvementCle: 'vertical',
    intestin: 1.8,
    corps: 0.4,
    digestion: [
      d('bouche', 'Bec', 'Les graines sont avalées entières.'),
      d('oesophage', 'Œsophage', 'Il conduit les graines vers le jabot.'),
      d('jabot', 'Jabot', 'Une réserve où les graines ramollissent.'),
      d('oesophage2', 'Œsophage', 'Les graines repartent peu à peu.'),
      d('estomac', 'Estomac glandulaire', 'Il verse des sucs digestifs.'),
      d('gesier', 'Gésier', 'Un muscle puissant, avec de petits cailloux avalés : il broie à la place des dents.'),
      d('grele', 'Intestin grêle', 'Les nutriments passent dans le sang.'),
      d('gros', 'Gros intestin', 'Court ; il finit au cloaque.'),
    ],
    duree: 'moins d’un jour',
  },
  epervier: {
    nom: 'Épervier',
    article: 'l’épervier',
    groupe: 'oiseau',
    regime: 'carnivore',
    menu: 'de petits oiseaux, des lézards, des criquets',
    outils: [o('bec', 'Bec crochu', 'La pointe recourbée déchire la proie, tenue par les serres.')],
    cle: 'bec',
    mouvements: ['vertical'],
    mouvementCle: 'vertical',
    intestin: 0.6,
    corps: 0.25,
    digestion: [
      d('bouche', 'Bec', 'La proie est déchirée en lambeaux.'),
      d('oesophage', 'Œsophage', 'Il conduit les lambeaux vers le jabot.'),
      d('jabot', 'Jabot', 'Petite réserve de viande.'),
      d('oesophage2', 'Œsophage', 'La viande continue sa descente.'),
      d('estomac', 'Estomac', 'Des sucs très acides attaquent la viande.'),
      d('gesier', 'Gésier', 'Mince : il retient plumes et os, recrachés en pelote.'),
      d('grele', 'Intestin grêle', 'Court : la viande se digère facilement.'),
      d('gros', 'Gros intestin', 'Très court.'),
    ],
    duree: 'moins d’un jour',
  },
  criquet: {
    nom: 'Criquet',
    article: 'le criquet',
    groupe: 'insecte',
    regime: 'herbivore',
    menu: 'des feuilles et des herbes',
    outils: [
      o('mandibules', 'Mandibules dentées', 'Deux lames dures qui se referment de côté : elles coupent et broient les feuilles.'),
      o('palpes', 'Palpes', 'Petits doigts qui goûtent et poussent la feuille.'),
    ],
    cle: 'mandibules',
    mouvements: ['lateral'],
    mouvementCle: 'lateral',
    intestin: 0.05,
    corps: 0.05,
    digestion: [
      d('bouche', 'Pièces buccales', 'Les mandibules coupent la feuille en miettes.'),
      d('oesophage', 'Œsophage', 'Il monte vers le jabot.'),
      d('jabot', 'Jabot', 'Une réserve pleine de feuilles hachées.'),
      d('gesier', 'Gésier', 'De petites dents finissent de broyer.'),
      d('grele', 'Intestin moyen', 'Des caecums en forme de doigts y versent les sucs digestifs.'),
      d('gros', 'Intestin postérieur', 'Il récupère l’eau.'),
    ],
    duree: 'quelques heures',
  },
  moustique: {
    nom: 'Moustique femelle',
    article: 'le moustique',
    groupe: 'insecte',
    regime: 'liquide',
    menu: 'du nectar, et du sang pour la femelle qui prépare ses œufs',
    outils: [o('trompe', 'Trompe piqueuse', 'Un étui et de fines aiguilles : elles percent la peau et aspirent.')],
    cle: 'trompe',
    mouvements: [],
    mouvementCle: 'aucun',
    intestin: null,
    corps: 0.006,
    digestion: [
      d('bouche', 'Trompe', 'Le liquide est aspiré : rien n’est mâché.'),
      d('grele', 'Estomac', 'Le sang y est stocké et digéré.'),
    ],
    duree: '2 à 3 jours',
  },
};

export const INFO_ALIMENT: Record<Aliment, { nom: string; taille: number; unite: string; note: string }> = {
  herbe: { nom: 'Touffe d’herbe', taille: 100, unite: 'mm', note: 'brins longs, riches en cellulose' },
  viande: { nom: 'Morceau de viande', taille: 120, unite: 'mm', note: 'élastique, à couper' },
  graines: { nom: 'Graines de mil', taille: 3, unite: 'mm', note: 'petites et dures, à écraser' },
  insecte: { nom: 'Criquet', taille: 40, unite: 'mm', note: 'petite proie à carapace' },
  sang: { nom: 'Sang ou nectar', taille: 0, unite: 'mm', note: 'liquide, à aspirer' },
};
export const NOM_REGIME: Record<Regime, string> = { herbivore: 'Herbivore', carnivore: 'Carnivore', omnivore: 'Omnivore', liquide: 'Aliments liquides' };
export const NOM_MOUVEMENT: Record<Mouvement | 'aucun', string> = { vertical: 'De haut en bas', lateral: 'De gauche à droite', aucun: 'Elle ne mâche pas' };

/** Effet d'un coup de mâchoire : taille la plus petite atteinte (mm) et vitesse (par coup). */
type Effet = { fin: number; k: number };
const EFFETS: Partial<Record<Animal, Partial<Record<Aliment, Partial<Record<Mouvement, Effet>>>>>> = {
  vache: {
    herbe: { lateral: { fin: 4, k: 0.14 }, vertical: { fin: 40, k: 0.05 } },
    graines: { lateral: { fin: 0.8, k: 0.12 }, vertical: { fin: 1.8, k: 0.06 } },
    viande: { lateral: { fin: 100, k: 0.02 }, vertical: { fin: 105, k: 0.02 } },
    insecte: { lateral: { fin: 8, k: 0.1 }, vertical: { fin: 15, k: 0.06 } },
  },
  lion: {
    viande: { vertical: { fin: 35, k: 0.2 } },
    herbe: { vertical: { fin: 82, k: 0.03 } },
    graines: { vertical: { fin: 2.9, k: 0.01 } },
    insecte: { vertical: { fin: 14, k: 0.12 } },
  },
  homme: {
    herbe: { vertical: { fin: 28, k: 0.05 }, lateral: { fin: 20, k: 0.05 } },
    viande: { vertical: { fin: 14, k: 0.13 }, lateral: { fin: 25, k: 0.08 } },
    graines: { vertical: { fin: 0.8, k: 0.12 }, lateral: { fin: 0.7, k: 0.12 } },
    insecte: { vertical: { fin: 4, k: 0.14 }, lateral: { fin: 5, k: 0.12 } },
  },
  poule: {
    herbe: { vertical: { fin: 30, k: 0.06 } },
    viande: { vertical: { fin: 90, k: 0.03 } },
    graines: { vertical: { fin: 3, k: 0 } },
    insecte: { vertical: { fin: 18, k: 0.1 } },
  },
  epervier: {
    viande: { vertical: { fin: 12, k: 0.14 } },
    herbe: { vertical: { fin: 85, k: 0.02 } },
    graines: { vertical: { fin: 3, k: 0 } },
    insecte: { vertical: { fin: 10, k: 0.14 } },
  },
  criquet: {
    herbe: { lateral: { fin: 1, k: 0.22 } },
    graines: { lateral: { fin: 1.5, k: 0.05 } },
    viande: { lateral: { fin: 115, k: 0.01 } },
    insecte: { lateral: { fin: 35, k: 0.01 } },
  },
};

export interface Essai {
  animal: Animal;
  aliment: Aliment;
  mouvement: Mouvement | null;
  coups: number;
}
export interface Ligne {
  regime?: Regime;
  outil?: Outil;
  mouvement?: Mouvement | 'aucun';
}
export interface Regimes {
  poste: Poste;
  animal: Animal;
  /** Animal comparé dans la vue à deux. */
  second: Animal;
  couche: 'vivant' | 'crane';
  /** Ouverture de la bouche (0 à 1) et glissement de côté (-1 à 1). */
  ouverture: number;
  lateral: number;
  aliment: Aliment | null;
  mouvement: Mouvement | null;
  coups: number;
  /** Outils touchés et identifiés par animal. */
  reperes: Partial<Record<Animal, Outil[]>>;
  /** Étape du trajet dans le tube digestif, et animaux dont le trajet a été suivi jusqu'au bout. */
  etape: number;
  suivis: Animal[];
  /** Longueur d'intestin déroulée (m). */
  deroule: Partial<Record<Animal, number>>;
  tableau: Partial<Record<Animal, Ligne>>;
  convergences: string[];
}

export const depart = (): Regimes => ({
  poste: 'bouche',
  animal: 'vache',
  second: 'criquet',
  couche: 'vivant',
  ouverture: 0,
  lateral: 0,
  aliment: null,
  mouvement: null,
  coups: 0,
  reperes: {},
  etape: 0,
  suivis: [],
  deroule: {},
  tableau: {},
  convergences: [],
});

export const COUPS = 10;
export const COUPS_MAX = 40;
/** Une bouchée est bien broyée (ou coupée) sous cette part de sa taille de départ. */
export const PART_FINE = 0.35;

/** Taille des morceaux après `coups` coups de mâchoire (mm) ; null si l'outil ne peut rien faire. */
export function taille(animal: Animal, aliment: Aliment, mouvement: Mouvement | null, coups: number): number | null {
  if (animal === 'moustique' || aliment === 'sang') return null;
  const t0 = INFO_ALIMENT[aliment].taille;
  if (!mouvement || coups === 0) return t0;
  const e = EFFETS[animal]?.[aliment]?.[mouvement];
  if (!e) return null;
  const t = e.fin + (t0 - e.fin) * Math.exp(-e.k * coups);
  return t >= 10 ? Math.round(t) : Math.round(t * 10) / 10;
}

export type Verdict = 'adapte' | 'peu' | 'impossible' | 'avale' | 'enCours';
/** Ce que donne l'essai en cours : outil adapté, peu efficace, impossible, ou avalé entier. */
export function verdict(e: { animal: Animal; aliment: Aliment | null; mouvement: Mouvement | null; coups: number }): Verdict {
  const { animal, aliment, mouvement, coups } = e;
  if (!aliment) return 'enCours';
  if (aliment === 'sang') return animal === 'moustique' ? 'adapte' : 'impossible';
  if (animal === 'moustique') return 'impossible';
  if ((animal === 'poule' || animal === 'epervier') && aliment === 'graines') return animal === 'poule' ? 'avale' : 'peu';
  if (coups < COUPS || !mouvement) return 'enCours';
  const t = taille(animal, aliment, mouvement, coups);
  if (t === null) return 'impossible';
  // Le résultat se juge sur ce que ce geste peut donner, pas seulement sur le nombre de coups.
  const meilleur = taille(animal, aliment, mouvement, COUPS_MAX) ?? Infinity;
  return meilleur <= PART_FINE * INFO_ALIMENT[aliment].taille ? 'adapte' : 'peu';
}

const borne = (v: number, a: number, b: number) => Math.min(b, Math.max(a, v));

export const choisirAnimal = (r: Regimes, animal: Animal): Regimes => (r.animal === animal ? r : { ...r, animal, second: r.second === animal ? r.animal : r.second, aliment: null, mouvement: null, coups: 0, ouverture: 0, lateral: 0, etape: 0 });
export const choisirSecond = (r: Regimes, second: Animal): Regimes => (second === r.animal ? r : { ...r, second });
export const changerPoste = (r: Regimes, poste: Poste): Regimes => (r.poste === poste ? r : { ...r, poste, ouverture: 0, lateral: 0 });
export const changerCouche = (r: Regimes, couche: Regimes['couche']): Regimes => ({ ...r, couche });
export const ouvrir = (r: Regimes, ouverture: number): Regimes => ({ ...r, ouverture: INFO[r.animal].mouvements.length ? borne(ouverture, 0, 1) : 0 });
export const glisser = (r: Regimes, lateral: number): Regimes => ({ ...r, lateral: INFO[r.animal].mouvements.includes('lateral') ? borne(lateral, -1, 1) : 0 });
export const donner = (r: Regimes, aliment: Aliment | null): Regimes => ({ ...r, aliment, mouvement: null, coups: 0, ouverture: aliment && INFO[r.animal].mouvements.length ? 0.6 : r.ouverture, lateral: 0 });

/** Dix coups de mâchoire. Changer de mouvement recommence avec un aliment entier. */
export function macher(r: Regimes, mouvement: Mouvement): Regimes {
  if (!r.aliment || !INFO[r.animal].mouvements.includes(mouvement)) return r;
  const coups = r.mouvement === mouvement ? Math.min(COUPS_MAX, r.coups + COUPS) : COUPS;
  return { ...r, mouvement, coups, ouverture: 0.12 };
}
export function reperer(r: Regimes, outil: Outil): Regimes {
  const liste = r.reperes[r.animal] ?? [];
  if (liste.includes(outil) || !INFO[r.animal].outils.some((x) => x.id === outil)) return r;
  return { ...r, reperes: { ...r.reperes, [r.animal]: [...liste, outil] } };
}
export const outilsReperes = (r: Regimes, a: Animal) => (r.reperes[a] ?? []).length === INFO[a].outils.length;

export function avancer(r: Regimes, pas = 1): Regimes {
  const n = INFO[r.animal].digestion.length - 1;
  const etape = borne(r.etape + pas, 0, n);
  const suivis = etape === n && !r.suivis.includes(r.animal) ? [...r.suivis, r.animal] : r.suivis;
  return { ...r, etape, suivis };
}
export const allerEtape = (r: Regimes, etape: number): Regimes => avancer({ ...r, etape: 0 }, etape);

/** Animaux dont l'intestin se déroule sur la piste. */
export const PISTE: Animal[] = ['vache', 'lion', 'homme', 'poule', 'epervier', 'criquet'];
export function derouler(r: Regimes, a: Animal, part = 1): Regimes {
  const L = INFO[a].intestin;
  if (L === null) return r;
  return { ...r, deroule: { ...r.deroule, [a]: Math.round(L * borne(part, 0, 1) * 1000) / 1000 } };
}
export const estDeroule = (r: Regimes, a: Animal) => INFO[a].intestin !== null && r.deroule[a] === INFO[a].intestin;
/** Longueur de l'intestin rapportée à celle du corps, arrondie à 0,1. */
export const rapport = (a: Animal) => (INFO[a].intestin === null ? null : Math.round((INFO[a].intestin! / INFO[a].corps) * 10) / 10);

/** Lignes du tableau d'adaptation à remplir. */
export const LIGNES: Animal[] = ['vache', 'lion', 'homme', 'epervier', 'criquet', 'moustique'];
export const juste = (a: Animal, k: keyof Ligne, v: unknown) => (k === 'regime' ? v === INFO[a].regime : k === 'outil' ? v === INFO[a].cle : v === INFO[a].mouvementCle || (a === 'homme' && v === 'lateral'));
export function remplir(r: Regimes, a: Animal, k: keyof Ligne, v: string): Regimes {
  return { ...r, tableau: { ...r.tableau, [a]: { ...r.tableau[a], [k]: v } } };
}
export const lignesJustes = (r: Regimes) => LIGNES.filter((a) => (['regime', 'outil', 'mouvement'] as const).every((k) => juste(a, k, r.tableau[a]?.[k]))).length;

/** Travail de l'outil principal : râper l'herbe, trancher la viande, écraser un peu de tout, picorer, aspirer. */
export const TRAVAIL: Record<Animal, 'raper' | 'trancher' | 'ecraser' | 'picorer' | 'aspirer'> = { vache: 'raper', criquet: 'raper', lion: 'trancher', epervier: 'trancher', homme: 'ecraser', poule: 'picorer', moustique: 'aspirer' };
/** Convergence : groupes différents, même régime et outils qui font le même travail. */
export const converge = (a: Animal, b: Animal) => a !== b && INFO[a].groupe !== INFO[b].groupe && INFO[a].regime === INFO[b].regime && TRAVAIL[a] === TRAVAIL[b];
const paire = (a: Animal, b: Animal) => [a, b].sort().join('+');
export function declarerConvergence(r: Regimes): Regimes {
  const p = paire(r.animal, r.second);
  return converge(r.animal, r.second) && !r.convergences.includes(p) ? { ...r, convergences: [...r.convergences, p] } : r;
}
export const convergenceNotee = (r: Regimes, a: Animal, b: Animal) => r.convergences.includes(paire(a, b));
