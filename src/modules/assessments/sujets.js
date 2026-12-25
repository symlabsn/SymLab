// Composition des sujets d'entraînement : quels exercices, dans quel ordre.
// Règles et contrôles : epreuves.js (mockExamProblems) et docs/EXERCICES.md.

const publie = (date) => ({ version: '1.0', status: 'publiee', changelog: [{ version: '1.0', date, note: 'Première version publiée.' }] });
const NOMS = { maths: 'mathématiques', pc: 'sciences physiques', svt: 'SVT' };

const sujetBfem = (subject, n, exercises, date = '2026-12-25') => ({
  id: `bfem-${subject}-blanc-${n}`, ...publie(date), exam: 'bfem', subject, series: null,
  title: `BFEM ${NOMS[subject]} — sujet blanc n° ${n}`, exercises: exercises.map((e) => `bfem-${subject}-${e}`),
});

const sujetBac = (subject, series, n, exercises, date = '2026-12-25') => ({
  id: `bac-${subject === 'pc' ? '' : `${series[0].toLowerCase()}-`}${subject}-blanc-${n}`, ...publie(date), exam: 'bac', subject, series,
  title: `BAC ${series.join('-')} ${NOMS[subject]} — sujet blanc n° ${n}`, exercises: exercises.map((e) => `bac-${subject}-${e}`),
});

const PREMIERS = '2026-12-08';

export const SUJETS_BFEM = [
  sujetBfem('maths', 1, ['racines-factorisation', 'systeme-tabaski', 'statistiques-notes', 'triangle-rectangle'], PREMIERS),
  sujetBfem('maths', 2, ['qcm-1', 'statistiques-peche', 'cone-case']),
  sujetBfem('maths', 3, ['qcm-2', 'calcul-litteral', 'repere-carre']),
  sujetBfem('maths', 4, ['qcm-3', 'tarifs-oignons', 'cercle-tangente']),
  sujetBfem('maths', 5, ['qcm-4', 'cooperative-inequations', 'pyramide-tente']),
  sujetBfem('pc', 1, ['solution-bissap', 'hydrocarbures-butane', 'lentille-convergente', 'energie-electrique'], PREMIERS),
  sujetBfem('pc', 2, ['qcm-1', 'dosage-acide-soude', 'pompe-puits']),
  sujetBfem('pc', 3, ['qcm-2', 'metaux-gouttiere', 'caracteristique-ohm']),
  sujetBfem('pc', 4, ['qcm-3', 'biogaz-methane', 'charrette-forces']),
  sujetBfem('pc', 5, ['qcm-4', 'sels-rehydratation', 'loupe-couleurs']),
  sujetBfem('svt', 1, ['connaissances-1', 'levures-temperature', 'coupe-geologique']),
  sujetBfem('svt', 2, ['connaissances-2', 'reflexe-experiences', 'expansion-oceanique']),
  sujetBfem('svt', 3, ['connaissances-3', 'rein-analyses', 'vih-lymphocytes']),
  sujetBfem('svt', 4, ['connaissances-4', 'effort-muscle', 'vaccin-tetanos']),
];

export const SUJETS_BAC = [
  sujetBac('maths', ['S1'], 1, ['arithmetique-diophantienne', 'similitude', 'fonction-ln'], PREMIERS),
  sujetBac('maths', ['S1'], 2, ['pgcd-nombres-premiers', 'equation-differentielle', 'exp-suite'], PREMIERS),
  sujetBac('maths', ['S1'], 3, ['produit-mixte', 'lampes-solaires', 'fonction-morceaux']),
  sujetBac('maths', ['S1'], 4, ['codage-affine', 'courbe-parametree', 'exponentielle-point-fixe']),
  sujetBac('maths', ['S1'], 5, ['systeme-numeration', 'ellipse-jardinier', 'logarithme-quotient']),
  sujetBac('maths', ['S2'], 1, ['complexes-rotation', 'probabilites-urnes', 'fonction-ln'], PREMIERS),
  sujetBac('maths', ['S2'], 2, ['lieux-geometriques', 'loi-binomiale', 'exp-suite'], PREMIERS),
  sujetBac('maths', ['S2'], 3, ['equation-cubique', 'loterie-foyer', 'logarithme-quotient']),
  sujetBac('maths', ['S2'], 4, ['mil-engrais', 'test-paludisme', 'exponentielle-point-fixe']),
  sujetBac('maths', ['S2'], 5, ['spirale-points', 'refroidissement-the', 'concentration-medicament']),
  sujetBac('pc', ['S1', 'S2'], 1, ['esterification', 'dosage-acide-methanoique', 'satellite-geostationnaire', 'circuit-lc-rlc', 'fission-uranium'], PREMIERS),
  sujetBac('pc', ['S1', 'S2'], 2, ['acides-amines', 'cinetique-pression', 'projectile', 'dipole-rc', 'pendule-simple'], PREMIERS),
  sujetBac('pc', ['S1', 'S2'], 3, ['alcool-inconnu', 'dosage-detartrant', 'plan-incline-caisse', 'resonance-rlc', 'cellule-photoelectrique']),
  sujetBac('pc', ['S1', 'S2'], 4, ['savon-arachide', 'acide-lactique', 'cyclotron-protons', 'bobine-rl', 'fentes-young']),
  sujetBac('pc', ['S1', 'S2'], 5, ['amine-composition', 'vinaigre-tampon', 'barreau-laplace', 'atome-hydrogene', 'iode-131']),
  sujetBac('svt', ['S1'], 1, ['connaissances-pression', 'reponse-cellulaire', 'genes-lies-mais']),
  sujetBac('svt', ['S1'], 2, ['connaissances-fecondation', 'energie-muscle', 'drepanocytose-famille']),
  sujetBac('svt', ['S1'], 3, ['connaissances-cycle', 'pancreas-glycemie', 'synapses-integration']),
  sujetBac('svt', ['S2'], 1, ['connaissances-coeur', 'genes-lies-mais', 'vih-cooperation']),
  sujetBac('svt', ['S2'], 2, ['connaissances-contraction', 'drepanocytose-famille', 'diabetes-insuline']),
  sujetBac('svt', ['S2'], 3, ['connaissances-spermaphytes', 'synapses-integration', 'hemorragie-pression']),
  sujetBac('svt', ['S2'], 4, ['connaissances-gametogenese', 'nerf-cortex', 'grossesse-hormones']),
];
