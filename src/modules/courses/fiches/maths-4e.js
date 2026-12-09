// Fiches des chapitres de mathématiques 4e (programme « maths-4e » du référentiel).
// `ancienCours` : chapitre du cours existant (src/app/courses/data/math4e.js), écrit avant
// la V2 et jamais relu formellement. `contenu` : page de chapitre V2 (src/contenus/maths-4e).
// Aucun chapitre n'a de relecture : voir docs/curriculum/validation-log.md.
const ancien = (chapitre) => ({ cours: 'math-4e', chapitre });

const FICHES = {
  A1: { statut: 'interactive_draft', contenu: true, ancienCours: ancien('alg-4e-01') },
  A2: { statut: 'interactive_draft', contenu: true, ancienCours: ancien('alg-4e-02') },
  A3: { statut: 'interactive_draft', contenu: true, ancienCours: ancien('alg-4e-03') },
  A4: { statut: 'interactive_draft', contenu: true, ancienCours: ancien('alg-4e-04') },
  A5: { statut: 'interactive_draft', contenu: true, ancienCours: ancien('alg-4e-05') },
  A6: { statut: 'interactive_draft', contenu: true, ancienCours: ancien('alg-4e-06') },
  G1: { statut: 'interactive_draft', contenu: true, ancienCours: ancien('geo-4e-07') },
  G2: { statut: 'interactive_draft', contenu: true, ancienCours: ancien('geo-4e-08') },
  G3: { statut: 'interactive_draft', contenu: true, ancienCours: ancien('geo-4e-09') },
  G4: { statut: 'interactive_draft', contenu: true, ancienCours: ancien('geo-4e-10') },
  G5: { statut: 'interactive_draft', contenu: true, ancienCours: ancien('geo-4e-11') },
  G6: { statut: 'interactive_draft', contenu: true, ancienCours: ancien('geo-4e-12') },
  G7: { statut: 'interactive_draft', contenu: true, ancienCours: ancien('geo-4e-13') },
  G8: { statut: 'interactive_draft', contenu: true, ancienCours: ancien('geo-4e-14') },
};

export default FICHES;
