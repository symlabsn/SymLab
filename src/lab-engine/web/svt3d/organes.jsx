'use client';
// Organes isolés, en volume (bibliothèque SVT) : cerveau, poumons, anses d'intestin, muscle, rein. Taille ≈ 1 unité.
import { useMemo, useRef } from 'react';
import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { useAnime } from '../figures/Objets3D';
import { fbm3 } from './bruit';
import { boyau } from './corps';

const cache = {};
const unique = (k, f) => (cache[k] ??= f());
const deformer = (g, f) => { const p = g.attributes.position; const n = g.attributes.normal; const col = new Float32Array(p.count * 3); const c = new THREE.Color(); for (let i = 0; i < p.count; i++) { const [q, t] = f(p.getX(i), p.getY(i), p.getZ(i), n.getX(i), n.getY(i), n.getZ(i)); p.setXYZ(i, ...q); c.set(t[0]).lerp(new THREE.Color(t[1]), t[2]); col.set([c.r, c.g, c.b], i * 3); } g.setAttribute('color', new THREE.BufferAttribute(col, 3)); g.computeVertexNormals(); return g; };
/** Cerveau vu de face un peu de côté : deux hémisphères à replis, cervelet, tronc. */
const cerveau = () => unique('cerveau', () => {
  const demi = (s) => deformer(new THREE.SphereGeometry(1, 96, 72), (x, y, z) => {
    const w = fbm3(x * 1.7 + 5 * s, y * 1.7, z * 1.7, 3) * 2.2;
    const pli = Math.abs(Math.sin((x * 1.3 + y * 1.1 + z * 1.7 + w) * 7.5));
    const k = 1 - 0.1 * Math.pow(1 - pli, 2.2);
    const X = x * s < 0 ? x * 0.1 : x;
    return [[(X * 0.36 * k + s * 0.012), (y * 0.34 + (y < -0.3 ? 0.03 : 0)) * k, z * 0.45 * k], ['#e9b3a4', '#a4564f', Math.pow(1 - pli, 2) * 0.85]];
  });
  const bas = deformer(new THREE.SphereGeometry(1, 48, 36), (x, y, z) => { const pli = Math.abs(Math.sin(y * 16)); return [[x * 0.24, -0.27 + y * 0.13 * (0.94 + 0.06 * pli), -0.24 + z * 0.17], ['#dd9f90', '#98504a', (1 - pli) * 0.8]]; });
  const tronc = deformer(new THREE.CylinderGeometry(0.07, 0.055, 0.34, 24, 6), (x, y, z) => [[x, y - 0.4, z - 0.1 + y * 0.12], ['#ecc9b4', '#c98f7c', 0.2]]);
  return mergeGeometries([demi(1), demi(-1), bas, tronc].map((g) => g.toNonIndexed()));
});
const poumon = (s) => unique(`poumon${s}`, () => deformer(new THREE.SphereGeometry(1, 72, 60), (x, y, z) => {
  const haut = Math.max(0, y);
  const scissure = Math.exp(-(((y + 0.15 - x * s * 0.35) / 0.045) ** 2));
  const creux = x * s < 0 ? 0.62 : 1;
  const k = (1 - haut * haut * 0.45) * (1 - 0.05 * scissure) * (0.97 + 0.06 * fbm3(x * 3, y * 3, z * 3, 3));
  return [[x * 0.4 * k * creux, Math.max(y * 0.6, -0.42 + x * s * -0.1 - 0.06 * (1 - z * z)), z * 0.3 * k], ['#eeb4a9', '#c26e68', Math.min(1, scissure * 0.8 + fbm3(x * 9, y * 9, z * 9, 2) * 0.35)]];
}));
const trachee = () => unique('trachee', () => mergeGeometries([boyau([[0, 0.95, 0], [0, 0.6, 0], [0, 0.34, -0.02]], (u) => 0.055 + Math.sin(u * 70) * 0.005, 60, 14), ...[1, -1].map((s) => boyau([[0, 0.36, -0.02], [s * 0.1, 0.24, 0], [s * 0.26, 0.12, 0]], (u) => 0.045 - u * 0.018 + Math.sin(u * 40) * 0.003, 30, 12))]));
const intestin = () => unique('intestin', () => { const l = [[-0.34, 0.36, 0]]; for (let j = 0; j < 5; j++) for (let i = -3; i <= 3; i++) l.push([(j % 2 ? -1 : 1) * i * 0.105, 0.27 - j * 0.135 + 0.035 * Math.sin(i * 2.1), 0.1 * Math.cos(i * 1.6 + j)]); l.push([0.38, -0.36, 0]); return boyau(l, (u) => 0.064 + Math.sin(u * 210) * 0.0035, 420, 14); });
/** Muscle du mollet ou du bras : fuseau strié, tendons nacrés aux deux bouts. */
const muscle = () => unique('muscle', () => { const g = new THREE.CylinderGeometry(1, 1, 1, 56, 60); return deformer(g, (x, y, z) => { const v = y * 1.12; const a = Math.atan2(z, x); const u = (v / 1.12 + 0.5); const r = 0.05 + 0.2 * Math.pow(Math.sin(Math.PI * Math.min(1, Math.max(0, (u - 0.12) / 0.76))), 0.9) * (u > 0.12 && u < 0.88 ? 1 : 0); const f = Math.abs(Math.sin(a * 9 + v * 2)); const m = Math.hypot(x, z); return [[Math.cos(a) * r * m * (0.95 + 0.05 * f), v, Math.sin(a) * r * m * 0.85 * (0.95 + 0.05 * f)], ['#f0e2cc', f > 0.35 ? '#b5352e' : '#8a231f', THREE.MathUtils.smoothstep(r, 0.07, 0.14)]]; }); });
const mat = () => unique('mat', () => new THREE.MeshPhysicalMaterial({ vertexColors: true, roughness: 0.42, clearcoat: 0.5, clearcoatRoughness: 0.35 }));

export const Cerveau = (p) => <mesh geometry={cerveau()} material={mat()} castShadow {...p} />;
export const Muscle = (p) => <mesh geometry={muscle()} material={mat()} castShadow {...p} />;
export const Intestin = (p) => <mesh geometry={intestin()} castShadow {...p}><meshPhysicalMaterial color="#e0917f" roughness={0.4} clearcoat={0.55} clearcoatRoughness={0.3} /></mesh>;
/** Paire de poumons qui respirent (`parMinute`). */
export function Poumons({ parMinute = 15, ample = 0.035, ...props }) {
  const g = useRef();
  const phase = useRef(0);
  useAnime((_, dt) => { phase.current += (Math.min(dt, 0.1) * parMinute * Math.PI * 2) / 60; const s = 1 + ample * Math.sin(phase.current); g.current.children.forEach((m) => m.scale.set(s, 1 + (s - 1) * 0.6, s)); });
  const tr = useMemo(() => new THREE.MeshPhysicalMaterial({ color: '#ece3d2', roughness: 0.45, clearcoat: 0.3 }), []);
  return (
    <group {...props}>
      <group ref={g}>{[1, -1].map((s) => <mesh key={s} geometry={poumon(s)} material={mat()} position={[s * 0.36, 0, 0]} castShadow />)}</group>
      <mesh geometry={trachee()} material={tr} castShadow />
    </group>
  );
}
