/** Moteur « rotations et polygones réguliers ». */
import { definirMoteur, fr } from '../../core/atelier';
import { dist } from '../commun/plan';
import { CONSIGNES, PERDU, PERDU_IMAGES, POSTES_R, VERSION_MODELE_ROTATION, angleCentre, angleImage, angleInterieur, cote, estPolygone, estRosace, longueurArc, motifs, tour, type PosteR, type Rotation } from './modele';

export interface ResultatRotation {
  nom: string;
  /** Distance OM′ et angle MOM′ dans le sens demandé. */
  om: number;
  angle: number;
  /** Nombre de motifs qui ferment la rosace, ou null. */
  motifs: number | null;
  centre: number;
  interieur: number;
  cote: number;
  tour: { n: number; ecart: number };
  arc: number;
  /** Distances de O aux points A, A′, B, B′ (centre perdu). */
  rayons: number[];
}
export interface MesureRotation {
  poste: PosteR;
  nom: string;
  valeurs: string;
  juste: boolean;
  n: number;
  texte: string;
}
export const moteurRotation = definirMoteur<Rotation, ResultatRotation, MesureRotation>({
  id: 'rotations-polygones',
  version: VERSION_MODELE_ROTATION,
  calculer(m) {
    return {
      nom: POSTES_R.find(([id]) => id === m.poste)![1],
      om: m.mp.r,
      angle: angleImage(m),
      motifs: motifs(m.alpha),
      centre: angleCentre(m.n),
      interieur: angleInterieur(m.n),
      cote: cote(m.n),
      tour: tour(m.corde),
      arc: longueurArc(m.arc),
      rayons: [PERDU.a, PERDU_IMAGES[0], PERDU.b, PERDU_IMAGES[1]].map((p) => dist(m.o, p)),
    };
  },
  mesurer(m, r) {
    const valeurs =
      m.poste === 'image'
        ? `OM′ = ${fr(r.om)} m, angle de ${fr(r.angle)}° dans le sens ${CONSIGNES[m.consigne] > 0 ? 'direct' : 'indirect'}`
        : estRosace(m.poste)
          ? `angle de ${m.alpha}°, ${m.k} motifs${m.verdict?.juste ? ', rosace fermée' : ''}`
          : estPolygone(m.poste)
            ? `${m.n} côtés${m.verdict?.juste ? ` : angle au centre ${fr(r.centre)}°, angle du polygone ${fr(r.interieur)}°` : ''}`
            : m.poste === 'compas'
              ? `corde de ${fr(m.corde)} m, ${m.reports} reports${m.verdict ? (m.verdict.juste ? ', retour exact' : `, écart de ${fr(Math.abs(r.tour.ecart))} m`) : ''}`
              : m.poste === 'arc'
                ? `angle au centre ${m.arc}°, réponse ${m.verdict?.choix ?? 'à donner'}`
                : `O en (${fr(m.o.x)} ; ${fr(m.o.y)})`;
    return { poste: m.poste, nom: r.nom, valeurs, juste: m.verdict?.juste ?? false, n: estRosace(m.poste) ? m.k : m.n, texte: `${r.nom} : ${valeurs}` };
  },
});
