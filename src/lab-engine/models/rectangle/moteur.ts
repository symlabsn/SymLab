/** Moteur « triangle rectangle ». */
import { definirMoteur, fr } from '../../core/atelier';
import { ECHELLES, MURS, POSTES_G, TOIT, VERSION_MODELE_RECTANGLE, angleArene, eaux, egalite, eloignes, grandAngle, hauteurEchelle, nature, troisieme, type PosteG, type Rectangle } from './modele';

export interface ResultatRectangle {
  nom: string;
  /** Les trois longueurs utiles : deux côtés puis le plus grand. */
  l: number[];
  somme: number;
  carre: number;
  angle: number;
  h: number;
  eau: number[];
  trouves: number;
}
export interface MesureRectangle {
  poste: PosteG;
  nom: string;
  valeurs: string;
  nature: string;
  retourne: boolean;
  trouves: number;
  juste: boolean;
  complet: boolean;
  texte: string;
}
export const moteurRectangle = definirMoteur<Rectangle, ResultatRectangle, MesureRectangle>({
  id: 'triangle-rectangle',
  version: VERSION_MODELE_RECTANGLE,
  calculer(m) {
    const h = ECHELLES[m.poste] ? hauteurEchelle(m) : 0;
    const l = m.poste === 'cuves' ? [m.ab, m.ac, troisieme(m.ab, m.ac, m.angle)] : ECHELLES[m.poste] ? [m.d, h, ECHELLES[m.poste]!.l] : m.poste === 'corde' ? [...m.noeuds] : m.poste === 'murs' ? [...MURS[m.mur][1]] : m.poste === 'poteau' ? [TOIT.ab, TOIT.ac, TOIT.bc] : [Math.hypot(m.a.x + 5, m.a.y), Math.hypot(m.a.x - 5, m.a.y), 10];
    const e = m.poste === 'cuves' ? { somme: m.ab ** 2 + m.ac ** 2, carre: l[2] ** 2 } : egalite(l);
    return { nom: POSTES_G.find(([id]) => id === m.poste)![1], l, somme: e.somme, carre: e.carre, angle: m.poste === 'cuves' ? m.angle : m.poste === 'arene' ? angleArene(m) : grandAngle(l), h, eau: eaux(m, m.retourne ? 1 : 0), trouves: eloignes(m).length };
  },
  mesurer(m, r) {
    const m_ = (v: number) => `${fr(v)} m`;
    const valeurs =
      m.poste === 'cuves'
        ? `AB² + AC² : ${fr(r.somme)} dm² ; BC² : ${fr(r.carre)} dm²`
        : m.poste === 'arene'
          ? `angle BAC : ${fr(r.angle, 1)}° ; OA : ${m_(Math.hypot(m.a.x, m.a.y))}`
          : m.poste === 'poteau'
            ? `AB : ${m_(r.l[0])} ; AC : ${m_(r.l[1])} ; BC : ${m_(r.l[2])}`
            : `${r.l.map(m_).join(' ; ')} ; somme des carrés : ${fr(r.somme)} ; carré du plus grand : ${fr(r.carre)}`;
    return { poste: m.poste, nom: r.nom, valeurs, nature: m.poste === 'cuves' ? nature(m) : r.angle === 90 ? 'rectangle' : 'autre', retourne: m.retourne, trouves: r.trouves, juste: m.verdict?.juste ?? false, complet: Object.keys(m.verdicts).length === MURS.length, texte: `${r.nom} : ${valeurs}` };
  },
});
