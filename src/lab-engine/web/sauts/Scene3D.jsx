'use client';
// Droite des relatifs en 3D : une règle posée sur la table, le pion (cône rouge) et la trace de
// chaque saut en arc.
import { Canvas, useThree } from '@react-three/fiber';
import { Line, OrbitControls } from '@react-three/drei';
import { useEffect, useMemo } from 'react';
import { useStore } from 'zustand';
import { BORNE, positions } from '@/lab-engine/models/sauts/modele';

const U = 0.24;
const POSITION_CAMERA = [0, 3, 5];

function Arc({ a, b }) {
  const pts = useMemo(() => {
    const h = Math.min(2.4, 0.3 + Math.abs(b - a) * U * 0.35);
    return Array.from({ length: 33 }, (_, i) => {
      const t = i / 32;
      return [(a + (b - a) * t) * U, 0.12 + 4 * h * t * (1 - t), 0];
    });
  }, [a, b]);
  return <Line points={pts} color={b > a ? '#2fa24f' : '#e07b00'} lineWidth={3} />;
}

function Contenu({ store, api }) {
  const x = useStore(store, (s) => s.montage);
  const p = positions(x);
  const { camera, controls, invalidate, size } = useThree();
  useEffect(() => {
    const recentrer = () => {
      const recul = Math.min(3, Math.max(1, 1.45 / (size.width / Math.max(1, size.height))));
      const haut = size.width < 600 ? -0.6 : 0;
      camera.position.set(POSITION_CAMERA[0], POSITION_CAMERA[1] * recul, POSITION_CAMERA[2] * recul);
      controls?.target.set(0, 0.6, -haut);
      controls?.update();
      invalidate();
    };
    if (api)
      api.current = {
        zoom: (k) => {
          const v = camera.position.clone().multiplyScalar(k);
          camera.position.copy(v.setLength(Math.min(25, Math.max(3, v.length()))));
          controls?.update();
          invalidate();
        },
        recentrer,
      };
    recentrer();
  }, [api, camera, controls, invalidate, size.width, size.height]);
  useEffect(() => invalidate(), [x, invalidate]);
  const fin = p[p.length - 1];
  return (
    <>
      <hemisphereLight args={['#ffffff', '#b8c6d8', 1.1]} />
      <directionalLight position={[3, 8, 5]} intensity={0.8} />
      <mesh position={[0, -0.1, 0]}>
        <boxGeometry args={[2 * BORNE * U + 1, 0.16, 1.8]} />
        <meshStandardMaterial color="#c9a46a" />
      </mesh>
      <mesh position={[0, 0.03, 0.3]}>
        <boxGeometry args={[2 * BORNE * U + 0.3, 0.06, 0.5]} />
        <meshStandardMaterial color="#f6e7c1" />
      </mesh>
      {Array.from({ length: 2 * BORNE + 1 }, (_, i) => i - BORNE).map((v) => (
        <mesh key={v} position={[v * U, 0.065, 0.3 - (v % 5 ? 0.12 : 0.06)]}>
          <boxGeometry args={[v === 0 ? 0.05 : 0.025, 0.01, v % 5 ? 0.22 : 0.36]} />
          <meshStandardMaterial color={v === 0 ? '#c0392b' : '#0a2257'} />
        </mesh>
      ))}
      <mesh position={[p[0] * U, 0.1, 0]}>
        <cylinderGeometry args={[0.1, 0.1, 0.06, 20]} />
        <meshStandardMaterial color="#1553c1" />
      </mesh>
      {p.slice(1).map((v, i) => (
        <Arc key={i} a={p[i]} b={v} />
      ))}
      <mesh position={[fin * U, 0.3, 0]}>
        <coneGeometry args={[0.14, 0.45, 24]} />
        <meshStandardMaterial color="#c0392b" />
      </mesh>
      <OrbitControls makeDefault enableDamping={false} minDistance={3} maxDistance={25} maxPolarAngle={1.4} />
    </>
  );
}

export default function Scene3D({ store, api }) {
  return (
    <Canvas frameloop="demand" dpr={[1, 1.75]} camera={{ position: POSITION_CAMERA, fov: 40, near: 0.1, far: 80 }} gl={{ antialias: true, alpha: true }} aria-label="Droite des relatifs en 3D">
      <Contenu store={store} api={api} />
    </Canvas>
  );
}
