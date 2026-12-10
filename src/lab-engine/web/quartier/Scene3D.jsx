'use client';
// Quartier fictif en 3D : douze maisons, soixante habitants (blanc : sain, rouge : malade, vert :
// guéri), et selon la maladie : gîtes d'eau stagnante et moustiques, latrines et sol souillé, ou
// puits dont l'eau se trouble.
import { Canvas, useThree } from '@react-three/fiber';
import { Html, OrbitControls } from '@react-three/drei';
import { useEffect, useMemo } from 'react';
import * as THREE from 'three';
import { useStore } from 'zustand';
import { alea } from '@/lab-engine/models/choix/modele';
import { COULEUR, GITES, HABITANT, MAISONS, PUITS } from './disposition';

const DIRECTION = new THREE.Vector3(0, 1.1, 1).normalize();

function Maison({ x, z, latrine }) {
  return (
    <group position={[x, 0, z]}>
      <mesh position={[0, 0.25, -0.25]}>
        <boxGeometry args={[0.9, 0.5, 0.6]} />
        <meshStandardMaterial color="#e9d3ad" />
      </mesh>
      <mesh position={[0, 0.6, -0.25]} rotation={[0, Math.PI / 4, 0]}>
        <coneGeometry args={[0.72, 0.35, 4]} />
        <meshStandardMaterial color="#b5653a" />
      </mesh>
      {latrine && (
        <mesh position={[0.62, 0.2, -0.45]}>
          <boxGeometry args={[0.22, 0.4, 0.22]} />
          <meshStandardMaterial color="#8a7a63" />
        </mesh>
      )}
    </group>
  );
}

function Contenu({ store, api }) {
  const q = useStore(store, (s) => s.montage);
  const r = useStore(store, (s) => s.resultat);
  const { camera, controls, invalidate, size } = useThree();
  useEffect(() => {
    const aspect = size.width / Math.max(1, size.height);
    const recentrer = () => {
      const t = Math.tan((20 * Math.PI) / 180);
      const d = Math.max(8, 4.4 / (t * aspect), 3 / t);
      camera.position.copy(DIRECTION.clone().multiplyScalar(d));
      controls?.target.set(0, 0, 0.2);
      controls?.update();
      invalidate();
    };
    if (api)
      api.current = {
        zoom: (k) => {
          const t = controls?.target ?? new THREE.Vector3();
          const d = camera.position.clone().sub(t).multiplyScalar(k);
          camera.position.copy(t.clone().add(d.setLength(Math.min(30, Math.max(2, d.length())))));
          controls?.update();
          invalidate();
        },
        recentrer,
      };
    recentrer();
  }, [api, camera, controls, invalidate, size.width, size.height]);
  useEffect(() => invalidate(), [q, r, invalidate]);
  const m = q.mesures;
  const nbMoustiques = q.maladie === 'paludisme' ? Math.round(r.milieu * 2 * (m.moustiquaires ? 0.5 : 1)) : 0;
  const moustiques = useMemo(() => {
    const g = alea(77 + q.jour);
    return Array.from({ length: 40 }, () => [(g() - 0.5) * 7.6, 0.5 + g() * 1.2, (g() - 0.5) * 4.6]);
  }, [q.jour]);
  const taches = q.maladie === 'ascaridiase' ? Math.min(40, Math.round(r.milieu / 25)) : 0;
  const tachesPos = useMemo(() => {
    const g = alea(91);
    return Array.from({ length: 40 }, () => [(g() - 0.5) * 7.8, (g() - 0.5) * 4.8]);
  }, []);
  const trouble = q.maladie === 'cholera' ? Math.min(1, r.milieu / 6) : 0;
  return (
    <>
      <hemisphereLight args={['#ffffff', '#c9b48a', 1.05]} />
      <directionalLight position={[3, 8, 5]} intensity={0.8} />
      <mesh position={[0, -0.03, 0]}>
        <boxGeometry args={[8.4, 0.06, 5.4]} />
        <meshStandardMaterial color="#d9c49a" />
      </mesh>
      {MAISONS.map((h, i) => (
        <Maison key={i} x={h.x} z={h.z} latrine={!!m.latrines} />
      ))}
      {r.personnes.map((e, i) => {
        const p = HABITANT(i);
        return (
          <mesh key={i} position={[p.x, 0.12, p.z]}>
            <capsuleGeometry args={[0.06, 0.12, 4, 8]} />
            <meshStandardMaterial color={COULEUR[e]} />
          </mesh>
        );
      })}
      {q.maladie === 'paludisme' &&
        GITES.slice(0, r.milieu).map((g, k) => (
          <mesh key={k} position={[g.x, 0.01, g.z]} rotation={[-Math.PI / 2, 0, 0]}>
            <circleGeometry args={[0.18, 20]} />
            <meshStandardMaterial color="#4f8fc0" />
          </mesh>
        ))}
      {moustiques.slice(0, nbMoustiques).map((p, k) => (
        <mesh key={k} position={p}>
          <sphereGeometry args={[0.03, 6, 6]} />
          <meshStandardMaterial color="#222" />
        </mesh>
      ))}
      {tachesPos.slice(0, taches).map(([x, z], k) => (
        <mesh key={k} position={[x, 0.005, z]} rotation={[-Math.PI / 2, 0, 0]}>
          <circleGeometry args={[0.1, 10]} />
          <meshStandardMaterial color="#6b4a2b" />
        </mesh>
      ))}
      {q.maladie === 'cholera' && (
        <group position={[PUITS.x, 0, PUITS.z + 0.85]}>
          <mesh position={[0, 0.15, 0]}>
            <cylinderGeometry args={[0.28, 0.3, 0.3, 20, 1, true]} />
            <meshStandardMaterial color="#9c9c9c" side={THREE.DoubleSide} />
          </mesh>
          <mesh position={[0, 0.25, 0]} rotation={[-Math.PI / 2, 0, 0]}>
            <circleGeometry args={[0.26, 20]} />
            <meshStandardMaterial color={new THREE.Color('#5aa7d8').lerp(new THREE.Color('#7a6a3a'), trouble)} />
          </mesh>
        </group>
      )}
      <Html position={[0, 1.6, -2.6]} center zIndexRange={[20, 0]} className="am-etiquette3d rp-chrono">
        Jour {q.jour} · {r.malades} malade(s)
      </Html>
      <OrbitControls makeDefault enableDamping={false} minDistance={2} maxDistance={30} maxPolarAngle={1.4} />
    </>
  );
}

export default function Scene3D({ store, api }) {
  return (
    <Canvas frameloop="demand" dpr={[1, 1.75]} camera={{ position: [0, 7, 7], fov: 40, near: 0.05, far: 100 }} gl={{ antialias: true, alpha: true }} aria-label="Quartier fictif en 3D">
      <Contenu store={store} api={api} />
    </Canvas>
  );
}
