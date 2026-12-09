// Éléments communs aux chapitres de mathématiques 5e (brouillons originaux SymLab).
const ADEM_5E = 'https://senprof.education.sn/ADEM/Math%C3%A9matiques%205e/';

export const REDACTION = {
  par: 'SymLab (brouillon rédigé avec l’aide d’une IA)',
  le: '2026-12-09',
  note: 'À relire par un professeur de mathématiques avant publication.',
};

/**
 * Références d'un chapitre : la page d'exercices ADEM 5e du chapitre (lien seulement) et
 * SymLab. `page` : suffixe de la page sur SENPROF (« mathematique_5e_3 »).
 */
export const references = (chapitre, page) => [
  {
    titre: `Mathématiques 5e en ligne (ADEM), chapitre « ${chapitre} »`,
    auteur: 'Projet ADEM Dakar, portail SENPROF du ministère de l’Éducation nationale',
    droits: 'lien seulement',
    url: `${ADEM_5E}activities/${page}.xhtml`,
    note: 'Page d’exercices consultée le 9 décembre 2026 pour vérifier les notions au programme (elle affiche une licence CC BY-SA 4.0, à confirmer). SymLab n’en reprend ni les textes ni les exercices.',
  },
  {
    titre: 'Cours, exemples, exercices et quiz de cette page',
    auteur: 'SymLab',
    droits: 'contenu original SymLab',
    note: 'Brouillon du 9 décembre 2026, à relire par un enseignant.',
  },
];
