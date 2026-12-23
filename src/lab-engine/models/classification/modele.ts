/**
 * Modèle « collection naturaliste » (SVT 6e, L2 : classification et répartition des êtres vivants).
 * Dix spécimens d’animaux du Sénégal ; l'élève les observe (loupe, radiographie du squelette),
 * suit une clé de détermination dichotomique (questions oui / non) jusqu'à un groupe, puis place
 * chaque animal dans son milieu de vie. Les caractères des spécimens sont ceux du cours (revêtement
 * du corps pour les vertébrés ; pattes articulées, nombre de pattes et coquille pour les
 * invertébrés). La clé est volontairement simplifiée (pas de myriapodes, pas de serpents ni de
 * poissons sans écailles) : à relire par un professeur de SVT.
 */
export const VERSION_MODELE_CLASSIFICATION = '1.0.0';

export type Groupe = 'mammiferes' | 'oiseaux' | 'reptiles' | 'amphibiens' | 'poissons' | 'insectes' | 'arachnides' | 'crustaces' | 'mollusques' | 'vers';
export type Milieu = 'mare' | 'fleuve' | 'sol' | 'savane' | 'arbre';
export type Revetement = 'poils' | 'plumes' | 'ecailles' | 'peau-nue' | 'carapace' | 'peau-molle';

export interface Caracteres {
  colonne: boolean;
  revetement: Revetement;
  nageoires: boolean;
  /** Nombre de pattes (0 si aucune ; les nageoires et les ailes ne comptent pas). */
  pattes: number;
  pattesArticulees: boolean;
  coquille: boolean;
  ailes: boolean;
}

export interface Specimen {
  id: string;
  nom: string;
  /** Nom wolof courant quand il est sûr (sinon absent). */
  groupe: Groupe;
  caracteres: Caracteres;
  milieux: Milieu[];
  /** Ce qu'on voit à la loupe (texte court, affiché en étiquette). */
  indices: string[];
  /** Taille réelle, en centimètres (pour l'étiquette de la collection). */
  tailleCm: number;
}

const V = (revetement: Revetement, pattes: number, o: Partial<Caracteres> = {}): Caracteres => ({ colonne: true, revetement, nageoires: false, pattes, pattesArticulees: false, coquille: false, ailes: false, ...o });
const I = (revetement: Revetement, pattes: number, o: Partial<Caracteres> = {}): Caracteres => ({ colonne: false, revetement, nageoires: false, pattes, pattesArticulees: pattes > 0, coquille: false, ailes: false, ...o });

export const SPECIMENS: Specimen[] = [
  { id: 'chauve-souris', nom: 'Roussette (chauve-souris)', groupe: 'mammiferes', caracteres: V('poils', 2, { ailes: true }), milieux: ['arbre'], indices: ['poils sur tout le corps', 'ailes faites de peau entre les doigts', 'oreilles externes'], tailleCm: 19 },
  { id: 'tisserin', nom: 'Tisserin gendarme', groupe: 'oiseaux', caracteres: V('plumes', 2, { ailes: true }), milieux: ['arbre'], indices: ['plumes', 'bec corné', 'deux pattes à écailles'], tailleCm: 16 },
  { id: 'margouillat', nom: 'Margouillat (agame)', groupe: 'reptiles', caracteres: V('ecailles', 4), milieux: ['savane', 'arbre'], indices: ['écailles sèches soudées', 'quatre pattes à griffes', 'longue queue'], tailleCm: 30 },
  { id: 'grenouille', nom: 'Grenouille', groupe: 'amphibiens', caracteres: V('peau-nue', 4), milieux: ['mare'], indices: ['peau nue, lisse et humide', 'pattes arrière palmées', 'pas d’écailles'], tailleCm: 7 },
  { id: 'tilapia', nom: 'Tilapia', groupe: 'poissons', caracteres: V('ecailles', 0, { nageoires: true }), milieux: ['fleuve', 'mare'], indices: ['écailles qui se chevauchent', 'nageoires', 'branchies sous l’opercule'], tailleCm: 30 },
  { id: 'criquet', nom: 'Criquet', groupe: 'insectes', caracteres: I('carapace', 6, { ailes: true }), milieux: ['savane'], indices: ['6 pattes articulées', 'corps en 3 parties', '2 antennes, 4 ailes'], tailleCm: 6 },
  { id: 'araignee', nom: 'Araignée', groupe: 'arachnides', caracteres: I('carapace', 8), milieux: ['arbre', 'savane'], indices: ['8 pattes articulées', 'corps en 2 parties', 'pas d’antennes'], tailleCm: 3 },
  { id: 'cloporte', nom: 'Cloporte', groupe: 'crustaces', caracteres: I('carapace', 14), milieux: ['sol'], indices: ['14 pattes articulées', 'carapace en plaques', '2 antennes'], tailleCm: 1.5 },
  { id: 'escargot', nom: 'Escargot (achatine)', groupe: 'mollusques', caracteres: I('peau-molle', 0, { coquille: true }), milieux: ['sol'], indices: ['corps mou', 'coquille enroulée', 'tentacules à yeux'], tailleCm: 14 },
  { id: 'ver', nom: 'Ver de terre', groupe: 'vers', caracteres: I('peau-molle', 0), milieux: ['sol'], indices: ['corps mou en anneaux', 'pas de pattes', 'pas de coquille'], tailleCm: 15 },
];

export const specimen = (id: string) => SPECIMENS.find((s) => s.id === id) ?? null;

export const NOM_GROUPE: Record<Groupe, string> = {
  mammiferes: 'Mammifères',
  oiseaux: 'Oiseaux',
  reptiles: 'Reptiles',
  amphibiens: 'Amphibiens',
  poissons: 'Poissons',
  insectes: 'Insectes',
  arachnides: 'Arachnides',
  crustaces: 'Crustacés',
  mollusques: 'Mollusques',
  vers: 'Vers (annélides)',
};
export const VERTEBRES: Groupe[] = ['mammiferes', 'oiseaux', 'reptiles', 'amphibiens', 'poissons'];
export const estVertebre = (g: Groupe) => VERTEBRES.includes(g);

export const NOM_MILIEU: Record<Milieu, string> = { mare: 'Mare', fleuve: 'Fleuve', sol: 'Sol humide (sous les pierres)', savane: 'Savane sèche', arbre: 'Arbre' };
export const MILIEUX: Milieu[] = ['mare', 'fleuve', 'sol', 'savane', 'arbre'];

// ——— Clé de détermination ———————————————————————————————————————————————————————————————

export interface Noeud {
  id: string;
  question: string;
  /** Caractère qui permet de répondre. */
  repond: (c: Caracteres) => boolean;
  oui: string;
  non: string;
}
/** Une feuille de la clé est un groupe ; un nœud est une question. */
export const CLE: Record<string, Noeud> = {
  colonne: { id: 'colonne', question: 'A-t-il une colonne vertébrale (squelette interne) ?', repond: (c) => c.colonne, oui: 'poils', non: 'pattes-articulees' },
  poils: { id: 'poils', question: 'Son corps est-il couvert de poils ?', repond: (c) => c.revetement === 'poils', oui: 'mammiferes', non: 'plumes' },
  plumes: { id: 'plumes', question: 'Son corps est-il couvert de plumes ?', repond: (c) => c.revetement === 'plumes', oui: 'oiseaux', non: 'ecailles' },
  ecailles: { id: 'ecailles', question: 'Son corps est-il couvert d’écailles ?', repond: (c) => c.revetement === 'ecailles', oui: 'nageoires', non: 'amphibiens' },
  nageoires: { id: 'nageoires', question: 'A-t-il des nageoires ?', repond: (c) => c.nageoires, oui: 'poissons', non: 'reptiles' },
  'pattes-articulees': { id: 'pattes-articulees', question: 'A-t-il des pattes articulées ?', repond: (c) => c.pattesArticulees, oui: 'six-pattes', non: 'coquille' },
  'six-pattes': { id: 'six-pattes', question: 'A-t-il 6 pattes (3 paires) ?', repond: (c) => c.pattes === 6, oui: 'insectes', non: 'huit-pattes' },
  'huit-pattes': { id: 'huit-pattes', question: 'A-t-il 8 pattes (4 paires) ?', repond: (c) => c.pattes === 8, oui: 'arachnides', non: 'crustaces' },
  coquille: { id: 'coquille', question: 'A-t-il une coquille ?', repond: (c) => c.coquille, oui: 'mollusques', non: 'vers' },
};
export const RACINE = 'colonne';
export const estGroupe = (id: string): id is Groupe => id in NOM_GROUPE;

export interface Reponse {
  noeud: string;
  oui: boolean;
}

/** Où en est la clé après ces réponses : un nœud (question suivante) ou un groupe (fin). */
export function etape(reponses: Reponse[]): string {
  let n = RACINE;
  for (const r of reponses) {
    const q = CLE[n];
    if (!q) break;
    n = r.oui ? q.oui : q.non;
  }
  return n;
}

/** Chemin juste de la clé pour un spécimen (questions et bonnes réponses). */
export function cheminJuste(s: Specimen): Reponse[] {
  const out: Reponse[] = [];
  let n = RACINE;
  while (CLE[n]) {
    const oui = CLE[n].repond(s.caracteres);
    out.push({ noeud: n, oui });
    n = oui ? CLE[n].oui : CLE[n].non;
  }
  return out;
}

/** Première réponse fausse de l'élève (ou null si toutes ses réponses sont justes). */
export function premiereErreur(s: Specimen, reponses: Reponse[]): Reponse | null {
  for (const r of reponses) {
    const q = CLE[r.noeud];
    if (q && q.repond(s.caracteres) !== r.oui) return r;
  }
  return null;
}

// ——— État de la collection —————————————————————————————————————————————————————————————

export interface Collection {
  /** Spécimen posé sur le plateau d'observation. */
  courant: string | null;
  reponses: Record<string, Reponse[]>;
  milieux: Record<string, Milieu>;
  loupe: boolean;
  radiographie: boolean;
}

export const collectionDepart = (): Collection => ({ courant: null, reponses: {}, milieux: {}, loupe: false, radiographie: false });

export const poser = (c: Collection, id: string): Collection => (specimen(id) ? { ...c, courant: id } : c);
export const basculer = (c: Collection, couche: 'loupe' | 'radiographie'): Collection => ({ ...c, [couche]: !c[couche] });

/** Répondre à la question en cours de la clé pour le spécimen posé. */
export function repondre(c: Collection, oui: boolean): Collection {
  if (!c.courant) return c;
  const r = c.reponses[c.courant] ?? [];
  const n = etape(r);
  if (!CLE[n]) return c;
  return { ...c, reponses: { ...c.reponses, [c.courant]: [...r, { noeud: n, oui }] } };
}
export function revenir(c: Collection): Collection {
  if (!c.courant) return c;
  const r = c.reponses[c.courant] ?? [];
  return { ...c, reponses: { ...c.reponses, [c.courant]: r.slice(0, -1) } };
}
export function placer(c: Collection, id: string, m: Milieu): Collection {
  if (!specimen(id)) return c;
  return { ...c, milieux: { ...c.milieux, [id]: m } };
}

/** Groupe trouvé par l'élève pour un spécimen (null tant que la clé n'est pas finie). */
export function groupeTrouve(c: Collection, id: string): Groupe | null {
  const n = etape(c.reponses[id] ?? []);
  return estGroupe(n) ? n : null;
}
export const bienClasse = (c: Collection, id: string) => groupeTrouve(c, id) === specimen(id)?.groupe;
export const bienPlace = (c: Collection, id: string) => {
  const m = c.milieux[id];
  return !!m && !!specimen(id)?.milieux.includes(m);
};

export function bilan(c: Collection) {
  const classes = SPECIMENS.filter((s) => groupeTrouve(c, s.id));
  const justes = classes.filter((s) => bienClasse(c, s.id));
  const places = SPECIMENS.filter((s) => c.milieux[s.id]);
  return {
    classes: classes.length,
    justes: justes.length,
    vertebresJustes: justes.filter((s) => s.caracteres.colonne).length,
    invertebresJustes: justes.filter((s) => !s.caracteres.colonne).length,
    places: places.length,
    bienPlaces: places.filter((s) => bienPlace(c, s.id)).length,
    total: SPECIMENS.length,
  };
}
