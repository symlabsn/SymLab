/** Moteur « distances sur le terrain ». */
import { definirMoteur, fr } from '../../core/atelier';
import { POSTES_D, VERSION_MODELE_DISTANCE, egaux, longueurs, type Distance, type PosteD } from './modele';

export interface ResultatDistance {
  nom: string;
  noms: string[];
  valeurs: number[];
  ok: boolean;
  egaux: number;
}
export interface MesureDistance {
  poste: PosteD;
  nom: string;
  valeurs: string;
  ok: boolean;
  resolu: boolean;
  verdict: string | null;
  texte: string;
}
export const moteurDistance = definirMoteur<Distance, ResultatDistance, MesureDistance>({
  id: 'distances-terrain',
  version: VERSION_MODELE_DISTANCE,
  calculer(m) {
    const l = longueurs(m);
    return { nom: POSTES_D.find(([id]) => id === m.poste)![1], ...l, egaux: egaux(m, m.poste).length };
  },
  mesurer(m, r) {
    const valeurs = r.noms.map((n, i) => `${n} = ${fr(r.valeurs[i])} m`).join(' ; ');
    return { poste: m.poste, nom: r.nom, valeurs, ok: r.ok, resolu: m.resolues.includes(m.poste), verdict: m.verdict?.juste ? m.verdict.choix : null, texte: `${r.nom} : ${valeurs}` };
  },
});
