import { definirMoteur, fr } from '../../core/atelier';
import { COURONNE, TRACES, UNITE, VERSION_MODELE_FOUILLES, cercleTrouve, distance, distances, estEnfouie, milieu, point, traceJuste, trouves, vecteur, vides, type Fouille, type V2 } from './modele';

export interface ResultatFouille {
  vecteur: V2;
  distance: number;
  milieu: V2;
  distances: number[];
  message: string;
}
export interface MesureFouille {
  mode: string;
  situation: string;
  donnees: string;
  resultat: string;
  juste: boolean;
  texte: string;
}
export const ecrire = ([x, y]: readonly [number, number]) => `(${fr(x)} ; ${fr(y)})`;
/** Équation réduite écrite en français : y = 0,5x − 1. */
export const equation = (a: number, b: number) => {
  const ax = a === 0 ? '' : a === 1 ? 'x' : a === -1 ? '−x' : `${fr(a)}x`;
  return `y = ${ax}${ax ? (b ? ` ${b > 0 ? '+' : '−'} ${fr(Math.abs(b))}` : '') : fr(b)}`;
};
export const metres = (u: number) => `${fr(u * UNITE)} m`;
export const moteurFouille = definirMoteur<Fouille, ResultatFouille, MesureFouille>({
  id: 'reperage-plan',
  version: VERSION_MODELE_FOUILLES,
  calculer(m) {
    const [p, q] = [point(m.de), point(m.vers)];
    const d = distances(m);
    const n = trouves(m).length;
    let message = '';
    if (m.mode === 'fouille') message = m.trous.some(estEnfouie) ? 'Une quatrième pierre était enfouie : ABCD est un carré.' : m.trous.length ? `${n} objet${n > 1 ? 's' : ''} trouvé${n > 1 ? 's' : ''} sur 4, ${vides(m)} carré${vides(m) > 1 ? 's' : ''} vide${vides(m) > 1 ? 's' : ''}.` : 'Place la truelle aux coordonnées écrites dans le carnet, puis fouille.';
    if (m.mode === 'mesure') message = m.angle ? 'xx’ + yy’ = 0 : l’angle ABC est droit.' : 'Lis les coordonnées des pierres, puis calcule sans mesurer sur le terrain.';
    if (m.mode === 'laser') message = !m.allume ? 'Règle a et b, puis allume le laser.' : traceJuste(m) ? `${TRACES[m.trace].titre} : le tracé est exact.` : 'Le rayon ne suit pas le tracé demandé.';
    if (m.mode === 'cercle') message = !m.corde ? 'Place le piquet central, puis tends la corde.' : cercleTrouve(m) ? `Les trois distances sont égales : le cercle passe par ${COURONNE.length} pierres.` : 'Les trois distances sont différentes : ce point n’est pas le centre.';
    return { vecteur: vecteur(p, q), distance: distance(p, q), milieu: milieu(p, q), distances: d, message };
  },
  mesurer(m, r) {
    const paire = `${m.de}${m.vers}`;
    const l = {
      fouille: ['Fouille', `${m.trous.length} carré${m.trous.length > 1 ? 's' : ''} ouvert${m.trous.length > 1 ? 's' : ''}`, trouves(m).map((o) => `${o.nom} ${ecrire(o.p)}`).join(', ') || 'rien', trouves(m).length > 0],
      mesure: [`Segment [${paire}]`, `${m.de} ${ecrire(point(m.de))}, ${m.vers} ${ecrire(point(m.vers))}`, ['vecteur', 'distance', 'milieu'].filter((k) => m.su.includes(k)).map((k) => ({ vecteur: `${paire} ${ecrire(r.vecteur)}`, distance: `${paire} = ${fr(r.distance)} unités (${metres(r.distance)})`, milieu: `milieu ${ecrire(r.milieu)}` })[k]).join(', ') || 'à calculer', m.su.length === 3],
      laser: [TRACES[m.trace].titre, equation(m.a, m.b), m.allume ? (traceJuste(m) ? 'tracé exact' : 'tracé faux') : 'laser éteint', traceJuste(m)],
      cercle: ['Cercle de pierres', `piquet en ${ecrire([m.x, m.y])}`, m.corde ? `distances à A, B, C : ${r.distances.map((d) => fr(d)).join(' ; ')}` : 'corde non tendue', cercleTrouve(m)],
    }[m.mode] as [string, string, string, boolean];
    return { mode: m.mode, situation: l[0], donnees: l[1], resultat: l[2], juste: l[3], texte: `${l[0]}. ${l[1]}. ${l[2]}` };
  },
});
