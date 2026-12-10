'use client';
// Repère du plan en 3D : un tableau quadrillé posé sur la table, les deux axes gradués de −6 à 6, les
// points placés par l'élève (épingles) et le point mystère E. Toucher le quadrillage place le point
// choisi.
import { Canvas, useThree } from '@react-three/fiber';
import { Html, Line, OrbitControls } from '@react-three/drei';
import { useEffect, useMemo } from 'react';
import * as THREE from 'three';
import { useStore } from 'zustand';
import { BORNE, MYSTERE } from '@/lab-engine/models/repere/modele';

const U = 0.5; // un carreau
const L = BORNE * U;
const DIRECTION = new THREE.Vector3(0, 1.25, 1).normalize();

function Quadrillage() {
  const geo = useMemo(() => {
    const pts = [];
    for (let i = -BORNE; i <= BORNE; i++) {
      if (i === 0) continue;
      pts.push(i * U, 0.012, -L - 0.25, i * U, 0.012, L + 0.25, -L - 0.25, 0.012, i * U, L + 0.25, 0.012, i * U);
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(pts, 3));
    return g;
  }, []);
  return (
    <lineSegments geometry={geo}>
      <lineBasicMaterial color="#9fb6d6" />
    </lineSegments>
  );
}

function Epingle({ x, y, nom, couleur, actif }) {
  return (
    <group position={[x * U, 0, -y * U]}>
      <mesh position={[0, 0.16, 0]}>
        <cylinderGeometry args={[0.018, 0.018, 0.32, 8]} />
        <meshStandardMaterial color="#0a2257" />
      </mesh>
      <mesh position={[0, 0.34, 0]}>
        <sphereGeometry args={[actif ? 0.11 : 0.09, 20, 14]} />
        <meshStandardMaterial color={couleur} />
      </mesh>
      <Html position={[0.18, 0.42, 0]} center className="rq-nom" zIndexRange={[20, 0]}>
        {nom}
      </Html>
    </group>
  );
}

function Contenu({ store, actions, api }) {
  const r = useStore(store, (s) => s.montage);
  const { camera, controls, invalidate, size } = useThree();
  useEffect(() => {
    const aspect = size.width / Math.max(1, size.height);
    const recentrer = () => {
      const t = Math.tan((20 * Math.PI) / 180);
      const d = Math.max(7.4, (L + 0.9) / (t * aspect));
      camera.position.copy(DIRECTION.clone().multiplyScalar(d));
      controls?.target.set(0, 0, 0.2);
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
  useEffect(() => invalidate(), [r, invalidate]);

  const grad = [];
  for (let i = -BORNE; i <= BORNE; i++) {
    if (i === 0 || (Math.abs(i) % 2 && size.width < 500)) continue;
    grad.push(
      <Html key={`x${i}`} position={[i * U, 0.02, 0.2]} center className="rq-grad" zIndexRange={[10, 0]}>
        {String(i).replace('-', '−')}
      </Html>,
      <Html key={`y${i}`} position={[-0.22, 0.02, -i * U]} center className="rq-grad" zIndexRange={[10, 0]}>
        {String(i).replace('-', '−')}
      </Html>,
    );
  }
  return (
    <>
      <hemisphereLight args={['#ffffff', '#b8c6d8', 1.1]} />
      <directionalLight position={[3, 8, 5]} intensity={0.7} />
      <mesh position={[0, -0.06, 0]}>
        <boxGeometry args={[2 * L + 1.4, 0.1, 2 * L + 1.4]} />
        <meshStandardMaterial color="#d9cfc0" />
      </mesh>
      <mesh
        rotation={[-Math.PI / 2, 0, 0]}
        position={[0, 0.002, 0]}
        onClick={(e) => {
          e.stopPropagation();
          actions.placer(e.point.x / U, -e.point.z / U);
        }}
      >
        <planeGeometry args={[2 * L + 0.5, 2 * L + 0.5]} />
        <meshBasicMaterial color="#ffffff" />
      </mesh>
      <Quadrillage />
      <Line points={[[-L - 0.3, 0.02, 0], [L + 0.35, 0.02, 0]]} color="#0a2257" lineWidth={3} />
      <Line points={[[0, 0.02, L + 0.3], [0, 0.02, -L - 0.35]]} color="#0a2257" lineWidth={3} />
      <mesh position={[L + 0.4, 0.02, 0]} rotation={[0, 0, -Math.PI / 2]}>
        <coneGeometry args={[0.07, 0.18, 12]} />
        <meshStandardMaterial color="#0a2257" />
      </mesh>
      <mesh position={[0, 0.02, -L - 0.4]} rotation={[-Math.PI / 2, 0, 0]}>
        <coneGeometry args={[0.07, 0.18, 12]} />
        <meshStandardMaterial color="#0a2257" />
      </mesh>
      <Html position={[-0.2, 0.02, 0.2]} center className="rq-grad" zIndexRange={[10, 0]}>
        O
      </Html>
      <Html position={[L + 0.45, 0.02, 0.25]} center className="rq-grad" zIndexRange={[10, 0]}>
        x
      </Html>
      <Html position={[0.25, 0.02, -L - 0.45]} center className="rq-grad" zIndexRange={[10, 0]}>
        y
      </Html>
      {grad}
      <Epingle x={MYSTERE.x} y={MYSTERE.y} nom={MYSTERE.nom} couleur="#8e44ad" />
      {Object.entries(r.points).map(([nom, p]) => (
        <Epingle key={nom} x={p.x} y={p.y} nom={nom} couleur={nom === r.actif ? '#e08a00' : '#1553c1'} actif={nom === r.actif} />
      ))}
      <OrbitControls makeDefault enableDamping={false} minDistance={2} maxDistance={30} maxPolarAngle={1.3} />
    </>
  );
}

export default function Scene3D({ store, actions, api }) {
  return (
    <Canvas frameloop="demand" dpr={[1, 1.75]} camera={{ position: [0, 6, 5], fov: 40, near: 0.05, far: 100 }} gl={{ antialias: true, alpha: true }} aria-label="Repère du plan en 3D">
      <Contenu store={store} actions={actions} api={api} />
    </Canvas>
  );
}
