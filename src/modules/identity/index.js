// Identité et accès : rôles et permissions. La connexion elle-même (numéro de
// téléphone et code à usage unique, ou e-mail pour les adultes) viendra avec les
// services en ligne ; ces règles sont celles qu'elle appliquera.

export * from './acces.js';

export const ROLES = {
  eleve: 'Élève',
  parent: 'Parent ou tuteur légal',
  enseignant: 'Enseignant',
  direction: 'Chef d’établissement',
  editeur: 'Auteur de contenus',
  relecteur: 'Relecteur scientifique ou pédagogique',
  admin: 'Administrateur SymLab',
};

/**
 * Permissions sensibles et rôles qui les détiennent. Le périmètre (cet enfant,
 * cette classe, cet établissement) est vérifié par le module concerné
 * (guardians, classrooms, institutions) : un enseignant ne voit que ses classes.
 */
export const PERMISSIONS = {
  'contenu.modifier': ['editeur', 'admin'],
  'contenu.relire': ['relecteur', 'admin'],
  // Publier exige l'administrateur habilité ; retirer un contenu erroné est ouvert
  // aussi au relecteur qui découvre l'erreur (sécurité d'abord).
  'contenu.publier': ['admin'],
  'contenu.retirer': ['relecteur', 'admin'],
  'classe.gerer': ['enseignant', 'direction'],
  'classe.voir-resultats': ['enseignant', 'direction'],
  'eleve.voir-travaux': ['parent', 'enseignant'],
  'consentement.donner': ['parent', 'eleve'],
  'licence.gerer': ['direction', 'admin'],
  'paiement.rembourser': ['admin'],
  'audit.consulter': ['admin'],
};

/** Vrai si l'un des rôles détient la permission. Une permission inconnue est une erreur de programmation. */
export function can(roles, permission) {
  const allowed = PERMISSIONS[permission];
  if (!allowed) throw new Error(`Permission inconnue : ${permission}`);
  return [].concat(roles || []).some((role) => allowed.includes(role));
}
