// Utilisateurs et profils. Principe de minimisation : un profil d'élève ne contient
// ni nom de famille, ni date de naissance, ni photo. L'élève déclare seulement s'il
// est majeur (sinon, un parent consent pour lui : module « guardians »).

import { LEVELS, SERIES_BY_LEVEL, isCovered } from '../academic/niveaux.js';

export const STUDENT_PROFILE_FIELDS = ['prenom', 'level', 'series', 'isAdult', 'institutionId', 'classroomId'];

/** Problèmes d'un profil d'élève, en clair ; une liste vide signifie qu'il est valide. */
export function profileProblems(profile = {}) {
  const problems = [];
  const prenom = String(profile.prenom || '').trim();
  if (!prenom) problems.push('Le prénom est obligatoire.');
  else if (prenom.length > 40) problems.push('Le prénom est trop long (40 caractères au plus).');
  if (!LEVELS.includes(profile.level)) {
    problems.push(`Classe inconnue : ${profile.level ?? '(aucune)'}.`);
  } else if (!isCovered(profile.level, profile.series || undefined)) {
    const allowed = SERIES_BY_LEVEL[profile.level];
    problems.push(allowed
      ? `En ${profile.level}, SymLab couvre la série ${allowed.join(' ou ')}.`
      : `Pas de série au collège (${profile.level}).`);
  }
  for (const key of Object.keys(profile)) {
    if (!STUDENT_PROFILE_FIELDS.includes(key)) problems.push(`Donnée non prévue dans un profil : ${key}.`);
  }
  return problems;
}
