// Fiches des chapitres de mathématiques 5e (programme « maths-5e » du référentiel).
// `ancienCours` : chapitre du cours existant (src/app/courses/data/math5e.js), écrit avant
// la V2 et jamais relu formellement. `contenu` : page de chapitre V2 (src/contenus/maths-5e).
// Aucun chapitre n'a de relecture : voir docs/curriculum/validation-log.md.
const ancien = (chapitre) => ({ cours: 'math-5e', chapitre });

const FICHES = {
  A1: { statut: 'interactive_draft', contenu: true, ancienCours: ancien('alg-5e-01') },
  A2: { statut: 'interactive_draft', contenu: true, ancienCours: ancien('alg-5e-02') },
  A3: { statut: 'interactive_draft', contenu: true, ancienCours: ancien('alg-5e-03') },
  A4: { statut: 'interactive_draft', contenu: true, ancienCours: ancien('alg-5e-04') },
  A5: { statut: 'interactive_draft', contenu: true, ancienCours: ancien('alg-5e-05') },
  A6: { statut: 'interactive_draft', contenu: true, ancienCours: ancien('alg-5e-06') },
  G1: { statut: 'interactive_draft', contenu: true, ancienCours: ancien('geo-5e-07') },
  G2: { statut: 'interactive_draft', contenu: true, ancienCours: ancien('geo-5e-08') },
  G3: { statut: 'interactive_draft', contenu: true, ancienCours: ancien('geo-5e-09') },
  G4: { statut: 'interactive_draft', contenu: true, ancienCours: ancien('geo-5e-10') },
  G5: { statut: 'interactive_draft', contenu: true, ancienCours: ancien('geo-5e-11') },
  G6: { statut: 'interactive_draft', contenu: true, ancienCours: ancien('geo-5e-12') },
  G7: { statut: 'interactive_draft', contenu: true, ancienCours: ancien('geo-5e-13') },
  G8: { statut: 'interactive_draft', contenu: true, ancienCours: ancien('geo-5e-14') },
  G9: { statut: 'interactive_draft', contenu: true, ancienCours: ancien('geo-5e-15') },
};

export default FICHES;
