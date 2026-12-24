/** Moteur « réflexion et réfraction ». */
import { definirMoteur, fr } from '../../core/atelier';
import { VERSION_MODELE_REFLEXION, blocDe, lu, rayonBloc, vuePiece, type Reflexion, type VuePiece } from './modele';

export interface ResultatReflexion {
  /** angle du rayon réfracté (° exact), null si réflexion totale */
  refrac: number | null;
  reflet: number;
  coincide: boolean;
  vue: VuePiece;
}
export type MesureReflexion = Omit<Reflexion, 'poste'> & { poste: Reflexion['poste']; r: number | null; visible: boolean; coincide: boolean; texte: string };
export const texteR = (r: number | null) => (r === null ? 'réflexion totale' : `${lu(r)}°`);
export const moteurReflexion = definirMoteur<Reflexion, ResultatReflexion, MesureReflexion>({
  id: 'reflexion-refraction',
  version: VERSION_MODELE_REFLEXION,
  calculer(m) {
    const b = rayonBloc(m);
    return { refrac: b.r, reflet: b.reflet, coincide: m.d === m.t, vue: vuePiece(m.eau) };
  },
  mesurer(m, r) {
    const texte = {
      miroir: `miroir : incidence ${m.i}°, réflexion ${m.i}°`,
      image: `bougie à ${m.d} cm, témoin à ${m.t} cm : ${r.coincide ? 'l’image est sur le témoin' : 'décalées'}`,
      bloc: `${m.sens === 'entre' ? 'air vers' : 'sortie de'} ${blocDe(m.bloc).nom} : incidence ${m.i}°, ${r.refrac === null ? 'réflexion totale' : `réfraction ${texteR(r.refrac)}`}`,
      piece: `${fr(m.eau, 0)} cm d’eau : pièce ${r.vue.visible ? 'visible' : 'cachée'}`,
    }[m.poste];
    return { ...m, r: m.poste === 'miroir' ? m.i : lu(r.refrac), visible: r.vue.visible, coincide: r.coincide, texte };
  },
});
