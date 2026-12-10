'use client';
// Bandes de fractions en 3D : réglettes posées sur une table, chaque part est un bloc ; les parts
// coloriées sont en relief. Une marque noire sépare les unités.
import { Canvas, useThree } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import { useEffect } from 'react';
import { useStore } from 'zustand';

const POSITION_CAMERA = [0, 6.5, 6.5];
const U = 3.2; // unités de scène par unité de fraction

function Bande({ f, z, couleur, active }) {
  const unites = Math.max(1, Math.ceil(f.n / f.d));
  const p = U / f.d;
  const x0 = -U;
  return (
    <group position={[0, 0, z]}>
      {Array.from({ length: unites * f.d }, (_, i) => {
        const pleine = i < f.n;
        const h = pleine ? 0.32 : 0.12;
        return (
          <mesh key={i} position={[x0 + (i + 0.5) * p, h / 2, 0]}>
            <boxGeometry args={[p * 0.94, h, 0.8]} />
            <meshStandardMaterial color={pleine ? couleur : '#f5f7fb'} />
          </mesh>
        );
      })}
      {Array.from({ length: unites + 1 }, (_, u) => (
        <mesh key={`u${u}`} position={[x0 + u * U, 0.25, 0]}>
          <boxGeometry args={[0.04, 0.5, 1]} />
          <meshStandardMaterial color="#0a2257" />
        </mesh>
      ))}
      {active && (
        <mesh position={[x0 + (unites * U) / 2, 0.002, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <planeGeometry args={[unites * U + 0.4, 1.1]} />
          <meshStandardMaterial color="#ffe08a" />
        </mesh>
      )}
    </group>
  );
}

function Contenu({ store, api }) {
  const f = useStore(store, (s) => s.montage);
  const { camera, controls, invalidate, size } = useThree();
  useEffect(() => {
    const recentrer = () => {
      const recul = Math.min(2.8, Math.max(1, 1.5 / (size.width / Math.max(1, size.height))));
      const haut = size.width < 600 ? -1 : 0;
      camera.position.set(POSITION_CAMERA[0], POSITION_CAMERA[1] * recul, POSITION_CAMERA[2] * recul);
      controls?.target.set(0, 0, -haut);
      controls?.update();
      invalidate();
    };
    if (api)
      api.current = {
        zoom: (k) => {
          const v = camera.position.clone().multiplyScalar(k);
          camera.position.copy(v.setLength(Math.min(22, Math.max(3, v.length()))));
          controls?.update();
          invalidate();
        },
        recentrer,
      };
    recentrer();
  }, [api, camera, controls, invalidate, size.width, size.height]);
  useEffect(() => invalidate(), [f, invalidate]);
  return (
    <>
      <hemisphereLight args={['#ffffff', '#b8c6d8', 1.1]} />
      <directionalLight position={[3, 8, 5]} intensity={0.8} />
      <mesh position={[U * 0.5, -0.1, 0]}>
        <boxGeometry args={[4 * U + 1, 0.16, 5.4]} />
        <meshStandardMaterial color="#c9a46a" />
      </mesh>
      <Bande f={f.a} z={-1.6} couleur="#3d7be0" active={f.active === 'a'} />
      <Bande f={f.b} z={-0.3} couleur="#2fa24f" active={f.active === 'b'} />
      {f.resultat && <Bande f={f.resultat} z={1.3} couleur="#8e6bd6" />}
      <OrbitControls makeDefault enableDamping={false} minDistance={3} maxDistance={22} maxPolarAngle={1.35} />
    </>
  );
}

export default function Scene3D({ store, api }) {
  return (
    <Canvas frameloop="demand" dpr={[1, 1.75]} camera={{ position: POSITION_CAMERA, fov: 40, near: 0.1, far: 80 }} gl={{ antialias: true, alpha: true }} aria-label="Bandes de fractions en 3D">
      <Contenu store={store} api={api} />
    </Canvas>
  );
}
