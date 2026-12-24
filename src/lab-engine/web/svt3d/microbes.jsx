'use client';
// Microbes en 3D (bibliothèque SVT), vus comme sous un très fort grossissement : protozoaires,
// bactéries, champignons, virus. Chaque modèle tient dans un rayon 1.
import { useMemo, useRef } from 'react';
import * as THREE from 'three';
import { useAnime } from '../figures/Objets3D';
import { alea, fbm3 } from './bruit';
import { boyau } from './corps';
import { bosseler } from './geometrie';

const phys = (color, o = {}) => <meshPhysicalMaterial color={color} roughness={0.32} clearcoat={0.8} clearcoatRoughness={0.25} {...o} />;
const clair = (color, opacity) => phys(color, { transparent: true, opacity, depthWrite: false });
/** Place n copies d'une géométrie ; `poser(o, t, i)` règle position, rotation, échelle. */
function Essaim({ n, geo, couleur, poser, opacite = 1 }) {
  const ref = useRef();
  const o = useMemo(() => new THREE.Object3D(), []);
  useAnime((t) => { for (let i = 0; i < n; i++) { poser(o, t, i); o.updateMatrix(); ref.current.setMatrixAt(i, o.matrix); } ref.current.instanceMatrix.needsUpdate = true; });
  return <instancedMesh ref={ref} args={[geo, undefined, n]} frustumCulled={false} castShadow={opacite === 1}>{opacite === 1 ? phys(couleur) : clair(couleur, opacite)}</instancedMesh>;
}
const pantoufle = (y) => 0.36 * Math.sqrt(Math.max(0, 1 - Math.abs(y) ** 2.6)) * (1 - 0.18 * y);
export function Paramecie() {
  const ref = useRef();
  const corps = useMemo(() => { const p = []; for (let i = 0; i <= 48; i++) { const y = -1 + i / 24; p.push(new THREE.Vector2(Math.max(0.0001, pantoufle(y)), y)); } const g = new THREE.LatheGeometry(p, 44); const a = g.attributes.position; for (let i = 0; i < a.count; i++) { const [x, y, z] = [a.getX(i), a.getY(i), a.getZ(i)]; const s = Math.exp(-(((y - 0.05) / 0.35) ** 2)) * Math.max(0, z) * 0.55; a.setXYZ(i, x + 0.07 * Math.sin(y * 2.4), y, z * 0.8 - s); } g.computeVertexNormals(); return g; }, []);
  const cil = useMemo(() => { const g = new THREE.CylinderGeometry(0.003, 0.007, 0.13, 5); g.translate(0, 0.065, 0); return g; }, []);
  const cils = useMemo(() => { const r = alea(3); return Array.from({ length: 420 }, () => { const y = -0.97 + 1.94 * r(); const a = r() * 6.283; const R = pantoufle(y); return [Math.cos(a) * R + 0.07 * Math.sin(y * 2.4), y, Math.sin(a) * R * 0.8, a, y]; }); }, []);
  const grains = useMemo(() => { const r = alea(8); return Array.from({ length: 26 }, () => { const y = (r() - 0.5) * 1.5; const a = r() * 6.28; const R = pantoufle(y) * 0.65 * r(); return [Math.cos(a) * R, y, Math.sin(a) * R, 0.03 + r() * 0.04]; }); }, []);
  useAnime((t) => { ref.current.rotation.y = t * 0.5; ref.current.position.y = Math.sin(t * 0.6) * 0.05; });
  const v = useMemo(() => new THREE.Vector3(), []);
  const haut = useMemo(() => new THREE.Vector3(0, 1, 0), []);
  return (
    <group rotation={[0, 0, -0.55]} scale={0.85}><group ref={ref}>
      <mesh geometry={corps}>{clair('#bfe6d2', 0.46)}</mesh>
      <Essaim n={cils.length} geo={cil} couleur="#e6fff2" poser={(o, t, i) => { const [x, y, z, a] = cils[i]; o.position.set(x, y, z); v.set(Math.cos(a), y * 0.9 + 0.55 * Math.sin(t * 9 + y * 7), Math.sin(a)).normalize(); o.quaternion.setFromUnitVectors(haut, v); o.scale.setScalar(1); }} />
      <mesh position={[0.02, 0.02, -0.05]} scale={[0.13, 0.2, 0.12]}><sphereGeometry args={[1, 26, 18]} />{phys('#7d3f8c')}</mesh><mesh position={[0.15, 0.1, 0]} scale={0.05}><sphereGeometry args={[1, 16, 12]} />{phys('#5a2a78')}</mesh>
      {[-0.55, 0.55].map((y) => <mesh key={y} position={[0.02, y, 0]} scale={0.11}><sphereGeometry args={[1, 20, 14]} />{clair('#eafaff', 0.75)}</mesh>)}
      {grains.map(([x, y, z, s], i) => <mesh key={i} position={[x, y, z]} scale={s}><sphereGeometry args={[1, 10, 8]} />{phys(i % 3 ? '#8cba5a' : '#c79a4a')}</mesh>)}
    </group></group>
  );
}
export function Amibe() {
  const geo = useMemo(() => new THREE.IcosahedronGeometry(0.72, 24), []);
  const base = useMemo(() => geo.attributes.position.array.slice(), [geo]);
  const der = useRef(-1);
  useAnime((t) => {
    if (Math.abs(t - der.current) < 0.05) return;
    der.current = t;
    const p = geo.attributes.position;
    for (let i = 0; i < p.count; i++) { const [x, y, z] = [base[i * 3], base[i * 3 + 1], base[i * 3 + 2]]; const b = fbm3(x * 1.5 + t * 0.11, y * 1.5 - t * 0.07, z * 1.5, 3); const k = 0.82 + 0.75 * Math.max(0, b) + 0.2 * b; p.setXYZ(i, x * k * 1.12, y * k, z * k * 0.5); }
    p.needsUpdate = true;
    geo.computeVertexNormals();
  });
  const grains = useMemo(() => { const r = alea(5); return Array.from({ length: 40 }, () => { const a = r() * 6.28; const d = Math.sqrt(r()) * 0.5; return [Math.cos(a) * d, Math.sin(a) * d, (r() - 0.5) * 0.3, 0.02 + r() * 0.035]; }); }, []);
  return <group><mesh geometry={geo}>{clair('#cdd9b0', 0.55)}</mesh><mesh position={[0.12, 0.06, 0]} scale={[0.2, 0.18, 0.13]}><sphereGeometry args={[1, 26, 18]} />{phys('#7d3f8c')}</mesh><mesh position={[-0.28, -0.16, 0]} scale={0.12}><sphereGeometry args={[1, 18, 14]} />{phys('#c8372d')}</mesh>{grains.map(([x, y, z, s], i) => <mesh key={i} position={[x, y, z]} scale={s}><sphereGeometry args={[1, 8, 6]} />{phys('#a7b06a')}</mesh>)}</group>;
}
const BATON = new THREE.CapsuleGeometry(0.085, 0.36, 8, 18);
function Batonnets({ n = 24, couleur, spore = false, chaine = false, graine = 4 }) {
  const l = useMemo(() => { const r = alea(graine); const q = []; while (q.length < n) { const a = r() * 6.28; const d = Math.sqrt(r()) * 0.82; const t = r() * 3.14; const x = Math.cos(a) * d; const y = Math.sin(a) * d; const s = 0.8 + r() * 0.35; const w = r() * 6; const z = (r() - 0.5) * 0.4; q.push([x, y, z, t, s, w]); if (chaine && q.length < n) q.push([x - Math.sin(t) * 0.54 * s, y + Math.cos(t) * 0.54 * s, z, t + 0.12, s, w]); } return q; }, [n, chaine, graine]);
  const place = (o, t, i, k = 0) => { const [x, y, z, a, s, w] = l[i]; const b = a + Math.sin(t * 0.7 + w) * 0.1; const [X, Y] = [x + Math.sin(t * 0.5 + w) * 0.025, y + Math.cos(t * 0.6 + w) * 0.025]; o.rotation.set(0, 0, b); o.position.set(X - Math.sin(b) * k * s, Y + Math.cos(b) * k * s, z); o.scale.setScalar(s); };
  return <group>{<Essaim n={n} geo={BATON} couleur={couleur} poser={(o, t, i) => place(o, t, i)} />}{spore && <Essaim n={n} geo={BOULE} couleur="#f4e9b8" poser={(o, t, i) => { place(o, t, i, 0.26); o.scale.multiplyScalar(0.145); }} />}</group>;
}
const BOULE = new THREE.SphereGeometry(1, 22, 16);
export const Lactobacille = () => <Batonnets n={26} couleur="#6d7fd8" chaine />;
export const BacilleTetanos = () => <Batonnets n={17} couleur="#b0558e" spore graine={12} />;
export function Staphylocoque() {
  const l = useMemo(() => { const r = alea(2); const q = []; for (const [cx, cy, n] of [[-0.3, 0.2, 17], [0.42, -0.3, 13], [0.35, 0.5, 6]]) for (let i = 0; i < n; i++) { const a = i * 2.4; const d = 0.125 * Math.sqrt(i) * 1.02; q.push([cx + Math.cos(a) * d, cy + Math.sin(a) * d, (r() - 0.5) * 0.2, 0.115 + r() * 0.012, r() * 6]); } return q; }, []);
  return <Essaim n={l.length} geo={BOULE} couleur="#e0a51f" poser={(o, t, i) => { const [x, y, z, s, w] = l[i]; o.position.set(x + Math.sin(t * 0.9 + w) * 0.008, y + Math.cos(t + w) * 0.008, z); o.rotation.set(0, 0, 0); o.scale.setScalar(s); }} />;
}
export function Levure() {
  const l = useMemo(() => [[-0.45, 0.3, 0.3], [0.32, 0.42, 0.26], [0.05, -0.35, 0.32], [0.62, -0.15, 0.22], [-0.6, -0.42, 0.22]], []);
  const b = useRef([]);
  useAnime((t) => b.current.forEach((g, i) => { if (!g) return; const u = (t * 0.06 + i * 0.23) % 1; const s = 0.18 + 0.6 * u; g.scale.setScalar(s); g.position.set(0, 0.95 + s * 0.75, 0); }));
  const Cel = () => <><mesh scale={[0.86, 1.08, 0.86]}><sphereGeometry args={[1, 32, 24]} />{clair('#f3dcae', 0.62)}</mesh><mesh position={[0.2, 0.25, 0]} scale={0.28}><sphereGeometry args={[1, 20, 14]} />{phys('#7d3f8c')}</mesh><mesh position={[-0.12, -0.3, 0]} scale={0.42}><sphereGeometry args={[1, 20, 14]} />{clair('#ffffff', 0.55)}</mesh></>;
  return l.map(([x, y, s], i) => <group key={i} position={[x, y, 0]} rotation={[0, 0, i * 1.3 - 0.7]} scale={s}><Cel /><group ref={(g) => { b.current[i] = g; }}><Cel /></group></group>);
}
export function Moisissure() {
  const { fils, spores } = useMemo(() => {
    const r = alea(7);
    const f = []; const s = [];
    for (let i = 0; i < 9; i++) { const y = -0.85 + r() * 0.5; const p = [[-1, y, (r() - 0.5) * 0.3]]; for (let k = 1; k <= 6; k++) p.push([-1 + k * 0.33, y + (r() - 0.5) * 0.22, (r() - 0.5) * 0.3]); f.push(boyau(p, 0.032, 50, 8)); }
    for (const [x, h] of [[-0.55, 0.35], [0, 0.6], [0.5, 0.25]]) {
      f.push(boyau([[x, -0.7, 0], [x + 0.03, -0.2, 0.04], [x, h - 0.2, 0.02]], 0.035, 30, 8));
      for (let b = -2; b <= 2; b++) { const [bx, by] = [x + b * 0.1, h]; f.push(boyau([[x, h - 0.22, 0.02], [x + b * 0.06, h - 0.1, 0.02], [bx, by, 0.02]], 0.026, 12, 7)); for (let k = 0; k < 5; k++) s.push([bx + b * 0.02 * k, by + 0.05 + k * 0.075, 0.02 + (r() - 0.5) * 0.03]); }
    }
    return { fils: f, spores: s };
  }, []);
  return <group>{fils.map((g, i) => <mesh key={i} geometry={g} castShadow>{phys('#e9efe4')}</mesh>)}<Essaim n={spores.length} geo={BOULE} couleur="#4f9a7a" poser={(o, t, i) => { const [x, y, z] = spores[i]; o.position.set(x + Math.sin(t + i) * 0.004, y, z); o.rotation.set(0, 0, 0); o.scale.setScalar(0.043); }} /></group>;
}
const POINTE = (() => { const g = new THREE.CylinderGeometry(0.045, 0.018, 0.17, 8); g.translate(0, 0.085, 0); return g; })();
export function VirusGrippe({ nombre = 5 }) {
  const l = useMemo(() => [[-0.38, 0.28, 0, 0.36], [0.42, 0.36, -0.05, 0.28], [0.25, -0.4, 0.05, 0.38], [-0.5, -0.5, -0.05, 0.24], [0.8, -0.1, 0, 0.18]].slice(0, nombre), [nombre]);
  const dirs = useMemo(() => Array.from({ length: 70 }, (_, i) => { const y = 1 - (2 * (i + 0.5)) / 70; const q = Math.sqrt(1 - y * y); const a = i * 2.39996; return new THREE.Vector3(q * Math.cos(a), y, q * Math.sin(a)); }), []);
  const noyau = useMemo(() => bosseler(new THREE.SphereGeometry(1, 28, 20), 0.03, 4, 2), []);
  const haut = useMemo(() => new THREE.Vector3(0, 1, 0), []);
  const v = useMemo(() => new THREE.Vector3(), []);
  const q = useMemo(() => new THREE.Quaternion(), []);
  const n = l.length * 70;
  const pose = (t, i) => { const [x, y, z, s] = l[i]; return [x + Math.sin(t * 0.5 + i * 2) * 0.03, y + Math.cos(t * 0.45 + i) * 0.03, z, s]; };
  const pointes = (pair) => <Essaim n={n} geo={POINTE} couleur={pair ? '#d8473b' : '#3f8fd6'} poser={(o, t, i) => { const k = Math.floor(i / 70); const [x, y, z, s] = pose(t, k); const d = dirs[i % 70]; q.setFromAxisAngle(haut, t * 0.25 + k); v.copy(d).applyQuaternion(q); o.position.set(x + v.x * s, y + v.y * s, z + v.z * s); o.quaternion.setFromUnitVectors(haut, v); o.scale.setScalar((i % 4 === 0) === pair ? 0.0001 : s * 2); }} />;
  return <group><Essaim n={l.length} geo={noyau} couleur="#b9a7d6" poser={(o, t, i) => { const [x, y, z, s] = pose(t, i); o.position.set(x, y, z); o.rotation.set(0, t * 0.25 + i, 0); o.scale.setScalar(s); }} />{pointes(true)}{pointes(false)}</group>;
}
const MODELES = { paramecie: Paramecie, amibe: Amibe, lactobacille: Lactobacille, staphylocoque: Staphylocoque, tetanos: BacilleTetanos, levure: Levure, moisissure: Moisissure, grippe: VirusGrippe };
export function ModeleMicrobe({ id, ...props }) { const M = MODELES[id]; return <group {...props}><M /></group>; }
