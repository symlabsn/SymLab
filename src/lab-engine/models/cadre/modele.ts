/**
 * Modèle « cadre de vie » (SVT 5e, L1) : trois milieux (quartier de ville, village, forêt) suivis
 * mois après mois. L'élève pose des aménagements ou dégrade le milieu ; le modèle calcule ce qui
 * se voit (tas d'ordures, eau stagnante, arbres, oiseaux) et ce qui se mesure (bruit, distance de
 * l'eau potable, durée du trajet jusqu'au poste de santé). Les huit critères de la grille en découlent.
 * Toutes les valeurs sont des exemples plausibles, fixés pour l'exercice.
 */
export const VERSION_MODELE_CADRE = '1.0.0';

export const LIEUX = ['ville', 'village', 'foret'] as const;
export type Lieu = (typeof LIEUX)[number];
export const NOM_LIEU: Record<Lieu, { nom: string; court: string; type: string; resume: string }> = {
  ville: { nom: 'Quartier de ville', court: 'Ville', type: 'milieu urbain', resume: 'Beaucoup d’habitants, des maisons serrées, des commerces ; une partie du quartier est construite dans une zone basse.' },
  village: { nom: 'Village', court: 'Village', type: 'milieu rural', resume: 'Peu d’habitants, des cases et des maisons groupées, des champs de mil, un troupeau.' },
  foret: { nom: 'Forêt et sa mare', court: 'Forêt', type: 'milieu naturel', resume: 'Presque aucune construction : des arbres serrés, une mare, beaucoup d’animaux sauvages.' },
};

/** Interrupteurs : aménagements utiles puis dégradations. */
export const AMENAGEMENTS = ['collecte', 'eau', 'canal', 'services', 'route'] as const;
export const DEGRADATIONS = ['depot', 'coupe'] as const;
export type Amenagement = (typeof AMENAGEMENTS)[number];
export type Degradation = (typeof DEGRADATIONS)[number];
export type Element = Amenagement | Degradation;
export const NOM_ELEMENT: Record<Element, { nom: string; effet: string }> = {
  collecte: { nom: 'Collecte des ordures', effet: 'des bacs, et une charrette qui passe : deux tas de moins chaque mois' },
  eau: { nom: 'Borne-fontaine', effet: 'l’eau potable arrive près des maisons ; les jeunes arbres sont arrosés' },
  canal: { nom: 'Canal d’évacuation', effet: 'l’eau s’écoule, sauf si les ordures bouchent le canal ; en forêt, il vide la mare' },
  services: { nom: 'École et poste de santé', effet: 'on se soigne et on apprend sur place' },
  route: { nom: 'Route goudronnée', effet: 'trajets plus courts, moins de poussière en ville et au village, plus de bruit' },
  depot: { nom: 'Dépôt d’ordures', effet: 'un tas de plus chaque mois' },
  coupe: { nom: 'Coupe de bois', effet: 'des arbres abattus chaque mois' },
};

export const NOMS_MOIS = ['janvier', 'février', 'mars', 'avril', 'mai', 'juin', 'juillet', 'août', 'septembre', 'octobre', 'novembre', 'décembre'];
/** Pluie du mois en mm (valeurs d'exemple, un hivernage de juin à octobre). */
export const PLUIE = [0, 0, 0, 0, 0, 20, 70, 170, 140, 40, 0, 0];
/** On commence en mai, à la fin de la saison sèche. */
export const MOIS_DEPART = 4;
export const MOIS_MAX = 36;
export const TAS_MAX = 10;
export const PLANTS_PAR_GESTE = 6;
export const PLANTATIONS_MAX = 3;

interface Donnees {
  tas: number;
  production: number;
  arbres: number;
  coupe: number;
  /** Part de l'eau de pluie qui reste dans les zones basses. */
  retient: number;
  eau: [number, number];
  sante: { base: number; route: number; services: number };
  bruit: { base: number; route: number };
  poussiere: { base: number; route: number };
  especes: number;
}
export const DONNEES: Record<Lieu, Donnees> = {
  ville: { tas: 4, production: 1, arbres: 6, coupe: 1, retient: 1, eau: [400, 50], sante: { base: 25, route: 20, services: 5 }, bruit: { base: 68, route: 2 }, poussiere: { base: 62, route: -12 }, especes: 5 },
  village: { tas: 1, production: 0.5, arbres: 14, coupe: 1, retient: 0.4, eau: [800, 80], sante: { base: 90, route: 30, services: 10 }, bruit: { base: 44, route: 10 }, poussiere: { base: 40, route: -8 }, especes: 10 },
  foret: { tas: 0, production: 0, arbres: 48, coupe: 4, retient: 0, eau: [2500, 60], sante: { base: 150, route: 60, services: 10 }, bruit: { base: 34, route: 22 }, poussiere: { base: 12, route: 14 }, especes: 20 },
};

export interface EtatLieu {
  mois: number;
  tas: number;
  arbres: number;
  /** Arbres abattus depuis le début. */
  coupes: number;
  /** Plantations : nombre de jeunes arbres et âge en mois. */
  jeunes: { n: number; age: number }[];
  plantations: number;
  /** Eau restée au sol, en mm. */
  stock: number;
  actifs: Element[];
}

// ——— Critères ————————————————————————————————————————————————————————————————————————————————
export const CRITERES = ['proprete', 'eau', 'evacuation', 'vegetation', 'air', 'calme', 'services', 'faune'] as const;
export type Critere = (typeof CRITERES)[number];
export const NIVEAUX = ['mauvais', 'moyen', 'bon'] as const;
export type Niveau = (typeof NIVEAUX)[number];
interface RegleCritere {
  nom: string;
  mesure: string;
  unite: string;
  /** Limite du niveau « bon », puis du niveau « moyen ». */
  bon: number;
  moyen: number;
  /** 1 : plus la valeur est petite, meilleur c'est ; -1 : l'inverse. */
  sens: 1 | -1;
}
export const REGLES: Record<Critere, RegleCritere> = {
  proprete: { nom: 'Propreté', mesure: 'tas d’ordures', unite: '', bon: 1, moyen: 4, sens: 1 },
  eau: { nom: 'Eau potable', mesure: 'distance du point d’eau potable', unite: 'm', bon: 100, moyen: 500, sens: 1 },
  evacuation: { nom: 'Évacuation des eaux', mesure: 'part de la zone basse sous l’eau', unite: '%', bon: 10, moyen: 40, sens: 1 },
  vegetation: { nom: 'Végétation', mesure: 'arbres', unite: '', bon: 20, moyen: 10, sens: -1 },
  air: { nom: 'Air', mesure: 'indice de poussières et de fumées', unite: 'sur 100', bon: 30, moyen: 60, sens: 1 },
  calme: { nom: 'Calme', mesure: 'bruit moyen', unite: 'dB', bon: 50, moyen: 65, sens: 1 },
  services: { nom: 'École et santé', mesure: 'trajet jusqu’au poste de santé', unite: 'min', bon: 15, moyen: 45, sens: 1 },
  faune: { nom: 'Vie sauvage', mesure: 'espèces d’oiseaux vues en 10 min', unite: '', bon: 12, moyen: 6, sens: -1 },
};
export const niveau = (c: Critere, v: number): Niveau => {
  const { bon, moyen, sens } = REGLES[c];
  return v * sens <= bon * sens ? 'bon' : v * sens <= moyen * sens ? 'moyen' : 'mauvais';
};
export const texteRegle = (c: Critere) => {
  const { bon, moyen, sens, unite } = REGLES[c];
  const u = unite ? ` ${unite}` : '';
  return sens > 0 ? `bon : ${bon}${u} au plus ; moyen : jusqu’à ${moyen}${u}` : `bon : ${bon}${u} au moins ; moyen : à partir de ${moyen}${u}`;
};

// ——— Montage —————————————————————————————————————————————————————————————————————————————————
export type Point = 'maquette' | 'sol' | 'ciel';
export interface Cadre {
  lieu: Lieu;
  point: Point;
  etats: Record<Lieu, EtatLieu>;
  /** Grille remplie par l'élève : niveau choisi et valeur au moment du relevé. */
  grille: Record<Lieu, Partial<Record<Critere, { choix: Niveau; valeur: number; mois: number }>>>;
}
export const etatDepart = (l: Lieu): EtatLieu => ({ mois: 0, tas: DONNEES[l].tas, arbres: DONNEES[l].arbres, coupes: 0, jeunes: [], plantations: 0, stock: 0, actifs: [] });
export const cadreDepart = (): Cadre => ({ lieu: 'ville', point: 'maquette', etats: { ville: etatDepart('ville'), village: etatDepart('village'), foret: etatDepart('foret') }, grille: { ville: {}, village: {}, foret: {} } });

const borne = (x: number, a: number, b: number) => Math.min(b, Math.max(a, x));
export const moisCalendrier = (e: EtatLieu) => (MOIS_DEPART + e.mois) % 12;
export const annee = (e: EtatLieu) => 1 + Math.floor((MOIS_DEPART + e.mois) / 12);
export const pluie = (e: EtatLieu) => PLUIE[moisCalendrier(e)];
export const tasVisibles = (e: EtatLieu) => Math.floor(e.tas + 1e-9);
export const jeunesVivants = (e: EtatLieu) => e.jeunes.reduce((s, j) => s + j.n, 0);
/** Part des ordures qui bouche le canal : à partir de six tas, il n'évacue presque plus. */
export const canalBouche = (e: EtatLieu) => e.actifs.includes('canal') && tasVisibles(e) >= 6;
export const inondation = (l: Lieu, e: EtatLieu) => Math.round(borne(e.stock * DONNEES[l].retient * 0.42, 0, 100));

/** Un mois passe : pluie et écoulement, ordures, coupe, jeunes arbres qui grandissent. */
export function avancerLieu(l: Lieu, e: EtatLieu): EtatLieu {
  if (e.mois >= MOIS_MAX) return e;
  const d = DONNEES[l];
  const a = (x: Element) => e.actifs.includes(x);
  const tas = borne(e.tas + d.production + (a('depot') ? 1 : 0) - (a('collecte') ? 2 : 0), 0, TAS_MAX);
  const f = { ...e, mois: e.mois + 1, tas };
  // L'eau du mois précédent s'infiltre à moitié ; le canal emporte presque tout s'il est propre.
  const sortie = a('canal') ? (canalBouche(f) ? 0.25 : 0.95) : 0;
  f.stock = (e.stock * 0.5 + PLUIE[moisCalendrier(f)]) * (1 - sortie);
  const abattus = a('coupe') ? Math.min(e.arbres, d.coupe) : 0;
  let arbres = e.arbres - abattus;
  const jeunes: EtatLieu['jeunes'] = [];
  for (const j of e.jeunes) {
    // Au bout de trois mois, sans eau proche, deux jeunes arbres sur trois sont morts.
    const n = j.age === 2 && !a('eau') ? Math.round(j.n / 3) : j.n;
    if (j.age + 1 >= 12) arbres += n;
    else if (n > 0) jeunes.push({ n, age: j.age + 1 });
  }
  return { ...f, arbres, coupes: e.coupes + abattus, jeunes };
}

export interface Bilan {
  valeurs: Record<Critere, number>;
  niveaux: Record<Critere, Niveau>;
  points: number;
  tas: number;
  inonde: number;
  arbres: number;
  jeunes: number;
  especes: number;
  pluie: number;
}
export function bilan(l: Lieu, e: EtatLieu): Bilan {
  const d = DONNEES[l];
  const a = (x: Element) => e.actifs.includes(x);
  const tas = tasVisibles(e);
  const inonde = inondation(l, e);
  const bruit = d.bruit.base + (a('route') ? d.bruit.route : 0) + (a('coupe') ? 6 : 0);
  // Au-delà de cinq tas, on brûle les ordures : la fumée s'ajoute aux poussières.
  const air = borne(d.poussiere.base + (a('route') ? d.poussiere.route : 0) + (tas > 5 ? 20 : 0) - Math.round((e.arbres - d.arbres) * 0.7), 0, 100);
  const sante = a('services') ? d.sante.services : a('route') ? d.sante.route : d.sante.base;
  const especes = borne(Math.round(d.especes + (e.arbres - d.arbres) * (l === 'foret' ? 0.3 : 0.35) - tas * 0.4 + d.tas * 0.4 - (a('route') ? (l === 'foret' ? 6 : 1) : 0) - (a('coupe') ? 2 : 0) - (l === 'foret' ? (a('services') ? 2 : 0) + (a('canal') ? 4 : 0) : 0)), 0, 30);
  const valeurs: Record<Critere, number> = { proprete: tas, eau: d.eau[a('eau') ? 1 : 0], evacuation: inonde, vegetation: Math.floor(e.arbres), air, calme: bruit, services: sante, faune: especes };
  const niveaux = Object.fromEntries(CRITERES.map((c) => [c, niveau(c, valeurs[c])])) as Record<Critere, Niveau>;
  return { valeurs, niveaux, points: CRITERES.reduce((s, c) => s + NIVEAUX.indexOf(niveaux[c]), 0), tas, inonde, arbres: valeurs.vegetation, jeunes: jeunesVivants(e), especes, pluie: pluie(e) };
}
export const POINTS_MAX = CRITERES.length * 2;

// ——— Gestes ——————————————————————————————————————————————————————————————————————————————————
const majLieu = (m: Cadre, f: (e: EtatLieu) => EtatLieu): Cadre => ({ ...m, etats: { ...m.etats, [m.lieu]: f(m.etats[m.lieu]) } });
export const allerLieu = (m: Cadre, lieu: Lieu): Cadre => (m.lieu === lieu ? m : { ...m, lieu });
export const choisirPoint = (m: Cadre, point: Point): Cadre => ({ ...m, point });
export const basculer = (m: Cadre, x: Element): Cadre => majLieu(m, (e) => ({ ...e, actifs: e.actifs.includes(x) ? e.actifs.filter((y) => y !== x) : [...e.actifs, x] }));
export const planter = (m: Cadre): Cadre => majLieu(m, (e) => (e.plantations >= PLANTATIONS_MAX ? e : { ...e, plantations: e.plantations + 1, jeunes: [...e.jeunes, { n: PLANTS_PAR_GESTE, age: 0 }] }));
export const avancer = (m: Cadre, n = 1): Cadre =>
  majLieu(m, (e) => {
    let f = e;
    for (let i = 0; i < n; i++) f = avancerLieu(m.lieu, f);
    return f;
  });
/** Mois à attendre jusqu'au prochain mois d'août (au moins un). */
export const jusquAout = (e: EtatLieu) => ((7 - moisCalendrier(e) + 11) % 12) + 1;
/** Le lieu revient à son état de départ ; les notes de la grille, datées, restent. */
export const recommencer = (m: Cadre): Cadre => majLieu(m, () => etatDepart(m.lieu));
export const noter = (m: Cadre, c: Critere, choix: Niveau): Cadre => {
  const e = m.etats[m.lieu];
  return { ...m, grille: { ...m.grille, [m.lieu]: { ...m.grille[m.lieu], [c]: { choix, valeur: bilan(m.lieu, e).valeurs[c], mois: e.mois } } } };
};
/** null : pas encore noté. Le jugement porte sur la valeur observée ce jour-là. */
export const noteJuste = (m: Cadre, l: Lieu, c: Critere) => {
  const n = m.grille[l][c];
  return n ? n.choix === niveau(c, n.valeur) : null;
};
export const notesJustes = (m: Cadre, l: Lieu) => CRITERES.filter((c) => noteJuste(m, l, c)).length;

/** Arbres à montrer : arbres d'origine encore debout, plants devenus adultes, jeunes plants. */
export function arbresVisibles(l: Lieu, e: EtatLieu) {
  const debout = Math.max(0, DONNEES[l].arbres - e.coupes);
  return { debout, adultes: Math.max(0, e.arbres - debout), jeunes: e.jeunes.flatMap((j) => Array.from({ length: j.n }, () => j.age)) };
}
