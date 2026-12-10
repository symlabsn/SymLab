'use client';
// Réseau alimentaire en 3D : les êtres vivants de la savane sur des socles (couleur = rôle), les
// flèches « est mangé par » posées par l'élève, les effets d'une perturbation.
import { Canvas, useThree } from '@react-three/fiber';
import { Html, Line, OrbitControls } from '@react-three/drei';
import { useEffect } from 'react';
import * as THREE from 'three';
import { useStore } from 'zustand';
import { ETRES, effets } from '@/lab-engine/models/reseau/modele';
import { COULEURS, PLACES } from './disposition';

const DIRECTION = new THREE.Vector3(0, 1.2, 1).normalize();
const p3 = (id, y = 0.3) => [PLACES[id][0], y, PLACES[id][1]];

function Fleche({ de, vers }) {
  const a = new THREE.Vector3(...p3(de, 0.35));
  const b = new THREE.Vector3(...p3(vers, 0.35));
  const dir = b.clone().sub(a).normalize();
  const debut = a.clone().add(dir.clone().multiplyScalar(0.45));
  const fin = b.clone().sub(dir.clone().multiplyScalar(0.5));
  const q = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir);
  return (
    <group>
      <Line points={[debut.toArray(), fin.toArray()]} color="#0a2257" lineWidth={3} />
      <mesh position={fin.toArray()} quaternion={q}>
        <coneGeometry args={[0.09, 0.24, 12]} />
        <meshStandardMaterial color="#0a2257" />
      </mesh>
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
      const d = Math.max(9, 3.6 / (t * aspect), 4.4 / t);
      camera.position.copy(DIRECTION.clone().multiplyScalar(d));
      controls?.target.set(0, 0, 0.6);
      controls?.update();
      invalidate();
    };
    if (api)
      api.current = {
        zoom: (q) => {
          const t = controls?.target ?? new THREE.Vector3();
          const d = camera.position.clone().sub(t).multiplyScalar(q);
          camera.position.copy(t.clone().add(d.setLength(Math.min(40, Math.max(2, d.length())))));
          controls?.update();
          invalidate();
        },
        recentrer,
      };
    recentrer();
  }, [api, camera, controls, invalidate, size.width, size.height]);
  useEffect(() => invalidate(), [r, invalidate]);
  const e = effets(r.perturbation);
  return (
    <>
      <hemisphereLight args={['#ffffff', '#c9b48a', 1.05]} />
      <directionalLight position={[3, 8, 5]} intensity={0.8} />
      <mesh position={[0, -0.06, 0]}>
        <boxGeometry args={[7.4, 0.1, 6.6]} />
        <meshStandardMaterial color="#d8c48e" />
      </mesh>
      {ETRES.map((x) => {
        const retire = e.retires.includes(x.id);
        const prive = e.prives.includes(x.id);
        const choisi = r.selection === x.id;
        return (
          <group
            key={x.id}
            position={p3(x.id, 0)}
            onClick={(ev) => {
              ev.stopPropagation();
              actions.toucher(x.id);
            }}
          >
            <mesh position={[0, 0.08, 0]}>
              <cylinderGeometry args={[0.42, 0.46, 0.16, 32]} />
              <meshStandardMaterial color={retire ? '#9a9a9a' : COULEURS[x.role]} transparent opacity={retire ? 0.4 : 1} />
            </mesh>
            {(choisi || prive) && (
              <mesh position={[0, 0.17, 0]} rotation={[-Math.PI / 2, 0, 0]}>
                <ringGeometry args={[0.48, 0.58, 32]} />
                <meshBasicMaterial color={choisi ? '#1553c1' : '#c0392b'} />
              </mesh>
            )}
            <Html position={[0, 0.5, 0]} center zIndexRange={[20, 0]} className={`rs-nom${retire ? ' is-retire' : ''}${prive ? ' is-prive' : ''}`}>
              {x.nom}
            </Html>
          </group>
        );
      })}
      {r.fleches.map((f) => (
        <Fleche key={`${f.de}-${f.vers}`} de={f.de} vers={f.vers} />
      ))}
      <OrbitControls makeDefault enableDamping={false} minDistance={3} maxDistance={40} maxPolarAngle={1.35} />
    </>
  );
}

export default function Scene3D({ store, actions, api }) {
  return (
    <Canvas frameloop="demand" dpr={[1, 1.75]} camera={{ position: [0, 7, 6], fov: 40, near: 0.05, far: 120 }} gl={{ antialias: true, alpha: true }} aria-label="Réseau alimentaire d’une savane en 3D">
      <Contenu store={store} actions={actions} api={api} />
    </Canvas>
  );
}
