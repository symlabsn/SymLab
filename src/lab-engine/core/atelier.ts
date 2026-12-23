/**
 * Fabriques des ateliers de 4e : un atelier s'écrit en données (moteur, matériel, fiche), les
 * champs communs à tous sont remplis ici.
 */
import type { DefinitionExperience, EtatSession, MoteurSimulation } from './session';
import type { AnalyseMesures, Defi, EtapeProtocole, QuestionAnalyse } from './types';
import type { Equipement } from '../equipement/catalogue';

export interface Diagnostic {
  code: string;
  niveau: 'info' | 'attention' | 'danger';
  message: string;
  composants: string[];
}

/** Moteur sans événement irréversible : `calculer` donne le résultat, `mesurer` ce qu'on relève. */
export function definirMoteur<M, R extends object, D>(o: { id: string; version?: string; calculer: (m: M) => R; mesurer: (m: M, r: R & { diagnostics: Diagnostic[] }) => D; echantillon?: (m: M, r: R) => Record<string, number | null> }): MoteurSimulation<M, R & { diagnostics: Diagnostic[] }, D> {
  return {
    id: o.id,
    version: o.version ?? '1.0.0',
    resoudre: (montage) => ({ montage, resultat: { diagnostics: [] as Diagnostic[], ...o.calculer(montage) }, evenements: [] }),
    mesurer: o.mesurer,
    echantillon: (m, r) => o.echantillon?.(m, r) ?? {},
    annonce: () => '',
  };
}

/** Nombre écrit à la française : virgule, vrai signe moins, `d` décimales au plus. */
export function fr(x: number, d = 2): string {
  const v = Number(x.toFixed(d));
  return (Object.is(v, -0) ? 0 : v).toLocaleString('fr-FR', { maximumFractionDigits: d }).replace('-', '−');
}
/** Nombre avec son signe : « + 3 », « − 2 ». */
export const signe = (x: number, d = 2) => `${x < 0 ? '−' : '+'} ${fr(Math.abs(x), d)}`;
/** Lecture d'une saisie d'élève (virgule ou point, signe moins typographique). */
export function lire(t: unknown): number {
  const s = String(t ?? '').replace(/\s/g, '').replace(',', '.').replace('−', '-');
  return s === '' ? NaN : Number(s);
}

/** Lignes de matériel : id, nom, nom court, description, fonction, limites, mode d'emploi, sécurité. */
export type LigneMateriel = [string, string, string, string, string, string, string[], string[]?];
export interface GroupeMateriel {
  dossier: string;
  modele: string;
  categorie: string;
  lignes: LigneMateriel[];
}
export const equiper = (domaine: Equipement['domaine'], groupes: GroupeMateriel[]): Equipement[] =>
  groupes.flatMap(({ dossier, modele, categorie, lignes }) =>
    lignes.map(([id, nom, nomCourt, description, fonction, limites, utilisation, securite = []]) => ({
      id,
      nom,
      nomCourt,
      domaine,
      categorie,
      description,
      fonction,
      proprietes: [],
      unites: [],
      limites,
      interactions: ['régler', 'observer'],
      etats: [],
      comportement: `Calculé par le modèle « ${modele} » (src/lab-engine/models/${dossier}).`,
      utilisation,
      securite,
      visuel: { vue3d: `src/lab-engine/web/${dossier}/Scene3D.jsx`, vue2d: `src/lab-engine/web/${dossier}/Vue2D.jsx` },
      modele,
    })),
  );

type Etat<M, R, D> = EtatSession<M, R, D>;
/** Fiche courte d'un atelier de 4e. */
export interface Fiche<M, R, D> {
  id: string;
  version?: string;
  moteur: MoteurSimulation<M, R, D>;
  dossier: string;
  chapitre: string;
  titre: string;
  duree?: number;
  problematique: string;
  objectifs: string[];
  competences: string[];
  prerequis: string[];
  /** [équipement, rôle] ; un équipement peut être cité plusieurs fois ailleurs, une seule ici. */
  materiel: [string, string][];
  securite?: string[];
  hypothese: [string, string[]];
  /** [id, titre, consigne, aide, fait] */
  protocole: [string, string, string, string, (s: Etat<M, R, D>) => boolean][];
  questions: QuestionAnalyse<Etat<M, R, D>>[];
  conclusion: string;
  /** [id, titre, énoncé, réussi(s) → message de réussite ou null, message d'échec, réponse demandée ?] */
  defis: Defi<Etat<M, R, D>>[];
  limites: string[];
  pistes: string[];
  /** [titre, énoncé, réponse] */
  exercices: [string, string, string][];
  analyse: (s: Etat<M, R, D>) => AnalyseMesures;
  montage: DefinitionExperience<M, R, D>['montageInitial'];
}

/** Chapitres de 4e : titre affiché et adresse dans la bibliothèque. */
export const CHAPITRES_4E: Record<string, [string, string]> = {
  'maths-4e:A1': ['A1 · Nombres rationnels', 'mathematiques/a1-nombres-rationnels'],
  'maths-4e:A2': ['A2 · Calcul algébrique', 'mathematiques/a2-calcul-algebrique'],
  'maths-4e:A3': ['A3 · Équations à une inconnue', 'mathematiques/a3-equations-a-une-inconnue'],
  'maths-4e:A4': ['A4 · Inéquations et systèmes de deux inéquations à une inconnue', 'mathematiques/a4-inequations-et-systemes-de-deux-inequations-a-une-inconnue'],
  'maths-4e:A5': ['A5 · Applications linéaires', 'mathematiques/a5-applications-lineaires'],
  'maths-4e:A6': ['A6 · Statistique', 'mathematiques/a6-statistique'],
  'maths-4e:G1': ['G1 · Distance', 'mathematiques/g1-distance'],
  'maths-4e:G2': ['G2 · Droites des milieux', 'mathematiques/g2-droites-des-milieux'],
  'maths-4e:G3': ['G3 · Droites remarquables dans un triangle', 'mathematiques/g3-droites-remarquables-dans-un-triangle'],
  'maths-4e:G4': ['G4 · Triangle rectangle', 'mathematiques/g4-triangle-rectangle'],
  'maths-4e:G5': ['G5 · Translations et vecteurs', 'mathematiques/g5-translations-et-vecteurs'],
  'maths-4e:G6': ['G6 · Projection orthogonale dans le plan', 'mathematiques/g6-projection-orthogonale-dans-le-plan'],
  'maths-4e:G7': ['G7 · Rotations, polygones réguliers', 'mathematiques/g7-rotations-polygones-reguliers'],
  'maths-4e:G8': ['G8 · Géométrie dans l’espace', 'mathematiques/g8-geometrie-dans-l-espace'],
  'pc-4e:P1': ['P1 · Introduction aux sciences physiques', 'physique-chimie/p1-introduction-aux-sciences-physiques'],
  'pc-4e:P2': ['P2 · Grandeurs physiques et mesures', 'physique-chimie/p2-grandeurs-physiques-et-mesures'],
  'pc-4e:P3': ['P3 · Masse, masse volumique et densité', 'physique-chimie/p3-masse-masse-volumique-et-densite'],
  'pc-4e:P4': ['P4 · Poids, relation entre poids et masse', 'physique-chimie/p4-poids-relation-entre-poids-et-masse'],
  'pc-4e:P5': ['P5 · Introduction à l’électricité : courant, intensité et tension', 'physique-chimie/p5-introduction-a-l-electricite-courant-intensite-et-tension'],
  'pc-4e:P6': ['P6 · Sources et récepteurs de lumière', 'physique-chimie/p6-sources-et-recepteurs-de-lumiere'],
  'pc-4e:P7': ['P7 · Propagation rectiligne de la lumière', 'physique-chimie/p7-propagation-rectiligne-de-la-lumiere'],
  'pc-4e:P8': ['P8 · Réflexion et réfraction de la lumière', 'physique-chimie/p8-reflexion-et-refraction-de-la-lumiere'],
  'pc-4e:C1': ['C1 · Mélanges et corps purs', 'physique-chimie/c1-melanges-et-corps-purs'],
  'pc-4e:C2': ['C2 · Structure de la matière', 'physique-chimie/c2-structure-de-la-matiere'],
  'pc-4e:C3': ['C3 · Mole et grandeurs molaires', 'physique-chimie/c3-mole-et-grandeurs-molaires'],
  'pc-4e:C4': ['C4 · Réaction chimique', 'physique-chimie/c4-reaction-chimique'],
  'svt-4e:L1': ['L1 · Les ressources naturelles et leur gestion durable', 'svt/l1-les-ressources-naturelles-et-leur-gestion-durable'],
  'svt-4e:L2': ['L2 · Digestion et absorption intestinale chez l’espèce humaine', 'svt/l2-digestion-et-absorption-intestinale-chez-l-espece-humaine'],
  'svt-4e:L3': ['L3 · Le sang : composition et maladies', 'svt/l3-le-sang-composition-et-maladies'],
  'svt-4e:L4': ['L4 · La circulation et le rôle du sang', 'svt/l4-la-circulation-et-le-role-du-sang'],
  'svt-4e:L5': ['L5 · Pression artérielle et maladies cardiovasculaires', 'svt/l5-pression-arterielle-et-maladies-cardiovasculaires'],
  'svt-4e:L6': ['L6 · La puberté et le rôle des organes génitaux', 'svt/l6-la-puberte-et-le-role-des-organes-genitaux'],
  'svt-4e:L7': ['L7 · De la fécondation à la naissance', 'svt/l7-de-la-fecondation-a-la-naissance'],
  'svt-4e:L8': ['L8 · Comment éviter la grossesse ?', 'svt/l8-comment-eviter-la-grossesse'],
  'svt-4e:L9': ['L9 · La transmission des caractères héréditaires', 'svt/l9-la-transmission-des-caracteres-hereditaires'],
  'svt-4e:L10': ['L10 · La contamination par les micro-organismes', 'svt/l10-la-contamination-par-les-micro-organismes'],
  'svt-4e:L11': ['L11 · Le volcanisme', 'svt/l11-le-volcanisme'],
  'svt-4e:L12': ['L12 · La formation des roches magmatiques', 'svt/l12-la-formation-des-roches-magmatiques'],
  'svt-4e:L13': ['L13 · Les séismes et la structure du globe terrestre', 'svt/l13-les-seismes-et-la-structure-du-globe-terrestre'],
};
const DISCIPLINES = { maths: 'Mathématiques', pc: 'Physique-chimie', svt: 'Sciences de la vie et de la Terre' } as const;

export function atelier4e<M, R, D>(f: Fiche<M, R, D>): DefinitionExperience<M, R, D> {
  const [chapitreTitre, url] = CHAPITRES_4E[f.chapitre];
  const discipline = f.chapitre.split('-')[0] as keyof typeof DISCIPLINES;
  return {
    id: f.id,
    version: f.version ?? '1.0.0',
    statut: 'a-verifier-scientifiquement',
    revues: { calculs: null, consignes: null, animations: null, pedagogie: null },
    moteur: f.moteur.id,
    modele: { id: f.moteur.id, version: f.moteur.version, documentation: `docs/lab/modeles/${f.moteur.id}.md` },
    discipline,
    disciplineLabel: DISCIPLINES[discipline],
    classe: '4e',
    chapitre: f.chapitre,
    chapitreTitre,
    chapitreUrl: `/bibliotheque/4e/${url}`,
    titre: f.titre,
    dureeMinutes: f.duree ?? 55,
    modes: ['guide', 'libre', 'defi'],
    problematique: f.problematique,
    objectifs: f.objectifs,
    competences: f.competences,
    prerequis: f.prerequis,
    materiel: f.materiel.map(([equipement, role]) => ({ equipement, quantite: 1, role })),
    securite: f.securite ?? [],
    hypothese: { question: f.hypothese[0], propositions: f.hypothese[1] },
    protocole: f.protocole.map(([id, titre, consigne, aide, fait]): EtapeProtocole<Etat<M, R, D>> => ({ id, titre, consigne, aide, fait })),
    questions: f.questions,
    conclusionAttendue: f.conclusion,
    defis: f.defis,
    limites: f.limites,
    pistesLibres: f.pistes,
    exercicesComplementaires: f.exercices.map(([titre, enonce, reponse]) => ({ titre, enonce, reponse })),
    analyse: f.analyse,
    montageInitial: f.montage,
    boite: () => ({ ajoutables: [], restrictions: [] }),
  };
}

/** Question à réponse numérique ; `tol` : écart relatif accepté. */
export const qNombre = (id: string, question: string, valeur: number, unite: string, explication: string, tolerance = 0): QuestionAnalyse<any> => ({ id, question, type: 'nombre', unite, tolerance, attendu: () => valeur, explication });
export const qChoix = (id: string, question: string, options: string[], correct: number, explication: string): QuestionAnalyse<any> => ({ id, question, type: 'choix', options, correct, explication });
/** Défi jugé sur l'état : `ok` et les deux messages. */
export const defi = <S>(id: string, titre: string, enonce: string, ok: (s: S) => boolean, bravo: string, sinon: string): Defi<S> => ({ id, titre, enonce, reussi: (s) => (ok(s) ? { ok: true, message: bravo } : { ok: false, message: sinon }) });
/** Tout le matériel de la liste a-t-il été regardé ? */
export const vuTout = (...ids: string[]) => (s: { vus: string[] }) => ids.every((x) => s.vus.includes(x));
/** Données des mesures enregistrées. */
export const donnees = <D>(s: { mesures: { donnees: D }[] }): D[] => s.mesures.map((m) => m.donnees).filter(Boolean);
/** Tableau de mesures simple, sans graphique. */
export const tableau = (colonnes: string[], lignes: (string | number)[][], interpretation: string[] = []): AnalyseMesures => ({ colonnes, lignes: lignes.map((l) => l.map(String)), axes: { x: { nom: '', unite: '' }, y: { nom: '', unite: '' } }, series: [], interpretation });
