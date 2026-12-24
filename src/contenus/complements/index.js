// Compléments « cours et exercices détaillés » (demande de Momar du 10 décembre 2026).
// Chaque fichier ajoute, par référence de chapitre, des sections de cours, des exemples,
// des exercices, des questions et des questions de quiz au contenu existant.
import maths6eA from './maths-6e-a.js';
import maths6eB from './maths-6e-b.js';
import maths6eG from './maths-6e-g.js';
import maths5eA from './maths-5e-a.js';
import maths5eG from './maths-5e-g.js';
import maths4eA from './maths-4e-a.js';
import maths4eG from './maths-4e-g.js';
import pc4eP from './pc-4e-p.js';
import pc4eC from './pc-4e-c.js';
import svt6e from './svt-6e.js';
import svt5eA from './svt-5e-a.js';
import svt5eB from './svt-5e-b.js';
import svt4e from './svt-4e.js';

export const COMPLEMENTS = {
  ...maths6eA,
  ...maths6eB,
  ...maths6eG,
  ...svt6e,
  ...maths5eA,
  ...maths5eG,
  ...svt5eA,
  ...svt5eB,
  ...maths4eA,
  ...maths4eG,
  ...pc4eP,
  ...pc4eC,
  ...svt4e,
};

const CHAMPS = ['cours', 'exemples', 'exercices', 'questions', 'quiz'];

/** Ajoute le complément au contenu ; les exercices restent rangés par niveau (tri stable). */
export function completer(contenu, complement) {
  if (!complement) return contenu;
  const resultat = { ...contenu };
  for (const champ of CHAMPS) {
    if (complement[champ]?.length) resultat[champ] = [...(contenu[champ] || []), ...complement[champ]];
  }
  if (complement.exercices?.length) {
    resultat.exercices = resultat.exercices
      .map((e, i) => ({ e, i }))
      .sort((a, b) => (a.e.niveau - b.e.niveau) || (a.i - b.i))
      .map(({ e }) => e);
  }
  return resultat;
}
