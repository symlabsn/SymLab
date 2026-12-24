/** Moteur « changements d'état ». */
import { definirMoteur, fr } from '../../core/atelier';
import { VERSION_MODELE_ETATS, corpsDe, justes, masseBecher, partLiquide, phaseDe, phenomeneDe, temperature, type Corps, type Etats, type Phase } from './modele';

export interface ResultatEtats {
  corps: Corps;
  T: number;
  phase: Phase;
  masseSolide: number;
  masseLiquide: number;
  /** changement d'état en cours */
  changement: string | null;
  justes: number;
}
export interface MesureEtats {
  poste: Etats['poste'];
  corps: string;
  mode: Etats['mode'];
  t: number;
  T: number;
  phase: Phase;
  masses: { solide: number; liquide: number; vapeur: number; recueilli: number };
  paliers: Etats['paliers'];
  nomX: Etats['nomX'];
  couvercle: boolean;
  justes: number;
  essais: Etats['essais'];
  texte: string;
}
export const duree = (t: number) => `${Math.floor(t / 60)} min ${String(Math.round(t % 60)).padStart(2, '0')} s`;
export const NOM_PHASE: Record<Phase, string> = { solide: 'solide', fusion: 'solide et liquide', liquide: 'liquide', ebullition: 'liquide et vapeur' };
export const moteurEtats = definirMoteur<Etats, ResultatEtats, MesureEtats>({
  id: 'changements-etat',
  version: VERSION_MODELE_ETATS,
  calculer(m) {
    const corps = corpsDe(m.corps);
    const phase = phaseDe(corps, m.h, m.mode);
    const l = partLiquide(corps, m.h);
    const masse = masseBecher(m);
    return {
      corps,
      T: temperature(corps, m.h),
      phase,
      masseSolide: masse * (1 - l),
      masseLiquide: masse * l,
      changement: phase === 'fusion' ? (m.mode === 'froid' ? 'solidification' : 'fusion') : phase === 'ebullition' ? (m.couvercle ? 'ébullition, puis liquéfaction sous le couvercle' : 'ébullition') : null,
      justes: justes(m),
    };
  },
  mesurer: (m, r) => ({
    poste: m.poste,
    corps: m.corps,
    mode: m.mode,
    t: Math.round(m.t),
    T: r.T,
    phase: r.phase,
    masses: { solide: r.masseSolide, liquide: r.masseLiquide, vapeur: m.vapeur, recueilli: m.recueilli },
    paliers: m.paliers,
    nomX: m.nomX,
    couvercle: m.couvercle,
    justes: r.justes,
    essais: m.essais,
    texte: m.poste === 'chauffe' ? `${r.corps.nom}, ${duree(m.t)} : ${fr(r.T, 1)} °C, ${NOM_PHASE[r.phase]}` : `${phenomeneDe(m.phenomene).nom} ; ${r.justes} phénomène${r.justes > 1 ? 's' : ''} bien classé${r.justes > 1 ? 's' : ''} sur 8`,
  }),
});
