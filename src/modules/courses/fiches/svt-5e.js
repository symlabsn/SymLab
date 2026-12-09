// Fiches des leçons de SVT 5e (programme « svt-5e » du référentiel).
// `ancienCours` : leçon du cours existant (src/app/courses/data/svt5e.js), jamais relue
// formellement. Aucune leçon n'a de relecture : voir docs/curriculum/validation-log.md.
// Lot 4 (9 décembre 2026) : les douze leçons ont une page V2 (src/contenus/svt-5e), avec
// matériel virtuel ou activité interactive et fiche d'activité ; brouillons non relus.
const ancien = (chapitre) => ({ cours: 'svt-5e', chapitre });

const FICHES = Object.fromEntries(
  Array.from({ length: 12 }, (_, i) => [
    `L${i + 1}`,
    { statut: 'interactive_draft', contenu: true, ancienCours: ancien(`svt-5e-${String(i + 1).padStart(2, '0')}`) },
  ]),
);

export default FICHES;
