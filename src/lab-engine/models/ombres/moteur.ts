/** Moteur « propagation rectiligne, ombres et éclipses ». */
import { definirMoteur, fr } from '../../core/atelier';
import { E_TORCHE, VERSION_MODELE_OMBRES, bienClasses, eclipse, faisceau, nomPhase, ombrePortee, plaqueDe, type Eclipse, type Ombres } from './modele';

export interface ResultatOmbres {
  /** éclairement derrière la plaque (lx) */
  E: number;
  atteint: number;
  hauteurs: number[];
  ombre: number;
  penombre: number;
  type: Eclipse;
  totale: boolean;
  phase: string;
}
export interface MesureOmbres {
  poste: Ombres['poste'];
  testes: string[];
  justes: string[];
  erreurs: number;
  trous: number[];
  atteint: number;
  notesTrous: Ombres['notesTrous'];
  trajet: Ombres['trajet'];
  source: Ombres['source'];
  d: number;
  D1: number;
  D2: number;
  ombre: number;
  penombre: number;
  notes: Ombres['notes'];
  angle: number;
  orbite: Ombres['orbite'];
  type: Eclipse;
  totale: boolean;
  verdicts: Ombres['verdicts'];
  texte: string;
}
export const texteEclipse = (r: Pick<ResultatOmbres, 'type' | 'totale'>) =>
  r.type === 'aucune' ? 'pas d’éclipse' : `éclipse ${r.totale ? 'totale' : 'partielle'} de ${r.type === 'soleil' ? 'Soleil' : 'Lune'}`;
export const moteurOmbres = definirMoteur<Ombres, ResultatOmbres, MesureOmbres>({
  id: 'propagation-ombres',
  version: VERSION_MODELE_OMBRES,
  calculer(m) {
    return { E: E_TORCHE * (plaqueDe(m.plaque)?.T ?? 1), ...faisceau(m.trous), ...ombrePortee(m), ...eclipse(m.phase, m.orbite), phase: nomPhase(m.phase) };
  },
  mesurer(m, r) {
    const texte = {
      milieux: `${plaqueDe(m.plaque)?.nom ?? 'sans plaque'} : ${fr(r.E, 0)} lx`,
      trous: `trous à ${m.trous.join(', ')} cm : ${r.atteint === 4 ? 'lumière sur l’écran' : `arrêtée par le carton ${r.atteint}`}`,
      ombre: `disque de ${m.d} cm à ${m.D1} cm, écran à ${m.D2} cm : ombre ${fr(r.ombre, 1)} cm${m.source === 'etendue' ? `, pénombre ${fr(r.penombre, 1)} cm` : ''}`,
      eclipse: `${r.phase} : ${texteEclipse(r)}`,
    }[m.poste];
    return {
      poste: m.poste,
      testes: m.testes,
      justes: bienClasses(m.classement),
      erreurs: m.erreurs,
      trous: m.trous,
      atteint: r.atteint,
      notesTrous: m.notesTrous,
      trajet: m.trajet,
      source: m.source,
      d: m.d,
      D1: m.D1,
      D2: m.D2,
      ombre: r.ombre,
      penombre: r.penombre,
      notes: m.notes,
      angle: m.phase,
      orbite: m.orbite,
      type: r.type,
      totale: r.totale,
      verdicts: m.verdicts,
      texte,
    };
  },
});
