/**
 * Chronologie en géologie (SVT 3e, L15) : lire l'histoire d'une coupe, relier deux falaises par leurs fossiles, dater avec
 * des atomes radioactifs, placer les grands événements sur une corde du temps.
 */
export const VERSION_CHRONOLOGIE = '1.0.0';
export type Poste = 'coupe' | 'fossiles' | 'atomes' | 'corde';
const borne = (a: number, x: number, b: number) => Math.min(b, Math.max(a, x));

// ——— Coupes
export type Coupe = 'falaise' | 'granite' | 'plis';
export type Type = 'depot' | 'faille' | 'erosion' | 'pli' | 'intrusion' | 'filon';
export type Principe = 'superposition' | 'recoupement';
export interface Evenement { id: string; nom: string; type: Type; roche?: string }
export interface Relation { ancien: string; recent: string; principe: Principe; dit: string }
export const PRINCIPES: Record<Principe, string> = { superposition: 'principe de superposition', recoupement: 'principe de recoupement' };
/** Événements de chaque coupe, dans l'ordre où ils se sont produits, et relations lisibles sur le terrain. */
export const COUPES: Record<Coupe, { nom: string; evenements: Evenement[]; relations: Relation[] }> = {
  falaise: {
    nom: 'Falaise à la faille',
    evenements: [
      { id: 'A', nom: 'Dépôt de l’argile A', type: 'depot', roche: 'argile' },
      { id: 'B', nom: 'Dépôt du calcaire B', type: 'depot', roche: 'calcaire' },
      { id: 'C', nom: 'Dépôt du grès C', type: 'depot', roche: 'gres' },
      { id: 'F', nom: 'Faille F', type: 'faille' },
      { id: 'S', nom: 'Érosion S', type: 'erosion' },
      { id: 'D', nom: 'Dépôt du calcaire D', type: 'depot', roche: 'calcaire' },
    ],
    relations: [
      { ancien: 'A', recent: 'B', principe: 'superposition', dit: 'La couche B repose sur la couche A : A est plus ancienne.' },
      { ancien: 'B', recent: 'C', principe: 'superposition', dit: 'La couche C repose sur la couche B : B est plus ancienne.' },
      { ancien: 'C', recent: 'F', principe: 'recoupement', dit: 'La faille F coupe la couche C : elle est plus récente que C.' },
      { ancien: 'F', recent: 'S', principe: 'recoupement', dit: 'La surface d’érosion S tranche la faille F : elle est plus récente.' },
      { ancien: 'S', recent: 'D', principe: 'superposition', dit: 'La couche D repose sur la surface d’érosion S : D est plus récente.' },
    ],
  },
  granite: {
    nom: 'Granite dans les couches',
    evenements: [
      { id: 'A', nom: 'Dépôt de l’argile A', type: 'depot', roche: 'argile' },
      { id: 'B', nom: 'Dépôt du grès B', type: 'depot', roche: 'gres' },
      { id: 'C', nom: 'Dépôt du calcaire C', type: 'depot', roche: 'calcaire' },
      { id: 'G', nom: 'Montée du granite G', type: 'intrusion', roche: 'granite' },
      { id: 'S', nom: 'Érosion S', type: 'erosion' },
      { id: 'D', nom: 'Dépôt de l’argile D', type: 'depot', roche: 'argile' },
      { id: 'F', nom: 'Faille F', type: 'faille' },
    ],
    relations: [
      { ancien: 'A', recent: 'B', principe: 'superposition', dit: 'La couche B repose sur la couche A : A est plus ancienne.' },
      { ancien: 'B', recent: 'C', principe: 'superposition', dit: 'La couche C repose sur la couche B : B est plus ancienne.' },
      { ancien: 'C', recent: 'G', principe: 'recoupement', dit: 'Le granite G traverse et cuit la couche C : il est plus récent qu’elle.' },
      { ancien: 'G', recent: 'S', principe: 'recoupement', dit: 'La surface d’érosion S tranche le granite G : elle est plus récente.' },
      { ancien: 'S', recent: 'D', principe: 'superposition', dit: 'La couche D repose sur la surface S, et le granite ne l’a pas cuite : D est plus récente.' },
      { ancien: 'D', recent: 'F', principe: 'recoupement', dit: 'La faille F coupe la couche D : elle est plus récente que D.' },
    ],
  },
  plis: {
    nom: 'Couches plissées',
    evenements: [
      { id: 'A', nom: 'Dépôt du grès A', type: 'depot', roche: 'gres' },
      { id: 'B', nom: 'Dépôt de l’argile B', type: 'depot', roche: 'argile' },
      { id: 'C', nom: 'Dépôt du calcaire C', type: 'depot', roche: 'calcaire' },
      { id: 'P', nom: 'Plissement P', type: 'pli' },
      { id: 'S', nom: 'Érosion S', type: 'erosion' },
      { id: 'D', nom: 'Dépôt du grès D', type: 'depot', roche: 'gres' },
      { id: 'V', nom: 'Filon de basalte V', type: 'filon', roche: 'basalte' },
    ],
    relations: [
      { ancien: 'A', recent: 'B', principe: 'superposition', dit: 'La couche B repose sur la couche A : A est plus ancienne.' },
      { ancien: 'B', recent: 'C', principe: 'superposition', dit: 'La couche C repose sur la couche B : B est plus ancienne.' },
      { ancien: 'C', recent: 'P', principe: 'recoupement', dit: 'Le plissement P déforme la couche C : il est plus récent que C.' },
      { ancien: 'P', recent: 'S', principe: 'recoupement', dit: 'La surface d’érosion S tranche les plis : elle est plus récente.' },
      { ancien: 'S', recent: 'D', principe: 'superposition', dit: 'La couche D repose à plat sur la surface S : D est plus récente.' },
      { ancien: 'D', recent: 'V', principe: 'recoupement', dit: 'Le filon V traverse la couche D : il est plus récent que D.' },
    ],
  },
};
/** Première relation du terrain que l'ordre proposé ne respecte pas. */
export function contredite(coupe: Coupe, ordre: string[]): Relation | null {
  return COUPES[coupe].relations.find((r) => { const [a, b] = [ordre.indexOf(r.ancien), ordre.indexOf(r.recent)]; return a >= 0 && b >= 0 && a > b; }) ?? null;
}
export const complet = (coupe: Coupe, ordre: string[]) => ordre.length === COUPES[coupe].evenements.length;

// ——— Fossiles
export type Fossile = 'trilobite' | 'mesosaure' | 'ammonite' | 'nummulite' | 'coquille' | 'coelacanthe';
export const FOSSILES: Record<Fossile, { nom: string; de: number; a: number; dit: string; bon: boolean }> = {
  trilobite: { nom: 'Trilobite', de: 520, a: 252, bon: true, dit: 'arthropode marin en trois parties, disparu à la fin du Paléozoïque' },
  mesosaure: { nom: 'Mésosaure', de: 290, a: 270, bon: true, dit: 'petit reptile d’eau, connu seulement en Afrique et en Amérique du Sud' },
  ammonite: { nom: 'Ammonite', de: 201, a: 66, bon: true, dit: 'mollusque marin à coquille enroulée, disparu avec les dinosaures' },
  nummulite: { nom: 'Nummulite', de: 56, a: 28, bon: true, dit: 'être vivant d’une seule cellule, à coquille plate comme une pièce' },
  coquille: { nom: 'Coquille d’arche', de: 1, a: 0, bon: false, dit: 'coquillage qui vit encore sur nos côtes (le « pagne »)' },
  coelacanthe: { nom: 'Cœlacanthe', de: 400, a: 0, bon: false, dit: 'poisson connu depuis 400 millions d’années et encore vivant' },
};
export interface Couche { id: string; roche: string; fossile: Fossile | null }
/** Couches de bas en haut. */
export const FALAISES: Record<'nord' | 'sud', { nom: string; couches: Couche[] }> = {
  nord: { nom: 'Falaise nord', couches: [{ id: 'N1', roche: 'calcaire', fossile: 'trilobite' }, { id: 'N2', roche: 'argile', fossile: 'mesosaure' }, { id: 'N3', roche: 'calcaire', fossile: 'ammonite' }, { id: 'N4', roche: 'calcaire', fossile: 'nummulite' }] },
  sud: { nom: 'Falaise sud', couches: [{ id: 'S1', roche: 'ardoise', fossile: 'trilobite' }, { id: 'S2', roche: 'gres', fossile: 'ammonite' }, { id: 'S3', roche: 'argile', fossile: 'nummulite' }, { id: 'S4', roche: 'calcaire', fossile: 'coquille' }] },
};
export const coucheDe = (id: string) => [...FALAISES.nord.couches, ...FALAISES.sud.couches].find((c) => c.id === id) as Couche;
export const memeAge = (a: string, b: string) => coucheDe(a).fossile === coucheDe(b).fossile;
export const LIENS_JUSTES: [string, string][] = [['N1', 'S1'], ['N3', 'S2'], ['N4', 'S3']];

// ——— Atomes
export type Isotope = 'C14' | 'K40' | 'U238';
/** Période radioactive en années. */
export const ISOTOPES: Record<Isotope, { nom: string; T: number; fils: string; usage: string }> = {
  C14: { nom: 'carbone 14', T: 5730, fils: 'azote 14', usage: 'restes d’êtres vivants, jusqu’à 50 000 ans environ' },
  K40: { nom: 'potassium 40', T: 1.25e9, fils: 'argon 40 et calcium 40', usage: 'roches volcaniques anciennes' },
  U238: { nom: 'uranium 238', T: 4.47e9, fils: 'plomb 206', usage: 'très vieilles roches magmatiques' },
};
export type Echantillon = 'charbon' | 'os' | 'cendre' | 'zircon';
export const ECHANTILLONS: Record<Echantillon, { nom: string; isotope: Isotope; age: number; lieu: string }> = {
  charbon: { nom: 'Charbon d’un vieux foyer', isotope: 'C14', age: 11460, lieu: 'un campement préhistorique' },
  os: { nom: 'Os de bœuf', isotope: 'C14', age: 2600, lieu: 'un ancien village' },
  cendre: { nom: 'Cendre volcanique', isotope: 'K40', age: 9e7, lieu: 'entre deux couches à ammonites' },
  zircon: { nom: 'Cristal d’un granite', isotope: 'U238', age: 2.1e9, lieu: 'la région de Kédougou' },
};
/** Part d'atomes restants (de 0 à 1) après x périodes. */
export const reste = (x: number) => 2 ** -x;
export const partDe = (e: Echantillon) => reste(ECHANTILLONS[e].age / ISOTOPES[ECHANTILLONS[e].isotope].T);
export const N_ATOMES = 400;
/** Instant de désintégration de chaque atome, en périodes : tiré au hasard une fois pour toutes. */
export const INSTANTS: number[] = (() => { let s = 20107; const h = () => { s = (s * 16807) % 2147483647; return s / 2147483647; }; return Array.from({ length: N_ATOMES }, () => -Math.log2(Math.max(1e-6, h()))); })();
export const restants = (x: number) => INSTANTS.filter((t) => t > x).length;

// ——— Corde du temps : 1 mètre = 100 millions d'années
export const MA_PAR_M = 100;
export const LONGUEUR = 46;
export type Ere = 'precambrien' | 'paleozoique' | 'mesozoique' | 'cenozoique';
export const ERES: Record<Ere, { nom: string; autre: string; de: number; a: number }> = {
  precambrien: { nom: 'Précambrien', autre: '', de: 4600, a: 540 },
  paleozoique: { nom: 'Paléozoïque', autre: 'ère primaire', de: 540, a: 252 },
  mesozoique: { nom: 'Mésozoïque', autre: 'ère secondaire', de: 252, a: 66 },
  cenozoique: { nom: 'Cénozoïque', autre: 'ères tertiaire et quaternaire', de: 66, a: 0 },
};
export const ereDe = (ma: number): Ere => (Object.keys(ERES) as Ere[]).find((k) => ma <= ERES[k].de && ma > ERES[k].a) ?? 'cenozoique';
export type Fait = 'terre' | 'vie' | 'oxygene' | 'coquilles' | 'forets' | 'dinosaures' | 'oiseaux' | 'fin' | 'toumai' | 'sapiens';
export const FAITS: Record<Fait, { nom: string; ma: number; dit: string }> = {
  terre: { nom: 'Formation de la Terre', ma: 4560, dit: 'il y a 4 560 millions d’années' },
  vie: { nom: 'Premières traces de vie', ma: 3500, dit: 'il y a 3 500 millions d’années' },
  oxygene: { nom: 'De l’oxygène dans l’air', ma: 2400, dit: 'il y a 2 400 millions d’années' },
  coquilles: { nom: 'Animaux à coquille nombreux', ma: 540, dit: 'il y a 540 millions d’années' },
  forets: { nom: 'Premières forêts', ma: 385, dit: 'il y a 385 millions d’années' },
  dinosaures: { nom: 'Premiers dinosaures', ma: 230, dit: 'il y a 230 millions d’années' },
  oiseaux: { nom: 'Premiers oiseaux', ma: 150, dit: 'il y a 150 millions d’années' },
  fin: { nom: 'Disparition des dinosaures', ma: 66, dit: 'il y a 66 millions d’années' },
  toumai: { nom: 'Toumaï, au Tchad', ma: 7, dit: 'il y a 7 millions d’années' },
  sapiens: { nom: 'Homo sapiens', ma: 0.3, dit: 'il y a 0,3 million d’années' },
};
export type Loupe = 'corde' | 'metres' | 'centimetres';
export const LOUPES: Record<Loupe, { nom: string; max: number; pas: number }> = { corde: { nom: 'Toute la corde (46 m)', max: 46, pas: 0.1 }, metres: { nom: 'Les 6 derniers mètres', max: 6, pas: 0.01 }, centimetres: { nom: 'Les 10 derniers centimètres', max: 0.1, pas: 0.001 } };
/** Un piquet est bien placé à 3 % près, ou à 2 mm près tout au bout de la corde. */
export const bienPlace = (f: Fait, metre: number) => Math.abs(metre * MA_PAR_M - FAITS[f].ma) <= Math.max(0.2, 0.03 * FAITS[f].ma) + 1e-9;

export interface Chronologie {
  poste: Poste;
  coupe: Coupe;
  ordre: string[];
  verifie: boolean;
  essais: number;
  /** Avancement du film, en nombre d'événements ; le terrain actuel correspond au dernier. */
  film: number;
  marche: '' | 'film' | 'atomes';
  couche: string;
  liens: [string, string][];
  vues: string[];
  echantillon: Echantillon;
  temps: number;
  estime: number;
  mesure: boolean;
  fait: Fait;
  loupe: Loupe;
  metre: number;
  places: Partial<Record<Fait, number>>;
  geste: string;
  refus: string;
  n: number;
  resolues: string[];
}
export const longueurFilm = (c: Coupe) => COUPES[c].evenements.length;
export function chronologieDepart(poste: Poste = 'coupe', patch: Partial<Chronologie> = {}): Chronologie {
  const coupe = patch.coupe ?? 'falaise';
  return { poste, coupe, ordre: [], verifie: false, essais: 0, film: longueurFilm(coupe), marche: '', couche: '', liens: [], vues: [], echantillon: 'charbon', temps: 0, estime: 0, mesure: false, fait: 'terre', loupe: 'corde', metre: 0, places: {}, geste: '', refus: '', n: 0, resolues: [], ...patch };
}
const geste = (m: Chronologie, g: string, p: Partial<Chronologie>): Chronologie => ({ ...m, refus: '', ...p, geste: g, n: m.n + 1 });
const non = (m: Chronologie, refus: string): Chronologie => geste(m, 'refus', { refus });
export const changerPoste = (m: Chronologie, poste: Poste): Chronologie => ({ ...m, poste, marche: '', geste: '', refus: '' });

export const choisirCoupe = (m: Chronologie, coupe: Coupe): Chronologie => geste(m, 'coupe', { coupe, ordre: [], verifie: false, essais: 0, film: longueurFilm(coupe), marche: '' });
export const ranger = (m: Chronologie, id: string): Chronologie => (m.ordre.includes(id) ? non(m, 'Cet événement est déjà dans ta liste. Retire le dernier pour corriger.') : !COUPES[m.coupe].evenements.some((e) => e.id === id) ? m : geste(m, 'ranger', { ordre: [...m.ordre, id], verifie: false }));
export const retirer = (m: Chronologie): Chronologie => (m.ordre.length ? geste(m, 'retirer', { ordre: m.ordre.slice(0, -1), verifie: false }) : non(m, 'Ta liste est vide.'));
export const effacer = (m: Chronologie): Chronologie => geste(m, 'effacer', { ordre: [], verifie: false, essais: 0 });
export const juste = (m: Chronologie) => complet(m.coupe, m.ordre) && !contredite(m.coupe, m.ordre);
export const verifier = (m: Chronologie): Chronologie => (!complet(m.coupe, m.ordre) ? non(m, `Il manque ${COUPES[m.coupe].evenements.length - m.ordre.length} événement(s) dans ta liste.`) : geste(m, 'verifier', { verifie: true, essais: m.essais + 1 }));
export const tourner = (m: Chronologie): Chronologie => (!(m.verifie && juste(m)) ? non(m, 'Le film se débloque quand ta liste est juste.') : m.marche === 'film' ? geste(m, 'pause', { marche: '' }) : geste(m, 'film', { marche: 'film', film: m.film >= longueurFilm(m.coupe) ? 0 : m.film }));
export const placerFilm = (m: Chronologie, t: number): Chronologie => (!(m.verifie && juste(m)) ? non(m, 'Le film se débloque quand ta liste est juste.') : geste(m, 'image', { film: borne(0, t, longueurFilm(m.coupe)), marche: '' }));

export const fouiller = (m: Chronologie, id: string): Chronologie => geste(m, 'fouiller', { couche: id, vues: m.vues.includes(id) ? m.vues : [...m.vues, id] });
export function relier(m: Chronologie, nord: string, sud: string): Chronologie {
  if (!m.vues.includes(nord) || !m.vues.includes(sud)) return non(m, `Fouille d’abord les couches ${nord} et ${sud} : quels fossiles contiennent-elles ?`);
  return geste(m, 'relier', { liens: [...m.liens.filter(([a, b]) => a !== nord && b !== sud), [nord, sud]] });
}
export const delier = (m: Chronologie): Chronologie => geste(m, 'delier', { liens: [] });
export const liensJustes = (m: Chronologie) => m.liens.filter(([a, b]) => memeAge(a, b)).length;

export const isotopeDe = (m: Chronologie): Isotope => ECHANTILLONS[m.echantillon].isotope;
export const prendre = (m: Chronologie, echantillon: Echantillon): Chronologie => geste(m, 'echantillon', { echantillon, temps: 0, estime: 0, mesure: false, marche: '' });
export const lancerAtomes = (m: Chronologie): Chronologie => (m.marche === 'atomes' ? geste(m, 'pause', { marche: '' }) : geste(m, 'lancer', { marche: 'atomes', temps: m.temps >= 6 ? 0 : m.temps }));
/** Avancer jusqu'à la prochaine période entière. */
export const uneP = (m: Chronologie): Chronologie => geste(m, 'periode', { temps: Math.min(6, Math.floor(m.temps + 1 + 1e-9)), marche: '' });
export const remettre = (m: Chronologie): Chronologie => geste(m, 'remettre', { temps: 0, marche: '' });
export const mesurerPart = (m: Chronologie): Chronologie => geste(m, 'doser', { mesure: true });
export const estimer = (m: Chronologie, x: number): Chronologie => geste(m, 'estime', { estime: borne(0, Math.round(x * 100) / 100, 6) });
export const ageEstime = (m: Chronologie) => m.estime * ISOTOPES[isotopeDe(m)].T;
/** La date est acceptée quand la part calculée tombe à un point de la part mesurée. */
export const ageJuste = (m: Chronologie) => m.mesure && Math.abs(reste(m.estime) - partDe(m.echantillon)) <= 0.01;

export const choisirFait = (m: Chronologie, fait: Fait): Chronologie => geste(m, 'fait', { fait, metre: m.places[fait] ?? m.metre });
export const changerLoupe = (m: Chronologie, loupe: Loupe): Chronologie => geste(m, 'loupe', { loupe, metre: Math.min(m.metre, LOUPES[loupe].max) });
export const avancer = (m: Chronologie, metre: number): Chronologie => geste(m, 'metre', { metre: borne(0, Math.round(metre * 1000) / 1000, LOUPES[m.loupe].max) });
export const planter = (m: Chronologie): Chronologie => geste(m, 'planter', { places: { ...m.places, [m.fait]: m.metre } });
export const enleverPiquets = (m: Chronologie): Chronologie => geste(m, 'enlever', { places: {} });
export const piquetsJustes = (m: Chronologie) => (Object.entries(m.places) as [Fait, number][]).filter(([f, x]) => bienPlace(f, x)).map(([f]) => f);

/** Une seconde vaut un demi-événement du film, ou un tiers de période. */
export function tic(m: Chronologie, dt: number): Chronologie {
  if (m.marche === 'film') { const film = Math.min(longueurFilm(m.coupe), m.film + dt * 0.5); return { ...m, film, marche: film >= longueurFilm(m.coupe) ? '' : 'film' }; }
  if (m.marche === 'atomes') { const temps = Math.min(6, m.temps + dt / 3); return { ...m, temps, marche: temps >= 6 ? '' : 'atomes' }; }
  return m;
}
