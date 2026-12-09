// Cours : chaque cours du catalogue (src/app/courses/courseData.js) est rattaché
// au programme officiel qu'il couvre, avec l'état de cette conformité. Les écarts
// sont détaillés dans docs/PROGRAMMES_SENEGAL.md, section 6.

export const COURSE_STATUSES = {
  aligne: 'Aligné sur le programme officiel',
  'a-verifier': 'À confronter au texte officiel (programme non disponible en ligne)',
  'a-restructurer': 'À restructurer : un parcours par série (S1 et S2)',
  'hors-programme': 'Hors programme officiel',
};

const course = (programmes, status) => ({ programmes, status });

export const COURSE_PROGRAMMES = {
  'math-6e': course(['maths-6e'], 'aligne'),
  'svt-6e': course(['svt-6e'], 'aligne'),
  'math-5e': course(['maths-5e'], 'aligne'),
  'svt-5e': course(['svt-5e'], 'aligne'),
  'math-4e': course(['maths-4e'], 'aligne'),
  'pc-4e': course(['pc-4e'], 'aligne'),
  'svt-4e': course(['svt-4e'], 'aligne'),
  'math-3e': course(['maths-3e'], 'aligne'),
  'pc-3e': course(['pc-3e'], 'aligne'),
  'svt-3e': course(['svt-3e'], 'aligne'),
  'math-2s': course(['maths-2nde-s'], 'a-verifier'),
  'entrainement-2s': course(['pc-2nde-s'], 'a-verifier'),
  'phys-2s': course(['pc-2nde-s'], 'a-verifier'),
  'chimie-2s': course(['pc-2nde-s'], 'a-verifier'),
  'svt-2s': course(['svt-2nde-s'], 'a-verifier'),
  'math-1s': course(['maths-1ere-s'], 'a-verifier'),
  'entrainement-1s': course(['pc-1ere-s'], 'a-verifier'),
  'phys-1s': course(['pc-1ere-s'], 'a-verifier'),
  'chimie-1s': course(['pc-1ere-s'], 'a-verifier'),
  'svt-1s': course(['svt-1ere-s'], 'a-verifier'),
  'math-ts': course(['maths-tle-s1', 'maths-tle-s2'], 'a-restructurer'),
  'phys-ts': course(['pc-tle-s'], 'aligne'),
  'chimie-ts': course(['pc-tle-s'], 'aligne'),
  'svt-ts': course(['svt-tle-s1', 'svt-tle-s2'], 'a-restructurer'),
  'prog-lycee': course([], 'hors-programme'),
};

/** Programmes couverts par un cours. */
export const programmesOfCourse = (courseId) => COURSE_PROGRAMMES[courseId]?.programmes || [];

/** Cours qui couvrent un programme. */
export const coursesOfProgramme = (programmeId) =>
  Object.keys(COURSE_PROGRAMMES).filter((id) => COURSE_PROGRAMMES[id].programmes.includes(programmeId));

export * from './chapitres.js';
