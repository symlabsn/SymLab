/** Moteur « métrologie ». */
import { definirMoteur, fr } from '../../core/atelier';
import { VERSION_MODELE_METROLOGIE, affichage, gardees, instrumentDe, moyenneDe, posteDe, vraie, type Instrument, type Metrologie, type Poste } from './modele';

export interface ResultatMetrologie {
  poste: Poste;
  instrument: Instrument;
  /** affichage d'un instrument numérique, sinon null : c'est à l'élève de lire */
  ecran: string | null;
  derniere: number | null;
  moyenne: number | null;
  /** plus grande moins plus petite des durées gardées */
  etendue: number | null;
}
export interface MesureMetrologie {
  lot: string;
  grandeur: Metrologie['grandeur'];
  lectures: Metrologie['lectures'];
  series: Metrologie['series'];
  ecartes: number[];
  moyenne: Metrologie['moyenne'];
  periode: Metrologie['periode'];
  scientifique: Metrologie['scientifique'];
  texte: string;
}
export const moteurMetrologie = definirMoteur<Metrologie, ResultatMetrologie, MesureMetrologie>({
  id: 'metrologie',
  version: VERSION_MODELE_METROLOGIE,
  calculer(m) {
    const poste = posteDe(m.grandeur);
    const instrument = instrumentDe(m);
    const g = gardees(m);
    const derniere = m.series[m.n].at(-1) ?? null;
    const d = { cuisine: 0, precision: 1, coulisse: 1 }[instrument.id] ?? 2;
    const v = instrument.id === 'coulisse' ? affichage(vraie(m), instrument) * 10 : instrument.id === 'chrono' ? derniere ?? 0 : affichage(vraie(m), instrument);
    return { poste, instrument, ecran: instrument.numerique ? v.toFixed(d).replace('.', ',') : null, derniere, moyenne: g.length ? moyenneDe(g) : null, etendue: g.length ? Math.max(...g) - Math.min(...g) : null };
  },
  mesurer: (m, r) => ({
    lot: m.lot,
    grandeur: m.grandeur,
    lectures: m.lectures,
    series: m.series,
    ecartes: m.ecartes,
    moyenne: m.moyenne,
    periode: m.periode,
    scientifique: m.scientifique,
    texte: `${r.poste.nom} : ${(m.lectures[m.grandeur] ?? []).map((l) => `${fr(l.v)} ${r.poste.unite}`).join(' ; ') || (m.grandeur === 'duree' && m.periode ? `${fr(m.periode.v)} s` : 'pas encore de lecture')}`,
  }),
});
