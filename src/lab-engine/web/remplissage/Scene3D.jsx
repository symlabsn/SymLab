'use client';
// Remplissage en 3D : un robinet au-dessus d'un bidon transparent gradué de 0 à 20 L, l'eau qui
// monte, le chronomètre.
import { Canvas, useThree } from '@react-three/fiber';
import { Html, OrbitControls } from '@react-three/drei';
import { useEffect, useMemo } from 'react';
import * as THREE from 'three';
import { useStore } from 'zustand';
import { CAPACITE, texteTemps, volume } from '@/lab-engine/models/remplissage/modele';

const DIRECTION = new THREE.Vector3(0.25, 0.32, 1).normalize();
const POSITION_CAMERA = DIRECTION.clone().multiplyScalar(7.6).add(new THREE.Vector3(0, 1.6, 0)).toArray();
const H = 2.6; // hauteur du bidon (20 L)
const R0 = 0.8;

function Graduations() {
  const geo = useMemo(() => {
    const pts = [];
    for (let i = 0; i <= 40; i++) {
      const y = (i / 40) * H;
      const l = i % 2 === 0 ? 0.16 : 0.08;
      pts.push(-0.3, y, R0 + 0.01, -0.3 + l, y, R0 + 0.01);
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(pts, 3));
    return g;
  }, []);
  return (
    <lineSegments geometry={geo}>
      <lineBasicMaterial color="#0a2257" />
    </lineSegments>
  );
}

function Contenu({ store, api }) {
  const r = useStore(store, (s) => s.montage);
  const { camera, controls, invalidate, size } = useThree();
  const v = volume(r);
  const h = (v / CAPACITE) * H;
  useEffect(() => {
    const aspect = size.width / Math.max(1, size.height);
    const recentrer = () => {
      const d = Math.max(7.6, 2.1 / (Math.tan((20 * Math.PI) / 180) * aspect));
      camera.position.copy(DIRECTION.clone().multiplyScalar(d).add(new THREE.Vector3(0, 1.6, 0)));
      controls?.target.set(0, 1.6, 0);
      controls?.update();
      invalidate();
    };
    if (api)
      api.current = {
        zoom: (q) => {
          const t = controls?.target ?? new THREE.Vector3();
          const d = camera.position.clone().sub(t).multiplyScalar(q);
          camera.position.copy(t.clone().add(d.setLength(Math.min(20, Math.max(2, d.length())))));
          controls?.update();
          invalidate();
        },
        recentrer,
      };
    recentrer();
  }, [api, camera, controls, invalidate, size.width, size.height]);
  useEffect(() => invalidate(), [r, invalidate]);

  return (
    <>
      <hemisphereLight args={['#ffffff', '#b8c6d8', 1.1]} />
      <directionalLight position={[3, 8, 5]} intensity={0.8} />
      <mesh position={[0, -0.05, 0]}>
        <boxGeometry args={[5, 0.1, 3]} />
        <meshStandardMaterial color="#d9cfc0" />
      </mesh>
      {h > 0.001 && (
        <mesh position={[0, h / 2, 0]}>
          <cylinderGeometry args={[R0 * 0.97, R0 * 0.97, h, 40]} />
          <meshStandardMaterial color="#3d8fe0" transparent opacity={0.7} />
        </mesh>
      )}
      <mesh position={[0, H / 2 + 0.1, 0]}>
        <cylinderGeometry args={[R0, R0, H + 0.2, 40, 1, true]} />
        <meshStandardMaterial color="#dfeaf6" transparent opacity={0.28} side={THREE.DoubleSide} depthWrite={false} />
      </mesh>
      <Graduations />
      {[0, 5, 10, 15, 20].map((l) => (
        <Html key={l} position={[-0.55, (l / 20) * H, R0 + 0.02]} center className="am-etiquette3d rp-grad" zIndexRange={[10, 0]}>
          {l} L
        </Html>
      ))}
      {/* Robinet : potence, bras, bec au-dessus du bidon */}
      <mesh position={[-1.35, (H + 0.9) / 2, -0.2]}>
        <cylinderGeometry args={[0.07, 0.07, H + 0.9, 16]} />
        <meshStandardMaterial color="#8a97a8" metalness={0.6} roughness={0.3} />
      </mesh>
      <mesh position={[-0.68, H + 0.9, -0.2]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.07, 0.07, 1.4, 16]} />
        <meshStandardMaterial color="#8a97a8" metalness={0.6} roughness={0.3} />
      </mesh>
      <mesh position={[0, H + 0.72, -0.2]}>
        <cylinderGeometry args={[0.09, 0.06, 0.36, 16]} />
        <meshStandardMaterial color="#6d7a8c" metalness={0.6} roughness={0.3} />
      </mesh>
      <mesh position={[0.25, H + 0.9, -0.2]}>
        <boxGeometry args={[0.1, 0.1, 0.34]} />
        <meshStandardMaterial color="#c0392b" />
      </mesh>
      <Html position={[1.25, 0.75, 0.9]} center className="am-etiquette3d rp-chrono" zIndexRange={[20, 0]}>
        ⏱ {texteTemps(r.t)}
      </Html>
      <Html position={[1.25, 0.4, 0.9]} center className="am-etiquette3d" zIndexRange={[20, 0]}>
        débit réglé : {String(r.debit / 10).replace('.', ',')} L/min
      </Html>
      <OrbitControls makeDefault enableDamping={false} minDistance={2} maxDistance={20} maxPolarAngle={1.45} />
    </>
  );
}

export default function Scene3D({ store, api }) {
  return (
    <Canvas frameloop="demand" dpr={[1, 1.75]} camera={{ position: POSITION_CAMERA, fov: 40, near: 0.05, far: 80 }} gl={{ antialias: true, alpha: true }} aria-label="Robinet et bidon gradué en 3D">
      <Contenu store={store} api={api} />
    </Canvas>
  );
}
