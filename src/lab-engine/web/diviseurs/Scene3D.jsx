'use client';
// Paillasse en 3D : jetons empilés en lignes sur une table (le reste en orange), ou sol carrelé
// avec des carreaux carrés en relief (la chute à couper en rouge).
import { Canvas, useThree } from '@react-three/fiber';
import { Edges, OrbitControls } from '@react-three/drei';
import { useEffect } from 'react';
import { useStore } from 'zustand';
import { carrelage, rangement } from '@/lab-engine/models/diviseurs/modele';

const POSITION_CAMERA = [0, 7.5, 6.5];
const TAILLE = 8; // largeur utile de la table, en unités de scène

function Jetons({ d }) {
  const r = rangement(d);
  const lignes = r.lignes + (r.reste ? 1 : 0);
  const p = Math.min(TAILLE / d.colonnes, 5.5 / Math.max(1, lignes), 1.1);
  const x0 = (-p * d.colonnes) / 2;
  const z0 = (-p * lignes) / 2;
  return (
    <>
      {Array.from({ length: d.n }, (_, i) => {
        const li = Math.floor(i / d.colonnes);
        const co = i % d.colonnes;
        return (
          <mesh key={i} position={[x0 + (co + 0.5) * p, p * 0.12, z0 + (li + 0.5) * p]}>
            <cylinderGeometry args={[p * 0.4, p * 0.4, p * 0.22, 28]} />
            <meshStandardMaterial color={li === r.lignes ? '#f08a24' : '#1d5fd1'} />
          </mesh>
        );
      })}
      {r.rectangle && (
        <mesh position={[0, 0.005, z0 + (p * r.lignes) / 2]} rotation={[-Math.PI / 2, 0, 0]}>
          <planeGeometry args={[p * d.colonnes + 0.2, p * r.lignes + 0.2]} />
          <meshStandardMaterial color="#bfe6c8" />
        </mesh>
      )}
    </>
  );
}

function Sol({ d }) {
  const k = carrelage(d);
  const s = Math.min(TAILLE / d.L, 5.5 / d.l);
  const x0 = (-d.L * s) / 2;
  const z0 = (-d.l * s) / 2;
  const tuiles = [];
  for (let i = 0; i < k.nL; i++)
    for (let j = 0; j < k.nl; j++)
      tuiles.push(
        <mesh key={`${i}-${j}`} position={[x0 + (i + 0.5) * d.c * s, 0.04, z0 + (j + 0.5) * d.c * s]}>
          <boxGeometry args={[d.c * s * 0.96, 0.06, d.c * s * 0.96]} />
          <meshStandardMaterial color={(i + j) % 2 ? '#7fb0f0' : '#d8e7fb'} />
        </mesh>,
      );
  return (
    <>
      <mesh position={[0, 0.002, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[d.L * s, d.l * s]} />
        <meshStandardMaterial color={k.exact ? '#f2efe8' : '#f3b3aa'} />
        <Edges color="#0a2257" />
      </mesh>
      {tuiles}
    </>
  );
}

function Contenu({ store, api }) {
  const d = useStore(store, (s) => s.montage);
  const { camera, controls, invalidate, size } = useThree();
  useEffect(() => {
    const recentrer = () => {
      const recul = Math.min(2.8, Math.max(1, 1.5 / (size.width / Math.max(1, size.height))));
      const haut = size.width < 600 ? -1.2 : 0;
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
  useEffect(() => invalidate(), [d, invalidate]);
  return (
    <>
      <hemisphereLight args={['#ffffff', '#b8c6d8', 1.1]} />
      <directionalLight position={[3, 8, 5]} intensity={0.8} />
      <mesh position={[0, -0.1, 0]}>
        <boxGeometry args={[TAILLE + 1.2, 0.16, 7]} />
        <meshStandardMaterial color="#c9a46a" />
      </mesh>
      {d.scene === 'jetons' ? <Jetons d={d} /> : <Sol d={d} />}
      <OrbitControls makeDefault enableDamping={false} minDistance={3} maxDistance={22} maxPolarAngle={1.35} />
    </>
  );
}

export default function Scene3D({ store, api }) {
  return (
    <Canvas frameloop="demand" dpr={[1, 1.75]} camera={{ position: POSITION_CAMERA, fov: 40, near: 0.1, far: 80 }} gl={{ antialias: true, alpha: true }} aria-label="Jetons ou carrelage en 3D">
      <Contenu store={store} api={api} />
    </Canvas>
  );
}
