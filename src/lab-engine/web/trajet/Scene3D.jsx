'use client';
// Plan du quartier fictif en 3D, posé sur la table : petits bâtiments, pistes, trajet choisi en
// orange, règle posée, moto qui avance à vitesse constante.
import { Canvas, useThree } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import { useEffect } from 'react';
import { useStore } from 'zustand';
import { LIEUX, PLAN, positionMoto } from '@/lab-engine/models/trajet/modele';

const K = 0.3; // unités de scène par cm de plan
const POSITION_CAMERA = [0, 7.5, 6.5];
const pos = (x, y, h = 0) => [(x - PLAN.largeur / 2) * K, h, (PLAN.hauteur / 2 - y) * K];
const NOMS = Object.keys(LIEUX);
const COULEURS = { ecole: '#e9c46a', marche: '#e76f51', dispensaire: '#f1faee', puits: '#2a9d8f' };

function Piste({ a, b, couleur, largeur, h }) {
  const [x1, , z1] = pos(a.x, a.y);
  const [x2, , z2] = pos(b.x, b.y);
  const L = Math.hypot(x2 - x1, z2 - z1);
  return (
    <mesh position={[(x1 + x2) / 2, h, (z1 + z2) / 2]} rotation={[0, -Math.atan2(z2 - z1, x2 - x1), 0]}>
      <boxGeometry args={[L, 0.02, largeur]} />
      <meshStandardMaterial color={couleur} />
    </mesh>
  );
}

function Contenu({ store, api }) {
  const p = useStore(store, (s) => s.montage);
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
  useEffect(() => invalidate(), [p, invalidate]);
  const a = LIEUX[p.depart];
  const b = LIEUX[p.arrivee];
  const m = positionMoto(p);
  const angle = -Math.atan2(-(b.y - a.y), b.x - a.x);
  return (
    <>
      <hemisphereLight args={['#ffffff', '#b8c6d8', 1.1]} />
      <directionalLight position={[3, 8, 5]} intensity={0.8} />
      <mesh position={[0, -0.1, 0]}>
        <boxGeometry args={[PLAN.largeur * K + 1, 0.16, PLAN.hauteur * K + 1]} />
        <meshStandardMaterial color="#c9a46a" />
      </mesh>
      <mesh position={[0, 0.001, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[PLAN.largeur * K, PLAN.hauteur * K]} />
        <meshStandardMaterial color="#f4efe2" />
      </mesh>
      {NOMS.flatMap((i, k) => NOMS.slice(k + 1).map((j) => <Piste key={i + j} a={LIEUX[i]} b={LIEUX[j]} couleur="#d8c9a6" largeur={0.16} h={0.006} />))}
      {p.depart !== p.arrivee && <Piste a={a} b={b} couleur="#e07b00" largeur={0.12} h={0.014} />}
      {p.regle && p.depart !== p.arrivee && (
        <group>
          <Piste a={{ x: a.x, y: a.y - 0.9 }} b={{ x: b.x, y: b.y - 0.9 }} couleur="#f7f3c6" largeur={0.3} h={0.04} />
        </group>
      )}
      {NOMS.map((k) => (
        <mesh key={k} position={pos(LIEUX[k].x, LIEUX[k].y, 0.22)}>
          <boxGeometry args={[0.5, 0.44, 0.5]} />
          <meshStandardMaterial color={COULEURS[k]} />
        </mesh>
      ))}
      <group position={pos(m.x, m.y, 0.12)} rotation={[0, angle, 0]}>
        <mesh>
          <boxGeometry args={[0.36, 0.12, 0.12]} />
          <meshStandardMaterial color="#c0392b" />
        </mesh>
        {[-0.14, 0.14].map((x) => (
          <mesh key={x} position={[x, -0.05, 0]} rotation={[Math.PI / 2, 0, 0]}>
            <cylinderGeometry args={[0.07, 0.07, 0.05, 16]} />
            <meshStandardMaterial color="#222" />
          </mesh>
        ))}
      </group>
      <OrbitControls makeDefault enableDamping={false} minDistance={3} maxDistance={22} maxPolarAngle={1.35} />
    </>
  );
}

export default function Scene3D({ store, api }) {
  return (
    <Canvas frameloop="demand" dpr={[1, 1.75]} camera={{ position: POSITION_CAMERA, fov: 40, near: 0.1, far: 80 }} gl={{ antialias: true, alpha: true }} aria-label="Plan du quartier en 3D">
      <Contenu store={store} api={api} />
    </Canvas>
  );
}
