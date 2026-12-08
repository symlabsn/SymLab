// Bus d'événements en mémoire. Un module publie un fait accompli
// (« payments.payment-succeeded ») ; les modules intéressés réagissent sans que
// l'émetteur les connaisse. Avec les services en ligne, le même contrat passera par
// une file durable (outbox en base, puis file de messages), sans changer les modules.

/** Nom d'événement : « module.fait-au-passe », en minuscules (« billing.subscription-activated »). */
export const EVENT_NAME = /^[a-z]+\.[a-z]+(-[a-z]+)*$/;

function checkName(name) {
  if (!EVENT_NAME.test(name)) throw new Error(`Nom d’événement invalide : « ${name} »`);
}

export function createEventBus() {
  const handlers = new Map();
  return {
    /** Abonne `handler(payload, name)` ; renvoie la fonction de désabonnement. */
    subscribe(name, handler) {
      checkName(name);
      handlers.set(name, [...(handlers.get(name) || []), handler]);
      return () => handlers.set(name, (handlers.get(name) || []).filter((h) => h !== handler));
    },
    /**
     * Publie un événement. L'échec d'un abonné n'empêche pas les autres de le recevoir :
     * les erreurs sont renvoyées pour être journalisées.
     */
    publish(name, payload) {
      checkName(name);
      const errors = [];
      let delivered = 0;
      for (const handler of handlers.get(name) || []) {
        try {
          handler(payload, name);
          delivered += 1;
        } catch (error) {
          errors.push(error);
        }
      }
      return { delivered, errors };
    },
  };
}
