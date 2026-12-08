// File des changements faits hors connexion, envoyés au serveur dès que le réseau
// revient. Chaque changement porte un identifiant créé sur l'appareil : si l'envoi
// est répété (réseau coupé avant la réponse), le serveur reconnaît l'identifiant et
// n'applique le changement qu'une fois.

/** Ajoute un changement { id, collection, op, data } ; un identifiant déjà en file est ignoré. */
export function enqueue(outbox, change) {
  if (!change?.id || !change.collection) throw new Error('Un changement doit avoir un identifiant et une collection.');
  if (outbox.some((c) => c.id === change.id)) return outbox;
  return [...outbox, { ...change, attempts: 0 }];
}

/** Prochain lot à envoyer, dans l'ordre où les changements ont été faits. */
export const nextBatch = (outbox, max = 20) => outbox.slice(0, max);

/** Note un essai d'envoi (pour espacer les nouvelles tentatives). */
export function markAttempt(outbox, ids) {
  const sent = new Set(ids);
  return outbox.map((c) => (sent.has(c.id) ? { ...c, attempts: c.attempts + 1 } : c));
}

/** Retire de la file les changements confirmés par le serveur. */
export function acknowledge(outbox, ids) {
  const done = new Set(ids);
  return outbox.filter((c) => !done.has(c.id));
}

/** Délai avant la prochaine tentative : 5 s, 10 s, 20 s… plafonné à 10 minutes. */
export const retryDelayMs = (attempts) => Math.min(5000 * 2 ** Math.max(0, attempts - 1), 600000);
