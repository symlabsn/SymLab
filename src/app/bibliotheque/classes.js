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

// TP guidés du collège. Chacun appartient à un chapitre de cours (demande du 10 décembre 2026) :
// la page du chapitre le propose dans sa partie TP, et le TP rappelle son chapitre.
// `page` est l'adresse de la page du chapitre (null tant que son contenu n'est pas rédigé) ;
// tests/unit/tp-college.test.js vérifie que référence, titre et adresse correspondent au programme.
const chapitre = (ref, code, titre, page = null) => ({ ref, code, titre, page });

export const TP_COLLEGE = [
  {
    id: 'germination', classe: '6e', matiere: 'svt', titre: 'Les conditions de la germination',
    experience: 'germination-6e',
    chapitre: chapitre('svt-6e:L8', 'L8', 'Comment obtenir une nouvelle plante ?', '/bibliotheque/6e/svt/l8-comment-obtenir-une-nouvelle-plante'),
  },
  {
    id: 'fractions', classe: '5e', matiere: 'ma', titre: 'Des fractions égales',
    experience: 'fractions-5e',
    chapitre: chapitre('maths-5e:A3', 'A3', 'Fractions', '/bibliotheque/5e/mathematiques/a3-fractions'),
  },
  {
    id: 'densite', classe: '4e', matiere: 'pc', titre: 'L’objet mystère (masse volumique)',
    experience: 'masse-volumique-4e',
    chapitre: chapitre('pc-4e:P3', 'P3', 'Masse, masse volumique et densité', '/bibliotheque/4e/physique-chimie/p3-masse-masse-volumique-et-densite'),
  },
  {
    id: 'pythagore', classe: '4e', matiere: 'ma', titre: 'Le problème de l’échelle (Pythagore)',
    experience: 'triangle-rectangle-4e',
    chapitre: chapitre('maths-4e:G4', 'G4', 'Triangle rectangle', '/bibliotheque/4e/mathematiques/g4-triangle-rectangle'),
  },
  {
    id: 'lentille', classe: '3e', matiere: 'pc', titre: 'Les images d’une lentille convergente',
    experience: 'banc-lentilles-3e',
    chapitre: chapitre('pc-3e:P1', 'P1', 'Lentilles minces', '/bibliotheque/3e/physique-chimie/p1-lentilles-minces'),
  },
  {
    id: 'ph', classe: '3e', matiere: 'pc', titre: 'Solutions acides, neutres ou basiques (pH)',
    experience: 'acides-bases-3e',
    chapitre: chapitre('pc-3e:C2', 'C2', 'Acides et bases', '/bibliotheque/3e/physique-chimie/c2-acides-et-bases'),
  },
];

/** TP guidés d'un chapitre (« svt-6e:L8 »). */
export const tpDuChapitre = (ref) => TP_COLLEGE.filter((t) => t.chapitre.ref === ref);

/** Adresse d'un TP guidé : l'atelier du nouveau laboratoire s'il existe, sinon le module du collège. */
export const lienTP = (t) =>
  t.experience
    ? `/laboratoire/experiences/${t.experience}`
    : `/bibliotheque?cycle=college&classe=${t.classe}&matiere=${t.matiere}&tp=${t.id}`;

/**
 * Classes du collège dont tous les chapitres ont leur page et leur atelier du nouveau laboratoire :
 * l'ancien module « cours » n'y est plus utilisé (demande du 10 décembre 2026).
 */
export const NIVEAUX_COMPLETS = ['6e', '5e', '4e', '3e'];
/** Matières d'un niveau complet où il manque encore une leçon : l'ancien cours y reste lisible (SVT 3e : la leçon L3). */
export const ANCIEN_COURS_GARDE = { '3e': ['svt'] };
const MATIERE_V2 = { ma: 'mathematiques', pc: 'physique-chimie', svt: 'svt' };
/** Liste des chapitres (nouvelle bibliothèque) d'une classe et d'une matière. */
export const lienChapitres = (classe, matiere) => `/bibliotheque/${classe}/${MATIERE_V2[matiere] || matiere}`;

export const CLASSES = {
  college: [
    { id: '6e', label: '6e', matieres: ['ma', 'svt'] },
    { id: '5e', label: '5e', matieres: ['ma', 'svt'] },
    { id: '4e', label: '4e', matieres: ['ma', 'pc', 'svt'] },
    { id: '3e', label: '3e', examen: 'BFEM', matieres: ['ma', 'pc', 'svt'] },
  ],
  // 1re : les deux séries ouvrent les mêmes chapitres ; en SVT, la S1 n'en suit que 12 (voir seriesNote
  // dans le référentiel). Terminale : les cours ne distinguent pas encore S1 et S2.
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

/** Nouvelle page qui remplace l'ancien module (cours ou TP guidé) dans un niveau complet, sinon null. */
export function nouvellePage({ cycle, classe, matiere, vue, tp }) {
  const c = trouverClasse(cycle, classe);
  if (cycle !== 'college' || !NIVEAUX_COMPLETS.includes(c.id) || !(vue === 'cours' || tp)) return null;
  if (!tp && ANCIEN_COURS_GARDE[c.id]?.includes(matiere)) return null;
  if (!tp) return lienChapitres(c.id, c.matieres.includes(matiere) ? matiere : c.matieres[0]);
  const t = TP_COLLEGE.find((x) => x.id === tp);
  return t?.experience ? lienTP(t) : null;
}
