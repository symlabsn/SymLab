'use client';
// Utérus de grossesse ouvert, placenta, poche des eaux, cordon et bébé sculpté (sculpture/anatomie/foetus-humain.js).
// Repère : axe de l'utérus en y, col vers -y, ouverture vers +z ; 9 unités pour 1 m quand k = 1 (à terme).
import { useMemo, useRef } from 'react';
import * as THREE from 'three';
import { useAnime } from '../figures/Objets3D';
import { membrane } from '../reproduction/gametes3d';
import { fbm3 } from './bruit';
import { boyau } from './corps';
import { bosseler } from './geometrie';
import { useSculpture } from './sculpture/charger';

export const K_BEBE = 9;
const { smoothstep } = THREE.MathUtils;
/** Rayon intérieur et extérieur de l'utérus et du passage, selon la hauteur ; `col` : ouverture de 0 à 1. */
function rayons(y, col) {
  const corps = 1.62 * Math.sqrt(Math.max(0, 1 - (y / 2.05) ** 2));
  const cou = 0.05 + 0.8 * col;
  const w = smoothstep(-y, 1.15, 1.95);
  const canal = smoothstep(-y, 2.3, 2.5);
  const r = (corps * (1 - w) + cou * w) * (1 - canal) + (0.34 + 0.5 * col) * canal;
  return [r, r + 0.17 + 0.2 * w * (1 - canal) * (1 - 0.6 * col) - 0.05 * canal];
}
const [MUSCLE, CANAL] = [new THREE.Color('#c8645b'), new THREE.Color('#e3a198')];
function geoUterus(col, avecCanal) {
  const [N, M] = [70, 48];
  const [a0, a1] = [1.0, Math.PI * 2 - 1.0];
  const ys = Array.from({ length: N + 1 }, (_, i) => 2.05 - (i / N) * (avecCanal ? 5.2 : 4.35));
  const [pos, coul, idx] = [[], [], []];
  const c = new THREE.Color();
  const pt = (y, r, a) => { pos.push(Math.sin(a) * r, y, Math.cos(a) * r); c.copy(MUSCLE).lerp(CANAL, smoothstep(-y, 2.25, 2.5)).multiplyScalar(0.86 + 0.28 * fbm3(Math.sin(a) * 3, y * 3, Math.cos(a) * 3)); coul.push(c.r, c.g, c.b); };
  for (const q of [0, 1]) for (const y of ys) { const r = q ? rayons(y, col)[1] * (y > 2 ? 0.55 : 1) : rayons(y, col)[0]; for (let j = 0; j <= M; j++) pt(q && y > 2 ? y + 0.16 : y, q && y > 2 ? 0.02 : r, a0 + (j / M) * (a1 - a0)); }
  const L = M + 1;
  for (const q of [0, 1]) for (let i = 0; i < N; i++) for (let j = 0; j < M; j++) { const k = q * (N + 1) * L + i * L + j; if (q) idx.push(k, k + L, k + 1, k + 1, k + L, k + L + 1); else idx.push(k, k + 1, k + L, k + 1, k + L + 1, k + L); }
  // tranches
  for (const a of [a0, a1]) { const b = pos.length / 3; ys.forEach((y) => { const [r, R] = rayons(y, col); pt(y, r, a); pt(y > 2 ? y + 0.16 : y, y > 2 ? 0.02 : R, a); }); for (let i = 0; i < N; i++) { const k = b + i * 2; idx.push(k, k + 1, k + 2, k + 1, k + 3, k + 2); } }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute('color', new THREE.Float32BufferAttribute(coul, 3));
  g.setIndex(idx);
  g.computeVertexNormals();
  return g;
}
/** Utérus coupé devant ; `col` 0 à 1, `canal` : montre aussi le passage vers l'extérieur, `contracte` : il se serre. */
export function UterusOuvert({ col = 0, canal = false, contracte = 0 }) {
  const pas = Math.round(col * 25) / 25;
  const geo = useMemo(() => geoUterus(pas, canal), [pas, canal]);
  const ref = useRef();
  useAnime((t) => { const k = contracte * Math.max(0, Math.sin(t * 1.5)) ** 2; ref.current.scale.set(1 - 0.05 * k, 1 - 0.025 * k, 1 - 0.05 * k); });
  return <mesh ref={ref} geometry={geo} castShadow receiveShadow><meshPhysicalMaterial vertexColors roughness={0.5} clearcoat={0.45} side={THREE.DoubleSide} /></mesh>;
}
export function Bebe({ vif = 1, ...props }) {
  const { donnees } = useSculpture('foetus-humain');
  const mat = useMemo(() => new THREE.MeshPhysicalMaterial({ vertexColors: true, roughness: 0.55, clearcoat: 0.25, clearcoatRoughness: 0.5 }), []);
  const ref = useRef();
  useAnime((t) => { ref.current.rotation.z = Math.sin(t * 0.7) * 0.02 * vif; ref.current.position.y = Math.sin(t * 0.9) * 0.003 * vif; });
  return <group {...props}><group ref={ref}>{donnees && <mesh geometry={donnees.geo} material={mat} position={[0, -0.13, 0]} castShadow receiveShadow />}</group></group>;
}
export function Placenta(props) {
  const geo = useMemo(() => bosseler(new THREE.IcosahedronGeometry(1, 14), 0.16, 3.4, 5), []);
  return <group {...props}><mesh geometry={geo} scale={[0.85, 0.2, 0.8]} castShadow receiveShadow><meshPhysicalMaterial color="#8f1d2a" roughness={0.45} clearcoat={0.6} /></mesh></group>;
}
/** Cordon : gaine claire et vaisseaux enroulés (deux bleus, un rouge). */
export function Cordon({ pts, r = 0.075 }) {
  const cle = JSON.stringify(pts.map((p) => p.map((v) => +v.toFixed(2))));
  const geos = useMemo(() => {
    const c = new THREE.CatmullRomCurve3(JSON.parse(cle).map((p) => new THREE.Vector3(...p)));
    const n = 60;
    const f = c.computeFrenetFrames(n);
    const brin = (d) => Array.from({ length: n + 1 }, (_, i) => { const a = i * 0.55 + d; return c.getPoint(i / n).addScaledVector(f.normals[i], Math.cos(a) * r * 0.75).addScaledVector(f.binormals[i], Math.sin(a) * r * 0.75).toArray(); });
    return [[boyau(JSON.parse(cle), r, 80, 12), '#ecd3cb'], ...[[0, '#5a6fb8'], [2.1, '#5a6fb8'], [4.2, '#c4312c']].map(([d, k]) => [boyau(brin(d), r * 0.42, 140, 8), k])];
  }, [cle, r]);
  return geos.map(([g, c], i) => <mesh key={i} geometry={g} castShadow><meshPhysicalMaterial color={c} roughness={0.35} clearcoat={0.7} /></mesh>);
}
export function PocheDesEaux({ visible = true, ...props }) {
  const m = useMemo(() => membrane('#ffe3d6', { force: 0.45, fond: 0.05 }), []);
  return visible ? <mesh material={m} renderOrder={6} {...props}><sphereGeometry args={[1, 56, 40]} /></mesh> : null;
}
