/**
 * Reproduction d'une plante à fleurs, le flamboyant (SVT 5e, L7). Cinq postes : démonter la fleur,
 * transporter le pollen, suivre les tubes polliniques, suivre l'ovaire jusqu'à la gousse, comparer des
 * lots de fleurs. Dimensions, durées et sources : voir docs/lab/modeles/fleur.md. Fonctions pures.
 */
export const VERSION_MODELE_FLEUR = '1.0.0';

export type Poste = 'fleur' | 'pollen' | 'tube' | 'fruit' | 'essai';
export const POSTES: Poste[] = ['fleur', 'pollen', 'tube', 'fruit', 'essai'];

// ——— La fleur démontable ———————————————————————————————————————————————————————————————————————

export type Piece = 'sepale' | 'petale' | 'etamine' | 'pistil';
export type Role = 'enveloppe' | 'male' | 'femelle';
/** Tours de pièces, de l'extérieur vers l'intérieur. */
export const PIECES: Piece[] = ['sepale', 'petale', 'etamine', 'pistil'];
export const NOMBRE: Record<Piece, number> = { sepale: 5, petale: 5, etamine: 10, pistil: 1 };
export const ROLE: Record<Piece, Role> = { sepale: 'enveloppe', petale: 'enveloppe', etamine: 'male', pistil: 'femelle' };
export interface Organe {
  id: string;
  nom: string;
  piece: Piece;
  texte: string;
}
export const ORGANES: Organe[] = [
  { id: 'sepale', nom: 'Sépale', piece: 'sepale', texte: 'Vert dehors, rouge dedans : les cinq sépales protégeaient le bouton. Ensemble, ils forment le calice.' },
  { id: 'petale', nom: 'Pétale', piece: 'petale', texte: 'Grand et coloré, il attire les animaux qui transportent le pollen. Les pétales forment la corolle.' },
  { id: 'filet', nom: 'Filet', piece: 'etamine', texte: 'Long fil rouge qui porte l’anthère : filet et anthère forment l’étamine.' },
  { id: 'anthere', nom: 'Anthère', piece: 'etamine', texte: 'Elle produit les grains de pollen, qui apportent les gamètes mâles.' },
  { id: 'stigmate', nom: 'Stigmate', piece: 'pistil', texte: 'Bout collant du pistil : il retient les grains de pollen.' },
  { id: 'style', nom: 'Style', piece: 'pistil', texte: 'Tige qui relie le stigmate à l’ovaire.' },
  { id: 'ovaire', nom: 'Ovaire', piece: 'pistil', texte: 'Base renflée du pistil : il contient les ovules.' },
  { id: 'ovule', nom: 'Ovules', piece: 'pistil', texte: 'Petites boules rangées dans l’ovaire. Chacune contient un gamète femelle.' },
];
export const organe = (id: string) => ORGANES.find((o) => o.id === id);

// ——— Transport du pollen ———————————————————————————————————————————————————————————————————————

/** Fleurs de la scène : deux arbres flamboyants (A et B) et une fleur de gombo (C). */
export type Fleur = 'A' | 'B' | 'C';
export const FLEURS: Fleur[] = ['A', 'B', 'C'];
export const ESPECE: Record<Fleur, 'flamboyant' | 'gombo'> = { A: 'flamboyant', B: 'flamboyant', C: 'gombo' };
export type Transport = 'directe' | 'croisee' | 'etrangere';
export type Agent = 'pinceau' | 'souimanga';
export interface Depot {
  de: Fleur;
  vers: Fleur;
  agent: Agent;
}
export const typeDepot = (d: { de: Fleur; vers: Fleur }): Transport => (ESPECE[d.de] !== ESPECE[d.vers] ? 'etrangere' : d.de === d.vers ? 'directe' : 'croisee');

// ——— Du stigmate aux ovules ————————————————————————————————————————————————————————————————————

export const OVULES = 40;
export const GRAINS_MAX = 60;
/** Heures : germination du grain, puis vitesse du tube (mm/h) dans un style de 25 mm et un ovaire de 15 mm. */
export const TUBE = { germination: 2, vitesse: 2, style: 25, ovaire: 15 };
export const HEURES_MAX = 30;
/** Heure où le tube n° i (de 0 à 39) atteint son ovule. */
export const arrivee = (i: number) => TUBE.germination + (TUBE.style + (TUBE.ovaire * (i + 1)) / OVULES) / TUBE.vitesse;
/** Longueur du tube (mm) d'un grain à une heure donnée ; il s'arrête à son ovule. */
export const longueurTube = (i: number, h: number) => Math.max(0, Math.min(h, arrivee(Math.min(i, OVULES - 1))) - TUBE.germination) * TUBE.vitesse;
export const ovulesFecondes = (grains: number, h: number, etranger = false) => {
  if (etranger) return 0;
  let n = 0;
  for (let i = 0; i < Math.min(grains, OVULES); i++) if (arrivee(i) <= h) n++;
  return n;
};

// ——— De la fleur au fruit ——————————————————————————————————————————————————————————————————————

export const SEMAINES_MAX = 40;
/** Longueur de l'ovaire puis de la gousse (cm) : 1,5 cm à la floraison, 50 cm à 16 semaines. */
export const longueurFruit = (s: number, graines: number) => {
  if (!graines) return 1.5;
  const finale = 28 + (22 * Math.min(graines, OVULES)) / OVULES;
  return 1.5 + (finale - 1.5) / (1 + Math.exp(-(s - 7) / 1.6)) - (finale - 1.5) / (1 + Math.exp(7 / 1.6));
};
export interface StadeFruit {
  id: 'fleur' | 'fanee' | 'tombee' | 'jeune' | 'verte' | 'mure' | 'plantule';
  nom: string;
  texte: string;
}
export function stadeFruit(s: number, graines: number): StadeFruit {
  if (s < 1) return { id: 'fleur', nom: 'Fleur ouverte', texte: 'L’ovaire, au centre, mesure à peine 1,5 cm. Il contient environ 40 ovules.' };
  if (!graines) return s < 2 ? { id: 'fanee', nom: 'Fleur fanée', texte: 'Pétales et étamines se dessèchent.' } : { id: 'tombee', nom: 'La fleur est tombée', texte: 'Aucun ovule n’a été fécondé : il n’y a ni fruit, ni graine.' };
  if (s < 3) return { id: 'fanee', nom: 'Fleur fanée', texte: 'Pétales et étamines tombent. L’ovaire reste et commence à grandir.' };
  if (s < 8) return { id: 'jeune', nom: 'Jeune fruit', texte: 'L’ovaire s’allonge : c’est déjà le fruit. Les ovules fécondés grossissent dedans.' };
  if (s < 20) return { id: 'verte', nom: 'Gousse verte', texte: 'La paroi de l’ovaire est devenue la gousse. Chaque ovule fécondé devient une graine.' };
  if (s < 34) return { id: 'mure', nom: 'Gousse mûre', texte: 'La gousse brunit et durcit comme du bois. Elle s’ouvre en deux et libère les graines.' };
  return { id: 'plantule', nom: 'Une nouvelle plante', texte: 'Semée dans un sol humide, la graine germe : l’embryon devient un jeune flamboyant.' };
}
export type Origine = 'ovaire' | 'ovule' | 'petales';
export type Devenir = 'fruit' | 'graine' | 'tombe';
export const DEVENIR: Record<Origine, Devenir> = { ovaire: 'fruit', ovule: 'graine', petales: 'tombe' };

// ——— Lots de fleurs ————————————————————————————————————————————————————————————————————————————

export type Apport = 'aucun' | 'meme' | 'autre';
export interface Lot {
  castre: boolean;
  sachet: boolean;
  apport: Apport;
}
export const FLEURS_LOT = 10;
/** Nombre de fruits pour dix fleurs. Valeurs choisies pour la leçon, voir la documentation. */
export function fruitsLot(l: Lot): number {
  let n = l.castre ? 0 : 1;
  if (!l.sachet) n = l.castre ? 5 : 6;
  if (l.apport === 'meme') n = Math.max(n, 8);
  return n;
}
/** Nombre de réglages qui diffèrent entre deux lots. */
export const differences = (a: Lot, b: Lot) => (['castre', 'sachet', 'apport'] as const).filter((k) => a[k] !== b[k]);
export interface Resultat extends Lot {
  fruits: number;
}

// ——— Montage ———————————————————————————————————————————————————————————————————————————————————

export interface FleurMontage {
  poste: Poste;
  /** Écartement des pièces, de 0 (fleur entière) à 100. */
  eclat: number;
  /** Pièces détachées et posées sur la planche, par sorte. */
  detachees: Record<Piece, number>;
  ouvert: boolean;
  vus: string[];
  roles: Partial<Record<Piece, Role>>;
  /** Pollen porté par le pinceau. */
  pinceau: Fleur | null;
  depots: Depot[];
  grains: number;
  etranger: boolean;
  heures: number;
  semaine: number;
  /** Graines suivies au poste « fruit » : ovules fécondés à la dernière observation du tube. */
  graines: number;
  coupe: boolean;
  devenirs: Partial<Record<Origine, Devenir>>;
  lots: [Lot, Lot];
  /** Résultats récoltés, null tant que les cinq semaines ne sont pas passées. */
  recolte: [Resultat, Resultat] | null;
}
export const lotTemoin = (): Lot => ({ castre: false, sachet: false, apport: 'aucun' });
export const fleurInitiale = (): FleurMontage => ({
  poste: 'fleur',
  eclat: 0,
  detachees: { sepale: 0, petale: 0, etamine: 0, pistil: 0 },
  ouvert: false,
  vus: [],
  roles: {},
  pinceau: null,
  depots: [],
  grains: 0,
  etranger: false,
  heures: 0,
  semaine: 0,
  graines: 0,
  coupe: false,
  devenirs: {},
  lots: [lotTemoin(), lotTemoin()],
  recolte: null,
});
const borne = (x: number, a: number, b: number) => Math.min(b, Math.max(a, Math.round(x)));

export const changerPoste = (f: FleurMontage, poste: Poste): FleurMontage => ({ ...f, poste });
export const eclater = (f: FleurMontage, v: number): FleurMontage => ({ ...f, eclat: borne(v, 0, 100) });
/** Tour de pièces à détacher maintenant : toujours le plus à l'extérieur. Le pistil reste en place. */
export const tourSuivant = (f: FleurMontage): Piece | null => PIECES.slice(0, 3).find((p) => f.detachees[p] < NOMBRE[p]) ?? null;
export const detacher = (f: FleurMontage, p: Piece, tout = false): FleurMontage => (p === tourSuivant(f) ? { ...f, eclat: 0, detachees: { ...f.detachees, [p]: tout ? NOMBRE[p] : f.detachees[p] + 1 } } : f);
export const remonter = (f: FleurMontage): FleurMontage => ({ ...f, eclat: 0, ouvert: false, detachees: { sepale: 0, petale: 0, etamine: 0, pistil: 0 } });
export const demontee = (f: FleurMontage) => tourSuivant(f) === null;
/** L'ovaire s'ouvre quand le pistil est dégagé. */
export const ouvrirOvaire = (f: FleurMontage): FleurMontage => (demontee(f) || f.ouvert ? { ...f, ouvert: !f.ouvert } : f);
export const toucherOrgane = (f: FleurMontage, id: string): FleurMontage => (!organe(id) || f.vus.includes(id) ? f : { ...f, vus: [...f.vus, id] });
export const noterRole = (f: FleurMontage, p: Piece, r: Role): FleurMontage => ({ ...f, roles: { ...f.roles, [p]: r } });
export const rolesJustes = (f: FleurMontage) => PIECES.every((p) => f.roles[p] === ROLE[p]);

export const chargerPinceau = (f: FleurMontage, de: Fleur): FleurMontage => ({ ...f, pinceau: de });
export const nettoyerPinceau = (f: FleurMontage): FleurMontage => ({ ...f, pinceau: null });
const deposer = (f: FleurMontage, d: Depot): FleurMontage => ({ ...f, depots: [...f.depots, d].slice(-12) });
export const deposerPinceau = (f: FleurMontage, vers: Fleur): FleurMontage => (f.pinceau ? { ...deposer(f, { de: f.pinceau, vers, agent: 'pinceau' }), pinceau: null } : f);
/** Le souimanga boit le nectar de A puis de B : il dépose sur B du pollen de A. */
export const visiter = (f: FleurMontage): FleurMontage => deposer(f, { de: 'A', vers: 'B', agent: 'souimanga' });
export const transports = (f: FleurMontage) => [...new Set(f.depots.map(typeDepot))];

export const changerGrains = (f: FleurMontage, n: number): FleurMontage => ({ ...f, grains: borne(n, 0, GRAINS_MAX) });
export const changerEtranger = (f: FleurMontage, v: boolean): FleurMontage => ({ ...f, etranger: v });
export const changerHeures = (f: FleurMontage, h: number): FleurMontage => ({ ...f, heures: borne(h, 0, HEURES_MAX) });
export const fecondes = (f: FleurMontage) => ovulesFecondes(f.grains, f.heures, f.etranger);

/** Le fruit suivi vient de la fleur du poste « tube », une fois tous ses tubes arrivés. */
export const suivreFruit = (f: FleurMontage): FleurMontage => ({ ...f, poste: 'fruit', semaine: 0, graines: ovulesFecondes(f.grains, HEURES_MAX, f.etranger) });
export const changerSemaine = (f: FleurMontage, s: number): FleurMontage => ({ ...f, semaine: borne(s, 0, SEMAINES_MAX) });
export const basculerCoupe = (f: FleurMontage): FleurMontage => ({ ...f, coupe: !f.coupe });
export const noterDevenir = (f: FleurMontage, o: Origine, d: Devenir): FleurMontage => ({ ...f, devenirs: { ...f.devenirs, [o]: d } });
export const devenirsJustes = (f: FleurMontage) => (Object.keys(DEVENIR) as Origine[]).every((o) => f.devenirs[o] === DEVENIR[o]);

export const reglerLot = (f: FleurMontage, i: 0 | 1, v: Partial<Lot>): FleurMontage => {
  const lots: [Lot, Lot] = [{ ...f.lots[0] }, { ...f.lots[1] }];
  lots[i] = { ...lots[i], ...v };
  return { ...f, lots, recolte: null };
};
export const recolter = (f: FleurMontage): FleurMontage => ({ ...f, recolte: f.lots.map((l) => ({ ...l, fruits: fruitsLot(l) })) as [Resultat, Resultat] });
