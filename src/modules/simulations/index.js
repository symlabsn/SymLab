// Simulations. Le catalogue existant (src/app/simulations/curriculum.js) range les
// simulations par clés de niveau ; ce module les relie aux niveaux du programme et
// fixe le contrat qu'une fiche de simulation devra respecter.

/** Clés de niveau du catalogue existant → niveaux du programme. */
export const LEVEL_KEYS = {
  sixieme: '6e',
  cinquieme: '5e',
  quatrieme: '4e',
  troisieme: '3e',
  seconde: '2nde',
  premiere: '1ère',
  terminale: 'Tle',
};

export const levelOfKey = (key) => LEVEL_KEYS[key] || null;

/**
 * Champs d'une fiche de simulation : `refs` la rattache aux chapitres du programme
 * (« pc-tle-s:P11 »), `version` et `status` au circuit éditorial, `offline` dit si
 * elle fonctionne sans réseau.
 */
export const SIMULATION_FIELDS = ['id', 'title', 'level', 'subject', 'refs', 'version', 'status', 'offline'];
