// Outils d'écriture de la banque d'exercices. Guide : docs/EXERCICES.md.

/** Texte Markdown avec formules entre $…$ : les barres obliques du LaTeX restent intactes. */
export const md = String.raw;

const version = (date, note) => ({ version: '1.0', status: 'publiee', changelog: [{ version: '1.0', date, note }] });

/** Exercices de la première banque (8 décembre 2026). */
export const reprise = (note) => version('2026-12-08', note);
export const nouveau = () => reprise('Première version publiée.');
/** Exercices ajoutés le 25 décembre 2026 pour les nouveaux sujets d'entraînement. */
const AJOUT = version('2026-12-25', 'Première version publiée.');

export const S1S2 = ['S1', 'S2'];
/** Chapitre commun aux deux programmes de mathématiques de Terminale. */
export const MATHS_BOTH = (code) => [`maths-tle-s1:${code}`, `maths-tle-s2:${code}`];

const exercice = (exam, level, subject) => (id, title, refs, { niveau = 3, duree, ...reste }) => ({
  id: `${exam}-${subject}-${id}`,
  ...AJOUT,
  title, subject, level, exam, difficulty: niveau, duration: duree,
  refs: refs.flatMap((r) => (r.includes(':') ? r : `${subject}-3e:${r}`)),
  ...reste,
});

/** Exercice du BFEM : `refs` donne les codes des chapitres de 3e (« A1 », « P3 », « L7 »). */
export const bfem = (subject) => exercice('bfem', '3e', subject);

/** Exercice du BAC. `refs` : codes de chapitres, traduits en références selon la série. */
export const bac = (subject, series) => {
  const programmes = subject === 'pc' ? ['pc-tle-s'] : series.map((s) => `${subject}-tle-${s.toLowerCase()}`);
  return (id, title, refs, options) => ({
    ...exercice('bac', 'Tle', subject)(id, title, refs.flatMap((r) => (r.includes(':') ? r : programmes.map((p) => `${p}:${r}`))), options),
    series,
  });
};

/** Question ouverte : l'élève la corrige lui-même avec le corrigé. */
export const ouverte = (id, points, text, solution, plus = {}) => ({ id, points, text, solution, ...plus });

/** Question dont la réponse est un nombre. `reponse` : valeur, ou [valeur, unité, tolérance, libellé]. */
export const nombre = (id, points, text, reponse, solution, plus = {}) => {
  const [value, unit, tolerance, label] = [reponse].flat();
  return {
    id, points, text, solution, ...plus,
    answer: { value, ...(unit ? { unit } : {}), ...(tolerance ? { tolerance } : {}), ...(label ? { label } : {}) },
  };
};

/** Question à choix : une seule option est juste (`correct` : son rang à partir de 0). */
export const choix = (id, points, text, options, correct, solution, plus = {}) => ({ id, points, text, solution, ...plus, choix: { options, correct } });
