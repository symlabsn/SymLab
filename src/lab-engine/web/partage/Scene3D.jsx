'use client';
// Partage en 3D : le tas de blocs au premier plan, les assiettes des parts en arc derrière.
import { Canvas, useThree } from '@react-three/fiber';
import { Edges, Html, OrbitControls } from '@react-three/drei';
import { useEffect } from 'react';
import * as THREE from 'three';
import { useStore } from 'zustand';
import { COLONNES } from '@/lab-engine/models/blocs/modele';

const POSITION_CAMERA = [0, 5.4, 6.4];
const COULEURS = { dizaines: '#c0392b', unites: '#1553c1', dixiemes: '#1a8f4a', centiemes: '#e08a00' };
const e = 0.1;
const TAILLES = { dizaines: [1, 1, 1], unites: [1, e, 1], dixiemes: [e, e, 1], centiemes: [e, e, e] };

/** Blocs d'un tas posé autour de (cx, cz), échelle s. */
function Tas({ comptes, cx, cz, s = 1 }) {
  const items = [];
  let x = 0;
  for (const k of COLONNES) {
    const q = Math.min(comptes[k], 60);
    if (!q) continue;
    const [sx, sy, sz] = TAILLES[k];
    for (let i = 0; i < q; i++) {
      let p;
      if (k === 'centiemes') p = [x + (i % 5) * 0.13, sy / 2, -0.45 + Math.floor(i / 5) * 0.13];
      else if (k === 'dixiemes') p = [x + (i % 5) * 0.13, sy / 2 + Math.floor(i / 5) * 0.11, 0];
      else if (k === 'unites') p = [x + 0.5, sy / 2 + i * 0.11, 0];
      else p = [x + 0.5, 0.5 + i * 1.02, 0];
      items.push(
        <mesh key={`${k}${i}`} position={p}>
          <boxGeometry args={[sx * 0.98, sy * 0.96, sz * 0.98]} />
          <meshStandardMaterial color={COULEURS[k]} />
          {k !== 'centiemes' && <Edges color="#0a2257" threshold={20} />}
        </mesh>,
      );
    }
    x += k === 'centiemes' || k === 'dixiemes' ? 0.75 : 1.15;
  }
  return (
    <group position={[cx - (x * s) / 2, 0, cz]} scale={s}>
      {items}
    </group>
  );
}

function Contenu({ store, api }) {
  const p = useStore(store, (s) => s.montage);
  const { camera, controls, invalidate, size } = useThree();
  useEffect(() => {
    const aspect = size.width / Math.max(1, size.height);
    const base = Math.hypot(...POSITION_CAMERA);
    const recentrer = () => {
      const d = Math.max(base, 4.6 / (Math.tan((20 * Math.PI) / 180) * aspect));
      camera.position.set(0, (POSITION_CAMERA[1] * d) / base, (POSITION_CAMERA[2] * d) / base);
      controls?.target.set(0, 0, -0.6);
      controls?.update();
      invalidate();
    };
    if (api)
      api.current = {
        zoom: (k) => {
          const t = controls?.target ?? new THREE.Vector3();
          const v = camera.position.clone().sub(t).multiplyScalar(k);
          camera.position.copy(t.clone().add(v.setLength(Math.min(24, Math.max(2.5, v.length())))));
          controls?.update();
          invalidate();
        },
        recentrer,
      };
    recentrer();
  }, [api, camera, controls, invalidate, size.width, size.height]);
  useEffect(() => invalidate(), [p, invalidate]);

  const n = p.parts;
  const assiettes = Array.from({ length: n }, (_, i) => {
    const a = Math.PI * (0.15 + (0.7 * (i + 0.5)) / n);
    return [-Math.cos(a) * 4.2, -Math.sin(a) * 2.4 - 0.4];
  });
  const echelle = Math.min(0.55, 2.6 / n);
  return (
    <>
      <hemisphereLight args={['#ffffff', '#b8c6d8', 1.05]} />
      <directionalLight position={[3, 8, 5]} intensity={0.9} />
      <mesh position={[0, -0.04, -0.6]}>
        <boxGeometry args={[11, 0.06, 6.4]} />
        <meshStandardMaterial color="#e3d2b0" />
      </mesh>
      <mesh position={[0, -0.005, 1.5]} rotation={[-Math.PI / 2, 0, 0]}>
        <circleGeometry args={[1.5, 48]} />
        <meshStandardMaterial color="#ffffff" />
      </mesh>
      <Tas comptes={p.tas} cx={0} cz={1.5} s={0.6} />
      <Html position={[0, 0, 2.95]} center className="am-etiquette3d" zIndexRange={[20, 0]}>
        Tas à partager
      </Html>
      {assiettes.map(([x, z], i) => (
        <group key={i}>
          <mesh position={[x, 0, z]} rotation={[-Math.PI / 2, 0, 0]}>
            <circleGeometry args={[Math.max(0.45, echelle * 1.6), 40]} />
            <meshStandardMaterial color="#f6f1e7" />
          </mesh>
          <Tas comptes={p.parPart} cx={x} cz={z} s={echelle} />
          <Html position={[x, 0, z + Math.max(0.55, echelle * 1.8)]} center className="am-etiquette3d" zIndexRange={[20, 0]}>
            Part {i + 1}
          </Html>
        </group>
      ))}
      <OrbitControls makeDefault enableDamping={false} minDistance={2.5} maxDistance={24} maxPolarAngle={1.35} />
    </>
  );
}

export default function Scene3D({ store, api }) {
  return (
    <Canvas frameloop="demand" dpr={[1, 1.75]} camera={{ position: POSITION_CAMERA, fov: 40, near: 0.05, far: 80 }} gl={{ antialias: true, alpha: true }} aria-label="Partage de blocs en 3D">
      <Contenu store={store} api={api} />
    </Canvas>
  );
}
