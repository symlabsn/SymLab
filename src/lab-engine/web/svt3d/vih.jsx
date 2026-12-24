'use client';
// VIH et cellules géantes (bibliothèque SVT) : virus ouvert (enveloppe à boutons, capsule, deux brins), quatre cellules avec
// leurs récepteurs, cycle du virus de 0 à 5 : approche, fixation, entrée, copie, sortie, destruction. Tailles non à l'échelle.
import { useMemo, useRef } from 'react';
import * as THREE from 'three';
import { useAnime } from '../figures/Objets3D';
import { alea, fbm3, lisse } from './bruit';
import { geoAnticorps } from './anticorps';
import { noyau } from './cellules-sang';
import { boyau } from './corps';
import { fusionner } from './geometrie';
import { globule } from './loupe';
import { materiauVerre } from './verrerie';

const cache = {};
const unique = (k, f) => (cache[k] ??= f());
export const TEINTE_VIH = { enveloppe: '#e58373', bouton: '#a8281f', capside: '#7a4bb0', brin: '#ffc83d', recepteur: '#1f9d5c' };
const Y = new THREE.Vector3(0, 1, 0);
const fibonacci = (n) => Array.from({ length: n }, (_, i) => { const b = Math.acos(1 - (2 * (i + 0.5)) / n); const a = i * 2.39996; return new THREE.Vector3(Math.sin(b) * Math.cos(a), Math.cos(b), Math.sin(b) * Math.sin(a)); });
const teinter = (g, c) => { const k = new THREE.Color(c); const n = g.attributes.position.count; const a = new Float32Array(n * 3); for (let i = 0; i < n; i++) a.set([k.r, k.g, k.b], i * 3); g.setAttribute('color', new THREE.BufferAttribute(a, 3)); return g; };
const net = (g) => { const n = g.index ? g.toNonIndexed() : g; n.deleteAttribute('uv'); return n; };
/** Bouton : tige et boule, pied à la surface d'une sphère de rayon 1. */
const bouton = (d, fin) => { const [t, b] = [new THREE.CylinderGeometry(0.032, 0.04, 0.17, fin ? 12 : 6), new THREE.SphereGeometry(0.088, fin ? 20 : 9, fin ? 14 : 7)]; t.translate(0, 1.07, 0); b.translate(0, 1.18, 0); const g = fusionner([net(t), net(b)]); g.applyQuaternion(new THREE.Quaternion().setFromUnitVectors(Y, d)); return g; };
const boutons = () => unique('boutons', () => fusionner(fibonacci(46).filter((d) => Math.abs(Math.atan2(d.x, d.z)) > 0.95 || Math.hypot(d.x, d.z) < 0.25).map((d) => bouton(d, true))));
/** Virus entier et léger, pour les copies. */
export const geoVih = () => unique('vih', () => { const s = new THREE.SphereGeometry(1, 22, 16); return fusionner([teinter(net(s), TEINTE_VIH.enveloppe), ...fibonacci(26).map((d) => teinter(bouton(d, false), TEINTE_VIH.bouton))]); });
const profilCapside = [[0, -0.62], [0.09, -0.6], [0.16, -0.5], [0.24, -0.1], [0.34, 0.34], [0.33, 0.46], [0.22, 0.57], [0, 0.61]].map(([x, y]) => new THREE.Vector2(x, y));
const capside = (ouverte) => unique(`caps${ouverte}`, () => new THREE.LatheGeometry(profilCapside, 14, ouverte ? 0.62 : 0, ouverte ? Math.PI * 2 - 1.24 : Math.PI * 2));
const brins = () => unique('brins', () => fusionner([0, Math.PI].map((d) => net(boyau(Array.from({ length: 30 }, (_, i) => { const u = i / 29; const r = 0.06 + 0.13 * u; const a = d + u * 15; return [r * Math.cos(a), -0.44 + 0.86 * u, r * Math.sin(a)]; }), () => 0.022, 150, 7)))));
const mats = () => unique('mats', () => ({
  dehors: new THREE.MeshPhysicalMaterial({ color: TEINTE_VIH.enveloppe, roughness: 0.42, clearcoat: 0.6, clearcoatRoughness: 0.3 }),
  dedans: new THREE.MeshStandardMaterial({ color: '#f9d3c8', roughness: 0.7, side: THREE.BackSide }),
  bouton: new THREE.MeshPhysicalMaterial({ color: TEINTE_VIH.bouton, roughness: 0.35, clearcoat: 0.7 }),
  capside: new THREE.MeshPhysicalMaterial({ color: TEINTE_VIH.capside, roughness: 0.4, clearcoat: 0.5, flatShading: true, side: THREE.DoubleSide }),
  brin: new THREE.MeshStandardMaterial({ color: TEINTE_VIH.brin, roughness: 0.4, emissive: '#7a5200', emissiveIntensity: 0.5 }),
}));
export function Capside({ ouverte = true, ...props }) { const m = mats(); return <group {...props}><mesh geometry={capside(ouverte)} material={m.capside} castShadow /><mesh geometry={brins()} material={m.brin} /></group>; }
/** Enveloppe et boutons, ouverts vers +z. */
export function Enveloppe(props) {
  const m = mats(); const g = unique('env', () => { const s = new THREE.SphereGeometry(1, 56, 36, Math.PI / 2 + 0.72, Math.PI * 2 - 1.44); const p = s.attributes.position; const v = new THREE.Vector3(); for (let i = 0; i < p.count; i++) { v.fromBufferAttribute(p, i); const k = 1 + 0.03 * fbm3(v.x * 4, v.y * 4, v.z * 4, 2); p.setXYZ(i, v.x * k, v.y * k, v.z * k); } s.computeVertexNormals(); return s; });
  return <group {...props}><mesh geometry={g} material={m.dehors} castShadow /><mesh geometry={g} material={m.dedans} scale={0.93} /><mesh geometry={boutons()} material={m.bouton} castShadow /></group>;
}
/** Virus complet de rayon 1, ouvert vers +z. */
export function VirusVih(props) { return <group {...props}><Enveloppe /><Capside scale={0.92} rotation={[0.1, 0, 0.35]} /></group>; }

// ——— Cellules géantes de rayon 1
/** Direction du point de fixation. */
export const POINT = new THREE.Vector3(0.9, 0.42, 0.12).normalize();
const N_REC = 40;
const directions = unique('dir', () => [POINT.clone(), ...fibonacci(N_REC).filter((d) => d.angleTo(POINT) > 0.34)]);
const coupe = () => { const l = []; for (let i = 0; i <= 10; i++) { const a = -Math.PI / 2 + (i / 10) * 1.75; l.push(new THREE.Vector2(0.115 * Math.cos(a), 0.115 * Math.sin(a))); } for (let i = 10; i >= 0; i--) { const a = -Math.PI / 2 + (i / 10) * 1.75; l.push(new THREE.Vector2(0.078 * Math.cos(a), 0.078 * Math.sin(a))); } return new THREE.LatheGeometry(l, 24); };
/** Récepteurs, pied en bas. Seule la coupe ronde du T4 convient au bouton rond du virus. */
const RECEPTEURS = {
  T4: () => unique('r-T4', () => { const [t, c] = [new THREE.CylinderGeometry(0.028, 0.034, 0.16, 12), coupe()]; t.translate(0, 0.06, 0); c.translate(0, 0.235, 0); return fusionner([net(t), net(c)]); }),
  B: () => unique('r-B', () => { const g = geoAnticorps('X', '#2f7fd8', '#8cc4f7').clone(); g.scale(0.115, 0.115, 0.115); g.translate(0, 0.11, 0); return g; }),
  peau: () => unique('r-peau', () => { const l = [new THREE.BoxGeometry(0.17, 0.05, 0.08), new THREE.BoxGeometry(0.04, 0.12, 0.08), new THREE.BoxGeometry(0.04, 0.12, 0.08), new THREE.CylinderGeometry(0.026, 0.026, 0.1, 10)]; l[0].translate(0, 0.1, 0); l[1].translate(-0.065, 0.16, 0); l[2].translate(0.065, 0.16, 0); l[3].translate(0, 0.04, 0); return fusionner(l.map(net)); }),
  rouge: () => unique('r-rouge', () => { const c = new THREE.ConeGeometry(0.05, 0.11, 14); c.translate(0, 0.045, 0); return c; }),
};
const TEINTE_REC = { T4: TEINTE_VIH.recepteur, B: null, peau: '#b5712f', rouge: '#ff9b8f' };
const membraneGeo = () => unique('mb', () => { const g = new THREE.SphereGeometry(1, 64, 44); const p = g.attributes.position; const v = new THREE.Vector3(); for (let i = 0; i < p.count; i++) { v.fromBufferAttribute(p, i); const k = 1 + 0.045 * fbm3(v.x * 2.6 + 5, v.y * 2.6, v.z * 2.6, 3); p.setXYZ(i, v.x * k, v.y * k, v.z * k); } g.computeVertexNormals(); return g; });
/** Cellule de la peau : coussin à six côtés, un peu bosselé. */
const dalle = () => unique('dalle', () => { const g = new THREE.SphereGeometry(1, 72, 48); g.rotateX(Math.PI / 2); const p = g.attributes.position; const v = new THREE.Vector3(); for (let i = 0; i < p.count; i++) { v.fromBufferAttribute(p, i); const a = Math.atan2(v.y, v.x) + 0.2; const c = Math.cos(Math.PI / 6) / Math.cos((((a % (Math.PI / 3)) + Math.PI / 3) % (Math.PI / 3)) - Math.PI / 6); const r = Math.hypot(v.x, v.y); const q = r ** 0.62 * (0.35 + 0.65 * c) * 1.02; const k = 1 + 0.05 * fbm3(v.x * 3 + 2, v.y * 3, v.z * 3, 3); p.setXYZ(i, r ? (v.x / r) * q * k : 0, r ? (v.y / r) * q * k : 0, Math.sign(v.z) * Math.abs(v.z) ** 0.7 * 0.36 * k); } g.computeVertexNormals(); return g; });
/** Pose des récepteurs : point et direction. Sur une cellule plate, on suit la surface. */
const poses = (type) => unique(`p-${type}`, () => {
  if (type === 'T4' || type === 'B') return directions.map((d) => [d.clone().multiplyScalar(0.985), d]);
  const g = type === 'peau' ? dalle() : globule(); const p = g.attributes.position; const q = g.attributes.normal; const l = [];
  const rot = new THREE.Quaternion().setFromEuler(INCLINE[type]); const r = alea(8);
  for (let i = 0; i < 1400 && l.length < 30; i++) { const k = Math.floor(r() * p.count); const v = new THREE.Vector3().fromBufferAttribute(p, k).applyQuaternion(rot); const d = new THREE.Vector3().fromBufferAttribute(q, k).normalize().applyQuaternion(rot); if (l.every(([w]) => w.distanceTo(v) > 0.27)) l.push([v, d]); }
  return l;
});
const INCLINE = { peau: new THREE.Euler(-0.12, 0.35, 0), rouge: new THREE.Euler(1.05, 0.1, 0.12) };
function Recepteurs({ type, k = null }) {
  const ref = useRef(); const o = useMemo(() => new THREE.Object3D(), []); const l = poses(type); const der = useRef(-1);
  useAnime(() => { const s = k ? k() : 1; if (s === der.current) return; der.current = s; l.forEach(([p, d], i) => { o.position.copy(p); o.quaternion.setFromUnitVectors(Y, d); o.scale.setScalar(Math.max(1e-4, s)); o.updateMatrix(); ref.current.setMatrixAt(i, o.matrix); }); ref.current.instanceMatrix.needsUpdate = true; });
  return <instancedMesh ref={ref} args={[RECEPTEURS[type](), undefined, l.length]} frustumCulled={false} raycast={() => null}><meshPhysicalMaterial {...(TEINTE_REC[type] ? { color: TEINTE_REC[type] } : { vertexColors: true })} roughness={0.4} clearcoat={0.6} side={THREE.DoubleSide} /></instancedMesh>;
}
const vie = (t) => 1 + 0.012 * Math.sin(t * 1.1);
/** Cellule entière de rayon 1, avec ses récepteurs. */
export function CelluleTemoin({ type, ...props }) {
  const n = useRef(); useAnime((t) => n.current?.scale.setScalar((type === 'peau' ? 0.32 : 0.7) * vie(t)));
  const v = useMemo(() => materiauVerre({ teinte: type === 'T4' ? '#9db8f5' : '#c7d3f5', opacite: 0.26, bord: 0.9 }), [type]);
  if (type === 'rouge') return <group {...props}><mesh geometry={globule()} rotation={INCLINE.rouge} castShadow><meshPhysicalMaterial color="#cf2f27" roughness={0.42} clearcoat={0.5} clearcoatRoughness={0.4} /></mesh><Recepteurs type="rouge" /></group>;
  if (type === 'peau') return <group {...props}><mesh geometry={dalle()} rotation={INCLINE.peau} castShadow renderOrder={3}><meshPhysicalMaterial color="#e0a274" roughness={0.45} clearcoat={0.35} transparent opacity={0.7} depthWrite={false} /></mesh><mesh ref={n} geometry={noyau('lymphocyte')} position={[0.12, 0.06, 0.14]}><meshPhysicalMaterial color="#8a4a3a" roughness={0.5} /></mesh><Recepteurs type="peau" /></group>;
  return <group {...props}><mesh ref={n} geometry={noyau('lymphocyte')} castShadow><meshPhysicalMaterial color={type === 'T4' ? '#5b4bb5' : '#7a37a8'} roughness={0.48} clearcoat={0.35} /></mesh><mesh geometry={membraneGeo()} material={v} renderOrder={6} /><Recepteurs type={type} /></group>;
}

const NOYAU = new THREE.Vector3(-0.24, -0.12, -0.05);
export const R_VIRUS = 0.27;
const CONTACT = 1 + 0.235 + R_VIRUS * 1.18;
/** Place du virus pendant l'approche. Sans bon récepteur, il touche la cellule puis repart. */
export function placeVirus(x, fixe, o) {
  const u = lisse(0, 1, Math.min(1, x)); const loin = 0.1 * (1 - u);
  if (fixe) return o.copy(POINT).multiplyScalar(CONTACT + loin).add(V.set(-0.02, 0.74, 0.35).multiplyScalar(1 - u));
  const k = lisse(0, 0.55, x); const f = lisse(0.55, 1, x); o.copy(POINT).multiplyScalar(CONTACT + 0.16).add(V.set(-0.08, 0.64, 0.35).multiplyScalar(1 - k)); return o.add(V.set(-0.08, 0.72, 0.35).multiplyScalar(f));
}
const V = new THREE.Vector3();
const COPIES = unique('copies', () => fibonacci(26).filter((d) => d.z > -0.55 && d.angleTo(POINT) > 0.3).slice(0, 12));
function Copies({ film }) {
  const ref = useRef(); const o = useMemo(() => new THREE.Object3D(), []);
  useAnime((t) => {
    const x = film(); COPIES.forEach((d, i) => { const a = lisse(3 + i * 0.02, 3.45 + i * 0.02, x); const s = lisse(3.4 + i * 0.02, 3.85 + i * 0.012, x); const f = lisse(4, 5, x); const R = 0.8 + 0.16 * a + 0.42 * s + 0.24 * f; o.position.copy(d).multiplyScalar(R); o.position.y += 0.02 * Math.sin(t * 0.9 + i) * s; o.rotation.set(t * 0.2 * s + i, i * 2, t * 0.15 * s); o.scale.setScalar(Math.max(1e-4, 0.155 * a * (0.55 + 0.45 * s))); o.updateMatrix(); ref.current.setMatrixAt(i, o.matrix); });
    ref.current.instanceMatrix.needsUpdate = true;
  });
  return <instancedMesh ref={ref} args={[geoVih(), undefined, COPIES.length]} frustumCulled={false} raycast={() => null} castShadow><meshPhysicalMaterial vertexColors roughness={0.38} clearcoat={0.6} /></instancedMesh>;
}
/** Pièces fabriquées par la cellule : protéines et brins copiés, qui rejoignent ensuite la membrane. */
function Pieces({ film }) {
  const N = 70; const ref = useRef(); const o = useMemo(() => new THREE.Object3D(), []); const l = useMemo(() => { const r = alea(19); return Array.from({ length: N }, (_, i) => [new THREE.Vector3(r() - 0.5, r() - 0.5, r() * 0.9 - 0.35).normalize().multiplyScalar(0.66 + 0.16 * r()), i % COPIES.length, r()]); }, []);
  const couleurs = useMemo(() => { const a = new Float32Array(N * 3); for (let i = 0; i < N; i++) { const c = new THREE.Color([TEINTE_VIH.brin, TEINTE_VIH.bouton, TEINTE_VIH.capside][i % 3]); a.set([c.r, c.g, c.b], i * 3); } return a; }, []);
  useAnime((t) => { const x = film(); l.forEach(([p, c, w], i) => { const a = lisse(2.45 + 0.4 * w, 2.7 + 0.4 * w, x); const v = lisse(3.05 + 0.2 * w, 3.4 + 0.15 * w, x); o.position.copy(p).lerp(V.copy(COPIES[c]).multiplyScalar(0.9), v); o.position.x += 0.02 * Math.sin(t + i); o.position.y += 0.02 * Math.cos(t * 0.8 + i); o.scale.setScalar(Math.max(1e-4, 0.03 * a * (1 - v))); o.updateMatrix(); ref.current.setMatrixAt(i, o.matrix); }); ref.current.instanceMatrix.needsUpdate = true; });
  return <instancedMesh ref={ref} args={[unique('bille', () => new THREE.SphereGeometry(1, 12, 9)), undefined, N]} frustumCulled={false} raycast={() => null}><instancedBufferAttribute attach="instanceColor" args={[couleurs, 3]} /><meshStandardMaterial roughness={0.4} /></instancedMesh>;
}
/** Fragments de la cellule détruite. */
function Fragments({ film }) {
  const N = 26; const ref = useRef(); const o = useMemo(() => new THREE.Object3D(), []); const l = useMemo(() => fibonacci(N), []); const mat = useMemo(() => materiauVerre({ teinte: '#aab0c6', opacite: 0.4, bord: 0.85 }), []);
  useAnime((t) => { const x = film(); const u = lisse(4.35, 5, x); l.forEach((d, i) => { o.position.copy(d).multiplyScalar(0.72 + 0.34 * u); o.position.y -= 0.1 * u; o.rotation.set(i, t * 0.1 + i, 0); o.scale.setScalar(Math.max(1e-4, (0.09 + 0.07 * ((i * 0.618) % 1)) * u)); o.updateMatrix(); ref.current.setMatrixAt(i, o.matrix); }); ref.current.instanceMatrix.needsUpdate = true; });
  return <instancedMesh ref={ref} args={[membraneGeo(), mat, N]} frustumCulled={false} raycast={() => null} renderOrder={5} />;
}
/** Lymphocyte T4 infecté : `film()` va de 0 à 5. */
export function LymphocyteT4({ film, ...props }) {
  const corps = useRef(); const n = useRef(); const integre = useRef(); const org = useRef();
  const [v, d, mn] = useMemo(() => [materiauVerre({ teinte: '#9db8f5', opacite: 0.22, bord: 0.9 }), new THREE.MeshPhysicalMaterial({ color: '#7f97e8', roughness: 0.6, transparent: true, opacity: 0.24, side: THREE.BackSide, depthWrite: false }), new THREE.MeshPhysicalMaterial({ color: '#5b4bb5', roughness: 0.48, clearcoat: 0.35 })], []);
  const organites = useMemo(() => { const r = alea(4); return Array.from({ length: 9 }, (_, i) => { const a = i * 0.7 + 0.4; const R = 0.72 + 0.08 * r(); return [[R * Math.cos(a) * 0.96, R * Math.sin(a) * 0.9, 0.1 + 0.32 * r()], [r() * 3, r() * 3, r() * 3]]; }); }, []);
  const boucle = useMemo(() => boyau(Array.from({ length: 26 }, (_, i) => { const a = 0.35 + (i / 25) * 1.9; return [0.6 * Math.sin(a) * 0.93, 0.6 * Math.cos(a) * 0.93, 0.2 + 0.05 * Math.sin(i * 1.7)]; }), () => 0.03, 90, 8), []);
  const gris = useMemo(() => [new THREE.Color('#9db8f5'), new THREE.Color('#8d93a8'), new THREE.Color('#5b4bb5'), new THREE.Color('#3c3950')], []);
  useAnime((t) => {
    const x = film(); const f = lisse(4.1, 5, x); const e = lisse(1.05, 1.6, x) * (1 - lisse(1.6, 2, x));
    corps.current.scale.set((1 - 0.16 * f) * vie(t) + 0.03 * e, (1 - 0.24 * f) * vie(t + 1), 1 - 0.16 * f); corps.current.rotation.z = 0.05 * Math.sin(t * 0.25) * (1 - f);
    v.color.copy(gris[0]).lerp(gris[1], f); v.opacity = 0.22 * (1 - 0.45 * f); mn.color.copy(gris[2]).lerp(gris[3], f); n.current.scale.setScalar(0.62 * (1 - 0.42 * f)); org.current.scale.setScalar(1 - 0.5 * f);
    const k = lisse(2.35, 2.75, x) * (1 - f); integre.current.visible = k > 0.01; integre.current.scale.setScalar(0.98 + 0.03 * k); integre.current.children[0].material.emissiveIntensity = k * (0.75 + 0.35 * Math.sin(t * 4));
  });
  return (
    <group {...props}>
      <group ref={corps}>
        <mesh geometry={membraneGeo()} material={d} renderOrder={1} raycast={() => null} /><mesh geometry={membraneGeo()} material={v} renderOrder={7} castShadow />
        <group position={NOYAU}><mesh ref={n} geometry={noyau('lymphocyte')} material={mn} castShadow /><group ref={integre}><mesh geometry={boucle}><meshStandardMaterial color={TEINTE_VIH.brin} emissive="#ffb400" roughness={0.4} /></mesh></group></group>
        <group ref={org}>{organites.map(([p, r], i) => <mesh key={i} position={p} rotation={r}><capsuleGeometry args={[0.045, 0.1, 6, 14]} /><meshPhysicalMaterial color="#e8915a" roughness={0.45} clearcoat={0.4} /></mesh>)}</group>
        <Recepteurs type="T4" k={() => 1 - 0.75 * lisse(4.2, 5, film())} /><Pieces film={film} />
      </group>
      <Copies film={film} /><Fragments film={film} />
    </group>
  );
}
/** Virus qui arrive : il se fixe, fusionne, puis sa capsule entre et s'ouvre. */
export function VirusEnRoute({ film, fixe }) {
  const g = useRef(); const env = useRef(); const cap = useRef(); const brin = useRef(); const c = useMemo(() => new THREE.Vector3(), []); const q = useMemo(() => new THREE.Quaternion(), []);
  useAnime((t) => {
    const x = film(); const e = fixe ? lisse(1.1, 1.75, x) : 0; const dans = fixe ? lisse(1.25, 2, x) : 0; const o = fixe ? lisse(2.02, 2.3, x) : 0; const file = fixe ? lisse(2.1, 2.55, x) : 0;
    placeVirus(x, fixe, c); const libre = fixe ? 1 - lisse(0.7, 1, x) : 1; c.y += 0.035 * Math.sin(t * 1.3) * libre; g.current.position.copy(c); g.current.rotation.set(0.18 * Math.sin(t * 0.7) * libre, 0.3 * Math.sin(t * 0.5) * libre, 0.12 * Math.sin(t * 0.6) * libre);
    env.current.visible = e < 0.99; q.setFromUnitVectors(V.set(1, 0, 0), POINT); env.current.position.copy(POINT).multiplyScalar(-0.4 * e); env.current.quaternion.slerpQuaternions(ID, q, e); env.current.scale.set(R_VIRUS * (1 - 0.92 * e), R_VIRUS * (1 + 0.35 * e) * (1 - lisse(1.55, 1.8, x)) + 1e-3, R_VIRUS * (1 + 0.35 * e) * (1 - lisse(1.55, 1.8, x)) + 1e-3);
    cap.current.visible = o < 0.99; cap.current.position.copy(POINT).multiplyScalar(-(CONTACT - 0.66) * dans); cap.current.rotation.z = 0.35 + 0.9 * dans; cap.current.scale.setScalar(R_VIRUS * 0.92 * (1 - o)); brin.current.visible = o > 0.02 && file < 0.99; brin.current.position.copy(POINT).multiplyScalar(-(CONTACT - 0.66)).lerp(V.copy(NOYAU).addScaledVector(POINT, 0.42 - CONTACT), file); brin.current.scale.setScalar(R_VIRUS * (0.92 + 0.5 * o) * (1 - 0.6 * file)); brin.current.rotation.set(0, t, 0.4);
  });
  return <group ref={g}><group ref={env}><Enveloppe /></group><group ref={cap}><Capside /></group><mesh ref={brin} geometry={brins()} material={mats().brin} /></group>;
}
const ID = new THREE.Quaternion();
