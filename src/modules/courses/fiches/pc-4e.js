// Fiches des chapitres de physique-chimie 4e (programme « pc-4e » du référentiel).
// `ancienCours` : chapitre du cours existant (src/app/courses/data/pc4e.js), jamais relu
// formellement. Lot 5 (9 décembre 2026) : les douze chapitres ont une page V2
// (src/contenus/pc-4e) avec paillasse virtuelle (src/components/pc) et fiche de TP ;
// brouillons non relus. Les simulations du catalogue rattachées ici n'ont pas été relues
// non plus : rattachements proposés par SymLab, à confirmer par un enseignant
// (docs/curriculum/validation-log.md).
const ancien = (chapitre) => ({ cours: 'pc-4e', chapitre });
const brouillon = (chapitre, simulations) => ({ statut: 'interactive_draft', contenu: true, ancienCours: ancien(chapitre), simulations });

const FICHES = {
  P1: brouillon('phys-4e-01', ['scientific-method-sim', 'states-of-matter']),
  P2: brouillon('phys-4e-02', ['measurement-tools-sim', 'volume-mass']),
  P3: brouillon('phys-4e-03', ['density-explorer']),
  P4: brouillon('phys-4e-04', ['weight-mass-sim']),
  P5: brouillon('phys-4e-05', ['intro-electricity-sim', 'simple-circuits', 'circuit-series-parallel']),
  P6: brouillon('phys-4e-06', ['light-sources-sim']),
  P7: brouillon('phys-4e-07', ['light-propagation-pc4', 'light-propagation']),
  P8: brouillon('phys-4e-08', ['refraction-simulator']),
  C1: brouillon('chim-4e-09', ['mixture-separation-sim', 'mixture-separation']),
  C2: brouillon('chim-4e-10', ['atom-builder-sim', 'atom-molecule-intro', 'states-of-matter']),
  C3: brouillon('chim-4e-11', ['mole-concept-sim']),
  C4: brouillon('chim-4e-12', ['mass-conservation', 'chemical-reactions', 'combustion-reaction']),
};

export default FICHES;
