// Aide commune aux organes sculptés et ouverts par une coupe de face : chaque organe a sa teinte du dehors
// et sa teinte de tranche ; les cavités ont la leur. Unités d'entrée : centimètres.
import { cone, ellipsoide, scene } from '../sdf.js';
import { conduit, hex, teinter } from './outils.js';
import { fbm3, lisse } from '../../bruit.js';

const C = (p) => p.map((v) => v / 100);
export const el = (c, r, o = {}) => ellipsoide(C(c), C(r), { k: 0.004, ...o });
export const co = (a, b, ra, rb, o = {}) => cone(C(a), C(b), ra / 100, rb / 100, { k: 0.004, ...o });
export const tu = (pts, r, o = {}, n = 46) => conduit(pts.map(C), typeof r === 'function' ? (t) => r(t) / 100 : r / 100, { k: 0.0003, ...o }, n);
/**
 * organes : [{ formes, c (dehors), t (tranche) }], creux : [{ formes, c }],
 * coupe(x, y) en cm : profondeur z gardée devant (0 = coupé au milieu, 9 = organe entier).
 */
export function organesCoupes({ nom, organes, creux, coupe, pas = 0.9 }) {
  const S = organes.map((o) => scene(o.formes));
  const V = creux.map((o) => scene(o.formes));
  const [CO, CT, CV] = [organes.map((o) => hex(o.c)), organes.map((o) => hex(o.t)), creux.map((o) => hex(o.c))];
  const COUPE = { type: 'coupe', boite: null, op: '-', k: 0.0005, d: (x, y, z) => coupe(x * 100, y * 100) / 100 - z };
  const moins = creux.flatMap((o) => o.formes).flat(Infinity).map((e) => ({ ...e, op: '-', k: 0.0012 }));
  return {
    nom,
    pas,
    erreur: 0.1,
    os: 'corps',
    couleur([x, y, z], [, , nz]) {
      const f = fbm3(x * 260, y * 260, z * 260);
      const d = S.map((s) => s.d(x, y, z));
      const i = d.indexOf(Math.min(...d));
      const v = V.map((s) => s.d(x, y, z));
      const j = v.indexOf(Math.min(...v));
      const zc = coupe(x * 100, y * 100) / 100;
      const tranche = lisse(0.0011, 0.0003, Math.abs(z - zc)) * lisse(0.8, 0.95, nz);
      let c = teinter(CO[i], teinter(CO[i], [1, 0.93, 0.88], 0.3), f);
      if (tranche > 0) {
        c = teinter(c, teinter(CT[i], [1, 0.95, 0.9], f * 0.3), tranche);
      }
      return teinter(c, teinter(CV[j], [1, 0.95, 0.92], f * 0.25), lisse(0.0011, 0.0002, v[j]) * (1 - tranche));
    },
    pieces: [{ id: nom, lots: [{ formes: [...organes.flatMap((o) => o.formes), ...moins, COUPE] }] }],
  };
}
