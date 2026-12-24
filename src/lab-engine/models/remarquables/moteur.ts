/** Moteur « droites remarquables ». */
import { definirMoteur, fr } from '../../core/atelier';
import { angles, auPoint, distances, ecartPoints, FAMILLE, penche, POSTES_R, typeTriangle, VERSION_MODELE_REMARQUABLES, type PosteR, type Remarquables, type TypeTriangle } from './modele';

export interface ResultatRemarquables {
  nom: string;
  d: number[];
  angles: number[];
  type: TypeTriangle;
  juste: boolean;
  penche: number;
  ecart: number;
  /** Écart entre la plus grande et la plus petite des distances. */
  etendue: number;
}
export interface MesureRemarquables {
  poste: PosteR;
  nom: string;
  valeurs: string;
  type: TypeTriangle;
  juste: boolean;
  traces: number;
  etendue: number;
  rayon: number;
  ecart: number;
  texte: string;
}
const NOMS: Record<PosteR, string[]> = { puits: ['PA', 'PB', 'PC'], sentiers: ['depuis A', 'depuis B', 'depuis C'], plaque: ['AP', 'PA′', 'AA′'], bassin: ['à [BC]', 'à [CA]', 'à [AB]'], quatre: ['à [BC]', 'à [CA]', 'à [AB]'] };
export const nomsDistances = (p: PosteR) => NOMS[p];
/** Longueur dans l'unité de la situation : la plaque est à l'échelle 1 pour 10 cm. */
export const longueur = (p: PosteR, v: number) => (p === 'plaque' ? `${fr(v * 10, 1)} cm` : `${fr(v)} m`);
export const moteurRemarquables = definirMoteur<Remarquables, ResultatRemarquables, MesureRemarquables>({
  id: 'droites-remarquables',
  version: VERSION_MODELE_REMARQUABLES,
  calculer(m) {
    const d = distances(m);
    return { nom: POSTES_R.find(([id]) => id === m.poste)![1], d, angles: angles(m.pts), type: typeTriangle(m.pts), juste: FAMILLE[m.poste] ? auPoint(m) : false, penche: m.poste === 'plaque' ? penche(m) : 0, ecart: ecartPoints(m.pts), etendue: Math.max(...d) - Math.min(...d) };
  },
  mesurer(m, r) {
    const valeurs = NOMS[m.poste].map((n, i) => `${n} : ${longueur(m.poste, r.d[i])}`).join(' ; ');
    return { poste: m.poste, nom: r.nom, valeurs, type: r.type, juste: m.poste === 'plaque' ? r.penche === 0 : r.juste, traces: m.traces.length, etendue: r.etendue, rayon: Math.min(...r.d), ecart: r.ecart, texte: `${r.nom} (triangle ${r.type}) : ${valeurs}` };
  },
});
