/**
 * Offline Laboratory Engine — enregistrement local des sessions et des rapports.
 * Tout reste sur l'appareil (localStorage sur le Web ; un autre adaptateur, par exemple
 * AsyncStorage, sur Android et iOS). Rien n'est envoyé : la synchronisation avec un compte
 * élève viendra quand les comptes existeront ; les éléments sont marqués « à synchroniser ».
 */

export interface AdaptateurStockage {
  lire(cle: string): string | null;
  ecrire(cle: string, valeur: string): void;
  supprimer(cle: string): void;
}

/** Adaptateur du navigateur ; sans effet côté serveur ou si le stockage est refusé. */
export const stockageNavigateur: AdaptateurStockage = {
  lire: (cle) => {
    try {
      return typeof window === 'undefined' ? null : window.localStorage.getItem(cle);
    } catch {
      return null;
    }
  },
  ecrire: (cle, valeur) => {
    try {
      if (typeof window !== 'undefined') window.localStorage.setItem(cle, valeur);
    } catch {
      /* stockage plein ou refusé : la session continue en mémoire */
    }
  },
  supprimer: (cle) => {
    try {
      if (typeof window !== 'undefined') window.localStorage.removeItem(cle);
    } catch {
      /* rien */
    }
  },
};

/** Adaptateur en mémoire (tests, mode privé). */
export function stockageMemoire(): AdaptateurStockage {
  const m = new Map<string, string>();
  return { lire: (c) => m.get(c) ?? null, ecrire: (c, v) => void m.set(c, v), supprimer: (c) => void m.delete(c) };
}

const PREFIXE = 'symlab.labo.v1';
export const cleSession = (experienceId: string) => `${PREFIXE}.session.${experienceId}`;
export const CLE_RAPPORTS = `${PREFIXE}.rapports`;

export interface RapportEnregistre {
  id: string;
  experienceId: string;
  versionExperience: string;
  titre: string;
  classe: string;
  chapitre: string;
  mode: string;
  enregistreLe: number;
  aSynchroniser: boolean;
  /** Contenu complet du rapport (voir core/rapport.ts), figé au moment de l'enregistrement. */
  contenu: unknown;
}

export function lireJSON<T>(s: AdaptateurStockage, cle: string): T | null {
  const t = s.lire(cle);
  if (!t) return null;
  try {
    return JSON.parse(t) as T;
  } catch {
    return null;
  }
}

export function listerRapports(s: AdaptateurStockage): RapportEnregistre[] {
  return lireJSON<RapportEnregistre[]>(s, CLE_RAPPORTS) ?? [];
}

export function enregistrerRapport(s: AdaptateurStockage, r: RapportEnregistre) {
  const liste = listerRapports(s).filter((x) => x.id !== r.id);
  s.ecrire(CLE_RAPPORTS, JSON.stringify([r, ...liste].slice(0, 50)));
}

export function supprimerRapport(s: AdaptateurStockage, id: string) {
  s.ecrire(CLE_RAPPORTS, JSON.stringify(listerRapports(s).filter((x) => x.id !== id)));
}
