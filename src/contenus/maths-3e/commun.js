// Éléments communs aux chapitres de mathématiques 3e (contenus originaux SymLab).
export const REDACTION = {
  par: 'SymLab (rédigé avec l’aide d’une IA)',
  le: '2026-12-24',
  note: 'À relire par un professeur de mathématiques.',
};

export const SANS_SIMULATION = 'Ce chapitre a son propre atelier 3D dans le laboratoire virtuel (src/lab-engine/experiences) ; la partie « Simulation 3D et TP » y mène.';

/** Références d'un chapitre : le fascicule ADEM 3e (notions seulement), puis SymLab. */
export const references = (chapitre) => [
  {
    titre: `Fascicule de mathématiques 3e du projet ADEM Dakar, chapitre « ${chapitre} »`,
    auteur: 'Projet ADEM Dakar (financement AFD)',
    url: 'https://senprof.education.sn/ADEM/',
    droits: 'lien seulement',
    note: 'Fichier fourni par SymLab le 10 décembre 2026, lu pour vérifier les notions du chapitre ; mention « Fascicule gratuit », aucune licence. SymLab n’en reprend ni les textes ni les exercices.',
  },
  {
    titre: 'Cours, exemples, exercices et quiz de cette page',
    auteur: 'SymLab',
    droits: 'contenu original SymLab',
    note: 'Version du 24 décembre 2026.',
  },
];
