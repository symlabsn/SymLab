// Sécurité et audit. Le journal d'audit est en ajout seul : une entrée ne se
// modifie ni ne s'efface. Il ne contient aucun secret ni aucune coordonnée.

export const AUDITED_ACTIONS = {
  'role.attribue': 'Attribution d’un rôle',
  'role.retire': 'Retrait d’un rôle',
  'consentement.modifie': 'Consentement accordé, refusé ou retiré',
  'note.modifiee': 'Note d’un élève modifiée',
  'contenu.publie': 'Contenu publié',
  'contenu.retire': 'Contenu retiré',
  'paiement.rembourse': 'Remboursement',
  'donnees.exportees': 'Export des données d’un utilisateur',
  'donnees.effacees': 'Effacement des données d’un utilisateur',
  'connexion.refusee': 'Connexion refusée',
};

/** Données interdites dans le journal (secrets et coordonnées). */
export const FORBIDDEN_DETAILS = ['password', 'motDePasse', 'otp', 'code', 'token', 'phone', 'telephone', 'email'];

/** Entrée du journal d'audit, vérifiée puis figée. */
export function auditEntry({ actor, action, target, at = new Date().toISOString(), details = {} }) {
  if (!actor || !target) throw new Error('Une entrée d’audit nomme l’auteur et la cible de l’action.');
  if (!AUDITED_ACTIONS[action]) throw new Error(`Action non auditée : ${action}`);
  const forbidden = Object.keys(details).filter((k) => FORBIDDEN_DETAILS.includes(k));
  if (forbidden.length) throw new Error(`Donnée interdite dans le journal : ${forbidden.join(', ')}`);
  return Object.freeze({ actor, action, target, at, details: Object.freeze({ ...details }) });
}

/** Numéro masqué pour l'affichage : « +221 77 *** ** 67 ». */
export function maskPhone(phone) {
  const digits = String(phone || '').replace(/\D/g, '');
  const national = digits.startsWith('221') && digits.length === 12 ? digits.slice(3) : digits;
  if (national.length === 9) return `+221 ${national.slice(0, 2)} *** ** ${national.slice(7)}`;
  return national.length > 2 ? `${'*'.repeat(national.length - 2)}${national.slice(-2)}` : '**';
}
