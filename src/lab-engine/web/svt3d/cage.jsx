'use client';
// Cage d'élevage pour une souris de laboratoire (bibliothèque SVT) : bac transparent, copeaux, grille, biberon. Environ 2,2 × 1,2.
import { useMemo, useRef } from 'react';
import * as THREE from 'three';
import { inox, plastiqueNoir } from '../paillasse/verres';
import { alea } from './bruit';

export function Cage() {
  const [l, h, p] = [2.24, 0.95, 1.2]; const ref = useRef();
  const copeaux = useMemo(() => { const r = alea(8); return Array.from({ length: 700 }, () => [(r() - 0.5) * (l - 0.14), 0.05 + r() * 0.07, (r() - 0.5) * (p - 0.14), r() * 6.3, (r() - 0.5) * 0.9, 0.7 + r() * 0.8, r()]); }, [l, p]);
  const poser = (e) => { ref.current = e; if (!e) return; const o = new THREE.Object3D(); const c = new THREE.Color(); copeaux.forEach(([x, y, z, a, b, s, t], i) => { o.position.set(x, y, z); o.rotation.set(b, a, b * 0.7); o.scale.setScalar(s); o.updateMatrix(); e.setMatrixAt(i, o.matrix); e.setColorAt(i, c.set(['#e9cfa2', '#d9b783', '#f3dfba'][Math.floor(t * 3)])); }); e.instanceMatrix.needsUpdate = true; e.instanceColor.needsUpdate = true; };
  const verre = useMemo(() => new THREE.MeshPhysicalMaterial({ color: '#dfeef8', roughness: 0.06, transparent: true, opacity: 0.24, clearcoat: 1, depthWrite: false, side: THREE.DoubleSide }), []);
  return (
    <group>
      <mesh position={[0, 0.03, 0]} receiveShadow castShadow><boxGeometry args={[l, 0.06, p]} /><meshStandardMaterial color="#cfdde8" roughness={0.4} /></mesh>
      <instancedMesh ref={poser} args={[undefined, undefined, 700]} castShadow receiveShadow><boxGeometry args={[0.12, 0.012, 0.045]} /><meshStandardMaterial roughness={0.95} /></instancedMesh>
      {[[0, p / 2, l, 0], [0, -p / 2, l, 0], [-l / 2, 0, p, 1], [l / 2, 0, p, 1]].map(([x, z, w, q], i) => <mesh key={i} position={[x, h / 2, z]} rotation={[0, q ? Math.PI / 2 : 0, 0]} material={verre} renderOrder={7} raycast={() => null}><planeGeometry args={[w, h]} /></mesh>)}
      {[[0, p / 2, l + 0.05, 0.05], [0, -p / 2, l + 0.05, 0.05], [-l / 2, 0, 0.05, p + 0.05], [l / 2, 0, 0.05, p + 0.05]].map(([x, z, a, b], i) => <mesh key={i} position={[x, h, z]} material={inox()} castShadow><boxGeometry args={[a, 0.04, b]} /></mesh>)}
      {[[-1, -1], [1, -1], [-1, 1], [1, 1]].map(([a, b]) => <mesh key={`${a}${b}`} position={[(a * l) / 2, h / 2, (b * p) / 2]} raycast={() => null}><cylinderGeometry args={[0.022, 0.022, h, 12]} /><meshPhysicalMaterial color="#e6f1f8" roughness={0.1} transparent opacity={0.55} clearcoat={1} /></mesh>)}
      {Array.from({ length: 17 }, (_, i) => -l / 2 + 0.13 + i * 0.124).map((x) => <mesh key={x} position={[x, h + 0.01, -0.28]} rotation={[Math.PI / 2, 0, 0]} material={inox()} castShadow><cylinderGeometry args={[0.009, 0.009, p * 0.52, 8]} /></mesh>)}
      <group position={[-0.76, h + 0.02, -0.32]} rotation={[0, 0, 0.35]}><mesh position={[0, 0.16, 0]}><cylinderGeometry args={[0.11, 0.11, 0.42, 28]} /><meshPhysicalMaterial color="#bfe0f2" roughness={0.06} transparent opacity={0.55} clearcoat={1} /></mesh><mesh position={[0, -0.09, 0]} material={plastiqueNoir()}><cylinderGeometry args={[0.07, 0.09, 0.09, 20]} /></mesh><mesh position={[0, -0.26, 0]} material={inox()}><cylinderGeometry args={[0.018, 0.018, 0.28, 12]} /></mesh></group>
    </group>
  );
}
