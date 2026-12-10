'use client';
// Boîte à choix en 3D : deux compartiments (A à gauche, B à droite), papier humide ou sec au fond,
// couvercle sombre ou non, lampe au-dessus ; les cloportes se déplacent minute après minute.
import { Canvas, useThree } from '@react-three/fiber';
import { Html, OrbitControls } from '@react-three/drei';
import { useEffect } from 'react';
import * as THREE from 'three';
import { useStore } from 'zustand';
import { compter, texteCompartiment } from '@/lab-engine/models/choix/modele';

const LX = 4; // longueur de la boîte
const LZ = 2;
const H = 0.6;
const DIRECTION = new THREE.Vector3(0, 1.05, 1).normalize();

function Compartiment({ c, gauche }) {
  const x = gauche ? -LX / 4 : LX / 4;
  return (
    <group>
      <mesh position={[x, 0.01, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[LX / 2 - 0.04, LZ - 0.04]} />
        <meshStandardMaterial color={c.humide ? '#9fb3c4' : '#efe7d6'} />
      </mesh>
      {c.sombre && (
        <mesh position={[x, H + 0.02, 0]}>
          <boxGeometry args={[LX / 2, 0.04, LZ]} />
          <meshStandardMaterial color="#2b2b2b" transparent opacity={0.55} />
        </mesh>
      )}
    </group>
  );
}

function Cloporte({ x, z }) {
  return (
    <group position={[(x - 0.5) * LX, 0.05, (z - 0.5) * LZ]}>
      <mesh scale={[0.12, 0.05, 0.075]}>
        <sphereGeometry args={[1, 14, 8]} />
        <meshStandardMaterial color="#6d6f73" />
      </mesh>
    </group>
  );
}

function Contenu({ store, api }) {
  const b = useStore(store, (s) => s.montage);
  const { camera, controls, invalidate, size } = useThree();
  useEffect(() => {
    const aspect = size.width / Math.max(1, size.height);
    const recentrer = () => {
      const t = Math.tan((20 * Math.PI) / 180);
      const d = Math.max(7, (LX / 2 + 0.8) / (t * aspect));
      camera.position.copy(DIRECTION.clone().multiplyScalar(d));
      controls?.target.set(0, 0.3, 0);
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
  useEffect(() => invalidate(), [b, invalidate]);
  const n = compter(b);
  return (
    <>
      <hemisphereLight args={['#ffffff', '#b8c6d8', 1]} />
      <directionalLight position={[0, 8, 3]} intensity={0.8} />
      <mesh position={[0, -0.06, 0]}>
        <boxGeometry args={[LX + 2, 0.1, LZ + 1.6]} />
        <meshStandardMaterial color="#d9cfc0" />
      </mesh>
      <Compartiment c={b.A} gauche />
      <Compartiment c={b.B} />
      {/* Parois transparentes et cloison percée */}
      <mesh position={[0, H / 2, 0]}>
        <boxGeometry args={[LX, H, LZ]} />
        <meshStandardMaterial color="#dfeaf6" transparent opacity={0.18} depthWrite={false} side={THREE.DoubleSide} />
      </mesh>
      <mesh position={[0, H / 2 + 0.12, 0]}>
        <boxGeometry args={[0.04, H - 0.24, LZ]} />
        <meshStandardMaterial color="#cfd9e6" transparent opacity={0.5} />
      </mesh>
      {/* Lampe */}
      <mesh position={[0, H + 1.6, -LZ / 2 - 0.2]}>
        <cylinderGeometry args={[0.18, 0.3, 0.25, 24, 1, true]} />
        <meshStandardMaterial color="#8a97a8" side={THREE.DoubleSide} />
      </mesh>
      <mesh position={[0, H + 1.5, -LZ / 2 - 0.2]}>
        <sphereGeometry args={[0.12, 16, 12]} />
        <meshBasicMaterial color="#fff4c2" />
      </mesh>
      <mesh position={[0, (H + 1.6) / 2, -LZ / 2 - 0.2]}>
        <cylinderGeometry args={[0.03, 0.03, H + 1.6, 8]} />
        <meshStandardMaterial color="#8a97a8" />
      </mesh>
      {b.cloportes.map((c, i) => (
        <Cloporte key={i} x={c.x} z={c.z} />
      ))}
      <Html position={[-LX / 4, H + 0.35, LZ / 2]} center className="am-etiquette3d" zIndexRange={[20, 0]}>
        A · {texteCompartiment(b.A)}
        {b.t ? ` · ${n.A}` : ''}
      </Html>
      <Html position={[LX / 4, H + 0.35, LZ / 2]} center className="am-etiquette3d" zIndexRange={[20, 0]}>
        B · {texteCompartiment(b.B)}
        {b.t ? ` · ${n.B}` : ''}
      </Html>
      <Html position={[0, H + 0.9, LZ / 2]} center className="am-etiquette3d rp-chrono" zIndexRange={[20, 0]}>
        ⏱ {b.t} min
      </Html>
      <OrbitControls makeDefault enableDamping={false} minDistance={2} maxDistance={30} maxPolarAngle={1.4} />
    </>
  );
}

export default function Scene3D({ store, api }) {
  return (
    <Canvas frameloop="demand" dpr={[1, 1.75]} camera={{ position: [0, 6, 6], fov: 40, near: 0.05, far: 100 }} gl={{ antialias: true, alpha: true }} aria-label="Boîte à choix en 3D avec des cloportes">
      <Contenu store={store} api={api} />
    </Canvas>
  );
}
