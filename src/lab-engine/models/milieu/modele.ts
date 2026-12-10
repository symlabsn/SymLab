/**
 * Modèle « inventaire d'un milieu » (SVT 6e, L1 : les composantes de l'environnement).
 * Un coin d'école fictif avec trois stations (cour ensoleillée, ombre du baobab, bord de la mare).
 * À chaque station, l'élève classe ce qu'il trouve (être vivant ; non vivant naturel ; non vivant
 * fabriqué par l'Homme), pose des instruments et lit la température, l'humidité de l'air et
 * l'éclairement. Les lectures sont des ordres de grandeur simulés d'un après-midi de saison sèche,
 * à vérifier par un professeur ; elles ne sont pas des mesures réelles.
 */
export const VERSION_MODELE_MILIEU = '1.0.0';

export type Station = 'soleil' | 'ombre' | 'mare';
export type Categorie = 'vivant' | 'naturel' | 'humain';
export type Instrument = 'thermometre-air' | 'hygrometre' | 'luxmetre';

export const STATIONS: Station[] = ['soleil', 'ombre', 'mare'];
export const NOM_STATION: Record<Station, string> = { soleil: 'cour ensoleillée', ombre: 'ombre du baobab', mare: 'bord de la mare' };
export const NOM_CATEGORIE: Record<Categorie, string> = { vivant: 'être vivant', naturel: 'non vivant naturel', humain: 'fabriqué par l’Homme' };
export const INSTRUMENTS: Instrument[] = ['thermometre-air', 'hygrometre', 'luxmetre'];

export interface Element {
  id: string;
  nom: string;
  station: Station;
  categorie: Categorie;
  explication: string;
}

export const ELEMENTS: Element[] = [
  { id: 'lezard', nom: 'Un lézard', station: 'soleil', categorie: 'vivant', explication: 'Il se nourrit, respire, grandit et se reproduit.' },
  { id: 'sable', nom: 'Le sable', station: 'soleil', categorie: 'naturel', explication: 'Grains de roche usée : il ne se nourrit pas et ne se reproduit pas.' },
  { id: 'mur', nom: 'Le mur de la classe', station: 'soleil', categorie: 'humain', explication: 'Construit par l’Homme avec des briques et du ciment.' },
  { id: 'sachet', nom: 'Un sachet en plastique', station: 'soleil', categorie: 'humain', explication: 'Objet fabriqué ; jeté dehors, il pollue longtemps.' },
  { id: 'baobab', nom: 'Le baobab', station: 'ombre', categorie: 'vivant', explication: 'Il est né d’une graine, se nourrit, grandit et se reproduit.' },
  { id: 'champignon', nom: 'Un champignon', station: 'ombre', categorie: 'vivant', explication: 'Il se nourrit et se reproduit par des spores.' },
  { id: 'fourmis', nom: 'Des fourmis', station: 'ombre', categorie: 'vivant', explication: 'Elles se nourrissent, respirent et se reproduisent.' },
  { id: 'pierre', nom: 'Une pierre', station: 'ombre', categorie: 'naturel', explication: 'Morceau de roche : il ne naît pas et ne grandit pas.' },
  { id: 'banc', nom: 'Un banc', station: 'ombre', categorie: 'humain', explication: 'Fabriqué par l’Homme.' },
  { id: 'eau', nom: 'L’eau de la mare', station: 'mare', categorie: 'naturel', explication: 'Indispensable à la vie, mais elle n’est pas vivante.' },
  { id: 'boue', nom: 'La boue', station: 'mare', categorie: 'naturel', explication: 'Mélange de terre et d’eau.' },
  { id: 'tetards', nom: 'Des têtards', station: 'mare', categorie: 'vivant', explication: 'Ce sont des jeunes grenouilles : ils grandissent et se transforment.' },
  { id: 'nenuphar', nom: 'Un nénuphar', station: 'mare', categorie: 'vivant', explication: 'Végétal aquatique : il se nourrit et se reproduit.' },
  { id: 'grenouille', nom: 'Une grenouille', station: 'mare', categorie: 'vivant', explication: 'Elle se nourrit, respire et se reproduit.' },
  { id: 'bouteille', nom: 'Une bouteille en plastique', station: 'mare', categorie: 'humain', explication: 'Déchet fabriqué par l’Homme.' },
];
export const element = (id: string) => ELEMENTS.find((e) => e.id === id) ?? null;

/** Lectures simulées (ordres de grandeur, après-midi de saison sèche). */
export const CONDITIONS: Record<Station, { temperature: number; humidite: number; eclairement: number }> = {
  soleil: { temperature: 37, humidite: 30, eclairement: 95000 },
  ombre: { temperature: 32, humidite: 45, eclairement: 9000 },
  mare: { temperature: 30, humidite: 65, eclairement: 70000 },
};

export interface Milieu {
  station: Station;
  /** Instruments posés à la station courante (ils suivent l'élève). */
  poses: Instrument[];
  /** Classement choisi par l'élève pour chaque élément. */
  classement: Record<string, Categorie>;
  /** Déchets ramassés. */
  ramasses: string[];
  erreurs: number;
}

export const milieuDepart = (): Milieu => ({ station: 'soleil', poses: [], classement: {}, ramasses: [], erreurs: 0 });

export const aller = (m: Milieu, s: Station): Milieu => (STATIONS.includes(s) ? { ...m, station: s } : m);
export const basculer = (m: Milieu, i: Instrument): Milieu => ({ ...m, poses: m.poses.includes(i) ? m.poses.filter((x) => x !== i) : [...m.poses, i] });

export function classer(m: Milieu, id: string, c: Categorie): Milieu {
  const e = element(id);
  if (!e) return m;
  return { ...m, classement: { ...m.classement, [id]: c }, erreurs: m.erreurs + (e.categorie === c ? 0 : 1) };
}

/** Ramasser un déchet : seulement un objet fabriqué par l'Homme. */
export function ramasser(m: Milieu, id: string): Milieu {
  const e = element(id);
  if (!e || e.categorie !== 'humain' || m.ramasses.includes(id)) return m;
  return { ...m, ramasses: [...m.ramasses, id] };
}

export const presents = (m: Milieu, s: Station = m.station) => ELEMENTS.filter((e) => e.station === s && !m.ramasses.includes(e.id));
export const bienClasse = (m: Milieu, id: string) => m.classement[id] === element(id)?.categorie;

/** Lecture d'un instrument à la station courante, ou null s'il n'est pas posé. */
export function lecture(m: Milieu, i: Instrument): number | null {
  if (!m.poses.includes(i)) return null;
  const c = CONDITIONS[m.station];
  return i === 'thermometre-air' ? c.temperature : i === 'hygrometre' ? c.humidite : c.eclairement;
}

export const texteLux = (l: number) => `${l.toLocaleString('fr-FR').replace(/ | /g, ' ')} lux`;
