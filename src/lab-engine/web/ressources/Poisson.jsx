'use client';
// Thiof (mérou) : corps épais, grande bouche, nageoire dorsale épineuse, queue arrondie, taches sombres.
import { useFrame } from '@react-three/fiber';
import { useMemo, useRef } from 'react';
import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { TEMPS, useAmbiance } from '../svt3d/Ambiance';
import { fbm2, worley2 } from '../svt3d/bruit';
import { corps } from '../svt3d/geometrie';

const DOS = new THREE.Color('#5d4a37');
const FLANC = new THREE.Color('#a58a68');
const VENTRE = new THREE.Color('#d9cbb2');
const TACHE = new THREE.Color('#3b2c20');
/** Nageoire plate : contour (x, y) dans le plan z = 0. */
function lame(pts, couleur, { z = 0, tourne = [0, 0, 0], place = [0, 0, 0] } = {}) {
  const s = new THREE.Shape(pts.map(([x, y]) => new THREE.Vector2(x, y)));
  const g = new THREE.ShapeGeometry(s, 10).toNonIndexed();
  g.rotateX(tourne[0]).rotateY(tourne[1]).rotateZ(tourne[2]).translate(place[0], place[1], place[2] + z);
  g.deleteAttribute('uv');
  const c = new THREE.Color(couleur);
  const p = g.attributes.position;
  const col = new Float32Array(p.count * 3);
  for (let i = 0; i < p.count; i++) { const k = 0.8 + 0.3 * Math.abs(Math.sin(p.getX(i) * 46 + p.getY(i) * 30)); col.set([c.r * k, c.g * k, c.b * k], i * 3); }
  g.setAttribute('color', new THREE.BufferAttribute(col, 3));
  return g;
}
let geo = null;
/** Longueur ≈ 1, tête vers +x. */
export function geoThiof() {
  if (geo) return geo;
  const g = corps({
    points: [[-0.36, 0, 0], [-0.2, 0.004, 0], [0, 0, 0], [0.25, -0.012, 0], [0.47, -0.03, 0]],
    rayons: [[0.022, 0.05], [0.04, 0.075], [0.075, 0.135], [0.095, 0.17], [0.098, 0.17], [0.085, 0.14], [0.06, 0.09], [0.018, 0.03]],
    segments: 44,
    radial: 26,
  }).toNonIndexed();
  g.deleteAttribute('uv');
  const p = g.attributes.position;
  const col = new Float32Array(p.count * 3);
  const c = new THREE.Color();
  for (let i = 0; i < p.count; i++) {
    const [x, y, z] = [p.getX(i), p.getY(i), p.getZ(i)];
    const v = Math.min(1, Math.max(0, (y + 0.13) / 0.27));
    c.copy(VENTRE).lerp(FLANC, Math.min(1, v * 2.4)).lerp(DOS, Math.max(0, v - 0.55) * 1.9);
    const w = worley2(x * 11 + (z > 0 ? 5 : 0), y * 11, 0, 3);
    const d = Array.isArray(w) ? w[0] : (w.f1 ?? w);
    if (v > 0.25) c.lerp(TACHE, Math.max(0, 0.3 - d) * 1.9);
    c.multiplyScalar(0.9 + 0.2 * fbm2(x * 9, y * 9, { octaves: 3 }));
    // fente de la bouche et ouïe
    if (x > 0.36 && Math.abs(y + 0.045 + (0.47 - x) * 0.25) < 0.007) c.set('#3a2119');
    if (Math.abs(x - 0.22 + y * y * 2.2) < 0.007 && y < 0.09 && y > -0.13) c.multiplyScalar(0.5);
    col.set([c.r, c.g, c.b], i * 3);
  }
  g.setAttribute('color', new THREE.BufferAttribute(col, 3));
  const oeil = [1, -1].flatMap((s) => [['#e9d9a0', 0.022, 0], ['#15110d', 0.014, 0.012]].map(([h, r, dz]) => {
    const e = new THREE.SphereGeometry(r, 14, 10).toNonIndexed();
    e.deleteAttribute('uv');
    e.translate(0.335, 0.045, s * (0.058 + dz));
    const k = new THREE.Color(h);
    e.setAttribute('color', new THREE.BufferAttribute(new Float32Array(Array.from({ length: e.attributes.position.count }, () => [k.r, k.g, k.b]).flat()), 3));
    return e;
  }));
  const ailes = [
    lame([[-0.22, 0.06], [-0.24, 0.17], [-0.15, 0.2], [-0.05, 0.19], [0.02, 0.24], [0.1, 0.245], [0.17, 0.2], [0.19, 0.13], [0, 0.12]], '#6d573f'),
    lame([[-0.33, 0.045], [-0.42, 0.11], [-0.5, 0.1], [-0.53, 0], [-0.5, -0.1], [-0.42, -0.11], [-0.33, -0.045]], '#7a6248'),
    lame([[-0.2, -0.07], [-0.24, -0.19], [-0.15, -0.21], [-0.07, -0.12]], '#7a6248'),
    ...[1, -1].map((s) => lame([[0, 0], [-0.13, 0.06], [-0.19, 0], [-0.13, -0.07]], '#8a7050', { tourne: [0, s * 0.6, -0.2], place: [0.18, -0.05, s * 0.085] })),
    ...[1, -1].map((s) => lame([[0, 0], [-0.1, -0.11], [-0.03, -0.12]], '#6d573f', { tourne: [s * 0.35, 0, 0], place: [0.13, -0.15, s * 0.03] })),
  ];
  geo = mergeGeometries([g, ...oeil, ...ailes]);
  geo.computeVertexNormals();
  return geo;
}
let m = null;
export const matPoisson = () => (m ??= new THREE.MeshPhysicalMaterial({ vertexColors: true, roughness: 0.42, clearcoat: 0.5, side: THREE.DoubleSide }));
export function Poisson({ phase = 0 }) {
  const ref = useRef();
  const g = useMemo(geoThiof, []);
  const { anime } = useAmbiance();
  useFrame(() => { if (anime) ref.current.rotation.y = Math.sin(TEMPS.value * 3 + phase) * 0.12; });
  return <mesh ref={ref} geometry={g} material={matPoisson()} castShadow />;
}
