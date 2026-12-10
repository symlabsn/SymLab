'use client';
// Tapis de numération en 3D : dizaines (cubes de dix plaques), unités (plaques), dixièmes (barres)
// et centièmes (petits cubes), chacun dans sa colonne. Toucher une colonne la choisit.
import { Canvas, useThree } from '@react-three/fiber';
import { Edges, Html, OrbitControls } from '@react-three/drei';
import { useEffect } from 'react';
import * as THREE from 'three';
import { useStore } from 'zustand';
import { COLONNES, nomColonne } from '@/lab-engine/models/blocs/modele';

const POSITION_CAMERA = [0, 3.3, 4.3];
const LARGEUR = 1.55;
const X = { dizaines: -2.33, unites: -0.78, dixiemes: 0.78, centiemes: 2.33 };
const COULEURS = { dizaines: '#c0392b', unites: '#1553c1', dixiemes: '#1a8f4a', centiemes: '#e08a00' };
const NOMS = { dizaines: 'Dizaines', unites: 'Unités', dixiemes: 'Dixièmes', centiemes: 'Centièmes' };
const e = 0.1; // épaisseur d'une plaque = côté d'un centième

function positions(k, q) {
  const x0 = X[k];
  return Array.from({ length: q }, (_, i) => {
    if (k === 'centiemes') return [x0 - 0.585 + (i % 10) * 0.13, e / 2, -0.9 + Math.floor(i / 10) * 0.16];
    if (k === 'dixiemes') return [x0 - 0.52 + (i % 9) * 0.13, e / 2 + Math.floor(i / 9) * (e + 0.01), 0];
    const pile = i % 2;
    const etage = Math.floor(i / 2);
    if (k === 'unites') return [x0, e / 2 + etage * (e + 0.012), pile ? 0.58 : -0.58];
    return [x0, 0.5 + etage * 1.02, pile ? 0.58 : -0.58];
  });
}
const TAILLES = { dizaines: [1, 1, 1], unites: [1, e, 1], dixiemes: [e, e, 1], centiemes: [e, e, e] };

function Bloc({ k, position }) {
  const [sx, sy, sz] = TAILLES[k];
  return (
    <mesh position={position}>
      <boxGeometry args={[sx * 0.98, sy * 0.96, sz * 0.98]} />
      <meshStandardMaterial color={COULEURS[k]} />
      {k !== 'centiemes' && <Edges color="#0a2257" threshold={20} />}
    </mesh>
  );
}

function Contenu({ store, actions, api }) {
  const b = useStore(store, (s) => s.montage);
  const extra = useStore(store, (s) => s.extra);
  const { camera, controls, invalidate, size } = useThree();
  const choisie = extra.colonne ?? 'unites';

  useEffect(() => {
    const recentrer = () => {
      // Le tapis (environ 6,4 unités de large) doit tenir dans la largeur de la vue.
      const aspect = size.width / Math.max(1, size.height);
      const base = Math.hypot(...POSITION_CAMERA);
      const d = Math.max(base, 3.5 / (Math.tan((20 * Math.PI) / 180) * aspect));
      camera.position.set(POSITION_CAMERA[0], (POSITION_CAMERA[1] * d) / base, (POSITION_CAMERA[2] * d) / base);
      controls?.target.set(0, 0.3, size.width < 600 ? 1 : 0);
      controls?.update();
      invalidate();
    };
    if (api)
      api.current = {
        zoom: (k) => {
          const t = controls?.target ?? new THREE.Vector3();
          const v = camera.position.clone().sub(t).multiplyScalar(k);
          camera.position.copy(t.clone().add(v.setLength(Math.min(20, Math.max(3, v.length())))));
          controls?.update();
          invalidate();
        },
        recentrer,
      };
    recentrer();
  }, [api, camera, controls, invalidate, size.width, size.height]);
  useEffect(() => invalidate(), [b, extra, invalidate]);

  return (
    <>
      <hemisphereLight args={['#ffffff', '#b8c6d8', 1.05]} />
      <directionalLight position={[3, 8, 5]} intensity={0.95} />
      {COLONNES.map((k) => (
        <group key={k}>
          <mesh
            position={[X[k], -0.005, 0]}
            rotation={[-Math.PI / 2, 0, 0]}
            onClick={(ev) => {
              ev.stopPropagation();
              actions.colonne(k);
            }}
          >
            <planeGeometry args={[LARGEUR - 0.05, 2.6]} />
            <meshStandardMaterial color={choisie === k ? '#fff3cf' : '#ffffff'} />
            <Edges color={choisie === k ? '#f2b51d' : '#9fb2cc'} />
          </mesh>
          {positions(k, b.n[k]).map((p, i) => (
            <Bloc key={i} k={k} position={p} />
          ))}
          <Html position={[X[k], 0, 1.55]} center className={`am-etiquette3d bl-etiquette${choisie === k ? ' is-choisie' : ''}`} zIndexRange={[20, 0]}>
            <button type="button" data-colonne3d={k} onClick={() => actions.colonne(k)}>
              {NOMS[k]} : {b.n[k]}
            </button>
          </Html>
        </group>
      ))}
      <OrbitControls makeDefault enableDamping={false} minDistance={3} maxDistance={20} maxPolarAngle={1.4} />
    </>
  );
}

export default function Scene3D({ store, actions, api }) {
  return (
    <Canvas frameloop="demand" dpr={[1, 1.75]} camera={{ position: POSITION_CAMERA, fov: 40, near: 0.1, far: 80 }} gl={{ antialias: true, alpha: true }} aria-label={`Tapis de numération en 3D : ${COLONNES.map((k) => nomColonne(k, 2)).join(', ')}`}>
      <Contenu store={store} actions={actions} api={api} />
    </Canvas>
  );
}
