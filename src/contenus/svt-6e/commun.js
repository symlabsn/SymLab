// Éléments communs aux leçons de SVT 6e (brouillons originaux SymLab).
export const REDACTION = {
  par: 'SymLab (brouillon rédigé avec l’aide d’une IA)',
  le: '2026-12-09',
  note: 'À relire par un professeur de SVT avant publication.',
};

/** Les deux références de chaque leçon : le fascicule (lien seulement) et SymLab. */
export const references = (lecon, extra = []) => [
  {
    titre: `Fascicule Sciences de la vie et de la Terre 6e (version 10.17), leçon « ${lecon} »`,
    auteur: 'Projet ADEM Dakar (Inspection d’académie de Dakar, financement AFD), 2017',
    droits: 'lien seulement',
    note: 'Référence du programme, diffusée gratuitement sur le portail SENPROF ; SymLab n’en reprend ni les textes ni les exercices.',
  },
  ...extra,
  {
    titre: 'Cours, exemples, exercices, fiche et quiz de cette page',
    auteur: 'SymLab',
    droits: 'contenu original SymLab',
    note: 'Brouillon du 9 décembre 2026, à relire par un enseignant de SVT.',
  },
];

/** Sources de la fiche : programme, modèle du matériel virtuel et statut. */
export const sourcesFiche = (lecon, modele) => [
  `Programme : fascicule SVT 6e du projet ADEM Dakar, leçon « ${lecon} » (objectifs seulement).`,
  modele
    ? `Matériel virtuel : ${modele}, modèle SymLab version 0.1 (docs/lab/equipment-catalog.md), non relu.`
    : 'Pas de matériel virtuel à modèle numérique pour cette fiche.',
  'Fiche originale SymLab, version 0.1 du 9 décembre 2026, à relire par un enseignant de SVT.',
];
