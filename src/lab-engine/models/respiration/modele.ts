/**
 * Modèle « respiration animale » (SVT 5e, L5) : trajet du dioxygène dans six animaux, rythme des
 * mouvements respiratoires, surfaces d'échange (loi de Fick simplifiée) et enceinte fermée.
 * Sources, valeurs simplifiées et points à relire : docs/lab/modeles/respiration.md.
 */
export const VERSION_MODELE_RESPIRATION = '1.0.0';

export type Poste = 'animaux' | 'surfaces' | 'enceinte';

// ——— Six animaux ————————————————————————————————————————————————————————————————————————————————
export const ANIMAUX = ['enfant', 'pigeon', 'grenouille', 'tilapia', 'criquet', 'ver'] as const;
export type Animal = (typeof ANIMAUX)[number];
export const ORGANES = ['poumons', 'branchies', 'trachees', 'peau'] as const;
export type Organe = (typeof ORGANES)[number];
export const NOM_ORGANE: Record<Organe, string> = { poumons: 'Poumons', branchies: 'Branchies', trachees: 'Trachées', peau: 'Peau' };

export interface Lieu {
  id: string;
  nom: string;
  /** Explication donnée quand le lieu est touché au bon moment (étape) ou à tort (piège). */
  texte: string;
}
export interface InfoAnimal {
  nom: string;
  article: string;
  milieu: string;
  organe: Organe;
  /** Trajet du dioxygène, dans l'ordre. */
  trajet: Lieu[];
  /** Lieux proposés qui ne sont pas sur le trajet. */
  pieges: Lieu[];
  /** Ce que l'on voit bouger quand l'animal respire (null : rien). */
  mouvement: string | null;
  bilan: string;
}
export const INFO: Record<Animal, InfoAnimal> = {
  enfant: {
    nom: 'Enfant', article: 'l’enfant', milieu: 'air', organe: 'poumons',
    trajet: [
      { id: 'nez', nom: 'Nez', texte: 'L’air entre par le nez, qui le réchauffe et retient les poussières.' },
      { id: 'trachee', nom: 'Trachée', texte: 'Ce tube, tenu ouvert par des anneaux, conduit l’air vers la poitrine.' },
      { id: 'bronches', nom: 'Bronches', texte: 'La trachée se divise en deux bronches, une par poumon, puis en tubes de plus en plus fins.' },
      { id: 'alveoles', nom: 'Alvéoles des poumons', texte: 'Au bout des tubes, des millions de petits sacs entourés de sang : c’est là que le dioxygène passe.' },
      { id: 'sang', nom: 'Sang', texte: 'Le sang, poussé par le cœur, porte le dioxygène à tous les organes et rapporte le dioxyde de carbone.' },
    ],
    pieges: [{ id: 'estomac', nom: 'Estomac', texte: 'L’estomac reçoit les aliments, pas l’air : il ne prend pas de dioxygène.' }],
    mouvement: 'La poitrine se soulève et s’abaisse',
    bilan: 'Poumons : l’air entre et ressort par le même chemin.',
  },
  pigeon: {
    nom: 'Pigeon', article: 'le pigeon', milieu: 'air', organe: 'poumons',
    trajet: [
      { id: 'narines', nom: 'Narines du bec', texte: 'L’air entre par deux narines, à la base du bec.' },
      { id: 'trachee', nom: 'Trachée', texte: 'La trachée descend le long du cou.' },
      { id: 'sacs', nom: 'Sacs aériens', texte: 'Une grande partie de l’air va d’abord dans ces poches, qui le soufflent ensuite dans les poumons.' },
      { id: 'poumons', nom: 'Poumons', texte: 'L’air traverse les poumons : le dioxygène passe dans le sang.' },
      { id: 'sang', nom: 'Sang', texte: 'Le sang porte le dioxygène aux muscles du vol, qui en demandent beaucoup.' },
    ],
    pieges: [{ id: 'gesier', nom: 'Gésier', texte: 'Le gésier broie les graines : il ne sert pas à respirer.' }],
    mouvement: 'Le ventre et la poitrine se gonflent un peu',
    bilan: 'Poumons aidés par des sacs aériens, qui ne font pas d’échange eux-mêmes.',
  },
  grenouille: {
    nom: 'Grenouille', article: 'la grenouille', milieu: 'air et eau', organe: 'poumons',
    trajet: [
      { id: 'narines', nom: 'Narines', texte: 'L’air entre par les narines, placées en haut du museau.' },
      { id: 'gorge', nom: 'Gorge', texte: 'Le plancher de la bouche remonte et pousse l’air vers les poumons, comme un soufflet.' },
      { id: 'poumons', nom: 'Poumons', texte: 'Deux sacs simples : une partie du dioxygène passe ici dans le sang. Le reste passe par la peau humide.' },
      { id: 'sang', nom: 'Sang', texte: 'Le sang porte aux organes le dioxygène pris par les poumons et par la peau.' },
    ],
    pieges: [{ id: 'estomac', nom: 'Estomac', texte: 'L’estomac reçoit les insectes avalés, pas l’air.' }],
    mouvement: 'La gorge monte et descend',
    bilan: 'Poumons et peau humide. Son têtard, dans l’eau, respire d’abord par des branchies.',
  },
  tilapia: {
    nom: 'Tilapia', article: 'le tilapia', milieu: 'eau', organe: 'branchies',
    trajet: [
      { id: 'bouche', nom: 'Bouche', texte: 'L’eau, avec son dioxygène dissous, entre par la bouche.' },
      { id: 'branchies', nom: 'Filaments des branchies', texte: 'L’eau coule entre les filaments rouges : le dioxygène dissous passe dans le sang.' },
      { id: 'sang', nom: 'Sang', texte: 'Le sang porte le dioxygène aux organes. L’eau, elle, ressort par les ouïes.' },
    ],
    pieges: [
      { id: 'ouies', nom: 'Ouïes', texte: 'Les ouïes sont la sortie : l’eau y repart, appauvrie en dioxygène et enrichie en dioxyde de carbone.' },
      { id: 'vessie', nom: 'Vessie gazeuse', texte: 'Cette poche de gaz sert à flotter. Le tilapia ne respire pas avec elle.' },
    ],
    mouvement: 'La bouche s’ouvre, puis les ouïes',
    bilan: 'Branchies : l’eau entre par la bouche et sort par les ouïes, toujours dans le même sens.',
  },
  criquet: {
    nom: 'Criquet', article: 'le criquet', milieu: 'air', organe: 'trachees',
    trajet: [
      { id: 'stigmates', nom: 'Stigmates', texte: 'L’air entre par de petits orifices sur les côtés du thorax et de l’abdomen.' },
      { id: 'trachees', nom: 'Trachées', texte: 'Des tubes argentés, renforcés par une spirale, se ramifient dans tout le corps.' },
      { id: 'organes', nom: 'Muscles et organes', texte: 'Les tubes les plus fins touchent les organes : le dioxygène y arrive sans passer par le sang.' },
    ],
    pieges: [
      { id: 'bouche', nom: 'Bouche', texte: 'Un insecte ne respire pas par la bouche : elle sert à manger.' },
      { id: 'jabot', nom: 'Jabot', texte: 'Le jabot stocke l’herbe avalée. Il ne contient pas d’air à respirer.' },
    ],
    mouvement: 'L’abdomen se contracte et se relâche',
    bilan: 'Trachées : l’air va jusqu’aux organes, sans transport par le sang.',
  },
  ver: {
    nom: 'Ver de terre', article: 'le ver de terre', milieu: 'terre humide', organe: 'peau',
    trajet: [
      { id: 'peau', nom: 'Peau humide', texte: 'Le dioxygène de l’air du sol se dissout dans le mucus, puis traverse la peau, sur tout le corps.' },
      { id: 'sang', nom: 'Vaisseaux sous la peau', texte: 'De fins vaisseaux, juste sous la peau, recueillent le dioxygène.' },
      { id: 'organes', nom: 'Organes', texte: 'Le sang porte le dioxygène jusqu’aux organes.' },
    ],
    pieges: [{ id: 'bouche', nom: 'Bouche', texte: 'Le ver avale de la terre par la bouche : il ne respire pas par là.' }],
    mouvement: null,
    bilan: 'Peau : pas d’organe spécial, mais elle doit rester humide.',
  },
};

// ——— Rythme des mouvements ——————————————————————————————————————————————————————————————————————
export const TEMPERATURE_MIN = 18;
export const TEMPERATURE_MAX = 36;
export const DUREE_COMPTE = 15;
/** Battements des ouïes d'un jeune tilapia (environ 40 g) : mesures à 18, 28 et 38 °C. */
const OUIES: [number, number][] = [[18, 77], [28, 119], [38, 136]];
export function battementsOuies(t: number): number {
  const k = t <= 28 ? 0 : 1;
  const [a, b] = [OUIES[k], OUIES[k + 1]];
  return Math.round(a[1] + ((b[1] - a[1]) * (t - a[0])) / (b[0] - a[0]));
}
/** Mouvements respiratoires par minute (0 : aucun mouvement visible). */
export function rythmeRespiratoire(animal: Animal, { effort = false, temperature = 26 } = {}): number {
  if (animal === 'tilapia') return battementsOuies(temperature);
  if (animal === 'enfant') return effort ? 40 : 20;
  return { pigeon: 28, grenouille: 60, criquet: 36, ver: 0 }[animal];
}
/** Condition sous laquelle un comptage est rangé. */
export function cleCompte(r: Pick<Respiration, 'animal' | 'effort' | 'temperature'>): string {
  if (r.animal === 'enfant') return r.effort ? 'enfant-effort' : 'enfant-repos';
  if (r.animal === 'tilapia') return `tilapia-${r.temperature}`;
  return r.animal;
}
/** Un comptage est bon à un mouvement près sur 15 s, ou à 12 % près. */
export function compteJuste(compte: number, parMinute: number): boolean {
  const attendu = (parMinute * DUREE_COMPTE) / 60;
  return Math.abs(compte - attendu) <= Math.max(1, attendu * 0.12);
}

// ——— Dioxygène de l'eau et de l'air ———————————————————————————————————————————————————————————————
/** Dioxygène dissous à saturation dans l'eau douce, au niveau de la mer (mg/L ; formule APHA). */
export function o2Dissous(temperature: number): number {
  const T = temperature + 273.15;
  return Math.exp(-139.34411 + 1.575701e5 / T - 6.642308e7 / T ** 2 + 1.2438e10 / T ** 3 - 8.621949e11 / T ** 4);
}
/** Dioxygène d'un litre d'air (mg/L) : 21 % en volume, gaz parfait à 1 atm. */
export function o2Air(temperature: number): number {
  return (0.2095 * 101325 * 32) / (8.314 * (temperature + 273.15));
}

// ——— Surfaces d'échange ———————————————————————————————————————————————————————————————————————————
export const SURFACES = ['branchie', 'alveole', 'trachee', 'peau'] as const;
export type Surface = (typeof SURFACES)[number];
export type Milieu = 'eau' | 'air' | 'humide' | 'sec';
export interface InfoSurface {
  nom: string;
  animal: string;
  /** Milieu habituel d'abord. */
  milieux: [Milieu, Milieu];
  /** Part de l'échange qui reste dans l'autre milieu (0 à 1) et ce que l'on voit. */
  reste: number;
  autre: string;
  /** Nom des replis, du courant et de la paroi pour les réglages. */
  replis: string;
  courant: string;
  sang: boolean;
}
export const INFO_SURFACE: Record<Surface, InfoSurface> = {
  branchie: { nom: 'Branchie', animal: 'tilapia', milieux: ['eau', 'air'], reste: 0.08, autre: 'Hors de l’eau, les filaments se collent entre eux et se dessèchent.', replis: 'Filaments écartés', courant: 'Courant d’eau', sang: true },
  alveole: { nom: 'Alvéoles', animal: 'enfant', milieux: ['air', 'eau'], reste: 0.03, autre: 'Remplies d’eau, les alvéoles ne reçoivent plus d’air : c’est la noyade.', replis: 'Alvéoles ouvertes', courant: 'Air renouvelé', sang: true },
  trachee: { nom: 'Trachées', animal: 'criquet', milieux: ['air', 'eau'], reste: 0.03, autre: 'L’eau bouche les tubes : l’air n’avance plus vers les muscles.', replis: 'Tubes fins ouverts', courant: 'Air renouvelé', sang: false },
  peau: { nom: 'Peau du ver', animal: 'ver de terre', milieux: ['humide', 'sec'], reste: 0.05, autre: 'Peau sèche : le dioxygène ne peut plus se dissoudre dans le mucus, il ne passe plus.', replis: 'Peau au contact de l’air', courant: 'Air du sol renouvelé', sang: true },
};
export interface ReglageSurface {
  milieu: Milieu;
  /** Part de la surface en service (10 à 100 %). */
  replis: number;
  /** Épaisseur de la paroi, en fois l'épaisseur normale (1 à 10). */
  epaisseur: number;
  /** Renouvellement de l'eau ou de l'air (0 à 100 %). */
  courant: number;
}
export const reglageNormal = (s: Surface): ReglageSurface => ({ milieu: INFO_SURFACE[s].milieux[0], replis: 100, epaisseur: 1, courant: 100 });
/**
 * Dioxygène qui traverse, en % du maximum : proportionnel à la surface, inversement proportionnel à
 * l'épaisseur (Fick) ; le renouvellement du milieu agit avec un effet de plafond.
 */
export function passage(s: Surface, r: ReglageSurface): number {
  const v = r.courant / 100;
  const renouvelle = (1.25 * v) / (v + 0.25);
  const milieu = r.milieu === INFO_SURFACE[s].milieux[0] ? 1 : INFO_SURFACE[s].reste;
  return Math.round((r.replis * renouvelle * milieu) / r.epaisseur);
}

// ——— Enceinte fermée ——————————————————————————————————————————————————————————————————————————————
export const CONTENUS = ['criquets', 'vers', 'tilapia'] as const;
export type Contenu = (typeof CONTENUS)[number];
export const INFO_CONTENU: Record<Contenu, { nom: string; milieu: 'air' | 'eau'; litres: number; texte: string }> = {
  criquets: { nom: '10 criquets', milieu: 'air', litres: 2, texte: 'Bocal de 2 L d’air avec 10 criquets (20 g en tout).' },
  vers: { nom: '20 vers de terre', milieu: 'air', litres: 2, texte: 'Bocal de 2 L d’air avec 20 vers sur du papier humide (80 g en tout).' },
  tilapia: { nom: '1 tilapia', milieu: 'eau', litres: 5, texte: 'Aquarium fermé de 5 L avec un jeune tilapia de 40 g.' },
};
export const MINUTES_MAX = 180;
export const PAS_MINUTES = 30;
/** Dioxygène consommé par heure : mL pour l'air, mg pour l'eau. */
export function consommation(c: Contenu, temperature: number): number {
  if (c === 'criquets') return 10;
  if (c === 'vers') return 5;
  return 0.04 * 79.8 * 1.79 ** ((temperature - 18) / 10);
}
export interface Lecture {
  /** % du volume (air) ou mg/L (eau). */
  o2: number;
  /** % du volume (air) ou mg/L ajoutés (eau). */
  co2: number;
  /** Trouble de l'eau de chaux (air) ou virage du BBT au jaune (eau), de 0 à 1. */
  indicateur: number;
}
/** Seuil de sécurité (mg/L) : le modèle rouvre l'aquarium avant que le poisson souffre. */
export const O2_SECURITE = 3;
const arrondi = (x: number, n: number) => Math.round(x * 10 ** n) / 10 ** n;
export function lecture(c: Contenu, minutes: number, temperature: number, temoin = false): Lecture {
  const i = INFO_CONTENU[c];
  const q = temoin ? 0 : (consommation(c, temperature) * minutes) / 60 / i.litres;
  if (i.milieu === 'air') {
    const o2 = 20.9 - q / 10;
    const co2 = 0.04 + (0.85 * q) / 10;
    return { o2: arrondi(o2, 2), co2: arrondi(co2, 2), indicateur: arrondi(Math.min(1, (co2 - 0.04) / 0.35), 2) };
  }
  const depart = o2Dissous(temperature);
  const pris = Math.min(q, depart - O2_SECURITE);
  // 32 g de dioxygène pris pour environ 0,85 × 44 g de dioxyde de carbone rendu.
  const co2 = (pris * 0.85 * 44) / 32;
  return { o2: arrondi(depart - pris, 2), co2: arrondi(co2, 2), indicateur: arrondi(Math.min(1, co2 / 2), 2) };
}
export const securite = (c: Contenu, minutes: number, temperature: number) => c === 'tilapia' && lecture(c, minutes, temperature).o2 <= O2_SECURITE + 0.005;

// ——— État et gestes ———————————————————————————————————————————————————————————————————————————————
export interface Respiration {
  poste: Poste;
  animal: Animal;
  /** Peau rendue transparente. */
  transparent: boolean;
  /** Étapes du trajet déjà trouvées, par animal. */
  trajets: Record<Animal, number>;
  /** Organe noté par l'élève sur la fiche de chaque animal. */
  fiches: Partial<Record<Animal, Organe>>;
  effort: boolean;
  temperature: number;
  comptes: Record<string, number>;
  surface: Surface;
  reglages: Record<Surface, ReglageSurface>;
  contenu: Contenu;
  minutes: Record<Contenu, number>;
}
const parAnimal = <T>(v: T) => Object.fromEntries(ANIMAUX.map((a) => [a, v])) as Record<Animal, T>;
export function respirationInitiale(plus: Partial<Respiration> = {}): Respiration {
  return {
    poste: 'animaux',
    animal: 'enfant',
    transparent: false,
    trajets: parAnimal(0),
    fiches: {},
    effort: false,
    temperature: 26,
    comptes: {},
    surface: 'branchie',
    reglages: Object.fromEntries(SURFACES.map((s) => [s, reglageNormal(s)])) as Record<Surface, ReglageSurface>,
    contenu: 'criquets',
    minutes: { criquets: 0, vers: 0, tilapia: 0 },
    ...plus,
  };
}
const borne = (x: number, a: number, b: number) => Math.min(b, Math.max(a, x));
export const changerPoste = (r: Respiration, poste: Poste): Respiration => ({ ...r, poste });
export const choisirAnimal = (r: Respiration, animal: Animal): Respiration => ({ ...r, poste: 'animaux', animal });
export const rendreTransparent = (r: Respiration, transparent: boolean): Respiration => ({ ...r, transparent });
export const trajetComplet = (r: Respiration, a: Animal) => r.trajets[a] >= INFO[a].trajet.length;
/** Lieu attendu : prochaine étape du trajet, ou null quand il est complet. */
export const prochain = (r: Respiration, a: Animal = r.animal): Lieu | null => INFO[a].trajet[r.trajets[a]] ?? null;
export function toucherLieu(r: Respiration, id: string): Respiration {
  return prochain(r)?.id === id ? { ...r, transparent: true, trajets: { ...r.trajets, [r.animal]: r.trajets[r.animal] + 1 } } : r;
}
export const recommencerTrajet = (r: Respiration): Respiration => ({ ...r, trajets: { ...r.trajets, [r.animal]: 0 } });
export const noterOrgane = (r: Respiration, o: Organe): Respiration => ({ ...r, fiches: { ...r.fiches, [r.animal]: o } });
export const ficheJuste = (r: Respiration, a: Animal) => r.fiches[a] === INFO[a].organe;
export const changerEffort = (r: Respiration, effort: boolean): Respiration => ({ ...r, effort });
/** Une nouvelle température remplace l'eau : le relevé de l'aquarium repart de zéro. */
export function changerTemperature(r: Respiration, t: number): Respiration {
  const temperature = borne(Math.round(t), TEMPERATURE_MIN, TEMPERATURE_MAX);
  return temperature === r.temperature ? r : { ...r, temperature, minutes: { ...r.minutes, tilapia: 0 } };
}
export const noterCompte = (r: Respiration, n: number): Respiration => ({ ...r, comptes: { ...r.comptes, [cleCompte(r)]: borne(Math.round(n), 0, 99) } });
/** Rythme noté pour une condition, en mouvements par minute (null : pas compté, ou compté de travers). */
export function rythmeNote(r: Respiration, cle: string): number | null {
  const n = r.comptes[cle];
  if (n === undefined) return null;
  const animal = cle.split('-')[0] as Animal;
  const vrai = rythmeRespiratoire(animal, { effort: cle === 'enfant-effort', temperature: Number(cle.split('-')[1]) || 26 });
  return compteJuste(n, vrai) ? (n * 60) / DUREE_COMPTE : null;
}
export const choisirSurface = (r: Respiration, surface: Surface): Respiration => ({ ...r, poste: 'surfaces', surface });
export function reglerSurface(r: Respiration, plus: Partial<ReglageSurface>): Respiration {
  const x = { ...r.reglages[r.surface], ...plus };
  x.replis = borne(Math.round(x.replis), 10, 100);
  x.epaisseur = borne(Math.round(x.epaisseur), 1, 10);
  x.courant = borne(Math.round(x.courant), 0, 100);
  if (!INFO_SURFACE[r.surface].milieux.includes(x.milieu)) x.milieu = INFO_SURFACE[r.surface].milieux[0];
  return { ...r, reglages: { ...r.reglages, [r.surface]: x } };
}
export const remettreSurface = (r: Respiration): Respiration => ({ ...r, reglages: { ...r.reglages, [r.surface]: reglageNormal(r.surface) } });
export const choisirContenu = (r: Respiration, contenu: Contenu): Respiration => ({ ...r, poste: 'enceinte', contenu });
export const attendre = (r: Respiration, pas = PAS_MINUTES): Respiration => ({ ...r, minutes: { ...r.minutes, [r.contenu]: borne(r.minutes[r.contenu] + pas, 0, MINUTES_MAX) } });
export const aerer = (r: Respiration): Respiration => ({ ...r, minutes: { ...r.minutes, [r.contenu]: 0 } });
