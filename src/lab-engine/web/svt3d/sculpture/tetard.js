// Têtard sculpté (grenouille de mare, sans pattes, ≈ 4,5 cm) : corps ovale un peu plat, petits
// yeux sur le dessus, bouche au bec corné sous le museau, muscle de la queue bordé de deux
// nageoires minces. Allongé tout droit, tête vers +x ; la queue ondule sur le site. Mètres.
import { cone, ellipsoide, tube } from './sdf.js';
import { lisse, perlin3 } from '../bruit.js';

const Z = [0, 0, 1];
export const COTES = [1, -1];
const c = (e) => ({ os: 'corps', matiere: 'peau', ...e });
function formes() {
  return [
    ellipsoide([0.0045, 0, 0], [0.0105, 0.0068, 0.0078], c({ k: 0.003 })),
    ellipsoide([-0.0025, -0.0008, 0], [0.0075, 0.0066, 0.007], c({ k: 0.004 })),
    ellipsoide([0.0125, -0.0008, 0], [0.0035, 0.0036, 0.0046], c({ k: 0.003 })),
    // Muscle de la queue, effilé.
    tube([[-0.007, 0.0006, 0], [-0.016, 0.0008, 0], [-0.024, 0.0006, 0], [-0.032, 0.0002, 0]], [0.0034, 0.0023, 0.0013, 0.0004], c({ aplat: [Z, 0.72], matiere: 'queue', k: 0.0025 })),
    // Nageoires du dessus et du dessous : lames minces au bord arrondi.
    ellipsoide([-0.0185, 0.0024, 0], [0.0135, 0.0044, 0.00042], c({ rot: [0, 0, 0.04], matiere: 'nageoire', k: 0.0008 })),
    ellipsoide([-0.0195, -0.0014, 0], [0.0125, 0.0036, 0.00042], c({ rot: [0, 0, -0.03], matiere: 'nageoire', k: 0.0008 })),
    // Yeux saillants, narines, bouche, spiracle (sortie d'eau) à gauche.
    COTES.map((s) => ellipsoide([0.0088, 0.0043, 0.0042 * s], [0.0014, 0.0013, 0.0013], c({ matiere: 'oeil', k: 0.0005 }))),
    COTES.map((s) => ellipsoide([0.0142, 0.0014, 0.0016 * s], [0.0004, 0.0004, 0.0003], c({ op: '-', k: 0.0002 }))),
    ellipsoide([0.0146, -0.0026, 0], [0.0012, 0.0005, 0.0018], c({ op: '-', k: 0.0004 })),
    cone([-0.0002, -0.001, 0.0068], [-0.0026, -0.0006, 0.0076], 0.0011, 0.0008, c({ k: 0.0012 })),
  ];
}

const hex = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16) / 255);
const mix = (a, b, k) => a.map((v, i) => v + (b[i] - v) * k);
const T = { dos: hex('#4a3f2a'), ventre: hex('#a9a184'), tache: hex('#2a2418'), queue: hex('#75684a'), nageoire: hex('#9b9274'), oeil: hex('#120f0b'), or: hex('#b8963e') };
function couleur([x, y, z], mat) {
  let k = mix(T.ventre, T.dos, lisse(-0.0035, 0.0005, y));
  k = mix(k, T.queue, mat.queue ?? 0);
  k = mix(k, T.nageoire, (mat.nageoire ?? 0) * 0.9);
  // Mouchetures sombres et paillettes dorées.
  k = mix(k, T.tache, lisse(0.12, 0.4, perlin3(x * 900, y * 900, z * 900)) * 0.6);
  k = mix(k, T.or, lisse(0.3, 0.5, perlin3(x * 1700 + 5, y * 1700, z * 1700)) * 0.35 * lisse(0.003, -0.001, y));
  if (mat.oeil > 0.5) k = mix(k, Math.hypot(x - 0.0088, (y - 0.0046) * 1.3) < 0.0009 ? T.oeil : T.or, 0.95);
  return k;
}
const TETARD = {
  nom: 'tetard',
  pas: 0.16,
  triangles: 7000,
  erreur: 0.002,
  poidsCouleur: 0.15,
  os: ['corps'],
  matieres: ['peau', 'queue', 'nageoire', 'oeil'],
  occlusion: { pas: 0.0006, n: 5, force: 1.1, etalon: true },
  influences: { douceur: 0.0008 },
  formes,
  couleur,
};
export default TETARD;
