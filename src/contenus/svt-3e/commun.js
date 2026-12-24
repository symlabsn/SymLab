// Éléments communs aux leçons de SVT 3e (contenu original SymLab).
export const REDACTION = {
  par: 'SymLab (rédigé avec l’aide d’une IA)',
  le: '2026-12-24',
  note: 'À relire par un professeur de SVT.',
};

const ADEM_SVT_3E = 'https://senprof.education.sn/ADEM/SVT%203e/';

const references = (titre) => [
  {
    titre: `Fascicule SVT 3e du projet ADEM Dakar, leçon « ${titre} »`,
    auteur: 'Projet ADEM Dakar (Inspection d’académie de Dakar, financement AFD)',
    url: ADEM_SVT_3E,
    droits: 'lien seulement',
    note: 'Lu pour vérifier les objectifs de la leçon. SymLab n’en reprend ni les textes ni les exercices.',
  },
  { titre: 'Cours, exemples, exercices, fiche et quiz de cette page', auteur: 'SymLab', droits: 'contenu original SymLab', note: 'Rédigé le 24 décembre 2026, à relire par un enseignant de SVT.' },
];
const sources = (titre, atelier) => [
  `Programme : fascicule SVT 3e du projet ADEM Dakar, leçon « ${titre} » (objectifs seulement).`,
  `Matériel virtuel : atelier 3D « ${atelier} » de SymLab ; ses limites sont écrites dans l’atelier (docs/lab/modeles).`,
  'Fiche originale SymLab, version 0.1 du 24 décembre 2026, à relire par un enseignant de SVT.',
];

/** Une leçon : `l` donne le contenu ; le reste (version, références, atelier 3D) est commun. */
export const lecon = (n, titre, atelier, { fiche, ...l }) => ({
  ref: `svt-3e:L${n}`,
  version: '0.1',
  redaction: REDACTION,
  ...l,
  simulation: null,
  sansSimulation: 'Cette leçon a son propre atelier 3D dans le laboratoire virtuel (src/lab-engine/experiences) ; la partie « Simulation 3D et TP » y mène.',
  fiche: { type: 'tp', duree: '55 min', ...fiche, sources: sources(titre, atelier) },
  references: references(titre),
});

// Raccourcis d'écriture.
export const section = (titre, texte) => ({ titre, texte });
export const retenir = (type, titre, texte) => ({ type, titre, texte });
export const exemple = (titre, enonce, etapes, conclusion) => ({ titre, enonce, etapes, conclusion });
export const choix = (niveau, enonce, options, correct, ...corrige) => ({ niveau, enonce, reponse: { type: 'choix', options, correct }, corrige });
export const nombre = (niveau, enonce, valeur, unite, ...corrige) => ({ niveau, enonce, reponse: { type: 'nombre', valeur, ...(unite ? { unite } : {}) }, corrige });
export const libre = (niveau, enonce, ...corrige) => ({ niveau, enonce, reponse: { type: 'libre' }, corrige });
export const qr = (question, reponse) => ({ question, reponse });
export const quiz = (question, options, correct, explication) => ({ question, options, correct, explication });
export const tableau = (titre, colonnes, lignes, attendu) => ({ titre, colonnes: colonnes.map((nom) => ({ nom })), lignes: lignes.map((l) => [l, ...Array(colonnes.length - 1).fill('')]), attendu });
export const tri = (titre, consigne, categories, elements) => ({
  widget: 'tri-categories',
  titre,
  consigne,
  props: {
    categories: categories.map(([id, nom]) => ({ id, nom })),
    elements: elements.map(([nom, categorie, explication], i) => ({ id: `e${i + 1}`, nom, categorie, explication })),
  },
});
export const ordre = (titre, consigne, etapes, cycle = false) => ({ widget: 'ordre-etapes', titre, consigne, props: { etapes, cycle } });
/** Schéma interactif du laboratoire de SVT 3e (src/components/svt/labo3e). */
export const labo = (mode, titre, consigne, props = {}) => ({ widget: 'labo-svt-3e', titre, consigne, props: { mode, ...props } });
