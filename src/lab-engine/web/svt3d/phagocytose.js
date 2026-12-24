// Film de la phagocytose : place du microbe et forme de la cellule (partagé par la 3D et la 2D). Film de 0 à 1.
import * as THREE from 'three';
import { fbm3, lisse } from './bruit';

export const SORTIE = new THREE.Vector3(-0.32, 0.9, 0.3).normalize();
export const COQUES = [[0, 0, 0.06], [0.24, 0.1, -0.04], [-0.2, 0.16, 0], [0.06, -0.24, 0], [-0.2, -0.14, 0.1], [0.05, 0.27, 0.1], [0.22, -0.15, 0.13]];
/** Centre du groupe de microbes, puis de la poche qui le contient. */
export function placeMicrobe(s, v = new THREE.Vector3()) {
  const x = 2.05 - 0.68 * lisse(0, 0.17, s) - 0.1 * lisse(0.17, 0.3, s) - 0.82 * lisse(0.36, 0.56, s);
  const va = lisse(0.8, 0.9, s); const k = 0.45 + 0.42 * va;
  v.set(x, 1.12 * (1 - lisse(0, 0.17, s)) ** 1.3, 0.1);
  return va > 0 ? v.lerp(new THREE.Vector3(SORTIE.x * k, SORTIE.y * k, SORTIE.z * k), va) : v;
}
/** Rayon de la cellule dans la direction n : cuvette et bourrelets autour du microbe, ouverture au moment du rejet. */
export function rayonCellule(n, s, t) {
  const c = lisse(0.3, 0.46, s); const f = lisse(0.45, 0.56, s); const fin = 1 - lisse(0.55, 0.63, s);
  const a = Math.acos(Math.min(1, Math.max(-1, n.x))); let r = 1 + 0.075 * fbm3(n.x * 1.9 + t * 0.13, n.y * 1.9 - t * 0.1, n.z * 1.9, 3);
  r += 0.1 * lisse(0.02, 0.2, s) * (1 - c) * Math.exp(-((a / 0.7) ** 2));
  r -= 0.6 * c * (1 - f) * (1 - lisse(0.3, 0.46, a));
  r += 0.5 * c * fin * Math.exp(-(((a - 0.52 * (1 - 0.8 * f)) / (0.17 + 0.1 * f)) ** 2)) * (1 - 0.45 * f);
  const o = lisse(0.86, 0.91, s) * (1 - lisse(0.96, 1, s));
  if (o > 0) { const b = Math.acos(Math.min(1, Math.max(-1, n.dot(SORTIE)))); r += o * (0.14 * Math.exp(-(((b - 0.42) / 0.13) ** 2)) - 0.42 * (1 - lisse(0.2, 0.38, b))); }
  return r;
}
