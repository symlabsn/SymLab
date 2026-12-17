/**
 * Modèle « mini-ferme » (SVT 6e, L5 : améliorer la production d'aliments).
 * Le jardin de l'école compte quatre parcelles de mil (A à D, 9 poquets chacune, 1,8 m × 1,8 m) et
 * deux enclos d'embouche (3 jeunes moutons chacun). Avant la saison, l'élève choisit pour chaque
 * parcelle l'apport d'eau, la fumure, la lumière et la semence, et pour chaque enclos l'alimentation,
 * l'abreuvement, les soins et l'abri. Puis il fait passer les semaines (0 à 12) sur une ligne du
 * temps : croissance des pieds (stades), prise de poids des moutons, puis récolte et pesée des grains.
 *
 * Hypothèses (ordres de grandeur, à faire relire par un professeur de SVT) :
 * - essai de contre-saison : toute l'eau vient de l'arrosage (pas de pluie pendant l'essai) ;
 * - rendement du témoin = 750 kg/ha, ordre de grandeur du rendement moyen du mil au Sénégal ;
 *   les facteurs multiplient ce rendement (eau, fumure, lumière, semence) ;
 * - embouche : gain moyen quotidien (GMQ) de 30 g/j au pâturage seul, 75 g/j avec de la fane
 *   d'arachide, 150 g/j avec une ration d'embouche ; l'eau limitée, l'absence de soins et le plein
 *   soleil le réduisent.
 * Variation d'un pied (ou d'un mouton) à l'autre : tirage reproductible par saison.
 */
import { alea } from '../choix/modele';

export const VERSION_MODELE_CULTURE = '2.0.0';
export const PARCELLES = ['A', 'B', 'C', 'D'] as const;
export type NomParcelle = (typeof PARCELLES)[number];
export const ENCLOS = ['1', '2'] as const;
export type NomEnclos = (typeof ENCLOS)[number];
export const PIEDS = 9;
export const MOUTONS = 3;
export const SEMAINES = 12;
export const COTE_PARCELLE = 1.8; // m
export const SURFACE_PARCELLE = COTE_PARCELLE * COTE_PARCELLE; // 3,24 m²
export const RENDEMENT_REF = 750; // kg/ha, témoin
export const HAUTEUR_REF = 200; // cm, pied adulte du témoin
export const POIDS_DEPART = 25; // kg, jeune bélier en début d'embouche

export type Eau = 'aucun' | 'peu' | 'suffisant' | 'goutte' | 'exces';
export const EAU: Record<Eau, { nom: string; court: string; effet: number; litres: number }> = {
  aucun: { nom: 'aucun arrosage', court: 'sans eau', effet: 0.08, litres: 0 },
  peu: { nom: 'arrosage insuffisant (1 jour sur 3)', court: 'peu d’eau', effet: 0.5, litres: 60 },
  suffisant: { nom: 'arrosoir chaque jour (suffisant)', court: 'arrosoir', effet: 1, litres: 180 },
  goutte: { nom: 'goutte-à-goutte', court: 'goutte-à-goutte', effet: 1.15, litres: 120 },
  exces: { nom: 'trop d’eau (sol inondé)', court: 'sol inondé', effet: 0.55, litres: 450 },
};
export type Fumure = 'aucune' | 'compost' | 'engrais';
export const FUMURE: Record<Fumure, { nom: string; court: string; effet: number }> = {
  aucune: { nom: 'sol sableux sans fumure', court: 'sans fumure', effet: 1 },
  compost: { nom: 'compost et fumier', court: 'compost', effet: 1.4 },
  engrais: { nom: 'engrais minéral en microdose', court: 'engrais', effet: 1.45 },
};
export type Lumiere = 'soleil' | 'ombre';
export const LUMIERE: Record<Lumiere, { nom: string; court: string; effet: number }> = {
  soleil: { nom: 'plein soleil', court: 'soleil', effet: 1 },
  ombre: { nom: 'sous une ombrière (moitié de la lumière)', court: 'ombre', effet: 0.5 },
};
export type Semence = 'locale' | 'amelioree';
export const SEMENCE: Record<Semence, { nom: string; court: string; effet: number }> = {
  locale: { nom: 'semence locale', court: 'locale', effet: 1 },
  amelioree: { nom: 'semence améliorée (sélectionnée)', court: 'améliorée', effet: 1.25 },
};

export type Alimentation = 'paturage' | 'fane' | 'ration';
export const ALIMENTATION: Record<Alimentation, { nom: string; court: string; gmq: number; kgJour: number }> = {
  paturage: { nom: 'pâturage seul (herbe sèche)', court: 'pâturage', gmq: 30, kgJour: 0 },
  fane: { nom: 'pâturage + fane d’arachide', court: 'fane', gmq: 75, kgJour: 0.8 },
  ration: { nom: 'ration d’embouche (fane, tourteau, son de mil)', court: 'ration', gmq: 150, kgJour: 1.4 },
};
export type Abreuvement = 'libre' | 'limite';
export const ABREUVEMENT: Record<Abreuvement, { nom: string; court: string; effet: number }> = {
  libre: { nom: 'eau propre à volonté', court: 'eau à volonté', effet: 1 },
  limite: { nom: 'eau une fois par jour seulement', court: 'eau limitée', effet: 0.6 },
};
export type Soins = 'oui' | 'non';
export const SOINS: Record<Soins, { nom: string; court: string; effet: number }> = {
  oui: { nom: 'vaccinés et déparasités', court: 'soignés', effet: 1 },
  non: { nom: 'sans vaccin ni déparasitage', court: 'sans soins', effet: 0.65 },
};
export type Abri = 'ombre' | 'soleil';
export const ABRI: Record<Abri, { nom: string; court: string; effet: number }> = {
  ombre: { nom: 'abri ombragé', court: 'abri', effet: 1 },
  soleil: { nom: 'en plein soleil, sans abri', court: 'sans abri', effet: 0.85 },
};

export interface Parcelle {
  eau: Eau;
  fumure: Fumure;
  lumiere: Lumiere;
  semence: Semence;
}
export interface Enclos {
  alimentation: Alimentation;
  abreuvement: Abreuvement;
  soins: Soins;
  abri: Abri;
}
export interface Ferme {
  parcelles: Record<NomParcelle, Parcelle>;
  enclos: Record<NomEnclos, Enclos>;
  semaine: number;
  recolte: boolean;
  saison: number;
}

export const FACTEURS_PARCELLE = ['eau', 'fumure', 'lumiere', 'semence'] as const;
export const FACTEURS_ENCLOS = ['alimentation', 'abreuvement', 'soins', 'abri'] as const;
export const NOM_FACTEUR: Record<string, string> = {
  eau: 'l’eau',
  fumure: 'la fumure',
  lumiere: 'la lumière',
  semence: 'la semence',
  alimentation: 'l’alimentation',
  abreuvement: 'l’abreuvement',
  soins: 'les soins',
  abri: 'l’abri',
};

export const TEMOIN_PARCELLE: Parcelle = { eau: 'suffisant', fumure: 'aucune', lumiere: 'soleil', semence: 'locale' };
export const TEMOIN_ENCLOS: Enclos = { alimentation: 'paturage', abreuvement: 'libre', soins: 'oui', abri: 'ombre' };

export const fermeDepart = (): Ferme => ({
  parcelles: { A: { ...TEMOIN_PARCELLE }, B: { ...TEMOIN_PARCELLE }, C: { ...TEMOIN_PARCELLE }, D: { ...TEMOIN_PARCELLE } },
  enclos: { '1': { ...TEMOIN_ENCLOS }, '2': { ...TEMOIN_ENCLOS } },
  semaine: 0,
  recolte: false,
  saison: 1,
});

/** Les pratiques se choisissent avant la saison (semaine 0). */
export function reglerParcelle(f: Ferme, p: NomParcelle, r: Partial<Parcelle>): Ferme {
  if (f.semaine > 0) return f;
  return { ...f, parcelles: { ...f.parcelles, [p]: { ...f.parcelles[p], ...r } } };
}
export function reglerEnclos(f: Ferme, e: NomEnclos, r: Partial<Enclos>): Ferme {
  if (f.semaine > 0) return f;
  return { ...f, enclos: { ...f.enclos, [e]: { ...f.enclos[e], ...r } } };
}
export const avancer = (f: Ferme, n = 1): Ferme => (f.recolte ? f : { ...f, semaine: Math.min(SEMAINES, f.semaine + n) });
export const recolter = (f: Ferme): Ferme => (f.semaine >= SEMAINES ? { ...f, recolte: true } : f);
export const nouvelleSaison = (f: Ferme): Ferme => ({ ...f, semaine: 0, recolte: false, saison: f.saison + 1 });

/** Stades du mil souna (cycle court d'environ 12 semaines). */
export const STADES = [
  { de: 0, nom: 'semis' },
  { de: 1, nom: 'levée' },
  { de: 2, nom: 'tallage' },
  { de: 5, nom: 'montaison' },
  { de: 8, nom: 'épiaison' },
  { de: 10, nom: 'remplissage des grains' },
  { de: 12, nom: 'maturité' },
] as const;
export const stade = (w: number) => [...STADES].reverse().find((s) => w >= s.de)!.nom;

/** Différences de pratiques entre deux parcelles (ou deux enclos). */
export const differencesParcelles = (a: Parcelle, b: Parcelle) => FACTEURS_PARCELLE.filter((k) => a[k] !== b[k]);
export const differencesEnclos = (a: Enclos, b: Enclos) => FACTEURS_ENCLOS.filter((k) => a[k] !== b[k]);

export const facteurParcelle = (p: Parcelle) => EAU[p.eau].effet * FUMURE[p.fumure].effet * LUMIERE[p.lumiere].effet * SEMENCE[p.semence].effet;
/** Taille adulte : l'eau et la fumure comptent le plus ; à l'ombre la tige s'allonge un peu (étiolement). */
export const facteurHauteur = (p: Parcelle) =>
  Math.pow(EAU[p.eau].effet, 0.6) * Math.pow(FUMURE[p.fumure].effet, 0.45) * Math.pow(SEMENCE[p.semence].effet, 0.2) * (p.lumiere === 'ombre' ? 1.06 : 1);
export const gmqEnclos = (e: Enclos) => ALIMENTATION[e.alimentation].gmq * ABREUVEMENT[e.abreuvement].effet * SOINS[e.soins].effet * ABRI[e.abri].effet;

const L = (w: number) => 1 / (1 + Math.exp(-0.8 * (w - 5.5)));
/** Part de la taille adulte atteinte à la semaine w (0 au semis, 1 à la semaine 12). */
export const croissance = (w: number) => (w <= 0 ? 0 : (L(w) - L(0)) / (L(SEMAINES) - L(0)));

const graine = (f: Ferme, k: number) => alea(f.saison * 131 + k * 17 + 5);

/** Hauteur (cm, à 1 cm près) des 9 pieds d'une parcelle à la semaine courante. */
export function hauteurs(f: Ferme, p: NomParcelle): number[] {
  const r = graine(f, PARCELLES.indexOf(p));
  const adulte = HAUTEUR_REF * facteurHauteur(f.parcelles[p]);
  const g = croissance(f.semaine);
  return Array.from({ length: PIEDS }, () => Math.round(adulte * g * (0.88 + r() * 0.24)));
}
export const moyenne = (xs: number[]) => (xs.length ? Math.round((xs.reduce((s, x) => s + x, 0) / xs.length) * 10) / 10 : 0);

/** Rendement en grains (kg/ha, à 10 kg près) : connu seulement après la récolte et la pesée. */
export function rendement(f: Ferme, p: NomParcelle): number | null {
  if (!f.recolte) return null;
  const r = graine(f, 10 + PARCELLES.indexOf(p));
  return Math.round((RENDEMENT_REF * facteurParcelle(f.parcelles[p]) * (0.96 + r() * 0.08)) / 10) * 10;
}
/** Masse de grains récoltée sur la parcelle (g) pour un rendement en kg/ha. */
export const grainsParcelle = (kgHa: number) => Math.round((kgHa * SURFACE_PARCELLE) / 10);
/** Eau apportée depuis le semis (L). */
export const eauApportee = (f: Ferme, p: NomParcelle) => EAU[f.parcelles[p].eau].litres * f.semaine;

/** Masse (kg, à 0,1 kg près) des 3 moutons d'un enclos à la semaine courante. */
export function poids(f: Ferme, e: NomEnclos): number[] {
  const r = graine(f, 20 + ENCLOS.indexOf(e));
  const gmq = gmqEnclos(f.enclos[e]);
  return Array.from({ length: MOUTONS }, () => {
    const depart = POIDS_DEPART * (0.94 + r() * 0.12);
    const v = 0.9 + r() * 0.2;
    return Math.round((depart + (gmq * v * 7 * f.semaine) / 1000) * 10) / 10;
  });
}
export function poidsDepart(f: Ferme, e: NomEnclos): number[] {
  return poids({ ...f, semaine: 0 }, e);
}
/** GMQ mesuré (g/j) : prise de poids moyenne divisée par le nombre de jours. */
export function gmqMesure(f: Ferme, e: NomEnclos): number | null {
  if (f.semaine === 0) return null;
  return Math.round(((moyenne(poids(f, e)) - moyenne(poidsDepart(f, e))) * 1000) / (7 * f.semaine));
}
/** Aliment distribué depuis le début (kg pour l'enclos). */
export const alimentDistribue = (f: Ferme, e: NomEnclos) => Math.round(ALIMENTATION[f.enclos[e].alimentation].kgJour * MOUTONS * 7 * f.semaine);

const nombre = (x: number, d = 0) => x.toLocaleString('fr-FR', { minimumFractionDigits: d, maximumFractionDigits: d }).replace(/\u202f|\u00a0/g, ' ');
export const texteCm = (x: number) => `${nombre(x, Number.isInteger(x) ? 0 : 1)} cm`;
export const texteKg = (x: number) => `${nombre(x, 1)} kg`;
export const texteRendement = (x: number) => `${nombre(x)} kg/ha`;
export const texteGrammes = (x: number) => `${nombre(x)} g`;
export const texteLitres = (x: number) => `${nombre(x)} L`;
export const texteParcelle = (p: Parcelle) => `${EAU[p.eau].court}, ${FUMURE[p.fumure].court}, ${LUMIERE[p.lumiere].court}, semence ${SEMENCE[p.semence].court}`;
export const texteEnclos = (e: Enclos) => `${ALIMENTATION[e.alimentation].court}, ${ABREUVEMENT[e.abreuvement].court}, ${SOINS[e.soins].court}, ${ABRI[e.abri].court}`;
