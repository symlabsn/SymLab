// Fiches des leçons de SVT 6e (programme « svt-6e » du référentiel).
// `ancienCours` : leçon du cours existant (src/app/courses/data/svt6e.js), jamais relue
// formellement. Aucune leçon n'a de relecture : voir docs/curriculum/validation-log.md.
const ancien = (chapitre) => ({ cours: 'svt-6e', chapitre });

const FICHES = {
  L1: { statut: 'content_draft', ancienCours: ancien('bio-t1-l1') },
  L2: { statut: 'content_draft', ancienCours: ancien('bio-t1-l2') },
  L3: { statut: 'content_draft', ancienCours: ancien('bio-t1-l3') },
  L4: { statut: 'content_draft', ancienCours: ancien('bio-t2-l4') },
  L5: { statut: 'content_draft', ancienCours: ancien('bio-t2-l5') },
  L6: { statut: 'content_draft', ancienCours: ancien('bio-t3-l6') },
  L7: { statut: 'content_draft', ancienCours: ancien('bio-t4-l7') },
  L8: { statut: 'content_draft', ancienCours: ancien('bio-t4-l8') },
  L9: { statut: 'content_draft', ancienCours: ancien('bio-t5-l9') },
  L10: { statut: 'content_draft', ancienCours: ancien('bio-t5-l10') },
  // Eau potable et prévention du choléra : simulation autrefois rangée en « 6e physique-chimie ».
  L11: { statut: 'content_draft', ancienCours: ancien('bio-t5-l11'), simulations: ['water-purification'] },
  L12: { statut: 'content_draft', ancienCours: ancien('geo-t6-l12') },
};

export default FICHES;
