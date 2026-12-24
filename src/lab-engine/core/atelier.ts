/**
 * Fabriques des ateliers de 4e et de 3e : un atelier s'écrit en données (moteur, matériel, fiche), les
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
/** Fiche courte d'un atelier de 4e ou de 3e. */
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
/** Chapitres de 3e : titre affiché et adresse dans la bibliothèque. */
export const CHAPITRES_3E: Record<string, [string, string]> = {
  'maths-3e:A1': ['A1 · Racine carrée', 'mathematiques/a1-racine-carree'],
  'maths-3e:A2': ['A2 · Équations et inéquations à une inconnue', 'mathematiques/a2-equations-et-inequations-a-une-inconnue'],
  'maths-3e:A3': ['A3 · Équations et systèmes d’équations à deux inconnues', 'mathematiques/a3-equations-et-systemes-d-equations-a-deux-inconnues'],
  'maths-3e:A4': ['A4 · Inéquations et systèmes d’inéquations à deux inconnues', 'mathematiques/a4-inequations-et-systemes-d-inequations-a-deux-inconnues'],
  'maths-3e:A5': ['A5 · Statistique', 'mathematiques/a5-statistique'],
  'maths-3e:A6': ['A6 · Applications affines et applications affines par intervalles', 'mathematiques/a6-applications-affines-et-applications-affines-par-intervalles'],
  'maths-3e:G1': ['G1 · Théorème de Thalès', 'mathematiques/g1-theoreme-de-thales'],
  'maths-3e:G2': ['G2 · Angles inscrits', 'mathematiques/g2-angles-inscrits'],
  'maths-3e:G3': ['G3 · Relations trigonométriques dans un triangle rectangle', 'mathematiques/g3-relations-trigonometriques-dans-un-triangle-rectangle'],
  'maths-3e:G4': ['G4 · Géométrie dans l’espace', 'mathematiques/g4-geometrie-dans-l-espace'],
  'maths-3e:G5': ['G5 · Vecteurs', 'mathematiques/g5-vecteurs'],
  'maths-3e:G6': ['G6 · Repérage dans le plan', 'mathematiques/g6-reperage-dans-le-plan'],
  'maths-3e:G7': ['G7 · Transformations du plan', 'mathematiques/g7-transformations-du-plan'],
  'pc-3e:P1': ['P1 · Lentilles minces', 'physique-chimie/p1-lentilles-minces'],
  'pc-3e:P2': ['P2 · Dispersion de la lumière blanche', 'physique-chimie/p2-dispersion-de-la-lumiere-blanche'],
  'pc-3e:P3': ['P3 · Forces', 'physique-chimie/p3-forces'],
  'pc-3e:P4': ['P4 · Travail et puissance mécaniques', 'physique-chimie/p4-travail-et-puissance-mecaniques'],
  'pc-3e:P5': ['P5 · Électrisation par frottement, le courant électrique', 'physique-chimie/p5-electrisation-par-frottement-le-courant-electrique'],
  'pc-3e:P6': ['P6 · Résistance électrique', 'physique-chimie/p6-resistance-electrique'],
  'pc-3e:P7': ['P7 · Énergie et rendement (transformations d’énergie)', 'physique-chimie/p7-energie-et-rendement-transformations-d-energie'],
  'pc-3e:C1': ['C1 · Solutions aqueuses', 'physique-chimie/c1-solutions-aqueuses'],
  'pc-3e:C2': ['C2 · Acides et bases', 'physique-chimie/c2-acides-et-bases'],
  'pc-3e:C3': ['C3 · Propriétés chimiques des métaux usuels', 'physique-chimie/c3-proprietes-chimiques-des-metaux-usuels'],
  'pc-3e:C4': ['C4 · Les hydrocarbures', 'physique-chimie/c4-les-hydrocarbures'],
  'svt-3e:L1': ['L1 · Le fonctionnement du système nerveux', 'svt/l1-le-fonctionnement-du-systeme-nerveux'],
  'svt-3e:L2': ['L2 · Étude de la vision', 'svt/l2-etude-de-la-vision'],
  'svt-3e:L3': ['L3 · La respiration chez l’espèce humaine', 'svt/l3-la-respiration-chez-l-espece-humaine'],
  'svt-3e:L4': ['L4 · Phénomènes énergétiques accompagnant la respiration', 'svt/l4-phenomenes-energetiques-accompagnant-la-respiration'],
  'svt-3e:L5': ['L5 · La fermentation, un autre moyen de se procurer de l’énergie', 'svt/l5-la-fermentation-un-autre-moyen-de-se-procurer-de-l-energie'],
  'svt-3e:L6': ['L6 · Le rôle du rein dans l’excrétion urinaire et la régulation du milieu intérieur', 'svt/l6-le-role-du-rein-dans-l-excretion-urinaire-et-la-regulation-du-milieu-interieu'],
  'svt-3e:L7': ['L7 · L’immunité et la réponse immunitaire', 'svt/l7-l-immunite-et-la-reponse-immunitaire'],
  'svt-3e:L8': ['L8 · Le système immunitaire', 'svt/l8-le-systeme-immunitaire'],
  'svt-3e:L9': ['L9 · Un autre exemple de spécificité immunologique : les groupes sanguins', 'svt/l9-un-autre-exemple-de-specificite-immunologique-les-groupes-sanguins'],
  'svt-3e:L10': ['L10 · Aide à l’immunité', 'svt/l10-aide-a-l-immunite'],
  'svt-3e:L11': ['L11 · Dysfonctionnement du système immunitaire : cas de l’infection au VIH/sida', 'svt/l11-dysfonctionnement-du-systeme-immunitaire-cas-de-l-infection-au-vih-sida'],
  'svt-3e:L12': ['L12 · La tectonique des plaques', 'svt/l12-la-tectonique-des-plaques'],
  'svt-3e:L13': ['L13 · La formation des roches métamorphiques', 'svt/l13-la-formation-des-roches-metamorphiques'],
  'svt-3e:L14': ['L14 · Le cycle des roches', 'svt/l14-le-cycle-des-roches'],
  'svt-3e:L15': ['L15 · La chronologie en géologie', 'svt/l15-la-chronologie-en-geologie'],
};
const CHAPITRES = { ...CHAPITRES_4E, ...CHAPITRES_3E };
const DISCIPLINES = { maths: 'Mathématiques', pc: 'Physique-chimie', svt: 'Sciences de la vie et de la Terre' } as const;

/** Atelier complet à partir de sa fiche ; la classe se lit dans la référence du chapitre. */
function atelier<M, R, D>(f: Fiche<M, R, D>): DefinitionExperience<M, R, D> {
  const [chapitreTitre, url] = CHAPITRES[f.chapitre];
  const classe = f.chapitre.split(':')[0].split('-')[1];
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
    classe,
    chapitre: f.chapitre,
    chapitreTitre,
    chapitreUrl: `/bibliotheque/${classe}/${url}`,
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

export const atelier4e = atelier;
export const atelier3e = atelier;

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
