'use client';
// Cadre de multiplication en 3D : le rectangle L × l posé sur un plateau quadrillé au dixième ;
// découpé, il montre ses plaques (bleu), barres (vert) et petits carrés (orange).
import { Canvas, useThree } from '@react-three/fiber';
import { Edges, Html, OrbitControls } from '@react-three/drei';
import { useEffect, useMemo } from 'react';
import * as THREE from 'three';
import { useStore } from 'zustand';
import { MAX_L, MAX_LARG, pieces, texteDixiemes } from '@/lab-engine/models/produit/modele';

const K = 0.16; // unités de scène par dixième
const POSITION_CAMERA = [0, 7.6, 6.4];
const COULEURS = { plaque: '#1553c1', 'barre-l': '#1a8f4a', 'barre-L': '#1a8f4a', carre: '#e08a00' };
const ox = (-MAX_L / 2) * K;
const oz = (MAX_LARG / 2) * K;
const pos = (x, y, h) => [ox + x * K, h, oz - y * K];

function Quadrillage() {
  const geo = useMemo(() => {
    const pts = [];
    for (let i = 0; i <= MAX_L; i++) pts.push(...pos(i, 0, 0.002), ...pos(i, MAX_LARG, 0.002));
    for (let j = 0; j <= MAX_LARG; j++) pts.push(...pos(0, j, 0.002), ...pos(MAX_L, j, 0.002));
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(pts, 3));
    return g;
  }, []);
  return (
    <lineSegments geometry={geo}>
      <lineBasicMaterial color="#c3d1e3" />
    </lineSegments>
  );
}

function Contenu({ store, api }) {
  const p = useStore(store, (s) => s.montage);
  const { camera, controls, invalidate, size } = useThree();
  const ps = useMemo(() => (p.decoupe ? pieces(p) : []), [p]);

  useEffect(() => {
    const aspect = size.width / Math.max(1, size.height);
    const base = Math.hypot(...POSITION_CAMERA);
    const recentrer = () => {
      const d = Math.max(base, 4.4 / (Math.tan((20 * Math.PI) / 180) * aspect));
      camera.position.set(0, (POSITION_CAMERA[1] * d) / base, (POSITION_CAMERA[2] * d) / base);
      controls?.target.set(0, 0, 0);
      controls?.update();
      invalidate();
    };
    if (api)
      api.current = {
        zoom: (k) => {
          const v = camera.position.clone().multiplyScalar(k);
          camera.position.copy(v.setLength(Math.min(24, Math.max(2.5, v.length()))));
          controls?.update();
          invalidate();
        },
        recentrer,
      };
    recentrer();
  }, [api, camera, controls, invalidate, size.width, size.height]);
  useEffect(() => invalidate(), [p, invalidate]);

  const [cx, , cz] = pos(p.L / 2, p.l / 2, 0);
  return (
    <>
      <hemisphereLight args={['#ffffff', '#b8c6d8', 1.1]} />
      <directionalLight position={[3, 8, 5]} intensity={0.85} />
      <mesh position={[0, -0.06, 0]}>
        <boxGeometry args={[MAX_L * K + 0.4, 0.1, MAX_LARG * K + 0.4]} />
        <meshStandardMaterial color="#c9a46a" />
      </mesh>
      <mesh position={[0, -0.005, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[MAX_L * K, MAX_LARG * K]} />
        <meshStandardMaterial color="#fbfdff" />
      </mesh>
      <Quadrillage />
      {!p.decoupe && (
        <mesh position={[cx, 0.03, cz]}>
          <boxGeometry args={[p.L * K, 0.05, p.l * K]} />
          <meshStandardMaterial color="#7fa6e6" transparent opacity={0.55} />
          <Edges color="#0a2257" />
        </mesh>
      )}
      {ps.map((q, i) => {
        const [x, , z] = pos(q.x + q.w / 2, q.y + q.h / 2, 0);
        const h = q.type === 'plaque' ? 0.08 : q.type === 'carre' ? 0.12 : 0.1;
        return (
          <mesh key={i} position={[x, h / 2, z]}>
            <boxGeometry args={[q.w * K * 0.94, h, q.h * K * 0.94]} />
            <meshStandardMaterial color={COULEURS[q.type]} />
          </mesh>
        );
      })}
      <Html position={pos(p.L / 2, -1.6, 0)} center className="am-etiquette3d" zIndexRange={[20, 0]}>
        {texteDixiemes(p.L)}
      </Html>
      <Html position={pos(-1.8, p.l / 2, 0)} center className="am-etiquette3d" zIndexRange={[20, 0]}>
        {texteDixiemes(p.l)}
      </Html>
      <OrbitControls makeDefault enableDamping={false} minDistance={2.5} maxDistance={24} maxPolarAngle={1.35} />
    </>
  );
}

export default function Scene3D({ store, api }) {
  return (
    <Canvas frameloop="demand" dpr={[1, 1.75]} camera={{ position: POSITION_CAMERA, fov: 40, near: 0.05, far: 80 }} gl={{ antialias: true, alpha: true }} aria-label="Cadre de multiplication en 3D">
      <Contenu store={store} api={api} />
    </Canvas>
  );
}
