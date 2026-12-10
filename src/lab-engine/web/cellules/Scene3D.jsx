'use client';
// Microscope optique en 3D : pied, potence, platine qui monte avec la vis de mise au point,
// revolver à trois objectifs (l'objectif choisi est dans l'axe), lampe, lame posée ; à côté, ce
// que l'on voit dans l'oculaire.
import { Canvas, useThree } from '@react-three/fiber';
import { Html, OrbitControls } from '@react-three/drei';
import { useEffect } from 'react';
import * as THREE from 'three';
import { useStore } from 'zustand';
import { OBJECTIFS } from '@/lab-engine/models/cellules/modele';
import Champ from './Champ';

const DIRECTION = new THREE.Vector3(0.6, 0.35, 1).normalize();
const GRIS = '#dfe4ee';
const NOIR = '#22293a';

function Microscope({ m }) {
  const yPlatine = 1.05 + m.vis * 0.004;
  const rot = { 4: 0, 10: (2 * Math.PI) / 3, 40: (4 * Math.PI) / 3 }[m.objectif];
  return (
    <group position={[-0.7, 0, 0]}>
      <mesh position={[0, 0.08, 0]}>
        <boxGeometry args={[1.3, 0.16, 1]} />
        <meshStandardMaterial color={GRIS} />
      </mesh>
      <mesh position={[0, 0.45, 0]}>
        <cylinderGeometry args={[0.12, 0.14, 0.12, 20]} />
        <meshStandardMaterial color="#fff6c2" emissive="#ffe680" emissiveIntensity={m.prep ? 0.9 : 0.3} />
      </mesh>
      <mesh position={[-0.45, 1.05, 0]}>
        <boxGeometry args={[0.22, 1.8, 0.3]} />
        <meshStandardMaterial color={GRIS} />
      </mesh>
      {[-1, 1].map((q) => (
        <mesh key={q} position={[-0.45, 0.75, q * 0.2]} rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[0.13, 0.13, 0.08, 20]} />
          <meshStandardMaterial color={NOIR} />
        </mesh>
      ))}
      <mesh position={[0.05, yPlatine, 0]}>
        <boxGeometry args={[0.9, 0.06, 0.8]} />
        <meshStandardMaterial color={NOIR} />
      </mesh>
      {m.prep && (
        <mesh position={[0.05, yPlatine + 0.04, 0]}>
          <boxGeometry args={[0.7, 0.015, 0.24]} />
          <meshStandardMaterial color={m.colorant ? '#9db7e8' : '#e9f3f7'} transparent opacity={0.85} />
        </mesh>
      )}
      <mesh position={[-0.2, 2.05, 0]} rotation={[0, 0, -0.5]}>
        <boxGeometry args={[0.3, 0.7, 0.3]} />
        <meshStandardMaterial color={GRIS} />
      </mesh>
      <group position={[0.05, 1.7, 0]} rotation={[0, rot, 0]}>
        <mesh>
          <cylinderGeometry args={[0.28, 0.32, 0.1, 24]} />
          <meshStandardMaterial color={GRIS} />
        </mesh>
        {OBJECTIFS.map((o, i) => {
          const a = (i * 2 * Math.PI) / 3;
          const L = 0.18 + i * 0.07;
          return (
            <mesh key={o} position={[Math.sin(a) * 0.16, -0.05 - L / 2, Math.cos(a) * 0.16]}>
              <cylinderGeometry args={[0.05, 0.06, L, 14]} />
              <meshStandardMaterial color={o === m.objectif ? '#1d4fa8' : '#9aa4b8'} />
            </mesh>
          );
        })}
      </group>
      <mesh position={[0.05, 2.15, 0]}>
        <cylinderGeometry args={[0.1, 0.1, 0.8, 20]} />
        <meshStandardMaterial color={GRIS} />
      </mesh>
      <mesh position={[0.05, 2.62, 0]}>
        <cylinderGeometry args={[0.08, 0.08, 0.18, 20]} />
        <meshStandardMaterial color={NOIR} />
      </mesh>
    </group>
  );
}

function Contenu({ store, api }) {
  const m = useStore(store, (s) => s.montage);
  const { camera, controls, invalidate, size } = useThree();
  useEffect(() => {
    const aspect = size.width / Math.max(1, size.height);
    const recentrer = () => {
      const t = Math.tan((20 * Math.PI) / 180);
      const d = Math.max(6, 2.2 / (t * aspect), 1.8 / t);
      camera.position.copy(DIRECTION.clone().multiplyScalar(d).add(new THREE.Vector3(0.3, 1.4, 0)));
      controls?.target.set(0.3, 1.4, 0);
      controls?.update();
      invalidate();
    };
    if (api)
      api.current = {
        zoom: (q) => {
          const t = controls?.target ?? new THREE.Vector3();
          const d = camera.position.clone().sub(t).multiplyScalar(q);
          camera.position.copy(t.clone().add(d.setLength(Math.min(30, Math.max(1.5, d.length())))));
          controls?.update();
          invalidate();
        },
        recentrer,
      };
    recentrer();
  }, [api, camera, controls, invalidate, size.width, size.height]);
  useEffect(() => invalidate(), [m, invalidate]);
  return (
    <>
      <hemisphereLight args={['#ffffff', '#c9b48a', 1.05]} />
      <directionalLight position={[3, 8, 5]} intensity={0.8} />
      <mesh position={[0, -0.03, 0]}>
        <boxGeometry args={[4.4, 0.06, 2.2]} />
        <meshStandardMaterial color="#e6dcc4" />
      </mesh>
      <Microscope m={m} />
      <Html position={[1.35, 1.75, 0]} center zIndexRange={[20, 0]} className="cm-oculaire3d">
        <Champ m={m} className="cm-champ cm-champ--petit" reticule={false} />
        <span>Dans l’oculaire</span>
      </Html>
      <OrbitControls makeDefault enableDamping={false} minDistance={1.5} maxDistance={30} maxPolarAngle={1.5} />
    </>
  );
}

export default function Scene3D({ store, api }) {
  return (
    <Canvas frameloop="demand" dpr={[1, 1.75]} camera={{ position: [2, 3, 6], fov: 40, near: 0.05, far: 100 }} gl={{ antialias: true, alpha: true }} aria-label="Microscope optique en 3D">
      <Contenu store={store} api={api} />
    </Canvas>
  );
}
