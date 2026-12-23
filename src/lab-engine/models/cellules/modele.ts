/**
 * Modèle « microscope optique » v3 (SVT 6e, L7 : cellule et division cellulaire, fiche SV6-07).
 * L'élève pose une lame (neuf préparations), choisit l'objectif (×4, ×10, ×40, et ×100 à immersion),
 * met au point, règle la lampe, colore, déplace la lame de façon continue, touche les structures
 * pour les identifier, photographie et légende ce qu'il voit, compte et mesure ; il annote deux
 * maquettes de cellules et fait avancer une séquence simplifiée de division cellulaire.
 * Grandeurs : oculaire ×10, indice de champ 18 mm (champ de 4,5 mm, 1,8 mm, 0,45 mm, 0,18 mm) ;
 * tailles : ordres de grandeur du cours (voir TAILLES). Proportions de levures bourgeonnantes, de
 * paramécies et de cellules de racine en division : hypothèses de travail, à vérifier.
 */
import { alea } from '../choix/modele';

export const VERSION_MODELE_CELLULES = '3.0.0';
export type Preparation = 'oignon' | 'elodee' | 'joue' | 'levure' | 'paramecie' | 'racine' | 'bacteries' | 'sang' | 'muscle';
export const PREPARATIONS: Preparation[] = ['oignon', 'elodee', 'joue', 'levure', 'paramecie', 'racine', 'bacteries', 'sang', 'muscle'];
export const NOM_PREPARATION: Record<Preparation, string> = {
  oignon: 'épiderme d’oignon',
  elodee: 'feuille d’élodée',
  joue: 'cellules de la joue',
  levure: 'levures de boulanger',
  paramecie: 'infusion (paramécies)',
  racine: 'pointe de racine d’oignon',
  bacteries: 'bactéries du yaourt',
  sang: 'frottis de sang humain',
  muscle: 'tissu musculaire strié',
};
export const COURT_PREPARATION: Record<Preparation, string> = { oignon: 'Oignon', elodee: 'Élodée', joue: 'Joue', levure: 'Levures', paramecie: 'Paramécies', racine: 'Racine', bacteries: 'Bactéries', sang: 'Sang', muscle: 'Muscle' };

export type Famille = 'vegetal' | 'animal' | 'micro';
export const NOM_FAMILLE: Record<Famille, string> = { vegetal: 'Cellules végétales', animal: 'Cellules et tissus animaux', micro: 'Micro-organismes' };
export interface FichePreparation {
  famille: Famille;
  /** Montage entre lame et lamelle, ou lame permanente du commerce. */
  montage: string;
  /** Ce que le colorant change (ou coloration de la lame du commerce). */
  coloration: string;
  aVoir: string;
  /** Grossissement conseillé (objectif). */
  conseil: Objectif;
  /** Plus fort objectif utile : le ×100 demande une préparation mince et fixée. */
  max: Objectif;
}
export const FICHE_PREPARATION: Record<Preparation, FichePreparation> = {
  oignon: { famille: 'vegetal', montage: 'Pellicule transparente décollée d’une écaille d’oignon, posée à plat dans une goutte d’eau.', coloration: 'Sans colorant, les noyaux sont presque invisibles ; le bleu de méthylène s’y fixe.', aVoir: 'Des cellules allongées, jointives, avec une paroi épaisse et un noyau plaqué contre elle.', conseil: 10, max: 40 },
  elodee: { famille: 'vegetal', montage: 'Jeune feuille entière d’élodée (plante d’eau douce), dans une goutte d’eau.', coloration: 'Rien à colorer : les chloroplastes sont naturellement verts.', aVoir: 'Des chloroplastes verts entraînés par le cytoplasme autour de la vacuole.', conseil: 40, max: 40 },
  joue: { famille: 'animal', montage: 'Cellules recueillies à l’intérieur de la joue avec un coton-tige neuf, étalées dans une goutte d’eau.', coloration: 'Le bleu de méthylène colore le noyau en bleu foncé et le cytoplasme en bleu pâle.', aVoir: 'Des cellules plates, aux bords irréguliers, sans paroi ; un noyau au milieu.', conseil: 40, max: 40 },
  levure: { famille: 'micro', montage: 'Une goutte d’eau sucrée tiède où l’on a délayé de la levure de boulanger.', coloration: 'Une levure vivante fait disparaître le bleu de méthylène ; une levure morte reste bleue.', aVoir: 'De petites cellules ovales, certaines avec un bourgeon.', conseil: 40, max: 100 },
  paramecie: { famille: 'micro', montage: 'Une goutte d’infusion de foin gardée quelques jours ; quelques fibres de coton ralentissent les paramécies.', coloration: 'Le colorant fait ressortir le noyau.', aVoir: 'Des êtres vivants d’une seule cellule, en forme de semelle, couverts de cils.', conseil: 10, max: 40 },
  racine: { famille: 'vegetal', montage: 'Lame du commerce : coupe en long de la pointe d’une racine d’oignon.', coloration: 'Déjà colorée : noyaux et chromosomes en rose violacé.', aVoir: 'Des cellules carrées en files ; certaines, sans noyau rond, sont en train de se diviser.', conseil: 40, max: 100 },
  bacteries: { famille: 'micro', montage: 'Lame préparée : une trace de yaourt étalée, séchée, puis fixée.', coloration: 'Déjà colorée au bleu de méthylène.', aVoir: 'Des bactéries en chaînes de petites billes (streptocoques) et d’autres en bâtonnets (lactobacilles).', conseil: 100, max: 100 },
  sang: { famille: 'animal', montage: 'Lame du commerce : une goutte de sang étalée en couche mince. On ne prélève jamais de sang en classe.', coloration: 'Déjà colorée : globules rouges en rose, noyaux des globules blancs en violet.', aVoir: 'De très nombreux globules rouges, sans noyau ; de rares globules blancs, avec noyau ; des plaquettes.', conseil: 40, max: 100 },
  muscle: { famille: 'animal', montage: 'Lame du commerce : coupe en long d’un muscle.', coloration: 'Déjà colorée : fibres en rose, noyaux en violet.', aVoir: 'De longues fibres serrées, finement rayées en travers, avec plusieurs noyaux sur le bord : un tissu.', conseil: 40, max: 100 },
};
/** Lames du commerce ou préparées d'avance, déjà colorées. */
export const DEJA_COLOREE: Preparation[] = ['racine', 'bacteries', 'sang', 'muscle'];
export type Objectif = 4 | 10 | 40 | 100;
export const OBJECTIFS: Objectif[] = [4, 10, 40, 100];
export const OCULAIRE = 10;
export const INDICE_CHAMP = 18000; // µm
export const champ = (o: Objectif) => INDICE_CHAMP / o; // diamètre du champ, µm
export const CIBLE: Record<Objectif, number> = { 4: 50, 10: 54, 40: 57, 100: 58 };
export const TOLERANCE: Record<Objectif, number> = { 4: 10, 10: 5, 40: 2, 100: 1 };
/** Lumière reçue pour une même lampe : plus on grossit, plus l'image est sombre. */
export const TRANSMISSION: Record<Objectif, number> = { 4: 1.6, 10: 1.25, 40: 0.95, 100: 0.7 };
export const LUMIERE_MIN = 22;
export const LUMIERE_MAX = 120;
/** Tailles de référence, en µm (ordres de grandeur du cours). */
export const OIGNON = { longueur: 300, largeur: 60 };
export const ELODEE = { longueur: 130, largeur: 42, chloroplaste: 6 };
export const JOUE = 60;
export const LEVURE = 6;
export const PARAMECIE = { longueur: 200, largeur: 50 };
export const RACINE = 18;
export const SANG = { rouge: 7.5, blanc: 13, plaquette: 2.6 };
export const BACTERIES = { streptocoque: 0.9, lactobacille: 6 };
export const MUSCLE = { fibre: 50, strie: 2.3 };
/** Cadre de comptage des levures (côté, µm). */
export const CADRE = 150;
/** Cadre de comptage de la pointe de racine (côté, µm) : 5 × 5 cellules. */
export const CADRE_RACINE = 90;
/** On peut écarter la lame de 3 mm au plus de part et d'autre du départ. */
export const COURSE = 3000;

// ——— Structures à reconnaître dans l'oculaire ——————————————————————————————————————————————

export interface StructureLame {
  id: string;
  nom: string;
  role: string;
  /** Plus faible objectif qui permet de la distinguer ; `colore` : seulement après coloration. */
  des: Objectif;
  colore?: boolean;
}
const PAROI = { id: 'paroi', nom: 'Paroi', role: 'Enveloppe rigide de cellulose, propre aux végétaux : elle donne sa forme à la cellule.' };
const NOYAU = { id: 'noyau', nom: 'Noyau', role: 'Il contient les chromosomes et commande la vie de la cellule.' };
const CYTO = { id: 'cytoplasme', nom: 'Cytoplasme', role: 'Contenu de la cellule, entre la membrane et le noyau.' };
export const STRUCTURES_LAME: Record<Preparation, StructureLame[]> = {
  oignon: [
    { ...PAROI, des: 4 },
    { ...NOYAU, des: 10, colore: true },
    { ...CYTO, role: 'Fine couche plaquée contre la paroi : la vacuole prend presque toute la place.', des: 40 },
    { id: 'vacuole', nom: 'Vacuole', role: 'Grande poche d’eau et de substances dissoutes, au milieu de la cellule.', des: 10 },
  ],
  elodee: [
    { ...PAROI, des: 10 },
    { id: 'chloroplaste', nom: 'Chloroplaste', role: 'Grain vert où la plante fabrique sa matière à la lumière.', des: 40 },
    { id: 'vacuole', nom: 'Vacuole', role: 'Poche d’eau au milieu ; les chloroplastes circulent tout autour.', des: 40 },
  ],
  joue: [
    { id: 'membrane', nom: 'Membrane', role: 'Fine enveloppe souple qui limite la cellule. Il n’y a pas de paroi.', des: 40 },
    { ...NOYAU, des: 10, colore: true },
    { ...CYTO, des: 10 },
  ],
  levure: [
    { id: 'cellule', nom: 'Levure (cellule entière)', role: 'Un champignon formé d’une seule cellule.', des: 40 },
    { id: 'bourgeon', nom: 'Bourgeon', role: 'Nouvelle levure qui pousse sur la cellule mère avant de se détacher.', des: 40 },
  ],
  paramecie: [
    { id: 'cils', nom: 'Cils', role: 'Ils battent : la paramécie nage et fait venir sa nourriture.', des: 40 },
    { ...NOYAU, des: 10, colore: true },
    { id: 'vacuole-digestive', nom: 'Vacuole digestive', role: 'Petite poche où la nourriture avalée est digérée.', des: 40 },
    { id: 'vacuole-pulsatile', nom: 'Vacuole pulsatile', role: 'Elle se remplit et se vide : elle rejette l’eau en trop.', des: 40 },
  ],
  racine: [
    { ...PAROI, des: 40 },
    { ...NOYAU, des: 40 },
    { id: 'chromosomes', nom: 'Chromosomes', role: 'Bâtonnets visibles seulement quand la cellule se divise.', des: 40 },
  ],
  bacteries: [
    { id: 'streptocoque', nom: 'Streptocoque', role: 'Bactéries rondes en chaînes ; elles acidifient le lait.', des: 100 },
    { id: 'lactobacille', nom: 'Lactobacille', role: 'Bactérie en bâtonnet ; elle transforme aussi le lait en yaourt.', des: 100 },
  ],
  sang: [
    { id: 'globule-rouge', nom: 'Globule rouge', role: 'Cellule sans noyau, creusée au centre : elle transporte le dioxygène.', des: 40 },
    { id: 'globule-blanc', nom: 'Globule blanc', role: 'Cellule à noyau, plus grande : elle défend le corps contre les microbes.', des: 40 },
    { id: 'plaquette', nom: 'Plaquette', role: 'Petit fragment de cellule : elle aide le sang à coaguler.', des: 40 },
  ],
  muscle: [
    { id: 'fibre', nom: 'Fibre musculaire', role: 'Très longue cellule qui se raccourcit : c’est elle qui fait le mouvement.', des: 10 },
    { ...NOYAU, role: 'Une fibre a de nombreux noyaux, rangés sur son bord.', des: 40 },
    { id: 'conjonctif', nom: 'Tissu conjonctif', role: 'Il entoure les fibres et les relie entre elles.', des: 40 },
  ],
};
export const structureLame = (p: Preparation, id: string) => STRUCTURES_LAME[p].find((x) => x.id === id) ?? null;

/** Photo prise dans l'oculaire : les réglages suffisent à la redessiner à l'identique. */
export interface Legende {
  /** Position dans l'image, de 0 à 1. */
  x: number;
  y: number;
  texte: string;
}
export interface Capture {
  n: number;
  prep: Preparation;
  objectif: Objectif;
  colorant: boolean;
  huile: boolean;
  vis: number;
  lumiere: number;
  champ: number;
  cx: number;
  cy: number;
  legendes: Legende[];
  commentaire: string;
}
export const CAPTURES_MAX = 8;
export const LEGENDES_MAX = 8;

// ——— Maquettes et division ———————————————————————————————————————————————————————————————

export type Maquette = 'vegetale' | 'animale' | 'division';
export const MAQUETTES: Maquette[] = ['vegetale', 'animale', 'division'];
export const NOM_MAQUETTE: Record<Maquette, string> = { vegetale: 'Cellule végétale (épiderme d’oignon)', animale: 'Cellule animale (joue)', division: 'Division d’une cellule (pointe de racine)' };
export type Structure = 'paroi' | 'membrane' | 'cytoplasme' | 'noyau' | 'vacuole';
/** Étiquettes proposées (une de trop : la cellule d'oignon n'a pas de chloroplaste). */
export type Etiquette = Structure | 'chloroplaste';
export const ETIQUETTES: Etiquette[] = ['paroi', 'membrane', 'cytoplasme', 'noyau', 'vacuole', 'chloroplaste'];
export const NOM_ETIQUETTE: Record<Etiquette, string> = { paroi: 'Paroi', membrane: 'Membrane', cytoplasme: 'Cytoplasme', noyau: 'Noyau', vacuole: 'Vacuole', chloroplaste: 'Chloroplaste' };
/** Structures repérées par un numéro sur chaque maquette (ordre des numéros). */
export const STRUCTURES: Record<'vegetale' | 'animale', Structure[]> = {
  vegetale: ['paroi', 'membrane', 'cytoplasme', 'noyau', 'vacuole'],
  animale: ['membrane', 'cytoplasme', 'noyau'],
};
export const ROLE_STRUCTURE: Record<Structure, string> = {
  paroi: 'enveloppe rigide (cellulose) : seulement chez les végétaux',
  membrane: 'fine enveloppe qui limite la cellule et laisse passer certaines substances',
  cytoplasme: 'contenu de la cellule, où se font les transformations',
  noyau: 'commande la vie de la cellule ; contient les chromosomes',
  vacuole: 'grande poche d’eau et de substances dissoutes',
};

export interface EtapeDivision {
  id: string;
  nom: string;
  texte: string;
}
export const ETAPES_DIVISION: EtapeDivision[] = [
  { id: 'mere', nom: 'La cellule mère', texte: 'Une cellule avec un noyau ; ses chromosomes, très étirés, ne se voient pas.' },
  { id: 'chromosomes', nom: 'Les chromosomes apparaissent', texte: 'Dans le noyau, chaque chromosome se raccourcit et devient visible : il est fait de deux moitiés identiques.' },
  { id: 'alignes', nom: 'Rangés au milieu', texte: 'L’enveloppe du noyau disparaît ; les chromosomes se rangent au milieu de la cellule.' },
  { id: 'separation', nom: 'Séparation', texte: 'Les deux moitiés de chaque chromosome partent vers les deux bouts de la cellule : deux lots identiques.' },
  { id: 'deux-noyaux', nom: 'Deux noyaux', texte: 'Un noyau se reforme autour de chaque lot ; une nouvelle paroi commence à se former au milieu.' },
  { id: 'filles', nom: 'Deux cellules filles', texte: 'Deux cellules identiques à la cellule mère, avec les mêmes chromosomes ; elles vont grandir.' },
];
/** Nombre de chromosomes de la maquette (simplification : 16 chez l'oignon, 46 chez l'Homme). */
export const CHROMOSOMES_MAQUETTE = 4;

export type Annotations = Record<'vegetale' | 'animale', Partial<Record<Structure, Etiquette>>>;

export interface Microscope {
  prep: Preparation | null;
  objectif: Objectif;
  colorant: boolean;
  /** Goutte d'huile à immersion posée sur la lame (objectif ×100). */
  huile: boolean;
  vis: number;
  /** Réglage de la lampe, de 0 à 100. */
  lumiere: number;
  /** Zone de la lame (change quand on va voir une autre zone). */
  champ: number;
  /** Centre du champ sur la lame, en µm. */
  cx: number;
  cy: number;
  /** Structures trouvées dans l'oculaire, par lame. */
  identifiees: Partial<Record<Preparation, string[]>>;
  captures: Capture[];
  compteDiametre: number | null;
  compteIndividus: number | null;
  compteDivision: number | null;
  maquette: Maquette;
  annotations: Annotations;
  /** Étape de la division affichée (0 à 5) et étape la plus avancée déjà vue. */
  etape: number;
  etapeMax: number;
}

export const microscopeDepart = (): Microscope => ({
  prep: null,
  objectif: 4,
  colorant: false,
  huile: false,
  vis: 30,
  lumiere: 50,
  champ: 1,
  cx: 0,
  cy: 0,
  identifiees: {},
  captures: [],
  compteDiametre: null,
  compteIndividus: null,
  compteDivision: null,
  maquette: 'vegetale',
  annotations: { vegetale: {}, animale: {} },
  etape: 0,
  etapeMax: 0,
});

type Reglage = Pick<Microscope, 'prep' | 'objectif' | 'vis' | 'lumiere' | 'huile'>;
/** Écart à la mise au point, en crans de vis ; négatif : platine trop basse. */
export const ecart = (m: Pick<Microscope, 'vis' | 'objectif'>) => m.vis - CIBLE[m.objectif];
export const flou = (m: Pick<Microscope, 'vis' | 'objectif'>) => Math.max(0, Math.abs(ecart(m)) - TOLERANCE[m.objectif]);
/** Le ×100 ne donne une image nette que dans l'huile à immersion. */
export const sansHuile = (m: Reglage) => m.objectif === 100 && !m.huile;
export const eclairement = (m: Pick<Microscope, 'lumiere' | 'objectif'>) => m.lumiere * TRANSMISSION[m.objectif];
export const exposition = (m: Pick<Microscope, 'lumiere' | 'objectif'>): 'sombre' | 'bonne' | 'eblouissante' => {
  const e = eclairement(m);
  return e < LUMIERE_MIN ? 'sombre' : e > LUMIERE_MAX ? 'eblouissante' : 'bonne';
};
export const nette = (m: Reglage) => !!m.prep && flou(m) === 0 && !sansHuile(m) && exposition(m) === 'bonne';
const sansComptes = (m: Microscope): Microscope => ({ ...m, compteDiametre: null, compteIndividus: null, compteDivision: null });
const borne = (x: number, a: number, b: number) => Math.max(a, Math.min(b, x));

export const placer = (m: Microscope, p: Preparation | null): Microscope => sansComptes({ ...m, prep: p, colorant: !!p && DEJA_COLOREE.includes(p), huile: false, objectif: 4, cx: 0, cy: 0 });
/** Objectif utile pour cette lame ? (le ×100 demande une préparation mince) */
export const objectifPermis = (m: Pick<Microscope, 'prep'>, o: Objectif) => OBJECTIFS.includes(o) && (!m.prep || o <= FICHE_PREPARATION[m.prep].max);
export const objectif = (m: Microscope, o: Objectif): Microscope => (objectifPermis(m, o) ? sansComptes({ ...m, objectif: o }) : m);
export const colorer = (m: Microscope): Microscope => (m.prep && m.prep !== 'elodee' ? { ...m, colorant: true } : m);
export const huiler = (m: Microscope): Microscope => (m.prep && FICHE_PREPARATION[m.prep].max === 100 ? { ...m, huile: true } : m);
export const tourner = (m: Microscope, d: number): Microscope => ({ ...m, vis: borne(m.vis + d, 0, 100) });
export const regler = (m: Microscope, vis: number): Microscope => ({ ...m, vis: borne(Math.round(vis), 0, 100) });
export const eclairer = (m: Microscope, l: number): Microscope => ({ ...m, lumiere: borne(Math.round(l), 0, 100) });
/** Va voir une autre zone de la lame. */
export const deplacer = (m: Microscope): Microscope => sansComptes({ ...m, champ: m.champ + 1, cx: 0, cy: 0 });
/** Fait glisser la lame : le centre du champ devient (x, y). Racine : par cellules entières. */
export function centrer(m: Microscope, x: number, y: number): Microscope {
  const pas = m.prep === 'racine' ? RACINE : 0.1;
  const c = (v: number) => borne(Math.round(v / pas) * pas, -COURSE, COURSE);
  const [cx, cy] = [c(x), c(y)];
  return cx === m.cx && cy === m.cy ? m : sansComptes({ ...m, cx, cy });
}

/** Structure trouvée dans l'oculaire (image nette exigée). */
export function identifier(m: Microscope, id: string): Microscope {
  if (!m.prep || !nette(m) || !structureLame(m.prep, id)) return m;
  const deja = m.identifiees[m.prep] ?? [];
  return deja.includes(id) ? m : { ...m, identifiees: { ...m.identifiees, [m.prep]: [...deja, id] } };
}
export const toutIdentifie = (m: Microscope, p: Preparation) => (m.identifiees[p]?.length ?? 0) === STRUCTURES_LAME[p].length;

export function photographier(m: Microscope): Microscope {
  if (!m.prep) return m;
  const n = (m.captures.at(-1)?.n ?? 0) + 1;
  const c: Capture = { n, prep: m.prep, objectif: m.objectif, colorant: m.colorant, huile: m.huile, vis: m.vis, lumiere: m.lumiere, champ: m.champ, cx: m.cx, cy: m.cy, legendes: [], commentaire: '' };
  return { ...m, captures: [...m.captures, c].slice(-CAPTURES_MAX) };
}
const majCapture = (m: Microscope, n: number, f: (c: Capture) => Capture): Microscope => ({ ...m, captures: m.captures.map((c) => (c.n === n ? f(c) : c)) });
export const supprimerCapture = (m: Microscope, n: number): Microscope => ({ ...m, captures: m.captures.filter((c) => c.n !== n) });
export const legender = (m: Microscope, n: number, x: number, y: number, texte: string): Microscope => {
  const t = texte.trim().slice(0, 40);
  return t ? majCapture(m, n, (c) => (c.legendes.length >= LEGENDES_MAX ? c : { ...c, legendes: [...c.legendes, { x: borne(x, 0, 1), y: borne(y, 0, 1), texte: t }] })) : m;
};
export const retirerLegende = (m: Microscope, n: number, i: number): Microscope => majCapture(m, n, (c) => ({ ...c, legendes: c.legendes.filter((_, k) => k !== i) }));
export const commenter = (m: Microscope, n: number, texte: string): Microscope => majCapture(m, n, (c) => ({ ...c, commentaire: texte.slice(0, 400) }));

export const noter = (m: Microscope, cle: 'compteDiametre' | 'compteIndividus' | 'compteDivision', n: number | null): Microscope => ({ ...m, [cle]: n != null && Number.isFinite(n) && n >= 0 ? Math.round(n) : null });

export const choisirMaquette = (m: Microscope, q: Maquette): Microscope => (MAQUETTES.includes(q) ? { ...m, maquette: q } : m);
/** Pose (ou retire) une étiquette sur une structure numérotée d'une maquette. */
export function annoter(m: Microscope, q: 'vegetale' | 'animale', s: Structure, e: Etiquette | null): Microscope {
  if (!STRUCTURES[q]?.includes(s)) return m;
  if (e != null && !ETIQUETTES.includes(e)) return m;
  const a = { ...m.annotations[q] };
  if (e == null) delete a[s];
  else a[s] = e;
  return { ...m, annotations: { ...m.annotations, [q]: a } };
}
export const annotationJuste = (m: Microscope, q: 'vegetale' | 'animale', s: Structure) => {
  const e = m.annotations[q][s];
  return e == null ? null : e === s;
};
export const annotationsJustes = (m: Microscope, q: 'vegetale' | 'animale') => STRUCTURES[q].filter((s) => annotationJuste(m, q, s) === true).length;
export const annotationsPosees = (m: Microscope, q: 'vegetale' | 'animale') => STRUCTURES[q].filter((s) => m.annotations[q][s] != null).length;
/** Avance ou recule dans la séquence de division (0 à 5). */
export function etapeDivision(m: Microscope, e: number): Microscope {
  const x = Math.max(0, Math.min(ETAPES_DIVISION.length - 1, Math.round(e)));
  return { ...m, maquette: 'division', etape: x, etapeMax: Math.max(m.etapeMax, x) };
}

// ——— Objets dans le champ ————————————————————————————————————————————————————————————————

export interface Objet {
  x: number;
  y: number;
  /** Levure bourgeonnante, paramécie en train de se diviser, cellule de racine en division. */
  division: boolean;
  angle: number;
  /** Cellule de racine : étape de division visible (0 : pas en division ; 1 à 4). */
  stade?: number;
}

/**
 * Objets d'une préparation dans un carré de demi-côté `rayon` autour du centre (cx, cy) du champ
 * (µm) ; positions données par rapport à ce centre. Grille fixe tirée au hasard case par case : le
 * même objet reste au même endroit de la lame quand on change d'objectif ou qu'on fait glisser la
 * lame ; « autre zone » change le tirage.
 */
export function objets(prep: Preparation, graine: number, rayon: number, cx = 0, cy = 0): Objet[] {
  if (prep === 'racine') return cellulesRacine(graine, rayon, cx, cy);
  if (prep !== 'levure' && prep !== 'joue' && prep !== 'paramecie') return [];
  const pas = prep === 'levure' ? 45 : prep === 'joue' ? 150 : 500;
  const p = prep === 'levure' ? 0.9 : prep === 'joue' ? 0.55 : 0.7;
  const pDiv = prep === 'levure' ? 0.3 : prep === 'joue' ? 0 : 0.15;
  const res: Objet[] = [];
  for (let i = Math.floor((cx - rayon) / pas) - 1; i <= Math.ceil((cx + rayon) / pas) + 1; i++)
    for (let j = Math.floor((cy - rayon) / pas) - 1; j <= Math.ceil((cy + rayon) / pas) + 1; j++) {
      const r = alea(graine * 1_000_003 + (i + 5000) * 10_007 + (j + 5000));
      if (r() > p) continue;
      const o = { x: (i + r() * 0.8 - 0.4) * pas - cx, y: (j + r() * 0.8 - 0.4) * pas - cy, division: r() < pDiv, angle: r() * 180 };
      if (Math.abs(o.x) <= rayon && Math.abs(o.y) <= rayon) res.push(o);
    }
  return res;
}

/**
 * Pointe de racine : cellules carrées de 18 µm en files ; une sur sept environ est en division
 * (stade 1 à 4, hypothèse). La lame avance par cellules entières : le cadre de 90 µm en contient
 * toujours exactement 5 × 5.
 */
function cellulesRacine(graine: number, rayon: number, cx: number, cy: number): Objet[] {
  const res: Objet[] = [];
  for (let i = Math.ceil((cx - rayon) / RACINE); i <= Math.floor((cx + rayon) / RACINE); i++)
    for (let j = Math.ceil((cy - rayon) / RACINE); j <= Math.floor((cy + rayon) / RACINE); j++) {
      const r = alea(graine * 7_000_003 + (i + 5000) * 10_009 + (j + 5000));
      const div = r() < 0.15;
      const stade = div ? 1 + Math.floor(r() * 4) : 0;
      res.push({ x: i * RACINE - cx, y: j * RACINE - cy, division: div, angle: r() * 180, stade });
    }
  return res;
}
/** La racine : bande de 1,12 mm terminée en ogive vers le bas (coordonnées de la lame, µm). */
export const dansRacine = (x: number, y: number) => (y < 500 ? Math.abs(x) < 560 : Math.hypot(x / 560, (y - 500) / 900) < 1);

/** Ce qu'il faut compter : levures dans le cadre (×40), paramécies dans le champ, racine dans le cadre (×40). */
export function compteVrai(m: Microscope): { individus: number; division: number } | null {
  const R = champ(m.objectif) / 2;
  let os: Objet[];
  if (m.prep === 'levure') os = objets('levure', m.champ, CADRE / 2, m.cx, m.cy);
  else if (m.prep === 'racine') os = objets('racine', m.champ, CADRE_RACINE / 2 - 1, m.cx, m.cy).filter((o) => dansRacine(o.x + m.cx, o.y + m.cy));
  else if (m.prep === 'paramecie') os = objets('paramecie', m.champ, R, m.cx, m.cy).filter((o) => Math.hypot(o.x, o.y) <= R);
  else return null;
  return { individus: os.length, division: os.filter((o) => o.division).length };
}

/** Nombre de cellules d'oignon alignées sur le diamètre horizontal du champ. */
export const cellulesSurDiametre = (o: Objectif) => champ(o) / OIGNON.longueur;
export const texteUm = (x: number) => (x >= 1000 ? `${String(Math.round(x / 10) / 100).replace('.', ',')} mm` : `${String(Math.round(x * 10) / 10).replace('.', ',')} µm`);
