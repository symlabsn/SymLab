'use client';
// Chromosomes en X (deux filaments jumeaux unis au centromère), bandes de coloration, longueurs relatives réelles.
import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { CHROMOSOMES } from '@/lab-engine/models/heredite/modele';
import { alea } from './bruit';

const cache = new Map();
let mat;
export const matChromosome = () => (mat ??= new THREE.MeshPhysicalMaterial({ vertexColors: true, roughness: 0.42, clearcoat: 0.5, clearcoatRoughness: 0.35 }));
export const hauteurChromosome = (id) => 0.18 + (CHROMOSOMES[id][0] / 249) * 0.82;
/** Géométrie d'un chromosome, bas posé sur y = 0 ; hauteur de 0,3 à 1. */
export function geoChromosome(id, teintes = ['#f0dcf4', '#7a3f9a']) {
  const cle = `${id}${teintes.join()}`;
  if (cache.has(cle)) return cache.get(cle);
  const H = hauteurChromosome(id);
  const cen = 1 - CHROMOSOMES[id][1];
  const r = alea(id === 'X' ? 77 : id === 'Y' ? 91 : Number(id) * 13 + 5);
  const bandes = [];
  for (let y = 0; y < 1; ) { const h = (0.03 + r() * 0.06) / H; bandes.push([y, y + h, r()]); y += h; }
  const [c0, c1] = teintes.map((t) => new THREE.Color(t));
  const [NS, NR] = [44, 10];
  const parts = [1, -1].map((s) => {
    const p = []; const col = []; const idx = [];
    for (let i = 0; i <= NS; i++) {
      const t = i / NS;
      const y = t * H;
      const d = Math.abs(t - cen) * H;
      const pince = Math.exp(-((d / 0.05) ** 2));
      const bout = Math.min(y, H - y);
      const R = 0.05 * Math.sqrt(Math.max(0.0001, 1 - Math.max(0, 1 - bout / 0.05) ** 2)) * (1 - 0.38 * pince);
      const x = s * (0.03 + 0.042 * Math.min(1, d / 0.12) + 0.018 * Math.min(1, d / 0.4));
      const b = bandes.find((q) => t >= q[0] && t < q[1]) ?? bandes.at(-1);
      const k = b[2] > 0.45 ? 0.45 + 0.55 * b[2] : 0.12 * b[2];
      const c = c0.clone().lerp(c1, Math.max(k, pince * 0.8));
      for (let j = 0; j < NR; j++) { const a = (j / NR) * Math.PI * 2; const g = 1 + 0.06 * Math.sin(i * 2.3 + j * 1.7); p.push(x + Math.cos(a) * R * g, y, Math.sin(a) * R * g); col.push(c.r, c.g, c.b); if (i < NS) { const q = i * NR + j; const n = i * NR + ((j + 1) % NR); idx.push(q, q + NR, n, n, q + NR, n + NR); } }
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3));
    g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3));
    g.setIndex(idx);
    g.computeVertexNormals();
    return g;
  });
  const geo = mergeGeometries(parts);
  cache.set(cle, geo);
  return geo;
}
/** Plusieurs chromosomes fixes [id, x, y, z, échelle, rotation z] en un seul maillage. */
export function fondreChromosomes(liste) {
  return liste.length ? mergeGeometries(liste.map(([id, x, y, z, e = 1, a = 0]) => geoChromosome(id).clone().applyMatrix4(new THREE.Matrix4().compose(new THREE.Vector3(x, y, z), new THREE.Quaternion().setFromEuler(new THREE.Euler(0, 0, a)), new THREE.Vector3(e, e, e))))) : null;
}
export const Chromosome = ({ id, teintes, ...props }) => <mesh geometry={geoChromosome(id, teintes)} material={matChromosome()} castShadow receiveShadow {...props} />;
