// Molécules de l'atelier « L'énergie pendant l'effort » : modèles compacts (carbone noir, oxygène rouge, hydrogène blanc). Rayon ≈ 1.
import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';

const C = '#2a2d33'; const O = '#e0352b'; const H = '#f4f6f8';
const cache = {};
const boules = (cle, l) => () => (cache[cle] ??= mergeGeometries(l.map(([c, r, x, y, z = 0]) => { const g = new THREE.SphereGeometry(r, 20, 14); g.translate(x, y, z); const k = new THREE.Color(c); g.setAttribute('color', new THREE.BufferAttribute(new Float32Array(g.attributes.position.count * 3).map((_, i) => [k.r, k.g, k.b][i % 3]), 3)); return g; })));
export const geoO2 = boules('O2', [[O, 0.68, -0.42, 0], [O, 0.68, 0.42, 0]]);
export const geoCO2 = boules('CO2', [[C, 0.6, 0, 0], [O, 0.54, -0.72, 0], [O, 0.54, 0.72, 0]]);
export const geoEau = boules('H2O', [[O, 0.7, 0, 0], [H, 0.42, -0.58, 0.44], [H, 0.42, 0.58, 0.44]]);
/** Glucose : anneau de cinq carbones et un oxygène, entouré d'oxygènes et d'hydrogènes. */
export const geoGlucose = boules('glucose', [...Array.from({ length: 6 }, (_, i) => [i === 5 ? O : C, 0.33, 0.52 * Math.cos((i * Math.PI) / 3), 0.52 * Math.sin((i * Math.PI) / 3)]), ...Array.from({ length: 5 }, (_, i) => [i === 4 ? C : O, 0.27, 0.95 * Math.cos((i * Math.PI) / 3), 0.95 * Math.sin((i * Math.PI) / 3), i % 2 ? 0.22 : -0.22]), ...Array.from({ length: 6 }, (_, i) => [H, 0.17, 0.72 * Math.cos((i * Math.PI) / 3 + 0.4), 0.72 * Math.sin((i * Math.PI) / 3 + 0.4), i % 2 ? -0.38 : 0.38])]);
export const mole = (() => { let m = null; return () => (m ??= new THREE.MeshPhysicalMaterial({ vertexColors: true, roughness: 0.3, clearcoat: 0.8 })); })();
