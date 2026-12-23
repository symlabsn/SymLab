// Jeune embryon de vertébré (poulet de quatre jours, bovin d'un mois) : corps en C, tête fléchie aux
// renflements du cerveau, œil, arcs sous la tête, cœur bombé, quatre bourgeons de membres, blocs
// de muscles le long du dos, queue. À ce stade, les deux espèces se ressemblent beaucoup. Écrit pour
// une longueur de 10 mm ; la scène le met à la bonne taille. Mètres.
import { conduit, semer } from './anatomie/outils.js';
import { cone, ellipsoide } from './sdf.js';
import { fbm3, lisse } from '../bruit.js';

const mm = (p) => p.map((v) => v / 1000);
const Z = [0, 0, 1];
export const DOS_EMBRYON = [[1.5, -3.1, 0], [0.2, -3.9, 0], [-1.7, -3.1, 0], [-2.8, -0.8, 0], [-2.35, 1.5, 0], [-0.8, 3.0, 0]].map(mm);
export const COEUR_EMBRYON = mm([1.0, -0.35, 0]);
export const OEIL_EMBRYON = mm([2.35, 1.95, 1.0]);
export const NOMBRIL_EMBRYON = mm([0.9, -1.9, 0]);

function formes() {
  const b = (e) => ({ os: 'corps', ...e });
  const el = (c, r, o) => ellipsoide(mm(c), mm(r), b(o));
  const f = [
    conduit(DOS_EMBRYON, (t) => (0.2 + 0.95 * Math.sin(Math.min(1, t * 1.15) * Math.PI * 0.5) ** 1.3) / 1000, b({ aplat: [Z, 0.85], k: 0.0007 }), 26),
    // Ventre et foie, cœur bombé.
    el([-0.9, 0.2, 0], [1.25, 1.6, 0.98], { k: 0.0008 }),
    el([-0.55, -1.5, 0], [1.15, 1.15, 0.95], { k: 0.0008 }),
    el([1.0, -0.35, 0], [0.98, 0.95, 0.88], { k: 0.00045, matiere: 'coeur' }),
    // Cerveau : arrière, milieu (le plus gros renflement), avant.
    el([0.45, 3.25, 0], [1.25, 0.95, 0.95], { k: 0.0009 }),
    el([2.1, 3.25, 0], [1.2, 1.05, 1.0], { k: 0.0007 }),
    el([2.75, 1.85, 0], [0.98, 1.15, 0.98], { k: 0.0007 }),
    el([1.6, 1.9, 0], [1.1, 1.1, 0.85], { k: 0.0008 }),
    el([2.6, 0.85, 0], [0.5, 0.5, 0.62], { k: 0.0006 }),
  ];
  for (const s of [1, -1]) {
    f.push(
      el([2.35, 1.95, 0.82 * s], [0.62, 0.62, 0.32], { matiere: 'oeil', k: 0.0002 }),
      // Arcs sous la tête (futures mâchoires), petite vésicule de l'oreille.
      el([1.75, 0.85, 0.5 * s], [0.62, 0.3, 0.32], { rot: [0, 0, -0.35], k: 0.0003 }),
      el([1.15, 0.95, 0.55 * s], [0.5, 0.24, 0.28], { rot: [0, 0, -0.7], k: 0.00025 }),
      el([0.6, 1.25, 0.6 * s], [0.42, 0.2, 0.24], { rot: [0, 0, -0.9], k: 0.00025 }),
      // Bourgeons des membres : petites palettes.
      cone(mm([-1.1, 0.35, 0.7 * s]), mm([-0.35, -0.45, 1.45 * s]), 0.00052, 0.00046, b({ aplat: [[0.5, 0.6, 0.6 * s], 0.6], matiere: 'membre', k: 0.0004 })),
      cone(mm([-1.35, -2.15, 0.6 * s]), mm([-0.45, -2.6, 1.3 * s]), 0.0005, 0.00044, b({ aplat: [[0.5, 0.6, 0.6 * s], 0.6], matiere: 'membre', k: 0.0004 })),
    );
    // Blocs de muscles de part et d'autre du dos.
    for (const { p, d, t } of semer(DOS_EMBRYON, 27).slice(3)) {
      const r = (0.2 + 0.95 * Math.sin(Math.min(1, t * 1.15) * Math.PI * 0.5) ** 1.3) / 1000;
      const ext = [-d[1], d[0]];
      f.push(ellipsoide([p[0] + ext[0] * r * 0.62, p[1] + ext[1] * r * 0.62, r * 0.42 * s], [0.00015, 0.0004, 0.00034], b({ rot: [0, 0, Math.atan2(d[1], d[0])], matiere: 'bloc', k: 0.0002 })));
    }
  }
  return f;
}
const hex = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16) / 255);
const mix = (a, b, t) => a.map((v, i) => v + (b[i] - v) * t);
const PEAU = hex('#e6ae9c');
const CLAIR = hex('#f3cdbf');
const VEINE = hex('#b03a34');
function couleur([x, y, z], mat, n) {
  let c = mix(PEAU, CLAIR, lisse(-0.2, 0.8, n[2] * Math.sign(z || 1)) * 0.6);
  c = c.map((v) => v * (0.93 + 0.14 * fbm3(x * 500, y * 500, z * 500)));
  c = mix(c, VEINE, lisse(0.022, 0.004, Math.abs(fbm3(x * 420, y * 420, z * 420) - 0.5)) * 0.45);
  if (mat.coeur) c = mix(c, hex('#b8262a'), mat.coeur * 0.85);
  if (mat.bloc) c = mix(c, CLAIR, mat.bloc * 0.6);
  if (mat.membre) c = mix(c, CLAIR, mat.membre * 0.5);
  if (mat.oeil) {
    const d = Math.hypot(x - 0.00235, y - 0.00195) / 0.00055;
    c = mix(c, mix(hex('#e9d9d0'), hex('#2a2230'), lisse(0.32, 0.45, d) * lisse(1.15, 0.95, d)), mat.oeil);
  }
  return c;
}
const EMBRYON = {
  nom: 'embryon',
  pas: 0.075,
  triangles: 18000,
  erreur: 0.0015,
  os: ['corps'],
  matieres: ['peau', 'coeur', 'oeil', 'membre', 'bloc'],
  occlusion: { pas: 0.00035, n: 5, force: 0.9, etalon: true },
  influences: { douceur: 0.00015 },
  formes,
  couleur,
};
export default EMBRYON;
