/** Moteur « poids et masse ». */
import { definirMoteur, fr } from '../../core/atelier';
import { VERSION_MODELE_POIDS, dynamoDe, justesA, lieuDe, poidsDe, somme, surcharge, suspendue, type Dynamometre, type Lieu, type Poids } from './modele';

export interface ResultatPoids {
  lieu: Lieu;
  dynamo: Dynamometre;
  /** masse suspendue (g) et son poids (N) */
  masse: number;
  P: number;
  surcharge: boolean;
  /** masse posée sur le plateau droit moins masse de la pierre (g) */
  ecart: number;
  equilibre: boolean;
}
export interface MesurePoids {
  poste: Poids['poste'];
  lieu: string;
  masse: number;
  dynamo: string;
  incline: boolean;
  flecheJuste: boolean;
  lectures: Poids['lectures'];
  g: Poids['g'];
  equilibres: string[];
  surcharges: number;
  massePierre: Poids['massePierre'];
  nomLieu: Poids['nomLieu'];
  texte: string;
}
export const moteurPoids = definirMoteur<Poids, ResultatPoids, MesurePoids>({
  id: 'poids-masse',
  version: VERSION_MODELE_POIDS,
  calculer(m) {
    const masse = suspendue(m);
    const ecart = somme(m.masses) - m.pierre;
    return { lieu: lieuDe(m.lieu), dynamo: dynamoDe(m.dynamo), masse, P: poidsDe(masse, m.lieu), surcharge: surcharge(m), ecart, equilibre: m.poste === 'balance' && ecart === 0 };
  },
  mesurer: (m, r) => ({
    poste: m.poste,
    lieu: m.lieu,
    masse: r.masse,
    dynamo: m.dynamo,
    incline: m.incline,
    flecheJuste: m.flecheJuste,
    lectures: m.lectures,
    g: m.g,
    equilibres: m.equilibres,
    surcharges: m.surcharges,
    massePierre: m.massePierre,
    nomLieu: m.nomLieu,
    texte: m.poste === 'balance' ? `${r.lieu.nom} : ${r.equilibre ? `équilibre avec ${m.pierre} g` : 'plateaux non équilibrés'}` : `${r.lieu.nom} : ${justesA(m.lectures, m.lieu).map((l) => `${m.pierreAccrochee && l.m === m.pierre ? 'pierre' : `${l.m} g`} → ${fr(l.v)} N`).join(' ; ') || 'pas encore de lecture juste'}`,
  }),
});
