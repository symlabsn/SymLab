// Fiches des leçons de SVT 4e (programme « svt-4e » du référentiel). Les treize leçons ont une
// page V2 (src/contenus/svt-4e) et un atelier 3D (src/lab-engine/experiences).
// `ancienCours` : leçon du cours existant (src/app/courses/data/svt4e.js).
const FICHES = Object.fromEntries(
  Array.from({ length: 13 }, (_, i) => [
    `L${i + 1}`,
    { statut: 'interactive_draft', contenu: true, ancienCours: { cours: 'svt-4e', chapitre: `svt-4e-${String(i + 1).padStart(2, '0')}` } },
  ]),
);

export default FICHES;
