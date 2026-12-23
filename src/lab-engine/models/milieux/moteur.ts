/** Moteur « droites des milieux ». */
import { definirMoteur, fr } from '../../core/atelier';
import { dist } from '../commun/plan';
import { POSTES_M, VERSION_MODELE_MILIEUX, auxMilieux, ecart, largeur, milieuxChamp, milieuxFanion, penteIJ, perimetre, pointI, pointJ, type Milieux, type PosteM } from './modele';

export interface ResultatMilieux {
  nom: string;
  ai: number;
  ib: number;
  aj: number;
  jc: number;
  ij: number;
  bc: number;
  ecart: number;
  pente: number;
  milieux: boolean;
  /** Périmètre du grand triangle et du triangle des milieux. */
  p: number;
  pm: number;
  cotes: number[];
}
export interface MesureMilieux {
  poste: PosteM;
  nom: string;
  valeurs: string;
  milieux: boolean;
  reponse: string | null;
  juste: boolean;
  pm: number;
  texte: string;
}
export const moteurMilieux = definirMoteur<Milieux, ResultatMilieux, MesureMilieux>({
  id: 'droites-milieux',
  version: VERSION_MODELE_MILIEUX,
  calculer(m) {
    const [I, J] = [pointI(m), pointJ(m)];
    const { A, B, C } = m.pts;
    const t = milieuxFanion(m);
    const q = milieuxChamp(m);
    return { nom: POSTES_M.find(([id]) => id === m.poste)![1], ai: dist(A, I), ib: dist(I, B), aj: dist(A, J), jc: dist(J, C), ij: dist(I, J), bc: largeur(m), ecart: ecart(m), pente: penteIJ(m), milieux: auxMilieux(m), p: perimetre([A, B, C]), pm: perimetre([t.I, t.J, t.K]), cotes: q.map((p, i) => dist(p, q[(i + 1) % 4])) };
  },
  mesurer(m, r) {
    const m_ = (v: number) => `${fr(v)} m`;
    const valeurs = m.poste === 'fanion' ? `ABC : ${m_(r.p)} ; IJK : ${m_(r.pm)}` : m.poste === 'champ' ? r.cotes.map(m_).join(' ; ') : `IJ = ${m_(r.ij)} ; ${m.poste === 'charpente' ? `BC = ${m_(r.bc)}` : 'BC : inaccessible'}`;
    return { poste: m.poste, nom: r.nom, valeurs, milieux: r.milieux, reponse: m.verdict?.choix ?? null, juste: m.verdict?.juste ?? false, pm: r.pm, texte: `${r.nom} : ${valeurs}` };
  },
});
