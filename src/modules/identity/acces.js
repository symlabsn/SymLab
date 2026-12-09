// Espaces de SymLab et règles d'accès par rôle.
//
// Aujourd'hui, il n'y a ni compte ni serveur : chaque espace montre sa présentation
// publique, et l'élève garde ses travaux sur son appareil. Ces règles sont celles que
// le serveur appliquera quand les comptes existeront : une règle d'accès vérifiée
// seulement dans le navigateur ne protège rien (voir docs/product/role-matrices.md).
// Rôles connus (mêmes clés que ROLES dans index.js ; un test vérifie qu'ils concordent).
export const ROLES_CONNUS = ['eleve', 'parent', 'enseignant', 'direction', 'editeur', 'relecteur', 'admin'];

/** Les espaces, dans l'ordre du plan du site, et les rôles qui y travaillent. */
export const ESPACES = [
  { id: 'eleve', label: 'Espace élève', href: '/espace', roles: ['eleve'] },
  { id: 'enseignant', label: 'Espace enseignant', href: '/enseignant', roles: ['enseignant', 'direction'] },
  { id: 'etablissement', label: 'Espace établissement', href: '/etablissements', roles: ['direction'] },
  { id: 'parent', label: 'Espace parent ou tuteur', href: '/parents', roles: ['parent'] },
  { id: 'admin', label: 'Back-office SymLab', href: '/admin', roles: ['admin', 'editeur', 'relecteur'] },
];

/**
 * Pages réservées une fois les comptes en service : préfixe de l'adresse → rôles
 * autorisés. Tout ce qui n'est pas listé ici est public (cours, labo, maths, aide).
 * La présentation de chaque espace (/enseignant, /parents…) reste publique.
 */
export const PAGES_RESERVEES = [
  { prefixe: '/espace/compte', roles: ['eleve'] },
  { prefixe: '/enseignant/classes', roles: ['enseignant', 'direction'] },
  { prefixe: '/etablissements/gestion', roles: ['direction'] },
  { prefixe: '/parents/enfants', roles: ['parent'] },
  { prefixe: '/admin/contenus', roles: ['editeur', 'relecteur', 'admin'] },
  { prefixe: '/admin/utilisateurs', roles: ['admin'] },
];

const correspond = (chemin, prefixe) => chemin === prefixe || chemin.startsWith(`${prefixe}/`);

/** Règle d'accès d'une adresse, ou null si la page est publique. */
export function regleDe(chemin) {
  const p = String(chemin || '/').split(/[?#]/)[0];
  return PAGES_RESERVEES.find((r) => correspond(p, r.prefixe)) || null;
}

/** Vrai si l'un des rôles peut ouvrir la page (une page publique s'ouvre sans rôle). */
export function peutOuvrir(roles, chemin) {
  const regle = regleDe(chemin);
  if (!regle) return true;
  return [].concat(roles || []).some((r) => regle.roles.includes(r));
}

/** Espaces d'un rôle, pour le menu « Mon espace ». Un rôle inconnu est une erreur de programmation. */
export function espacesDu(role) {
  if (!ROLES_CONNUS.includes(role)) throw new Error(`Rôle inconnu : ${role}`);
  return ESPACES.filter((e) => e.roles.includes(role));
}
