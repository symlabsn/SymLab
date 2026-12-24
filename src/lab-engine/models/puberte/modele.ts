/**
 * Puberté et rôle des organes génitaux (SVT 4e, L6) : croissance, organes et rôles, expériences
 * d'ablation chez l'animal, cycle sexuel. Fonctions pures, sans affichage.
 */
export const VERSION_MODELE_PUBERTE = '1.0.0';
const borne = (x: number, a: number, b: number) => Math.min(b, Math.max(a, x));
const doux = (a: number, b: number, x: number) => { const t = borne((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };

// ——— Croissance
export type Sexe = 'fille' | 'garcon';
export const AGE_DEBUT = 9;
export const AGE_FIN = 17;
/** Taille moyenne à chaque anniversaire, de 9 à 17 ans (cm), valeurs arrondies. */
const TAILLES: Record<Sexe, number[]> = {
  fille: [132.5, 138.6, 145, 151.2, 156.4, 159.8, 161.7, 162.5, 162.9],
  garcon: [132.6, 137.8, 143.1, 149.1, 156, 163.2, 169, 172.9, 175.2],
};
export function taille(sexe: Sexe, age: number): number {
  const l = TAILLES[sexe];
  const u = borne(age - AGE_DEBUT, 0, l.length - 1);
  const i = Math.min(l.length - 2, Math.floor(u));
  return l[i] + (l[i + 1] - l[i]) * (u - i);
}
/** Croissance pendant l'année qui suit cet âge (cm par an). */
export const gain = (sexe: Sexe, age: number) => { const a = borne(Math.floor(age), AGE_DEBUT, AGE_FIN - 1); return taille(sexe, a + 1) - taille(sexe, a); };
export const DEBUT_PUBERTE: Record<Sexe, number> = { fille: 11, garcon: 12 };
export type Qui = Sexe | 'deux';
export const QUI: Record<Qui, string> = { fille: 'chez la fille', garcon: 'chez le garçon', deux: 'chez les deux' };
export interface Changement { id: string; court: string; texte: string; qui: Qui; organe: boolean }
export const CHANGEMENTS: Changement[] = [
  { id: 'taille', court: 'taille', texte: 'la taille augmente vite', qui: 'deux', organe: false },
  { id: 'voix', court: 'voix grave', texte: 'la voix devient grave', qui: 'garcon', organe: false },
  { id: 'hanches', court: 'hanches', texte: 'les hanches s’élargissent', qui: 'fille', organe: false },
  { id: 'poils', court: 'poils', texte: 'des poils poussent sous les bras et au pubis', qui: 'deux', organe: false },
  { id: 'regles', court: 'règles', texte: 'les premières règles arrivent', qui: 'fille', organe: true },
  { id: 'barbe', court: 'barbe', texte: 'la barbe et la moustache poussent', qui: 'garcon', organe: false },
  { id: 'boutons', court: 'boutons', texte: 'des boutons d’acné peuvent apparaître', qui: 'deux', organe: false },
  { id: 'spz', court: 'sperme', texte: 'les testicules commencent à produire des spermatozoïdes', qui: 'garcon', organe: true },
  { id: 'seins', court: 'poitrine', texte: 'la poitrine se développe', qui: 'fille', organe: false },
];

// ——— Organes
export type Appareil = 'feminin' | 'masculin';
export interface Organe { id: string; appareil: Appareil; nom: string; role: string; question: string }
export const ORGANES: Organe[] = [
  { id: 'ovaire', appareil: 'feminin', nom: 'ovaire', role: 'il libère un ovule par cycle et fabrique des hormones', question: 'Touche l’organe qui libère les ovules.' },
  { id: 'trompe', appareil: 'feminin', nom: 'trompe', role: 'elle reçoit l’ovule et le conduit vers l’utérus', question: 'Touche le conduit où l’ovule avance.' },
  { id: 'uterus', appareil: 'feminin', nom: 'utérus', role: 'muscle creux où le bébé se développe', question: 'Touche l’organe où le bébé se développe.' },
  { id: 'vagin', appareil: 'feminin', nom: 'vagin', role: 'il relie l’utérus à l’extérieur', question: 'Touche le conduit qui relie l’utérus à l’extérieur.' },
  { id: 'testicule', appareil: 'masculin', nom: 'testicule', role: 'il produit les spermatozoïdes et fabrique une hormone', question: 'Touche l’organe qui produit les spermatozoïdes.' },
  { id: 'deferent', appareil: 'masculin', nom: 'canal déférent', role: 'il conduit les spermatozoïdes', question: 'Touche le long canal qui conduit les spermatozoïdes.' },
  { id: 'glandes', appareil: 'masculin', nom: 'prostate et vésicules', role: 'elles ajoutent le liquide qui forme le sperme', question: 'Touche les glandes qui fabriquent le liquide du sperme.' },
  { id: 'uretre', appareil: 'masculin', nom: 'urètre', role: 'il conduit l’urine, ou le sperme, vers l’extérieur', question: 'Touche le canal qui conduit vers l’extérieur.' },
];

// ——— Ablation
export type Bete = 'coq' | 'souris';
export type Traitement = 'temoin' | 'ablation' | 'greffe' | 'hormone';
export const SEMAINES = 8;
export const BETES: Record<Bete, { nom: string; organe: string; organes: string; mesure: string; unite: string; normal: number; reduit: number; signe: string; sansSigne: string; hormone: string }> = {
  coq: { nom: 'coq', organe: 'testicule', organes: 'testicules', mesure: 'hauteur de la crête', unite: 'cm', normal: 6, reduit: 1.6, signe: 'chante et se bat', sansSigne: 'ne chante plus, reste calme', hormone: 'testostérone' },
  souris: { nom: 'souris femelle', organe: 'ovaire', organes: 'ovaires', mesure: 'largeur de l’utérus', unite: 'mm', normal: 3, reduit: 0.9, signe: 'a des cycles', sansSigne: 'n’a plus de cycles', hormone: 'œstrogènes' },
};
export const TRAITEMENTS: Record<Traitement, string> = { temoin: 'animal témoin, sans opération', ablation: 'ablation', greffe: 'ablation puis greffe', hormone: 'ablation puis injections d’hormone' };
/** Caractère mesuré après n semaines (cm pour la crête, mm pour l'utérus). */
export function caractere(b: Bete, t: Traitement, semaines: number): number {
  const { normal, reduit } = BETES[b];
  if (t !== 'ablation') return normal;
  return reduit + (normal - reduit) * Math.exp(-semaines / 2);
}
/** L'animal garde-t-il le signe suivi (chant, cycles) ? */
export function signe(b: Bete, t: Traitement, semaines: number): boolean {
  if (t === 'temoin' || t === 'greffe') return true;
  if (t === 'hormone') return b === 'coq';
  return semaines < 2;
}

// ——— Cycle
export const CYCLE_MIN = 24;
export const CYCLE_MAX = 34;
export const jourOvulation = (duree: number) => duree - 14;
/** Jour dans le cycle (1 = premier jour des règles) d'un jour compté depuis le début. */
export const jourDuCycle = (jour: number, duree: number, enceinte: boolean) => (jour > duree && !enceinte ? jour - duree : jour);
export type Phase = 'regles' | 'avant' | 'ovulation' | 'apres' | 'grossesse';
export const PHASES: Record<Phase, string> = { regles: 'règles', avant: 'avant l’ovulation', ovulation: 'ovulation', apres: 'après l’ovulation', grossesse: 'grossesse : pas de règles' };
export function phase(jour: number, duree: number, enceinte: boolean): Phase {
  const j = Math.floor(jourDuCycle(jour, duree, enceinte));
  const o = jourOvulation(duree);
  if (enceinte && j > duree) return 'grossesse';
  return j <= 5 ? 'regles' : j < o ? 'avant' : j === o ? 'ovulation' : 'apres';
}
/** Température au réveil (°C) : plateau bas, puis plateau haut après l'ovulation. */
export function temperature(jour: number, duree: number, enceinte: boolean): number {
  const j = Math.round(jourDuCycle(jour, duree, enceinte));
  const o = jourOvulation(duree);
  const petit = 0.05 * Math.sin(j * 2.3) + 0.04 * Math.sin(j * 5.1 + 1);
  if (j > o) return 37.05 + petit;
  return (j === o ? 36.4 : 36.55) + petit;
}
/** Épaisseur de la muqueuse de l'utérus (mm). */
export function muqueuse(jour: number, duree: number, enceinte: boolean): number {
  const j = jourDuCycle(jour, duree, enceinte);
  const o = jourOvulation(duree);
  if (j < 6) return 10 - 8 * doux(1, 5.5, j);
  if (j <= o) return 2 + 6 * doux(5.5, o, j);
  return 8 + 2 * doux(o, o + 6, j);
}
/** Follicule qui grandit (mm), puis corps jaune (mm). */
export const follicule = (jour: number, duree: number, enceinte: boolean) => { const j = jourDuCycle(jour, duree, enceinte); const o = jourOvulation(duree); return j > o ? 0 : 4 + 16 * doux(1, o, j); };
export function corpsJaune(jour: number, duree: number, enceinte: boolean): number {
  const j = jourDuCycle(jour, duree, enceinte);
  const o = jourOvulation(duree);
  if (j <= o) return 0;
  return 15 * doux(o, o + 3, j) * (enceinte ? 1 : 1 - 0.75 * doux(duree - 3, duree, j));
}

// ——— État de l'atelier
export type Poste = 'croissance' | 'organes' | 'ablation' | 'cycle';
export interface Puberte {
  poste: Poste;
  age: number;
  carte: number;
  classement: Partial<Record<string, Qui>>;
  appareil: Appareil;
  organe: string | null;
  question: number;
  trouves: string[];
  trajet: boolean;
  bete: Bete;
  traitement: Traitement;
  semaine: number;
  opere: boolean;
  jour: number;
  duree: number;
  enceinte: boolean;
  marque: number | null;
  marche: boolean;
}
export const puberteDepart = (p: Partial<Puberte> = {}): Puberte => ({
  poste: 'croissance', age: 9, carte: 0, classement: {}, appareil: 'feminin', organe: null, question: 0, trouves: [], trajet: false,
  bete: 'coq', traitement: 'temoin', semaine: 0, opere: false, jour: 1, duree: 28, enceinte: false, marque: null, marche: false, ...p,
});
export const bienClasses = (m: Puberte) => CHANGEMENTS.filter((c) => m.classement[c.id] === c.qui).length;
/** Fin de l'animation du cycle : une semaine après la durée du cycle. */
export const jourFin = (duree: number) => duree + 6;
export function passer(m: Puberte, dt: number): Puberte {
  if (m.poste === 'ablation') { const s = Math.min(SEMAINES, m.semaine + dt * 0.8); return { ...m, semaine: s, marche: s < SEMAINES }; }
  if (m.poste === 'cycle') { const j = Math.min(jourFin(m.duree), m.jour + dt * 1.6); return { ...m, jour: j, marche: j < jourFin(m.duree) }; }
  return { ...m, marche: false };
}
