/**
 * Modèle « déplacement dans trois milieux » (SVT 6e, L6), version 2.
 *
 * Trois animaux modèles, chacun adapté à un milieu : le cheval (milieu terrestre), le pigeon biset
 * (milieu aérien) et le tilapia du Nil (milieu aquatique). Pour chaque animal et chaque milieu, le
 * modèle donne les allures possibles avec une vitesse (m/s) et une cadence (cycles par seconde :
 * foulées, battements d'ailes, battements de queue), ou la raison pour laquelle le déplacement est
 * impossible. Un chronométrage sur une distance choisie donne le temps, le nombre de cycles et la
 * distance parcourue par cycle. L'élève isole les organes locomoteurs (couches « organes
 * locomoteurs » et « squelette ») et remplit un tableau d'adaptation que le modèle vérifie.
 *
 * Valeurs : ordres de grandeur publiés (sources dans docs/curriculum/validation-log.md, entrée
 * SV6-06) ; un animal réel varie selon sa taille, son état et le terrain.
 */
export const VERSION_MODELE_MEMBRES = '2.0.0';

export type IdAnimal = 'cheval' | 'pigeon' | 'tilapia';
export type Milieu = 'terre' | 'air' | 'eau';
export type Couche = 'entier' | 'locomoteur' | 'squelette';
export type ChampTableau = 'organe' | 'forme' | 'revetement';

export const ANIMAUX_IDS: IdAnimal[] = ['cheval', 'pigeon', 'tilapia'];
export const MILIEUX: Milieu[] = ['terre', 'air', 'eau'];
export const COUCHES: Couche[] = ['entier', 'locomoteur', 'squelette'];
export const CHAMPS: ChampTableau[] = ['organe', 'forme', 'revetement'];
export const DISTANCES = [10, 25, 50, 100];

export const NOM_MILIEU: Record<Milieu, string> = { terre: 'milieu terrestre', air: 'milieu aérien', eau: 'milieu aquatique' };
export const COURT_MILIEU: Record<Milieu, string> = { terre: 'Terre', air: 'Air', eau: 'Eau' };
export const DECOR_MILIEU: Record<Milieu, string> = { terre: 'piste de savane', air: 'ciel au-dessus de la falaise', eau: 'fleuve vu en coupe' };
/** Masse volumique du milieu traversé (kg/m³) : sur terre comme en vol, l'animal avance dans l'air. */
export const MASSE_VOLUMIQUE: Record<Milieu, number> = { terre: 1.2, air: 1.2, eau: 1000 };
export const NOM_COUCHE: Record<Couche, string> = { entier: 'Corps entier', locomoteur: 'Organes locomoteurs', squelette: 'Squelette' };
export const NOM_CHAMP: Record<ChampTableau, string> = { organe: 'Organes du déplacement', forme: 'Forme du corps', revetement: 'Revêtement' };

export const OPTIONS_TABLEAU: Record<ChampTableau, Record<string, string>> = {
  organe: {
    sabots: 'Quatre membres longs terminés par un sabot',
    ailes: 'Deux ailes couvertes de grandes plumes',
    nageoires: 'Des nageoires ; la nageoire caudale pousse l’eau',
    palmes: 'Des pattes palmées',
  },
  forme: {
    elance: 'Haut sur pattes, membres longs et fins',
    leger: 'Léger et profilé, os creux',
    fusele: 'Fuselé, aplati sur les côtés, sans cou',
    massif: 'Massif, court sur pattes',
  },
  revetement: {
    poils: 'Poils',
    plumes: 'Plumes',
    ecailles: 'Écailles couvertes de mucus',
    peau: 'Peau nue et humide',
  },
};

export interface Allure {
  id: string;
  nom: string;
  /** Vitesse moyenne (m/s). */
  vitesse: number;
  /** Cycles de mouvement par seconde (0 : pas de battement, vol plané). */
  cadence: number;
  /** Nom d'un cycle (foulée, battement d'ailes…). */
  cycle: string;
  description: string;
}
export interface Segment {
  nom: string;
  os: string;
  /** Longueur (cm). */
  longueur: number;
}
export interface Animal {
  id: IdAnimal;
  nom: string;
  espece: string;
  groupe: string;
  milieu: Milieu;
  /** Masse (kg). */
  masse: number;
  /** Longueur du corps (cm), du museau ou du bec au bout de la queue (cheval : jusqu'à la croupe). */
  longueur: number;
  /** Hauteur (cm) : au garrot (cheval), du corps (tilapia). */
  hauteur: number | null;
  /** Envergure, ailes ouvertes (cm). */
  envergure: number | null;
  organes: string;
  /** Membre antérieur (cheval) ou aile (pigeon) : trois segments ; null pour le poisson. */
  membre: { nom: string; segments: Segment[] } | null;
  nageoires: { nom: string; role: string }[];
  appui: string | null;
  allures: Partial<Record<Milieu, Allure[]>>;
  impossible: Partial<Record<Milieu, string>>;
  adaptation: Record<ChampTableau, string>;
}

export const ANIMAUX: Animal[] = [
  {
    id: 'cheval',
    nom: 'Cheval',
    espece: 'Equus caballus',
    groupe: 'Mammifère',
    milieu: 'terre',
    masse: 450,
    longueur: 240,
    hauteur: 155,
    envergure: null,
    organes: 'quatre membres longs terminés par un sabot',
    membre: {
      nom: 'Membre antérieur',
      segments: [
        { nom: 'bras', os: 'humérus', longueur: 30 },
        { nom: 'avant-bras', os: 'radius et cubitus soudés', longueur: 36 },
        { nom: 'main', os: 'carpe, canon (métacarpe) et doigt à sabot', longueur: 52 },
      ],
    },
    nageoires: [],
    appui: 'onguligrade : il ne touche le sol que par l’ongle d’un seul doigt, le sabot',
    allures: {
      terre: [
        { id: 'pas', nom: 'Pas', vitesse: 1.75, cadence: 0.95, cycle: 'foulée', description: 'Allure lente à quatre temps : trois sabots au moins touchent le sol.' },
        { id: 'trot', nom: 'Trot', vitesse: 3.9, cadence: 1.4, cycle: 'foulée', description: 'Allure à deux temps : les membres bougent par paires en diagonale.' },
        { id: 'galop', nom: 'Galop', vitesse: 12.1, cadence: 2, cycle: 'foulée', description: 'Allure rapide : à chaque foulée, le cheval quitte le sol un instant (temps de suspension).' },
      ],
      eau: [{ id: 'nage', nom: 'Nage', vitesse: 1.1, cadence: 0.9, cycle: 'mouvement des membres', description: 'Le cheval pédale avec ses quatre membres, la tête hors de l’eau : il nage, mais lentement et en se fatiguant vite.' }],
    },
    impossible: { air: 'Le cheval n’a pas d’ailes : il ne peut pas voler.' },
    adaptation: { organe: 'sabots', forme: 'elance', revetement: 'poils' },
  },
  {
    id: 'pigeon',
    nom: 'Pigeon biset',
    espece: 'Columba livia',
    groupe: 'Oiseau',
    milieu: 'air',
    masse: 0.35,
    longueur: 32,
    hauteur: null,
    envergure: 65,
    organes: 'deux ailes (membres antérieurs) couvertes de rémiges, deux pattes pour marcher',
    membre: {
      nom: 'Aile',
      segments: [
        { nom: 'bras', os: 'humérus', longueur: 4.5 },
        { nom: 'avant-bras', os: 'radius et cubitus', longueur: 5.5 },
        { nom: 'main', os: 'os de la main soudés et doigts', longueur: 6 },
      ],
    },
    nageoires: [],
    appui: 'digitigrade : il marche sur ses doigts (trois en avant, un en arrière)',
    allures: {
      air: [
        { id: 'battu', nom: 'Vol battu', vitesse: 17, cadence: 7, cycle: 'battement d’ailes', description: 'Les ailes s’abaissent pour pousser l’air vers le bas et l’arrière, puis remontent repliées.' },
        { id: 'plane', nom: 'Vol plané', vitesse: 11, cadence: 0, cycle: 'battement d’ailes', description: 'Ailes étendues et immobiles : le pigeon glisse dans l’air en descendant lentement.' },
      ],
      terre: [{ id: 'marche', nom: 'Marche', vitesse: 0.45, cadence: 2.5, cycle: 'cycle de deux pas', description: 'Il marche sur deux pattes en hochant la tête d’avant en arrière.' }],
    },
    impossible: { eau: 'Le pigeon n’a pas de pattes palmées et ses plumes se mouillent : il ne nage pas.' },
    adaptation: { organe: 'ailes', forme: 'leger', revetement: 'plumes' },
  },
  {
    id: 'tilapia',
    nom: 'Tilapia du Nil',
    espece: 'Oreochromis niloticus',
    groupe: 'Poisson',
    milieu: 'eau',
    masse: 0.5,
    longueur: 30,
    hauteur: 11,
    envergure: null,
    organes: 'des nageoires : caudale, dorsale, anale, deux pectorales et deux pelviennes',
    membre: null,
    nageoires: [
      { nom: 'caudale', role: 'pousse l’eau : propulsion' },
      { nom: 'pectorales et pelviennes', role: 'freinent, tournent, équilibrent' },
      { nom: 'dorsale et anale', role: 'empêchent de rouler sur le côté' },
    ],
    appui: null,
    allures: {
      eau: [
        { id: 'lente', nom: 'Nage lente', vitesse: 0.45, cadence: 2.5, cycle: 'battement de queue', description: 'Une onde parcourt le corps ; la nageoire caudale bat doucement, les pectorales rament.' },
        { id: 'rapide', nom: 'Nage rapide', vitesse: 1.2, cadence: 6, cycle: 'battement de queue', description: 'Le corps ondule fort et la caudale bat vite ; les autres nageoires se replient.' },
      ],
    },
    impossible: {
      terre: 'Le tilapia respire dans l’eau par ses branchies et n’a pas de membres : on ne le sort pas de l’eau.',
      air: 'Le tilapia n’a pas d’ailes et ne vit que dans l’eau : il ne peut pas voler.',
    },
    adaptation: { organe: 'nageoires', forme: 'fusele', revetement: 'ecailles' },
  },
];

export const animal = (id: string): Animal => ANIMAUX.find((a) => a.id === id) ?? ANIMAUX[0];
export const alluresDe = (a: Animal, m: Milieu): Allure[] => a.allures[m] ?? [];
export const possible = (a: Animal, m: Milieu) => alluresDe(a, m).length > 0;
export const allureDe = (a: Animal, m: Milieu, id: string | null): Allure | null => (id ? alluresDe(a, m).find((x) => x.id === id) ?? null : null);
/** L'allure la plus rapide d'un animal dans son propre milieu. */
export const allureMax = (a: Animal): Allure => alluresDe(a, a.milieu).reduce((m, x) => (x.vitesse > m.vitesse ? x : m));

// ——— Atelier (état de la manipulation) ————————————————————————————————————————————————————

export interface Essai {
  animal: IdAnimal;
  milieu: Milieu;
  allure: string;
  distance: number;
}
export type LigneTableau = Record<ChampTableau, string | null>;
export interface Atelier {
  animal: IdAnimal;
  milieu: Milieu;
  allure: string | null;
  distance: number;
  couche: Couche;
  /** Couches déjà affichées pour chaque animal (hors corps entier). */
  observes: Record<IdAnimal, Couche[]>;
  /** Chronométrage terminé (null tant qu'on n'a pas chronométré la configuration actuelle). */
  essai: Essai | null;
  tableau: Record<IdAnimal, LigneTableau>;
}

const ligneVide = (): LigneTableau => ({ organe: null, forme: null, revetement: null });
export const atelierDepart = (): Atelier => ({
  animal: 'cheval',
  milieu: 'terre',
  allure: null,
  distance: 100,
  couche: 'entier',
  observes: { cheval: [], pigeon: [], tilapia: [] },
  essai: null,
  tableau: { cheval: ligneVide(), pigeon: ligneVide(), tilapia: ligneVide() },
});

const noter = (s: Atelier, id: IdAnimal, c: Couche): Atelier['observes'] =>
  c === 'entier' || s.observes[id].includes(c) ? s.observes : { ...s.observes, [id]: [...s.observes[id], c] };

export function choisirAnimal(s: Atelier, id: string): Atelier {
  const a = animal(id);
  return { ...s, animal: a.id, milieu: a.milieu, allure: null, essai: null, observes: noter(s, a.id, s.couche) };
}
export function choisirMilieu(s: Atelier, m: Milieu): Atelier {
  if (!MILIEUX.includes(m)) return s;
  return { ...s, milieu: m, allure: null, essai: null };
}
export function choisirAllure(s: Atelier, id: string | null): Atelier {
  const a = animal(s.animal);
  if (id && !allureDe(a, s.milieu, id)) return s;
  return { ...s, allure: id, essai: null };
}
export function choisirDistance(s: Atelier, d: number): Atelier {
  if (!DISTANCES.includes(d)) return s;
  return { ...s, distance: d, essai: null };
}
export function choisirCouche(s: Atelier, c: Couche): Atelier {
  if (!COUCHES.includes(c)) return s;
  return { ...s, couche: c, observes: noter(s, s.animal, c) };
}
/** Termine le chronométrage de la configuration actuelle (sans effet si l'allure est impossible). */
export function chronometrer(s: Atelier): Atelier {
  const a = animal(s.animal);
  if (!s.allure || !allureDe(a, s.milieu, s.allure)) return s;
  return { ...s, essai: { animal: a.id, milieu: s.milieu, allure: s.allure, distance: s.distance } };
}
export function remplir(s: Atelier, id: IdAnimal, champ: ChampTableau, valeur: string | null): Atelier {
  if (!ANIMAUX_IDS.includes(id) || !CHAMPS.includes(champ)) return s;
  if (valeur != null && !(valeur in OPTIONS_TABLEAU[champ])) return s;
  return { ...s, tableau: { ...s.tableau, [id]: { ...s.tableau[id], [champ]: valeur } } };
}

// ——— Calculs ——————————————————————————————————————————————————————————————————————————————

const arrondi = (x: number, n = 1) => Math.round(x * 10 ** n) / 10 ** n;
export const kmh = (v: number) => arrondi(v * 3.6, 1);
/** Temps (s, au dixième) pour parcourir `d` mètres à l'allure donnée. */
export const temps = (d: number, al: Allure) => arrondi(d / al.vitesse, 1);
/** Nombre de cycles (au dixième) pendant ce temps. */
export const cycles = (d: number, al: Allure) => arrondi((d / al.vitesse) * al.cadence, 1);
/** Distance parcourue par cycle (m, au centième) ; null en vol plané. */
export const parCycle = (al: Allure) => (al.cadence > 0 ? arrondi(al.vitesse / al.cadence, 2) : null);
/** Rapport des masses volumiques eau ÷ air. */
export const rapportMilieux = () => Math.round(MASSE_VOLUMIQUE.eau / MASSE_VOLUMIQUE.air);
/** Longueur totale d'un membre à trois segments (cm). */
export const longueurMembre = (a: Animal) => (a.membre ? arrondi(a.membre.segments.reduce((t, x) => t + x.longueur, 0), 1) : null);

/** Une case du tableau d'adaptation : true (juste), false (faux), null (vide). */
export const caseJuste = (s: Atelier, id: IdAnimal, champ: ChampTableau) => {
  const v = s.tableau[id][champ];
  return v == null ? null : v === animal(id).adaptation[champ];
};
export const casesJustes = (s: Atelier) => ANIMAUX_IDS.reduce((n, id) => n + CHAMPS.filter((c) => caseJuste(s, id, c) === true).length, 0);
export const casesRemplies = (s: Atelier) => ANIMAUX_IDS.reduce((n, id) => n + CHAMPS.filter((c) => s.tableau[id][c] != null).length, 0);

// ——— Textes ———————————————————————————————————————————————————————————————————————————————

const nf = (n: number, d = 1) => n.toLocaleString('fr-FR', { maximumFractionDigits: d, minimumFractionDigits: 0 }).replace(/\u202f|\u00a0/g, ' ');
export const texteKmh = (x: number) => `${nf(x)} km/h`;
export const texteMs = (x: number) => `${nf(x, 2)} m/s`;
export const texteS = (x: number) => `${nf(x)} s`;
export const texteM = (x: number, d = 2) => `${nf(x, d)} m`;
export const texteCm = (x: number) => `${nf(x)} cm`;
export const texteKg = (x: number) => (x < 1 ? `${nf(x * 1000, 0)} g` : `${nf(x, 0)} kg`);
export const texteNombre = nf;
