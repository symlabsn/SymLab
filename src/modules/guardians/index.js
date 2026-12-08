// Tuteurs et consentement parental. Le mode actuel (cahier sur l'appareil, sans
// compte) n'envoie aucune donnée personnelle : il ne demande pas de consentement.
// Dès qu'un compte en ligne existe, chaque usage de données suppose un consentement
// par finalité, donné par l'élève majeur ou par le parent d'un élève mineur.
// Cadre juridique et points à valider : docs/ARCHITECTURE.md, section 5.

/** Finalités pour lesquelles un consentement distinct est demandé. */
export const CONSENT_PURPOSES = {
  compte: 'Créer un compte en ligne et y sauvegarder les travaux de l’élève',
  'partage-enseignant': 'Montrer les travaux et résultats de l’élève aux enseignants de sa classe',
  communications: 'Envoyer des messages à l’élève et à son parent (rappels, nouveautés)',
};

export const CONSENT_STATES = ['aucun', 'demande', 'accorde', 'refuse', 'expire', 'retire'];

const TRANSITIONS = {
  aucun: { demander: 'demande' },
  demande: { accorder: 'accorde', refuser: 'refuse', expirer: 'expire' },
  accorde: { retirer: 'retire' },
  refuse: { demander: 'demande' },
  expire: { demander: 'demande' },
  retire: { demander: 'demande' },
};

/** Délai de réponse à une demande de consentement, en jours. */
export const CONSENT_REQUEST_DAYS = 30;

/** État suivant d'un consentement ; une transition impossible est refusée. */
export function nextConsentState(state, action) {
  const next = TRANSITIONS[state]?.[action];
  if (!next) throw new Error(`Transition impossible : « ${action} » depuis « ${state} »`);
  return next;
}

/** Qui consent : l'élève majeur lui-même, sinon son parent ou tuteur légal. */
export const consentGiver = (profile) => (profile?.isAdult ? 'eleve' : 'parent');

/** Vrai si la finalité est autorisée : seul un consentement accordé compte. */
export function isAllowed(consents, purpose) {
  if (!CONSENT_PURPOSES[purpose]) throw new Error(`Finalité inconnue : ${purpose}`);
  return consents?.[purpose] === 'accorde';
}
