/**
 * Sources et récepteurs de lumière (PC 4e, P6). Trois postes : la chambre noire (qui reste visible
 * sans éclairage ?), le trajet de la lumière jusqu'à l'œil, et l'effet de la lumière sur quatre
 * récepteurs selon leur distance à une lampe.
 */
export const VERSION_MODELE_LUMIERE = '1.0.0';
export type Poste = 'noir' | 'oeil' | 'recepteurs';
export type Classe = 'naturelle' | 'artificielle' | 'secondaire';
export const CLASSES: [Classe, string][] = [
  ['naturelle', 'source primaire naturelle'],
  ['artificielle', 'source primaire artificielle'],
  ['secondaire', 'source secondaire'],
];
export interface Objet {
  id: string;
  nom: string;
  classe: Classe;
  /** une source artificielle s'allume et s'éteint */
  commande?: boolean;
  dit: string;
}
export const OBJETS: Objet[] = [
  { id: 'bougie', nom: 'bougie', classe: 'artificielle', commande: true, dit: 'La flamme produit sa propre lumière.' },
  { id: 'cahier', nom: 'cahier ouvert', classe: 'secondaire', dit: 'Le papier renvoie dans toutes les directions la lumière reçue ; il n’en produit pas.' },
  { id: 'braise', nom: 'braises du fourneau', classe: 'naturelle', dit: 'Très chaude, la braise émet une lumière rouge.' },
  { id: 'lune', nom: 'globe de la Lune', classe: 'secondaire', dit: 'Comme la vraie Lune, il ne fait que renvoyer la lumière reçue.' },
  { id: 'telephone', nom: 'téléphone', classe: 'artificielle', commande: true, dit: 'L’écran allumé produit sa propre lumière.' },
  { id: 'miroir', nom: 'miroir', classe: 'secondaire', dit: 'Un miroir renvoie la lumière reçue dans une seule direction ; sans lumière, il reste noir.' },
  { id: 'luciole', nom: 'luciole dans un bocal', classe: 'naturelle', dit: 'Le bout de son abdomen produit de la lumière.' },
  { id: 'ballon', nom: 'ballon jaune', classe: 'secondaire', dit: 'Sans éclairage, sa couleur disparaît avec lui.' },
  { id: 'torche', nom: 'lampe torche', classe: 'artificielle', commande: true, dit: 'Allumée, elle produit de la lumière ; éteinte, elle n’est plus une source primaire.' },
  { id: 'catadioptre', nom: 'catadioptre de vélo', classe: 'secondaire', dit: 'Il brille dans les phares parce qu’il renvoie leur lumière vers la voiture ; dans le noir complet, il est invisible.' },
];
export const objetDe = (id: string | null) => OBJETS.find((o) => o.id === id) ?? null;
export const primaire = (o: Objet) => o.classe !== 'secondaire';

export type Visee = 'eteinte' | 'balle' | 'mur';
export type Carton = 'aucun' | 'avant' | 'apres';
export const VISEES: [Visee, string][] = [['eteinte', 'torche éteinte'], ['balle', 'torche vers la balle'], ['mur', 'torche vers le mur blanc']];
export const CARTONS: [Carton, string][] = [['aucun', 'pas de carton'], ['avant', 'carton entre la torche et la balle'], ['apres', 'carton entre la balle et l’œil']];

export type IdRecepteur = 'panneau' | 'lampadaire' | 'elodee' | 'oeil';
export type Effet = 'electricite' | 'commande' | 'matiere' | 'nerveux';
export const EFFETS: [Effet, string][] = [
  ['electricite', 'produit un courant électrique'],
  ['commande', 'commande l’allumage d’une lampe'],
  ['matiere', 'permet de fabriquer de la matière organique'],
  ['nerveux', 'provoque un message nerveux'],
];
export const RECEPTEURS: { id: IdRecepteur; nom: string; effet: Effet; grandeur: string; unite: string; dec: number }[] = [
  { id: 'panneau', nom: 'panneau solaire', effet: 'electricite', grandeur: 'intensité du courant', unite: 'mA', dec: 2 },
  { id: 'lampadaire', nom: 'lampadaire automatique', effet: 'commande', grandeur: 'lampadaire', unite: '', dec: 0 },
  { id: 'elodee', nom: 'élodée, plante aquatique', effet: 'matiere', grandeur: 'bulles par minute', unite: '', dec: 0 },
  { id: 'oeil', nom: 'œil', effet: 'nerveux', grandeur: 'diamètre de la pupille', unite: 'mm', dec: 1 },
];
export const recepteurDe = (id: IdRecepteur) => RECEPTEURS.find((r) => r.id === id) as (typeof RECEPTEURS)[number];

/** Lampe du rail : 40 cd (ampoule d'environ 500 lm) ; plafonnier : 150 lx sur la table. */
export const LAMPE_CD = 40;
export const PLAFOND_LX = 150;
export const SEUIL_LAMPADAIRE = 50;
export const D_MIN = 10;
export const D_MAX = 100;

export interface NoteRecepteur {
  id: IdRecepteur;
  d: number;
  E: number;
  v: number;
}
export interface Essai {
  visee: Visee;
  carton: Carton;
  plafond: boolean;
  vu: boolean;
  juste: boolean;
}
export interface Lumiere {
  poste: Poste;
  plafond: boolean;
  objet: string | null;
  allume: boolean;
  /** objets regardés dans le noir complet, sources allumées */
  testes: string[];
  classement: Record<string, Classe>;
  erreurs: number;
  visee: Visee;
  carton: Carton;
  essais: Essai[];
  sens: 'source' | 'oeil' | null;
  trajets: boolean;
  lampe: boolean;
  recepteur: IdRecepteur;
  d: number;
  effets: Partial<Record<IdRecepteur, Effet>>;
  notes: NoteRecepteur[];
}
export const lumiereDepart = (p: Partial<Lumiere> = {}): Lumiere => ({
  poste: 'noir',
  plafond: true,
  objet: null,
  allume: false,
  testes: [],
  classement: {},
  erreurs: 0,
  visee: 'balle',
  carton: 'aucun',
  essais: [],
  sens: null,
  trajets: true,
  lampe: true,
  recepteur: 'panneau',
  d: 40,
  effets: {},
  notes: [],
  ...p,
});

/** Éclairement de la balle (lx) : torche directe, lumière diffusée par le mur, plafonnier. */
export function eclairementBalle(m: Pick<Lumiere, 'visee' | 'carton' | 'plafond'>): { direct: number; mur: number; plafond: number } {
  return { direct: m.visee === 'balle' && m.carton !== 'avant' ? 900 : 0, mur: m.visee === 'mur' ? 45 : 0, plafond: m.plafond ? PLAFOND_LX : 0 };
}
export function balleVue(m: Pick<Lumiere, 'visee' | 'carton' | 'plafond'>): boolean {
  const e = eclairementBalle(m);
  return m.carton !== 'apres' && e.direct + e.mur + e.plafond > 0;
}
/** L'objet posé au centre est-il visible ? */
export function objetVisible(m: Lumiere): boolean {
  const o = objetDe(m.objet);
  return !!o && (m.plafond || (primaire(o) && (!o.commande || m.allume)));
}
/** Éclairement du récepteur (lx) : l'éclairement est divisé par 4 quand la distance double. */
export function eclairement(m: Pick<Lumiere, 'lampe' | 'd' | 'plafond'>): number {
  return (m.lampe ? LAMPE_CD / (m.d / 100) ** 2 : 0) + (m.plafond ? PLAFOND_LX : 0);
}
/** Réponse d'un récepteur à l'éclairement E (lx). */
export function reponse(id: IdRecepteur, E: number): number {
  if (id === 'panneau') return E * 0.0015;
  if (id === 'lampadaire') return E < SEUIL_LAMPADAIRE ? 1 : 0;
  if (id === 'elodee') return Math.round((40 * E) / (E + 800));
  // Diamètre de la pupille d'après la luminance (formule de Moon et Spencer).
  const L = (E * 0.5) / Math.PI;
  return L < 1e-3 ? 7.8 : Math.min(7.8, 4.9 - 3 * Math.tanh(0.4 * Math.log10(L)));
}

/** Note qu'un objet a été regardé dans le noir complet, dans son état utile. */
export function suivre(m: Lumiere): Lumiere {
  const o = objetDe(m.objet);
  if (m.poste !== 'noir' || !o || m.plafond || (o.commande && !m.allume) || m.testes.includes(o.id)) return m;
  return { ...m, testes: [...m.testes, o.id] };
}
export const regler = (m: Lumiere, p: Partial<Lumiere>): Lumiere => suivre({ ...m, ...p });
export function classer(m: Lumiere, id: string, c: Classe): Lumiere {
  const juste = objetDe(id)?.classe === c;
  return { ...m, classement: { ...m.classement, [id]: c }, erreurs: m.erreurs + (juste ? 0 : 1) };
}
export const bienClasses = (c: Lumiere['classement']) => OBJETS.filter((o) => c[o.id] === o.classe).map((o) => o.id);
const memeEssai = (a: Essai, b: Pick<Essai, 'visee' | 'carton' | 'plafond'>) => a.visee === b.visee && a.carton === b.carton && a.plafond === b.plafond;
export function prevoir(m: Lumiere, dit: boolean): Lumiere {
  const vu = balleVue(m);
  const e: Essai = { visee: m.visee, carton: m.carton, plafond: m.plafond, vu, juste: dit === vu };
  return { ...m, essais: [...m.essais.filter((x) => !memeEssai(x, m)), e] };
}
export const essaiEnCours = (m: Lumiere) => m.essais.find((x) => memeEssai(x, m)) ?? null;
export function noter(m: Lumiere): Lumiere {
  const E = eclairement(m);
  const n: NoteRecepteur = { id: m.recepteur, d: m.d, E, v: reponse(m.recepteur, E) };
  return { ...m, notes: [...m.notes.filter((x) => x.id !== n.id || Math.abs(x.E - E) > 1e-6), n].sort((a, b) => a.E - b.E) };
}
export const effetsJustes = (e: Lumiere['effets']) => RECEPTEURS.filter((r) => e[r.id] === r.effet).map((r) => r.id);
