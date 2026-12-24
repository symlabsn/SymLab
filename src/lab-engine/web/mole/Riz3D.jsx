'use client';
// Compter en pesant : grains de riz sur la balance, sac de 1 kg.
import { useFrame } from '@react-three/fiber';
import { useEffect, useMemo, useRef } from 'react';
import * as THREE from 'three';
import { fr } from '@/lab-engine/core/atelier';
import { GRAINS_MAX } from '@/lab-engine/models/mole/modele';
import { Interactif, useAmbiance } from '../svt3d/Ambiance';
import { alea, fbm3 } from '../svt3d/bruit';
import { revolution } from '../svt3d/geometrie';
import { bois, coton, repeter } from '../svt3d/textures';
import { BalanceElectronique, useToile } from '../paillasse/verres';
import { Ecriteau } from '../paillasse/appareils';

let grain;
const geoGrain = () => {
  if (grain) return grain;
  grain = new THREE.SphereGeometry(1, 12, 9);
  grain.scale(0.036, 0.0115, 0.0125);
  return grain;
};
const matRiz = () => <meshPhysicalMaterial color="#fbf6e8" roughness={0.42} clearcoat={0.25} />;
/** Places des grains sur le plateau : couches qui s'étalent, sans se toucher en bas. */
function places(n, R, graine) {
  const x = alea(graine);
  const l = [];
  for (let i = 0; i < n; i++) {
    let p;
    for (let e = 0; e < 40; e++) {
      const a = x() * 6.283;
      const d = R * Math.sqrt(x());
      p = [Math.cos(a) * d, Math.sin(a) * d];
      if (l.every((q) => q.y > 0 || Math.hypot(q.x - p[0], q.z - p[1]) > 0.043)) break;
    }
    l.push({ x: p[0], z: p[1], y: 0, r: x() * 6.283, i: (x() - 0.5) * 0.2, h: x() });
  }
  return l;
}
function Grains({ n }) {
  const { anime } = useAmbiance();
  const ref = useRef();
  const l = useMemo(() => places(GRAINS_MAX, 0.66, 31), []);
  const t = useRef(l.map((_, i) => (i < n ? 1 : 0)));
  const o = useMemo(() => new THREE.Object3D(), []);
  const poser = () => {
    l.forEach((g, i) => {
      const k = t.current[i];
      o.position.set(g.x, 0.0115 + (1 - Math.min(1, k * k)) * 1.3, g.z);
      o.rotation.set(k < 1 ? k * 9 : 0, g.r, k < 1 ? k * 7 : g.i);
      o.scale.setScalar(k > 0.001 ? 1 : 1e-6);
      o.updateMatrix();
      ref.current.setMatrixAt(i, o.matrix);
    });
    ref.current.instanceMatrix.needsUpdate = true;
  };
  useEffect(() => {
    l.forEach((_, i) => { if (i >= n) t.current[i] = 0; else if (!anime) t.current[i] = 1; });
    poser();
  });
  useFrame(({ invalidate }, dt) => {
    let bouge = false;
    for (let i = 0; i < n; i++)
      if (t.current[i] < 1) {
        const avant = i % 50 > 0 && t.current[i - 1] < 0.12 && t.current[i] === 0;
        if (!avant || i % 50 < 4) t.current[i] = Math.min(1, t.current[i] + Math.min(dt, 0.05) * 2.6);
        bouge = true;
      }
    if (bouge) (poser(), invalidate());
  });
  return <instancedMesh ref={ref} args={[geoGrain(), undefined, GRAINS_MAX]} castShadow receiveShadow frustumCulled={false}>{matRiz()}</instancedMesh>;
}
/** Sac de toile, un peu affaissé, étiquette cousue. */
function Sac() {
  const tex = useMemo(() => repeter(coton(), 5, 5), []);
  const geo = useMemo(() => {
    const g = revolution([[0, 0], [0.5, 0], [0.62, 0.1], [0.67, 0.4], [0.64, 0.8], [0.52, 1.15], [0.3, 1.38], [0.17, 1.47], [0.16, 1.53], [0.25, 1.66], [0.31, 1.76], [0.26, 1.77], [0.1, 1.62], [0, 1.6]], 72);
    const p = g.attributes.position;
    for (let i = 0; i < p.count; i++) {
      const [x, y, z] = [p.getX(i), p.getY(i), p.getZ(i)];
      const a = Math.atan2(z, x);
      const pli = y > 1 ? Math.sin(a * 13) * 0.05 * Math.min(1, (y - 1) * 3) : 0;
      const b = 1 + (fbm3(x * 2.2, y * 2.2, z * 2.2, 3, 4) - 0.5) * 0.24 + pli;
      p.setXYZ(i, x * b * 1.06, y, z * b * 0.84);
    }
    g.computeVertexNormals();
    return g;
  }, []);
  const etiq = useToile((g, l, h) => {
    g.fillStyle = '#fdf6df';
    g.fillRect(0, 0, l, h);
    g.strokeStyle = '#1a7f45';
    g.lineWidth = 14;
    g.strokeRect(14, 14, l - 28, h - 28);
    g.fillStyle = '#14522f';
    g.textAlign = 'center';
    g.textBaseline = 'middle';
    g.font = `800 ${h * 0.34}px system-ui`;
    g.fillText('RIZ', l / 2, h * 0.36);
    g.font = `700 ${h * 0.24}px system-ui`;
    g.fillText('1 kg', l / 2, h * 0.7);
  }, 'riz', 512, 320);
  return (
    <group>
      <mesh geometry={geo} castShadow receiveShadow>
        <meshStandardMaterial {...tex} color="#e9dcc0" roughness={0.95} side={THREE.DoubleSide} />
      </mesh>
      <mesh position={[0, 1.5, 0]} rotation={[Math.PI / 2, 0, 0]} scale={[1.06, 0.86, 1]} castShadow>
        <torusGeometry args={[0.185, 0.03, 12, 40]} />
        <meshStandardMaterial color="#a8773a" roughness={0.9} />
      </mesh>
      <mesh position={[0, 0.02, 0]} scale={[1, 1, 0.8]}>
        <cylinderGeometry args={[0.725, 0.745, 0.5, 36, 1, true, -0.62, 1.24]} />
        <meshBasicMaterial visible={false} />
      </mesh>
      <mesh position={[0, 0.58, 0]} scale={[1, 1, 0.81]} castShadow>
        <cylinderGeometry args={[0.72, 0.74, 0.56, 36, 1, true, -0.62, 1.24]} />
        <meshStandardMaterial map={etiq} roughness={0.8} side={THREE.DoubleSide} />
      </mesh>
    </group>
  );
}
/** Bol de riz : un tas de grains, dessinés sur une surface bombée. */
function Bol() {
  const geo = useMemo(() => revolution([[0, 0.05], [0.24, 0.05], [0.24, 0], [0.28, 0], [0.3, 0.06], [0.5, 0.24], [0.6, 0.46], [0.57, 0.46], [0.46, 0.26], [0.2, 0.1], [0, 0.1]], 56), []);
  const ref = useRef();
  const N = 1700;
  const fait = useRef(null);
  useEffect(() => {
    if (fait.current === ref.current) return;
    fait.current = ref.current;
    const x = alea(8);
    const o = new THREE.Object3D();
    for (let i = 0; i < N; i++) {
      const a = x() * 6.283;
      const d = 0.555 * Math.sqrt(x());
      o.position.set(Math.cos(a) * d, 0.42 + 0.17 * (1 - (d / 0.56) ** 2) + x() * 0.02, Math.sin(a) * d);
      o.rotation.set((x() - 0.5) * 1.1, x() * 6.283, (x() - 0.5) * 1.1);
      o.updateMatrix();
      ref.current.setMatrixAt(i, o.matrix);
    }
    ref.current.instanceMatrix.needsUpdate = true;
  });
  return (
    <group>
      <mesh geometry={geo} castShadow receiveShadow>
        <meshPhysicalMaterial color="#2f6fb3" roughness={0.3} clearcoat={0.8} side={THREE.DoubleSide} />
      </mesh>
      <mesh position={[0, 0.4, 0]} scale={[0.56, 0.17, 0.56]} receiveShadow>
        <sphereGeometry args={[1, 40, 14, 0, 6.2832, 0, 1.5708]} />
        <meshStandardMaterial color="#d9cfb4" roughness={0.9} />
      </mesh>
      <instancedMesh ref={ref} args={[geoGrain(), undefined, N]} receiveShadow frustumCulled={false}>{matRiz()}</instancedMesh>
    </group>
  );
}
export function Riz3D({ m, r, actions, sel }) {
  return (
    <group>
      <Interactif nom="Grains de riz" onSelect={() => (sel === 'grains-riz' ? actions.grains(10) : actions.auMateriel('grains-riz'))} actif={sel === 'grains-riz'} rayon={0.75} hauteurNom={0.95} position={[1.35, 0, 0.55]}>
        <Bol />
      </Interactif>
      <BalanceElectronique texte={fr(r.masseGrains, 2)} position={[-0.35, 0, 0.35]}>
        <Grains n={m.grains} />
      </BalanceElectronique>
      <Interactif nom="Sac de riz de 1 kg" onSelect={() => actions.auMateriel('sac-riz')} actif={sel === 'sac-riz'} rayon={0.85} hauteurNom={2} position={[0.75, 0, -1.25]} rotation={[0, -0.12, 0]}>
        <Sac />
      </Interactif>
      <Ecriteau texte={m.sac ? `${m.sac.v.toLocaleString('fr-FR')} grains ?` : '? grains'} sous={m.sac?.juste ? 'bien compté' : 'dans 1 kg'} encre={m.sac?.juste ? '#14703c' : '#10233f'} l={1.15} h={0.46} position={[-0.72, 0.5, -1.1]} />
      <mesh position={[-0.72, 0.25, -1.15]} castShadow receiveShadow><boxGeometry args={[1.25, 0.5, 0.4]} /><meshStandardMaterial {...repeter(bois('fonce'), 1, 0.4)} roughness={0.6} /></mesh>
    </group>
  );
}
