// Format des examens nationaux préparés dans SymLab : BFEM (3e) et BAC (Terminales S1 et S2).
// Chaque épreuve renvoie au programme qu'elle évalue (référentiel du module « academic »).
// Les autres séries (S1A, S2A, S3, S4, S5, L) ne sont pas couvertes par SymLab, même
// quand elles composent le même sujet. Sources et limites : docs/PROGRAMMES_SENEGAL.md.

const OFFICE = 'https://officedubac.sn/wp-content/uploads/2026';

export const BFEM = {
  id: 'bfem',
  label: 'Brevet de fin d’études moyennes (BFEM)',
  level: '3e',
  organiser: 'Direction des Examens et Concours (DEXCO), avec les inspections d’académie',
  texts: [
    'Décret n° 2018-1102 du 11 juin 2018 portant création et organisation du BFEM',
    'Arrêté n° 018359 du 5 mai 2021 (format rénové, appliqué depuis la session 2021)',
  ],
  admission: {
    firstGroup: 10,
    specialDeliberation: 9.5,
    secondGroupFrom: 8,
    secondGroup: 'Trois épreuves écrites : texte suivi de questions, mathématiques, une épreuve au choix selon la section.',
  },
  papers: [
    {
      subject: 'maths',
      programme: 'maths-3e',
      coefficient: 3,
      duration: '2 h',
      note: 'Le découpage varie : 4 exercices de 5 points en 2018 ; 6, 6 et 8 points en 2015 et en 2025, où le premier exercice était un QCM de 8 questions.',
      source: 'https://irempt.ucad.sn/fr/bfem-1er-et-2-ieme-groupe-maths',
      publisher: 'IREMPT (UCAD)',
    },
    {
      subject: 'pc',
      programme: 'pc-3e',
      coefficient: 2,
      duration: '1 h 30',
      note: 'Depuis 2024, un contrôle de connaissances, un problème de chimie et un problème de physique. Durée et découpage lus dans des sources non officielles, à confirmer ; le partage des points (8, 6 et 6) est celui de SymLab.',
    },
    {
      subject: 'svt',
      programme: 'svt-3e',
      coefficient: 2,
      duration: '1 h 30',
      sections: [['Maîtrise des connaissances', 5], ['Compétences méthodologiques (2 exercices)', 14], ['Expression et présentation', 1]],
      note: 'Durée et barème des sujets de 2015 à 2017.',
      source: 'https://apprendre.auf.org/wp-content/uploads/2021/08/Epreuve-1-Session-de-juillet-2017.pdf',
      publisher: 'AUF, projet APPRENDRE (sujet de 2017)',
    },
  ],
};

export const BAC = {
  id: 'bac',
  label: 'Baccalauréat de l’enseignement général, séries S1 et S2',
  level: 'Tle',
  series: ['S1', 'S2'],
  organiser: 'Office du Baccalauréat (Université Cheikh Anta Diop de Dakar)',
  session: '2026, premier groupe',
  papers: [
    {
      subject: 'maths',
      programme: 'maths-tle-s1',
      coefficients: { S1: 8 },
      duration: '4 h',
      sections: [['Exercice 1', 5], ['Exercice 2', 5], ['Problème', 10]],
      source: `${OFFICE}/07/MATHS-S1-1ER-GR-26.pdf`,
    },
    {
      subject: 'maths',
      programme: 'maths-tle-s2',
      coefficients: { S2: 5 },
      duration: '4 h',
      sections: [['Exercice 1', 6], ['Exercice 2', 4], ['Problème', 10]],
      source: `${OFFICE}/07/Maths-S2.pdf`,
    },
    {
      subject: 'pc',
      programme: 'pc-tle-s',
      coefficients: { S1: 8 },
      duration: '4 h',
      sections: [
        ['Exercice 1 : les acides α-aminés', 3, ['pc-tle-s:C9']],
        ['Exercice 2 : dosage de l’acide méthanoïque', 3, ['pc-tle-s:C8']],
        ['Exercice 3 : les oscillations mécaniques', 4.75, ['pc-tle-s:P11']],
        ['Exercice 4 : régimes transitoires et circuit (R, L, C)', 4.75, ['pc-tle-s:P10']],
        ['Exercice 5 : les niveaux d’énergie', 4.5, ['pc-tle-s:P14']],
      ],
      source: `${OFFICE}/06/SCIENCES-PHYSIQUES-S1_26-1ER-GR-.pdf`,
    },
    {
      subject: 'pc',
      programme: 'pc-tle-s',
      coefficients: { S2: 6 },
      duration: '4 h',
      sections: [
        ['Exercice 1 : chimie organique', 4, ['pc-tle-s:C1', 'pc-tle-s:C2', 'pc-tle-s:C3']],
        ['Exercice 2 : dosage de l’aspirine', 4, ['pc-tle-s:C8']],
        ['Exercice 3 : gravitation universelle', 4, ['pc-tle-s:P4']],
        ['Exercice 4 : circuit (R, L, C)', 4, ['pc-tle-s:P10']],
        ['Exercice 5 : niveaux d’énergie et interférences lumineuses', 4, ['pc-tle-s:P14', 'pc-tle-s:P12']],
      ],
      source: `${OFFICE}/06/SCIENCES-PHYSIQUES-S2-1ER-GR-26.pdf`,
    },
    {
      subject: 'svt',
      programme: 'svt-tle-s1',
      coefficients: { S1: 2 },
      duration: '2 h',
      sections: [['Maîtrise des connaissances', 4], ['Compétences méthodologiques (2 exercices)', 14], ['Communication : plan, expression, présentation', 2]],
      source: `${OFFICE}/07/svt-s1-1er-gr-26.pdf`,
    },
    {
      subject: 'svt',
      programme: 'svt-tle-s2',
      coefficients: { S2: 6 },
      duration: '4 h',
      sections: [['Maîtrise des connaissances', 5], ['Compétences méthodologiques (2 exercices)', 13], ['Communication : plan, expression, présentation', 2]],
      source: `${OFFICE}/07/SVT-S2-1ER-GR-26.pdf`,
    },
  ],
};

export const EXAMS = { bfem: BFEM, bac: BAC };

/** Épreuves du BAC d'une série couverte (« S1 » ou « S2 ») : matière, durée, coefficient et barème. */
export function bacPapersFor(series) {
  if (!BAC.series.includes(series)) return [];
  return BAC.papers
    .filter((p) => p.coefficients[series] != null)
    .map((p) => ({ ...p, coefficient: p.coefficients[series] }));
}

/** Total des points d'une épreuve dont le barème est fixé partie par partie. */
export function pointsOf(paper) {
  return (paper.sections || []).reduce((s, [, pts]) => s + pts, 0);
}
