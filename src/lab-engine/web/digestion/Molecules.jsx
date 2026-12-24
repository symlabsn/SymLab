'use client';
// Molécules du repas dans la loupe : chaînes d'amidon et de protides, graisses, fibres ; les enzymes les découpent.
import { useMemo, useRef } from 'react';
import * as THREE from 'three';
import { coupe, presente } from '@/lab-engine/models/digestion/modele';
import { useAnime } from '../figures/Objets3D';
import { alea, clamp } from '../svt3d/bruit';
import { boyau } from '../svt3d/corps';

const AA = ['#ff6b5e', '#ffb03a', '#59c36a', '#b77cf2', '#ff8fc0'];
/** Chaînes : n perles ; chaque liaison a un rang, elle est coupée quand la part coupée dépasse ce rang. */
function chaines(famille, nb, n, graine) {
  const r = alea(graine);
  return Array.from({ length: nb }, (_, c) => {
    const y0 = famille === 'amidon' ? 0.5 - c * 0.32 : -0.42 - c * 0.24;
    const rangs = Array.from({ length: n - 1 }, (_, k) => (famille === 'amidon' ? (k % 2 ? r() * 0.4 : 0.42 + r() * 0.56) : k % 4 === 3 ? r() * 0.38 : 0.42 + r() * 0.56));
    return { y0, x0: -0.62 + c * 0.13, rangs, ph: r() * 6, dirs: Array.from({ length: n }, () => [(r() - 0.5) * 0.5, (r() - 0.5) * 0.44, (r() - 0.5) * 0.12]), teintes: Array.from({ length: n }, () => AA[Math.floor(r() * 5)]) };
  });
}
function Chaines({ famille, k, reste, fond }) {
  const amidon = famille === 'amidon';
  const [nb, n] = amidon ? [2, 14] : [2, 13];
  const ref = useRef();
  const lien = useRef();
  const l = useMemo(() => chaines(famille, nb, n, amidon ? 4 : 9), [famille, nb, n, amidon]);
  const o = useMemo(() => new THREE.Object3D(), []);
  const vu = useRef([k, reste]);
  const geo = useMemo(() => (amidon ? new THREE.CylinderGeometry(0.048, 0.048, 0.03, 6).rotateX(Math.PI / 2) : new THREE.SphereGeometry(0.046, 18, 14)), [amidon]);
  const tige = useMemo(() => new THREE.CylinderGeometry(0.011, 0.011, 1, 8), []);
  const couleur = useMemo(() => new THREE.Color(), []);
  const pos = useMemo(() => Array.from({ length: n }, () => new THREE.Vector3()), [n]);
  const [H, D] = useMemo(() => [new THREE.Vector3(0, 1, 0), new THREE.Vector3()], []);
  useAnime((t, dt) => {
    const q = Math.min(1, dt * 1.6 + (dt >= 1 ? 1 : 0));
    vu.current[0] += (k - vu.current[0]) * q;
    vu.current[1] += (reste - vu.current[1]) * q;
    const [c, present] = vu.current;
    let i = 0;
    let j = 0;
    l.forEach((ch) => {
      let bout = 0;
      for (let b = 0; b < n; b++) {
        if (b && ch.rangs[b - 1] < c) bout = b;
        const e = clamp(c * 2.4) * (ch.rangs.some((x) => x < c) ? 1 : 0);
        const d = ch.dirs[bout];
        const u = b / (n - 1);
        pos[b].set(ch.x0 + u * 1.06 + d[0] * e + Math.sin(t * 0.6 + bout * 2 + ch.ph) * 0.03 * e, ch.y0 + Math.sin(b * 0.75 + t * 0.7 + ch.ph) * 0.055 + d[1] * e + Math.cos(t * 0.5 + bout * 3) * 0.035 * e, 0.02 + d[2] * e);
        // petites molécules absorbées : elles quittent le tube par la droite
        const sorti = clamp((1 - present) * 1.4 - (ch.rangs[b] ?? 0.5) * 0.3) * (ch.rangs.some((x) => x < c) ? 1 : 0);
        const s = fond ? 0.75 : 1;
        o.position.copy(pos[b]);
        o.position.x += sorti * 1.2;
        o.rotation.set(0, 0, b * 0.5 + (amidon ? t * 0.1 : 0));
        o.scale.setScalar(Math.max(1e-4, s * (1 - sorti)));
        o.updateMatrix();
        ref.current.setMatrixAt(i, o.matrix);
        ref.current.setColorAt(i, couleur.set(fond ? '#8b95a3' : amidon ? '#58a6ff' : ch.teintes[b]));
        i++;
        const lie = b && !(ch.rangs[b - 1] < c);
        o.position.set(0, -9, 0);
        o.scale.setScalar(1e-4);
        if (lie && sorti < 0.01) {
          D.copy(pos[b]).sub(pos[b - 1]);
          o.position.copy(pos[b - 1]).addScaledVector(D, 0.5);
          o.scale.set(1, D.length(), 1);
          o.quaternion.setFromUnitVectors(H, D.normalize());
        }
        o.updateMatrix();
        lien.current.setMatrixAt(j++, o.matrix);
      }
    });
    ref.current.instanceMatrix.needsUpdate = lien.current.instanceMatrix.needsUpdate = true;
    ref.current.instanceColor.needsUpdate = true;
  });
  return (
    <>
      <instancedMesh ref={ref} args={[geo, null, nb * n]} frustumCulled={false}><meshPhysicalMaterial roughness={0.35} clearcoat={0.5} /></instancedMesh>
      <instancedMesh ref={lien} args={[tige, null, nb * n]} frustumCulled={false}><meshStandardMaterial color="#e9eef5" roughness={0.5} /></instancedMesh>
    </>
  );
}
function Graisse({ x, y, ph, k, reste, bile, fond }) {
  const refs = useRef([]);
  const g = useRef();
  const vu = useRef([k, reste]);
  const queue = useMemo(() => boyau(Array.from({ length: 8 }, (_, i) => [i * 0.048, i % 2 ? 0.014 : -0.014, 0]), 0.0155, 40, 8), []);
  useAnime((t, dt) => {
    const q = Math.min(1, dt * 1.4 + (dt >= 1 ? 1 : 0));
    vu.current[0] += (k - vu.current[0]) * q;
    vu.current[1] += (reste - vu.current[1]) * q;
    const [c, p] = vu.current;
    const sorti = clamp((1 - p) * 1.3);
    g.current.position.set(x + Math.sin(t * 0.5 + ph) * 0.03 * (bile ? 2.2 : 1) + sorti * 0.9, y + Math.cos(t * 0.6 + ph) * 0.02, 0.05);
    g.current.scale.setScalar(Math.max(1e-4, (1 - sorti) * (fond ? 0.8 : 1)));
    refs.current.forEach((m, i) => { m.position.set(0.03 + c * (0.09 + i * 0.03), (i - 1) * (0.052 + c * 0.05), 0); m.rotation.z = c * (i - 1) * 0.5 + Math.sin(t + i + ph) * 0.05 * c; });
  });
  return (
    <group ref={g}>
      {[-1, 0, 1].map((i) => <mesh key={i} position={[0, i * 0.045, 0]}><sphereGeometry args={[0.034, 16, 12]} /><meshPhysicalMaterial color={fond ? '#8b95a3' : '#f2f5fa'} roughness={0.35} clearcoat={0.5} /></mesh>)}
      {[0, 1, 2].map((i) => <mesh key={i} ref={(m) => (refs.current[i] = m)} geometry={queue}><meshPhysicalMaterial color={fond ? '#9aa3af' : '#ffd23c'} roughness={0.35} clearcoat={0.5} /></mesh>)}
    </group>
  );
}
/** Enzyme : boule échancrée, dont la fente s'ouvre et se ferme sur la molécule. */
function Enzyme({ x, y, ph, couleur }) {
  const ref = useRef();
  const [haut, bas] = useMemo(() => [new THREE.SphereGeometry(0.095, 28, 16, 0, Math.PI * 2, 0, Math.PI / 2), new THREE.SphereGeometry(0.095, 28, 16, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2)], []);
  useAnime((t) => {
    const u = t * 0.35 + ph;
    ref.current.position.set(x + Math.sin(u) * 0.42, y + Math.sin(u * 2.3) * 0.06, 0.13);
    const o = 0.2 + 0.2 * Math.sin(t * 4 + ph);
    ref.current.children[0].rotation.z = o;
    ref.current.children[1].rotation.z = -o;
    ref.current.scale.x = Math.cos(u) > 0 ? 1 : -1;
  });
  return (
    <group ref={ref}>
      <mesh geometry={haut}><meshPhysicalMaterial color={couleur} roughness={0.4} clearcoat={0.6} side={THREE.DoubleSide} /></mesh>
      <mesh geometry={bas}><meshPhysicalMaterial color={couleur} roughness={0.4} clearcoat={0.6} side={THREE.DoubleSide} /></mesh>
    </group>
  );
}
export const COULEUR_ENZYME = { amylase: '#2fae5d', pepsine: '#9b5de5', lipase: '#f08a24' };
const ACTIVES = { 1: [['amylase', 0, 0.36]], 3: [['pepsine', 0, -0.55]], 4: [['amylase', 0.1, 0.34], ['pepsine', 0, -0.6], ['lipase', 0.1, -0.08]] };
const FIBRES = [[[-0.72, -0.1, -0.1], [-0.3, 0.02, -0.12], [0.2, -0.12, -0.1], [0.74, 0.0, -0.1]], [[-0.5, 0.74, -0.1], [0, 0.66, -0.1], [0.5, 0.72, -0.1]]];
const PETITES = (() => { const r = alea(31); return Array.from({ length: 16 }, (_, i) => [r() * 6.28, 0.3 + r() * 0.6, i % 3]); })();
function Vitamines({ reste, fond }) {
  const g = useRef();
  useAnime((t) => { g.current.children.forEach((m, i) => { const [a, d] = PETITES[i]; m.position.set(Math.cos(a + t * 0.05) * d, Math.sin(a + t * 0.05) * d, 0.1 + Math.sin(t + i) * 0.03); m.rotation.y = t + i; }); });
  return (
    <group ref={g}>
      {PETITES.map(([, , k], i) => (
        <mesh key={i} visible={i / PETITES.length < reste}>
          {k ? <sphereGeometry args={[0.018, 12, 10]} /> : <octahedronGeometry args={[0.03, 0]} />}
          <meshPhysicalMaterial color={fond ? '#8b95a3' : k ? '#bfe6ff' : '#ff5fa8'} roughness={0.25} clearcoat={0.8} />
        </mesh>
      ))}
    </group>
  );
}
/** Contenu de la loupe pour une étape du trajet. */
export function Molecules({ etape, mache, suivie }) {
  const p = (f) => ({ k: coupe(f, etape, mache), reste: presente(f, etape, mache), fond: suivie !== null && suivie !== f });
  const fibres = useMemo(() => FIBRES.map((l) => boyau(l, (u) => 0.036 + Math.sin(u * 40) * 0.003, 80, 10)), []);
  return (
    <group>
      <Chaines key="a" famille="amidon" {...p('amidon')} />
      <Chaines key="p" famille="protides" {...p('protides')} />
      {[[-0.5, 0.0, 1], [0.32, 0.0, 3]].map(([x, y, ph]) => <Graisse key={x} x={x} y={y} ph={ph} bile={etape === 4} {...p('lipides')} />)}
      {fibres.map((g, i) => <mesh key={i} geometry={g}><meshStandardMaterial color={suivie && suivie !== 'fibres' ? '#6b747f' : '#7f9a45'} roughness={0.85} /></mesh>)}
      <Vitamines {...p('vitamines')} />
      {(ACTIVES[etape] ?? []).map(([id, x, y], i) => <Enzyme key={id} x={x} y={y} ph={i * 2.1} couleur={COULEUR_ENZYME[id]} />)}
    </group>
  );
}
