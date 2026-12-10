/**
 * Experiment Version Management — chaque expérience et chaque modèle ont une version
 * (MAJEUR.MINEUR.CORRECTIF). Une session enregistrée garde les versions avec lesquelles elle
 * a été faite : on la reprend si la version majeure est la même, sinon on l'archive (ses
 * mesures restent lisibles dans « Mes rapports ») et on repart d'un montage neuf.
 */

export const majeure = (v: string) => Number(v.split('.')[0] ?? 0);

export function compatible(versionSession: string | undefined, versionActuelle: string): boolean {
  return versionSession !== undefined && majeure(versionSession) === majeure(versionActuelle);
}

export interface JournalVersion {
  version: string;
  date: string;
  note: string;
}
