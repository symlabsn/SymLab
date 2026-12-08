// Licences d'établissement : { id, institutionId, schoolYear: '2026-2027', seats, assigned: [ids] }.
// Une licence vaut pour une année scolaire ; les places se libèrent et se réattribuent.

import { schoolYearOf } from '../academic/niveaux.js';

/** Vrai si la licence couvre l'année scolaire en cours. */
export const isLicenseValid = (license, now = Date.now()) => license.schoolYear === schoolYearOf(now);

export const seatsLeft = (license) => license.seats - license.assigned.length;

/** Attribue une place à un élève ; attribuer deux fois la même place ne change rien. */
export function assignSeat(license, studentId, now = Date.now()) {
  if (!isLicenseValid(license, now)) return { license, ok: false, reason: 'licence-expiree' };
  if (license.assigned.includes(studentId)) return { license, ok: true, reason: 'deja-attribuee' };
  if (seatsLeft(license) <= 0) return { license, ok: false, reason: 'plus-de-place' };
  return { license: { ...license, assigned: [...license.assigned, studentId] }, ok: true, reason: null };
}

/** Libère la place d'un élève (départ de l'établissement, erreur d'attribution). */
export function releaseSeat(license, studentId) {
  if (!license.assigned.includes(studentId)) return { license, ok: false, reason: 'pas-attribuee' };
  return { license: { ...license, assigned: license.assigned.filter((id) => id !== studentId) }, ok: true, reason: null };
}
