/**
 * SymLab Virtual Lab Engine — types communs à toutes les expériences.
 * Une expérience décrit le « quoi » (chapitre, objectifs, protocole, questions, défis) ; le
 * moteur de simulation (circuit électrique, optique…) fournit le « comment » (modèle calculé).
 */

/** Circuit de validation d'une expérience (§ 14 de la directive). */
export type StatutExperience =
  | 'a-concevoir'
  | 'modele-en-developpement'
  | 'interface-en-developpement'
  | 'tests-techniques'
  | 'a-verifier-scientifiquement'
  | 'a-valider-pedagogiquement'
  | 'validee'
  | 'publiee';

export const STATUTS_EXPERIENCE: { id: StatutExperience; label: string; description: string }[] = [
  { id: 'a-concevoir', label: 'À concevoir', description: 'Besoin identifié dans un chapitre, rien n’est écrit.' },
  { id: 'modele-en-developpement', label: 'Modèle scientifique en développement', description: 'Équations, constantes et limites en cours d’écriture.' },
  { id: 'interface-en-developpement', label: 'Interface en développement', description: 'Matériel, manipulations et panneaux en cours de construction.' },
  { id: 'tests-techniques', label: 'Tests techniques', description: 'Tests de référence du modèle et tests de manipulation en cours.' },
  { id: 'a-verifier-scientifiquement', label: 'À vérifier scientifiquement', description: 'Tests passés ; un enseignant doit vérifier le modèle et les valeurs.' },
  { id: 'a-valider-pedagogiquement', label: 'À valider pédagogiquement', description: 'Modèle vérifié ; consignes et questions à relire par un enseignant du niveau.' },
  { id: 'validee', label: 'Validée', description: 'Relue et validée par des enseignants (noms et dates enregistrés).' },
  { id: 'publiee', label: 'Publiée', description: 'Ouverte aux élèves.' },
];

/** Relecture humaine. Les calculs, les consignes et les animations sont relus séparément. */
export interface Revue {
  par: string;
  role: string;
  le: string;
  avis: string;
}

export type ModeExperience = 'guide' | 'libre' | 'defi';

export const MODES: { id: ModeExperience; label: string; description: string }[] = [
  { id: 'guide', label: 'Guidé', description: 'Suis le protocole étape par étape.' },
  { id: 'libre', label: 'Libre', description: 'Réalise tes propres montages, dans les limites du modèle.' },
  { id: 'defi', label: 'Défi', description: 'Résous un problème en concevant ton expérience.' },
];

export interface EtapeProtocole<S> {
  id: string;
  titre: string;
  consigne: string;
  aide: string;
  /** L'étape est-elle réalisée dans l'état actuel de la session ? */
  fait: (s: S) => boolean;
}

export interface QuestionAnalyse<S> {
  id: string;
  question: string;
  type: 'choix' | 'nombre';
  options?: string[];
  correct?: number;
  /** Réponse numérique attendue, calculée à partir des mesures de l'élève (null si pas assez de mesures). */
  attendu?: (s: S) => number | null;
  /** Écart relatif accepté (0,05 = 5 %). */
  tolerance?: number;
  unite?: string;
  explication: string;
}

export interface Defi<S> {
  id: string;
  titre: string;
  enonce: string;
  /** Réponse à saisir (valeur trouvée par l'élève), si le défi en demande une. */
  reponse?: { label: string; unite: string };
  reussi: (s: S) => { ok: boolean; message: string };
}

/** Point expérimental (x, y), dans les unités des axes. */
export interface PointMesure {
  x: number;
  y: number;
}

/** Mesures mises en forme par l'expérience : tableau, séries du graphique, lecture des tendances. */
export interface AnalyseMesures {
  colonnes: string[];
  lignes: string[][];
  axes: { x: { nom: string; unite: string }; y: { nom: string; unite: string } };
  series: { nom: string; points: PointMesure[]; modele?: { pente: number; /** ordonnée à l’origine, 0 par défaut */ ordonnee?: number; etiquette: string } }[];
  interpretation: string[];
}

export interface MaterielExperience {
  equipement: string;
  quantite: number;
  role: string;
}

/** Photo d'une observation : seuls les réglages sont gardés, l'image est redessinée à partir d'eux. */
export type PhotoRapport = { n: number; prep: string; objectif: number; legendes: { x: number; y: number; texte: string }[]; commentaire: string };

export interface Experience<S> {
  id: string;
  version: string;
  statut: StatutExperience;
  revues: { calculs: Revue | null; consignes: Revue | null; animations: Revue | null; pedagogie: Revue | null };
  moteur: string;
  modele: { id: string; version: string; documentation: string };
  discipline: 'pc' | 'svt' | 'maths';
  disciplineLabel: string;
  classe: string;
  chapitre: string;
  chapitreTitre: string;
  /** Page du chapitre dans la bibliothèque (cours, exemples, exercices, quiz). */
  chapitreUrl: string;
  titre: string;
  dureeMinutes: number;
  modes: ModeExperience[];
  problematique: string;
  objectifs: string[];
  competences: string[];
  prerequis: string[];
  materiel: MaterielExperience[];
  securite: string[];
  hypothese: { question: string; propositions: string[] };
  protocole: EtapeProtocole<S>[];
  questions: QuestionAnalyse<S>[];
  conclusionAttendue: string;
  defis: Defi<S>[];
  limites: string[];
  /** Pistes proposées en mode libre. */
  pistesLibres?: string[];
  exercicesComplementaires: { titre: string; enonce: string; reponse: string }[];
  /** Tableau de mesures, séries du graphique et interprétation, à partir des mesures de l'élève. */
  analyse: (s: S) => AnalyseMesures;
  /** Photos prises pendant l'expérience (réglages et légendes), jointes à la rubrique « Observations ». */
  photos?: (s: S) => PhotoRapport[];
  /** Figure ou schéma de référence décrit par l'expérience (repère 220 × 120), si le kit le permet. */
  figureAttendue?: (mode: ModeExperience, defiId: string | null) => FigureSchema;
}

/** Schéma de référence décrit en données (aucun JSX dans les expériences). */
export interface FigureSchema {
  label: string;
  note?: string;
  elements: (
    | { t: 'cercle'; cx: number; cy: number; r: number; couleur?: string; pointille?: boolean }
    | { t: 'ligne'; x1: number; y1: number; x2: number; y2: number; couleur?: string; pointille?: boolean }
    | { t: 'chemin'; d: string; couleur?: string; remplissage?: string }
    | { t: 'point'; x: number; y: number }
    | { t: 'texte'; x: number; y: number; s: string; couleur?: string }
  )[];
}
