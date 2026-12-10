'use client';
// Bacs de culture en 3D : quatre bacs (sol clair = sable, sombre = compost), cinq plants de mil
// chacun, dont la taille suit le modèle ; une étiquette donne l'arrosage et la hauteur moyenne.
import { Canvas, useThree } from '@react-three/fiber';
import { Html, OrbitControls } from '@react-three/drei';
import { useEffect } from 'react';
import * as THREE from 'three';
import { useStore } from 'zustand';
import { BACS, hauteurs, moyenne, texteCm } from '@/lab-engine/models/culture/modele';

const ECH = 0.025; // m de scène par cm
const DIRECTION = new THREE.Vector3(0, 0.55, 1).normalize();
const X = (i) => (i - 1.5) * 1.7;

function Plant({ h, x, z, sec }) {
  const H = Math.max(0.02, h * ECH);
  const vert = sec ? '#a8a35a' : '#3f8f3a';
  return (
    <group position={[x, 0.3, z]}>
      <mesh position={[0, H / 2, 0]}>
        <cylinderGeometry args={[0.018, 0.025, H, 8]} />
        <meshStandardMaterial color={vert} />
      </mesh>
      {[0.35, 0.6, 0.85].map((k, i) =>
        H > 0.15 ? (
          <mesh key={i} position={[0, H * k, 0]} rotation={[0, i * 2.1, 0.9]}>
            <boxGeometry args={[0.012, Math.min(0.5, H * 0.45), 0.06]} />
            <meshStandardMaterial color={vert} />
          </mesh>
        ) : null,
      )}
    </group>
  );
}

function Contenu({ store, api }) {
  const c = useStore(store, (s) => s.montage);
  const { camera, controls, invalidate, size } = useThree();
  useEffect(() => {
    const aspect = size.width / Math.max(1, size.height);
    const recentrer = () => {
      const t = Math.tan((20 * Math.PI) / 180);
      const d = Math.max(7.5, 4 / (t * aspect));
      camera.position.copy(DIRECTION.clone().multiplyScalar(d).add(new THREE.Vector3(0, 1, 0)));
      controls?.target.set(0, 1, 0);
      controls?.update();
      invalidate();
    };
    if (api)
      api.current = {
        zoom: (q) => {
          const t = controls?.target ?? new THREE.Vector3();
          const d = camera.position.clone().sub(t).multiplyScalar(q);
          camera.position.copy(t.clone().add(d.setLength(Math.min(30, Math.max(2, d.length())))));
          controls?.update();
          invalidate();
        },
        recentrer,
      };
    recentrer();
  }, [api, camera, controls, invalidate, size.width, size.height]);
  useEffect(() => invalidate(), [c, invalidate]);
  return (
    <>
      <hemisphereLight args={['#ffffff', '#c9b48a', 1.05]} />
      <directionalLight position={[3, 8, 5]} intensity={0.8} />
      <mesh position={[0, -0.06, 0]}>
        <boxGeometry args={[8, 0.1, 3]} />
        <meshStandardMaterial color="#cdbb94" />
      </mesh>
      {BACS.map((b, i) => {
        const bac = c.bacs[b];
        const h = hauteurs(c, b);
        return (
          <group key={b}>
            <mesh position={[X(i), 0.15, 0]}>
              <boxGeometry args={[1.4, 0.3, 1]} />
              <meshStandardMaterial color="#8f6b48" />
            </mesh>
            <mesh position={[X(i), 0.305, 0]} rotation={[-Math.PI / 2, 0, 0]}>
              <planeGeometry args={[1.3, 0.9]} />
              <meshStandardMaterial color={bac.sol === 'compost' ? '#4a3626' : bac.arrosage >= 3 ? '#9c8a6c' : '#d9c28f'} />
            </mesh>
            {h.map((x, k) => (
              <Plant key={k} h={x} x={X(i) - 0.5 + k * 0.25} z={(k % 2) * 0.25 - 0.12} sec={bac.arrosage === 0} />
            ))}
            <Html position={[X(i), -0.05, 0.75]} center zIndexRange={[20, 0]} className="am-etiquette3d cu-etiquette">
              <strong>Bac {b}</strong> · {'💧'.repeat(bac.arrosage) || '∅'}
              {c.semaine ? ` · ${texteCm(moyenne(h))}` : ''}
            </Html>
          </group>
        );
      })}
      <Html position={[0, 3.2, 0]} center zIndexRange={[20, 0]} className="am-etiquette3d rp-chrono">
        Semaine {c.semaine}
      </Html>
      <OrbitControls makeDefault enableDamping={false} minDistance={2} maxDistance={30} maxPolarAngle={1.45} />
    </>
  );
}

export default function Scene3D({ store, api }) {
  return (
    <Canvas frameloop="demand" dpr={[1, 1.75]} camera={{ position: [0, 4, 7], fov: 40, near: 0.05, far: 100 }} gl={{ antialias: true, alpha: true }} aria-label="Quatre bacs de culture de mil en 3D">
      <Contenu store={store} api={api} />
    </Canvas>
  );
}
