// Fiches des chapitres de mathématiques 6e (programme « maths-6e » du référentiel).
// `ancienCours` : chapitre du cours existant (src/app/courses/data/math6e.js), écrit avant
// la V2 et jamais relu formellement. `contenu` : page de chapitre V2 (src/contenus).
// Aucun chapitre n'a de relecture : voir docs/curriculum/validation-log.md.
const ancien = (chapitre) => ({ cours: 'math-6e', chapitre });

const FICHES = {
  A1: { statut: 'interactive_draft', contenu: true, ancienCours: ancien('chap-num-1') },
  A2: { statut: 'interactive_draft', contenu: true, ancienCours: ancien('chap-num-2') },
  A3: { statut: 'interactive_draft', contenu: true, ancienCours: ancien('chap-num-3') },
  A4: { statut: 'interactive_draft', contenu: true, ancienCours: ancien('chap-num-4') },
  A5: { statut: 'interactive_draft', contenu: true, ancienCours: ancien('chap-num-5') },
  A6: { statut: 'interactive_draft', contenu: true, ancienCours: ancien('chap-num-6') },
  A7: { statut: 'interactive_draft', contenu: true, ancienCours: ancien('chap-num-7') },
  A8: { statut: 'interactive_draft', contenu: true, ancienCours: ancien('chap-num-8') },
  A9: { statut: 'interactive_draft', contenu: true, ancienCours: ancien('chap-num-9') },
  A10: { statut: 'interactive_draft', contenu: true, ancienCours: ancien('chap-num-10') },
  G1: { statut: 'interactive_draft', contenu: true, ancienCours: ancien('chap-geo-1') },
  G2: { statut: 'interactive_draft', contenu: true, ancienCours: ancien('chap-geo-2') },
  G3: { statut: 'interactive_draft', contenu: true, ancienCours: ancien('chap-geo-3') },
  G4: { statut: 'interactive_draft', contenu: true, ancienCours: ancien('chap-geo-4') },
  G5: { statut: 'interactive_draft', contenu: true, ancienCours: ancien('chap-geo-5') },
  G6: { statut: 'interactive_draft', contenu: true, ancienCours: ancien('chap-geo-6') },
  G7: { statut: 'interactive_draft', contenu: true, ancienCours: ancien('chap-geo-7') },
  G8: { statut: 'interactive_draft', contenu: true, ancienCours: ancien('chap-geo-8') },
  G9: { statut: 'interactive_draft', contenu: true, ancienCours: ancien('chap-geo-9') },
};

export default FICHES;
