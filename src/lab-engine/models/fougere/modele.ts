/**
 * Reproduction d'une plante sans fleurs, la fougère (SVT 5e, L8). Cinq postes : la plante au bord de
 * l'eau, le sore grossi et ses spores, le prothalle jour après jour, la fécondation dans l'eau, le cycle
 * à ranger. Durées, dimensions et sources : voir docs/lab/modeles/fougere.md. Fonctions pures.
 */
export const VERSION_MODELE_FOUGERE = '1.0.0';

export type Poste = 'plante' | 'sore' | 'prothalle' | 'fecondation' | 'cycle';
export const POSTES: Poste[] = ['plante', 'sore', 'prothalle', 'fecondation', 'cycle'];
const borne = (x: number, a: number, b: number) => Math.min(b, Math.max(a, x));

// ——— La plante ————————————————————————————————————————————————————————————————————————————————————

export interface Structure {
  id: string;
  nom: string;
  texte: string;
}
export const STRUCTURES: Structure[] = [
  { id: 'fronde', nom: 'Fronde', texte: 'La grande feuille découpée de la fougère. Elle fabrique la nourriture de la plante et porte les sores.' },
  { id: 'crosse', nom: 'Crosse', texte: 'Une jeune fronde encore enroulée. Elle se déroule en grandissant.' },
  { id: 'rhizome', nom: 'Rhizome', texte: 'Tige souterraine. En s’allongeant, il fait pousser de nouvelles frondes, sans gamètes.' },
  { id: 'racine', nom: 'Racines', texte: 'Elles partent du rhizome et prennent l’eau du sol.' },
  { id: 'sore', nom: 'Sores', texte: 'Petits amas bruns sous la fronde. Chacun regroupe des dizaines de sacs à spores, les sporanges.' },
  { id: 'mousse', nom: 'Mousse', texte: 'Une autre plante sans fleurs. Elle n’a ni vraies racines, ni sève qui circule dans des vaisseaux : elle reste petite.' },
  { id: 'capsule', nom: 'Capsule de mousse', texte: 'Au bout d’un filament, elle contient les spores de la mousse.' },
];
/** Les sores et la face cachée ne se voient que fronde retournée. */
export const visible = (f: Fougere, id: string) => id !== 'sore' || f.retournee;

// ——— Sore et sporanges ————————————————————————————————————————————————————————————————————————————

export const SPORANGES = 40;
export const SPORES_PAR_SPORANGE = 64;
/** Humidité de l'air (%) sous laquelle le sporange n° i s'ouvre : de 74 à 35, un sporange par point. */
export const seuil = (i: number) => 74 - i;
/** Un sporange ouvert le reste : seul compte l'air le plus sec déjà rencontré. */
export const sporangesOuverts = (airMin: number) => borne(75 - Math.round(airMin), 0, SPORANGES);

// ——— Du prothalle à la jeune fougère ——————————————————————————————————————————————————————————————

export const JOURS_MAX = 180;
export const SOL = { min: 0, max: 100, mort: 30, lent: 60 };
/** Vitesse de développement selon l'humidité du sol (%). */
export const vitesse = (sol: number) => (sol < SOL.mort ? 0 : sol < SOL.lent ? 0.5 : 1);
export const GERMINATION = 8;
export const COEUR = 25;
export const MUR = 60;
export type IdStade = 'spore' | 'filament' | 'coeur' | 'mur' | 'oeuf' | 'jeune' | 'fougere';
export interface Stade {
  id: IdStade;
  nom: string;
  texte: string;
}
const STADES: Record<IdStade, Stade> = {
  spore: { id: 'spore', nom: 'Spore', texte: 'Une seule cellule, sans réserves ni embryon. Elle attend un sol humide.' },
  filament: { id: 'filament', nom: 'Filament vert', texte: 'La spore a germé : la cellule se divise et forme un petit fil vert.' },
  coeur: { id: 'coeur', nom: 'Jeune prothalle', texte: 'Le filament s’élargit en une lame verte en forme de cœur, très mince.' },
  mur: { id: 'mur', nom: 'Prothalle mûr', texte: 'Sous la lame se trouvent les organes mâles et les organes femelles. Il attend une goutte d’eau.' },
  oeuf: { id: 'oeuf', nom: 'Cellule-œuf', texte: 'La fécondation a eu lieu. La cellule-œuf se divise, protégée sous le prothalle.' },
  jeune: { id: 'jeune', nom: 'Jeune fougère', texte: 'Une première petite fronde et une racine sortent du prothalle, qui les nourrit encore.' },
  fougere: { id: 'fougere', nom: 'Fougère installée', texte: 'La jeune fougère a ses racines et ses frondes. Le prothalle se dessèche et disparaît.' },
};
/** Âge utile du prothalle (jours de croissance en sol humide). */
export const age = (jour: number, sol: number) => jour * vitesse(sol);
export function stade(f: Pick<Fougere, 'jour' | 'sol' | 'fecondeLe'>): Stade {
  const a = age(f.jour, f.sol);
  if (a < GERMINATION) return STADES.spore;
  if (a < COEUR) return STADES.filament;
  if (a < MUR) return STADES.coeur;
  if (f.fecondeLe === null || a < f.fecondeLe) return STADES.mur;
  const d = a - f.fecondeLe;
  return d < 15 ? STADES.oeuf : d < 60 ? STADES.jeune : STADES.fougere;
}
/** Largeur du prothalle (mm). */
export const largeurProthalle = (a: number) => (a < GERMINATION ? 0.05 : a < COEUR ? 0.05 + (0.45 * (a - GERMINATION)) / (COEUR - GERMINATION) : 0.5 + 6.5 * (1 - Math.exp(-(a - COEUR) / 18)));
/** Hauteur de la jeune fougère (mm), à partir de 15 jours après la fécondation. */
export const hauteurFougere = (f: Pick<Fougere, 'jour' | 'sol' | 'fecondeLe'>) => (f.fecondeLe === null ? 0 : Math.max(0, age(f.jour, f.sol) - f.fecondeLe - 15) * 0.5);

// ——— Fécondation ——————————————————————————————————————————————————————————————————————————————————

/** Gouttes d'eau sous le prothalle : à une goutte, les gamètes mâles sortent ; à deux, ils arrivent. */
export const GOUTTES_MAX = 3;
export const ORGANES: Structure[] = [
  { id: 'antheridie', nom: 'Organe mâle', texte: 'L’anthéridie : une petite boule qui fabrique des dizaines de gamètes mâles.' },
  { id: 'male', nom: 'Gamètes mâles', texte: 'Les anthérozoïdes, en forme de tire-bouchon. Ils nagent grâce à leurs flagelles.' },
  { id: 'archegone', nom: 'Organe femelle', texte: 'L’archégone : une petite bouteille. Son col s’ouvre quand il est mouillé.' },
  { id: 'femelle', nom: 'Gamète femelle', texte: 'L’oosphère, grosse et immobile, au fond de l’archégone.' },
  { id: 'rhizoide', nom: 'Rhizoïdes', texte: 'Fins filaments qui fixent le prothalle au sol et boivent l’eau.' },
];

// ——— Cycle ————————————————————————————————————————————————————————————————————————————————————————

export interface Etape {
  id: string;
  nom: string;
  court: string;
}
export const CYCLE: Etape[] = [
  { id: 'sores', nom: 'Les sores mûrissent sous la fronde', court: 'Sores' },
  { id: 'spores', nom: 'Les spores sont dispersées', court: 'Spores' },
  { id: 'filament', nom: 'Une spore germe', court: 'Germination' },
  { id: 'prothalle', nom: 'Le prothalle se forme', court: 'Prothalle' },
  { id: 'fecondation', nom: 'Fécondation dans l’eau', court: 'Fécondation' },
  { id: 'jeune', nom: 'La jeune fougère grandit', court: 'Jeune fougère' },
];
export const MELANGE = [3, 0, 5, 1, 4, 2];
/** Tableau « spore ou graine » : pour chaque ligne, ce qui convient à la spore et à la graine. */
export type Ligne = 'cellules' | 'reserves' | 'origine' | 'donne';
export const COMPARAISON: Record<Ligne, { question: string; options: [string, string]; spore: 0 | 1; graine: 0 | 1 }> = {
  cellules: { question: 'Elle contient', options: ['une seule cellule', 'un embryon'], spore: 0, graine: 1 },
  reserves: { question: 'Ses réserves', options: ['aucune', 'abondantes'], spore: 0, graine: 1 },
  origine: { question: 'Elle se forme', options: ['sans fécondation', 'après une fécondation'], spore: 0, graine: 1 },
  donne: { question: 'En germant, elle donne', options: ['un prothalle', 'une jeune plante'], spore: 0, graine: 1 },
};
export const LIGNES = Object.keys(COMPARAISON) as Ligne[];

// ——— Montage ——————————————————————————————————————————————————————————————————————————————————————

export interface Fougere {
  poste: Poste;
  vus: string[];
  retournee: boolean;
  /** Humidité de l'air autour du sore, et la plus basse rencontrée par ce sore. */
  air: number;
  airMin: number;
  jour: number;
  sol: number;
  /** Prothalle retourné : organes visibles. */
  dessous: boolean;
  gouttes: number;
  /** Âge du prothalle au moment de la fécondation. */
  fecondeLe: number | null;
  ordre: number;
  erreurs: number;
  tableau: Record<string, 0 | 1>;
}
export const fougereInitiale = (): Fougere => ({ poste: 'plante', vus: [], retournee: false, air: 95, airMin: 95, jour: 0, sol: 80, dessous: false, gouttes: 0, fecondeLe: null, ordre: 0, erreurs: 0, tableau: {} });

export const changerPoste = (f: Fougere, poste: Poste): Fougere => ({ ...f, poste });
export const toucher = (f: Fougere, id: string): Fougere => ([...STRUCTURES, ...ORGANES].some((s) => s.id === id) && visible(f, id) && !f.vus.includes(id) ? { ...f, vus: [...f.vus, id] } : f);
export const retourner = (f: Fougere): Fougere => ({ ...f, retournee: !f.retournee });
export const changerAir = (f: Fougere, v: number): Fougere => {
  const air = borne(Math.round(v), 20, 100);
  return { ...f, air, airMin: Math.min(f.airMin, air) };
};
export const nouveauSore = (f: Fougere): Fougere => ({ ...f, air: 95, airMin: 95 });
export const changerJour = (f: Fougere, j: number): Fougere => ({ ...f, jour: borne(Math.round(j), 0, JOURS_MAX) });
/** Changer l'humidité du sol, c'est recommencer un semis : la fécondation précédente est oubliée. */
export const changerSol = (f: Fougere, v: number): Fougere => ({ ...f, sol: borne(Math.round(v), SOL.min, SOL.max), fecondeLe: null, gouttes: 0 });
export const retournerProthalle = (f: Fougere): Fougere => ({ ...f, dessous: !f.dessous });
/** Le prothalle porte des organes mûrs. */
export const mature = (f: Fougere) => age(f.jour, f.sol) >= MUR;
export const changerGouttes = (f: Fougere, n: number): Fougere => {
  const gouttes = borne(Math.round(n), 0, GOUTTES_MAX);
  const reussie = gouttes >= 2 && mature(f) && f.fecondeLe === null;
  return { ...f, gouttes, fecondeLe: reussie ? age(f.jour, f.sol) : f.fecondeLe };
};
export const nouveauProthalle = (f: Fougere): Fougere => ({ ...f, fecondeLe: null, gouttes: 0 });
export const feconde = (f: Fougere) => f.fecondeLe !== null && age(f.jour, f.sol) >= f.fecondeLe;

export const poserEtape = (f: Fougere, id: string): Fougere => (f.ordre >= CYCLE.length ? f : CYCLE[f.ordre].id === id ? { ...f, ordre: f.ordre + 1 } : { ...f, erreurs: f.erreurs + 1 });
export const melanger = (f: Fougere): Fougere => ({ ...f, ordre: 0, erreurs: 0 });
export const cycleComplet = (f: Fougere) => f.ordre === CYCLE.length;
export const noterTableau = (f: Fougere, l: Ligne, qui: 'spore' | 'graine', v: 0 | 1): Fougere => ({ ...f, tableau: { ...f.tableau, [`${l}-${qui}`]: v } });
export const tableauJuste = (f: Fougere) => LIGNES.every((l) => f.tableau[`${l}-spore`] === COMPARAISON[l].spore && f.tableau[`${l}-graine`] === COMPARAISON[l].graine);
