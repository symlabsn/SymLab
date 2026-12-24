'use client';
// Bras anatomique (bibliothèque SVT) : os, biceps qui se raccourcit et gonfle, triceps qui s'allonge, peau transparente, main qui tient un haltère.
import { useMemo, useRef } from 'react';
import * as THREE from 'three';
import { useAnime } from '../figures/Objets3D';
import { fbm3 } from './bruit';
import { Muscle } from './organes';

const cache = {};
const unique = (k, f) => (cache[k] ??= f());
const LB = 1.3; const LA = 1.12; // bras, avant-bras
/** Os long : fût mince, deux têtes renflées, surface légèrement irrégulière. */
const os = (cle, L, r, tete, pied, courbe = 0) => unique(cle, () => {
  const g = new THREE.CylinderGeometry(1, 1, 1, 36, 64); const p = g.attributes.position; const lisse = THREE.MathUtils.smoothstep;
  for (let i = 0; i < p.count; i++) {
    const [x, y, z] = [p.getX(i), p.getY(i), p.getZ(i)]; const u = 0.5 - y; const bout = u < 0.03 ? Math.sqrt(Math.max(0, u / 0.03)) : u > 0.97 ? Math.sqrt(Math.max(0, (1 - u) / 0.03)) : 1;
    const R = (r + (tete - r) * (1 - lisse(u, 0.03, 0.2)) + (pied - r) * lisse(u, 0.8, 0.96)) * bout * (1 + 0.12 * fbm3(x * 2 + L, u * 9, z * 2, 3)); const m = Math.hypot(x, z) || 1;
    p.setXYZ(i, (x / m) * Math.min(1, m) * R + courbe * Math.sin(Math.PI * u), -u * L, (z / m) * Math.min(1, m) * R * (u > 0.8 ? 1.25 : 1));
  }
  g.computeVertexNormals(); return g;
});
const matOs = () => unique('mat-os', () => new THREE.MeshPhysicalMaterial({ color: '#efe4cb', roughness: 0.55, clearcoat: 0.25, clearcoatRoughness: 0.5 }));
const matPeau = () => unique('mat-peau', () => new THREE.MeshPhysicalMaterial({ color: '#8a5a3d', transparent: true, opacity: 0.24, roughness: 0.3, clearcoat: 0.6, depthWrite: false, side: THREE.DoubleSide }));
const matMain = () => unique('mat-main', () => new THREE.MeshPhysicalMaterial({ color: '#754a31', roughness: 0.62, sheen: 0.3, sheenColor: new THREE.Color('#cfa58c') }));
const matFonte = () => unique('mat-fonte', () => new THREE.MeshStandardMaterial({ color: '#2b3038', metalness: 0.65, roughness: 0.42 }));
const gaine = (cle, pts) => unique(cle, () => new THREE.LatheGeometry(new THREE.CatmullRomCurve3(pts.map(([r, y]) => new THREE.Vector3(r, y, 0))).getPoints(48).map((v) => new THREE.Vector2(Math.max(0.001, v.x), v.y)), 48));
function Haltere() {
  return (
    <group rotation={[Math.PI / 2, 0, 0]}>
      <mesh material={matFonte()} castShadow><cylinderGeometry args={[0.045, 0.045, 0.98, 20]} /></mesh>
      {[-1, 1].map((s) => <group key={s}><mesh position={[0, s * 0.35, 0]} material={matFonte()} castShadow><cylinderGeometry args={[0.19, 0.19, 0.1, 6]} /></mesh><mesh position={[0, s * 0.44, 0]} material={matFonte()} castShadow><cylinderGeometry args={[0.15, 0.15, 0.08, 6]} /></mesh></group>)}
    </group>
  );
}
/** Main fermée autour d'une barre dirigée selon z. */
function Main() {
  const doigt = useMemo(() => new THREE.TorusGeometry(0.088, 0.04, 14, 30, Math.PI * 1.35), []); const paume = useMemo(() => { const g = new THREE.SphereGeometry(1, 36, 28); const p = g.attributes.position; for (let i = 0; i < p.count; i++) p.setXYZ(i, p.getX(i) * 0.075, p.getY(i) * 0.17, p.getZ(i) * 0.17 * (1 - 0.18 * p.getY(i))); g.computeVertexNormals(); return g; }, []);
  return (
    <group>
      <mesh geometry={paume} material={matMain()} position={[-0.1, 0.05, 0]} castShadow />
      <mesh material={matMain()} position={[-0.06, 0.22, 0]} castShadow><capsuleGeometry args={[0.082, 0.16, 10, 28]} /></mesh>
      {[-0.13, -0.045, 0.04, 0.12].map((z, i) => <group key={z} position={[0, 0, z]} rotation={[0, 0, -2.55 + i * 0.04]} scale={[1, 1, 1 + (i === 1 ? 0.04 : 0)]}><mesh geometry={doigt} material={matMain()} castShadow />{[[0, 0], [Math.PI * 1.35, 1]].map(([a, k]) => <mesh key={k} position={[0.088 * Math.cos(a), 0.088 * Math.sin(a), 0]} material={matMain()}><sphereGeometry args={[0.04, 16, 12]} /></mesh>)}</group>)}
      <mesh material={matMain()} position={[0.03, 0.115, 0.15]} rotation={[0.5, 0.2, -1.2]} castShadow><capsuleGeometry args={[0.038, 0.15, 10, 20]} /></mesh>
    </group>
  );
}
/**
 * Bras suspendu par l'épaule (origine), coude en bas, main vers +x. `flexions` : mouvements complets par minute (0 : immobile).
 * `angleRef` reçoit l'angle du coude à chaque image (rad, 0 : bras tendu).
 */
export function BrasAnatomique({ flexions = 0, angleRef = null, ...props }) {
  const avant = useRef(); const biceps = useRef(); const triceps = useRef(); const long = useRef(); const phase = useRef(0); const but = useRef(); but.current = flexions; const amp = useRef(0);
  const v = useMemo(() => [new THREE.Vector3(), new THREE.Vector3(), new THREE.Vector3(0, 1, 0), new THREE.Vector3()], []);
  /** Tend un muscle entre deux points ; il gonfle quand il se raccourcit. */
  const tendre = (g, a, b, L0, k) => { v[3].subVectors(a, b); const L = v[3].length(); g.position.addVectors(a, b).multiplyScalar(0.5); g.quaternion.setFromUnitVectors(v[2], v[3].normalize()); const s = k * (L0 / L) ** 1.25; g.scale.set(s, L / 1.12, s); };
  useAnime((_, dt) => {
    const d = Math.min(dt, 0.1); phase.current += (d * but.current * 2 * Math.PI) / 60; amp.current += ((but.current ? 1 : 0) - amp.current) * Math.min(1, d * 2.5);
    const a = 0.62 + 1.42 * amp.current * (0.5 - 0.5 * Math.cos(phase.current)); if (angleRef) angleRef.current = a;
    avant.current.rotation.z = a; const [s, c] = [Math.sin(a), Math.cos(a)];
    // Points d'attache dans le repère de l'épaule : (x, y) de l'avant-bras tourné autour du coude.
    const pt = (o, x, y) => o.set(x * c - y * s, -LB + x * s + y * c, 0);
    tendre(biceps.current, v[0].set(0.12, 0.02, 0), pt(v[1], 0.07, -0.24), 1.42, 0.98);
    tendre(triceps.current, v[0].set(-0.1, -0.12, 0), pt(v[1], -0.11, 0.06), 1.2, 0.8);
    tendre(long.current, v[0].set(0.1, -LB + 0.22, 0.02), pt(v[1], 0.05, -0.92), 1.1, 0.5);
  });
  return (
    <group {...props}>
      <mesh geometry={os('humerus', LB, 0.066, 0.15, 0.12)} material={matOs()} castShadow />
      <group ref={biceps}><Muscle /></group><group ref={triceps}><Muscle /></group><group ref={long}><Muscle /></group>
      <mesh geometry={gaine('peau-bras', [[0.02, 0.3], [0.18, 0.27], [0.31, 0.12], [0.36, -0.12], [0.365, -0.5], [0.31, -0.9], [0.23, -1.18], [0.2, -1.38], [0.12, -1.5], [0.02, -1.53]])} material={matPeau()} position={[0.03, 0, 0]} renderOrder={8} />
      <group ref={avant} position={[0, -LB, 0]}>
        <mesh geometry={os('ulna', LA - 0.1, 0.045, 0.095, 0.05, -0.03)} material={matOs()} position={[-0.035, 0.09, -0.06]} castShadow /><mesh geometry={os('radius', LA - 0.14, 0.045, 0.07, 0.085, 0.04)} material={matOs()} position={[0.045, 0.0, 0.06]} castShadow />
        <mesh geometry={gaine('peau-avant', [[0.02, 0.2], [0.13, 0.17], [0.205, 0.05], [0.245, -0.15], [0.225, -0.42], [0.15, -0.76], [0.105, -0.94]])} material={matPeau()} renderOrder={8} />
        <group position={[0.06, -LA - 0.1, 0]}><Main /><Haltere /></group>
      </group>
    </group>
  );
}
