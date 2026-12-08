// Notifications. Les messages essentiels (consentement, paiement, facture) ne se
// désactivent pas ; les autres respectent les préférences. Rien n'est envoyé hors
// de l'application la nuit : le message attend le matin (heure du Sénégal = UTC).

export const CHANNELS = {
  'in-app': 'Dans l’application',
  sms: 'SMS',
  whatsapp: 'WhatsApp',
  email: 'E-mail',
  push: 'Notification du téléphone',
};

export const CATEGORIES = {
  consentement: { label: 'Demande de consentement parental', essential: true, channels: ['sms', 'whatsapp', 'email'] },
  paiement: { label: 'Paiement', essential: true, channels: ['sms', 'email', 'in-app'] },
  facture: { label: 'Facture ou avoir', essential: true, channels: ['email', 'in-app'] },
  devoir: { label: 'Travail donné par un enseignant', essential: false, channels: ['in-app', 'push'] },
  correction: { label: 'Correction d’un contenu déjà utilisé', essential: false, channels: ['in-app'] },
  rappel: { label: 'Rappel de révision', essential: false, channels: ['in-app', 'push', 'whatsapp'] },
};

/** Plage sans envoi hors application : de 21 h à 7 h. */
export const QUIET_HOURS = { from: 21, to: 7 };

/** Canaux à utiliser pour une catégorie, compte tenu des canaux coupés par l'utilisateur. */
export function channelsFor(category, muted = []) {
  const c = CATEGORIES[category];
  if (!c) throw new Error(`Catégorie de notification inconnue : ${category}`);
  return c.essential ? [...c.channels] : c.channels.filter((ch) => !muted.includes(ch));
}

/** Heure d'envoi d'un message hors application : tout de suite, ou 7 h si c'est la nuit. */
export function deliveryTime(date, channel) {
  const d = new Date(date);
  if (channel === 'in-app') return d;
  const h = d.getUTCHours();
  if (h >= QUIET_HOURS.from || h < QUIET_HOURS.to) {
    const next = new Date(Date.UTC(d.getUTCFullYear(), d.getUTCMonth(), d.getUTCDate(), QUIET_HOURS.to));
    if (h >= QUIET_HOURS.from) next.setUTCDate(next.getUTCDate() + 1);
    return next;
  }
  return d;
}
