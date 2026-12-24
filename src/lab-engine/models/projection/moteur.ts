/** Moteur « projection orthogonale ». */
import { definirMoteur, fr } from '../../core/atelier';
import { dist } from '../commun/plan';
import { PERCHE, POSTES_P, VERSION_MODELE_PROJECTION, angleH, bouts, cas, centre, lanterne, longueurOmbre, ombreDe, perpendiculaire, pointH, type Cas, type PosteP, type Projection } from './modele';

export interface ResultatProjection {
  nom: string;
  /** Segment étudié et son projeté. */
  ab: number;
  ombre: number;
  /** Distances du point placé par l'élève aux projetés de A et de B. */
  ai: number;
  ib: number;
  cas: Cas;
  mh: number;
  angle: number;
  droit: boolean;
}
export interface MesureProjection {
  poste: PosteP;
  nom: string;
  valeurs: string;
  juste: boolean;
  texte: string;
}
export const NOM_CAS: Record<Cas, string> = { parallele: 'échelle parallèle au sol', perpendiculaire: 'échelle perpendiculaire au sol', oblique: 'échelle inclinée' };
export const moteurProjection = definirMoteur<Projection, ResultatProjection, MesureProjection>({
  id: 'projection-orthogonale',
  version: VERSION_MODELE_PROJECTION,
  calculer(m) {
    const [a, b] = bouts(m);
    const [oa, ob] = [ombreDe(a, m.heure), ombreDe(b, m.heure)];
    return { nom: POSTES_P.find(([id]) => id === m.poste)![1], ab: dist(a, b), ombre: dist(oa, ob), ai: Math.abs(m.i - oa.x), ib: Math.abs(ob.x - m.i), cas: cas(m), mh: dist(m.m, pointH(m)), angle: angleH(m), droit: perpendiculaire(m) };
  },
  mesurer(m, r) {
    const m_ = (v: number) => `${fr(v)} m`;
    const c = centre(m);
    const valeurs =
      m.poste === 'point'
        ? `MH = ${m_(r.mh)}, angle de ${fr(r.angle, 1)}°`
        : m.poste === 'segment' || m.poste === 'ombre'
          ? `${NOM_CAS[r.cas]} : AB = ${m_(r.ab)}, A′B′ = ${m_(r.ombre)}${m.heure === 'matin' ? ' (soleil incliné)' : ''}`
          : PERCHE[m.poste]
            ? `A′B′ = ${m_(longueurOmbre(m))}, distances ${m_(r.ai)} et ${m_(r.ib)}`
            : m.poste === 'repere'
              ? `réponse ${m.verdict?.choix ?? 'à donner'}`
              : `milieu en (${fr(c.x)} ; ${fr(c.y)})`;
    const juste = m.poste === 'point' ? r.droit : m.poste === 'segment' ? m.heure === 'midi' : m.poste === 'milieu' ? m.heure === 'midi' && Math.abs(m.i - lanterne(m).x) < 1e-6 : (m.verdict?.juste ?? false);
    return { poste: m.poste, nom: r.nom, valeurs, juste, texte: `${r.nom} : ${valeurs}` };
  },
});
