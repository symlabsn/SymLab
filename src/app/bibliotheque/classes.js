// Structure de la Bibliothèque (plan du site, décembre 2026) :
// Collège 6e • 5e • 4e • 3e ; Lycée 2nde S • 1re S1 • 1re S2 • Tle S1 • Tle S2 ;
// pour chaque classe : Maths, Physique-Chimie, SVT.
import { Atom, Calculator, Leaf } from 'lucide-react';

export const MATIERES_BIBLIO = {
  ma: { nom: 'Mathématiques', contenu: 'Cours • exercices • visualisations', Icon: Calculator, teinte: 'ma' },
  pc: { nom: 'Physique-Chimie', contenu: 'Cours • expériences • TP', Icon: Atom, teinte: 'pc' },
  svt: { nom: 'SVT', contenu: 'Cours • modèles • TP', Icon: Leaf, teinte: 'svt' },
};

export const ORDRE_MATIERES = ['ma', 'pc', 'svt'];

// TP guidés du collège (dans le chapitre de cours correspondant).
export const TP_COLLEGE = [
  { id: 'germination', classe: '6e', matiere: 'svt', titre: 'Les conditions de la germination' },
  { id: 'fractions', classe: '5e', matiere: 'ma', titre: 'Des fractions égales' },
  { id: 'densite', classe: '4e', matiere: 'pc', titre: 'L’objet mystère (masse volumique)' },
  { id: 'pythagore', classe: '4e', matiere: 'ma', titre: 'Le problème de l’échelle (Pythagore)' },
  { id: 'lentille', classe: '3e', matiere: 'pc', titre: 'Les images d’une lentille convergente' },
  { id: 'ph', classe: '3e', matiere: 'pc', titre: 'Solutions acides, neutres ou basiques (pH)' },
];

export const CLASSES = {
  college: [
    { id: '6e', label: '6e', matieres: ['ma', 'svt'] },
    { id: '5e', label: '5e', matieres: ['ma', 'svt'] },
    { id: '4e', label: '4e', matieres: ['ma', 'pc', 'svt'] },
    { id: '3e', label: '3e', examen: 'BFEM', matieres: ['ma', 'pc', 'svt'] },
  ],
  // Les cours en ligne de 1re et de Terminale ne distinguent pas encore S1 et S2 :
  // les deux séries ouvrent les mêmes cours (1re S, Terminale S).
  lycee: [
    {
      id: '2nde-s',
      label: '2nde S',
      cours: { ma: ['math-2s'], pc: ['phys-2s', 'chimie-2s', 'entrainement-2s'], svt: ['svt-2s'] },
    },
    {
      id: '1re-s1',
      label: '1re S1',
      serie: true,
      cours: { ma: ['math-1s'], pc: ['phys-1s', 'chimie-1s', 'entrainement-1s'], svt: ['svt-1s'] },
    },
    {
      id: '1re-s2',
      label: '1re S2',
      serie: true,
      cours: { ma: ['math-1s'], pc: ['phys-1s', 'chimie-1s', 'entrainement-1s'], svt: ['svt-1s'] },
    },
    {
      id: 'tle-s1',
      label: 'Tle S1',
      examen: 'BAC',
      serie: true,
      cours: { ma: ['math-ts'], pc: ['phys-ts', 'chimie-ts'], svt: ['svt-ts'] },
    },
    {
      id: 'tle-s2',
      label: 'Tle S2',
      examen: 'BAC',
      serie: true,
      cours: { ma: ['math-ts'], pc: ['phys-ts', 'chimie-ts'], svt: ['svt-ts'] },
    },
  ],
};

export function trouverClasse(cycle, id) {
  const liste = CLASSES[cycle] || CLASSES.college;
  return liste.find((c) => c.id === id) || liste[0];
}
