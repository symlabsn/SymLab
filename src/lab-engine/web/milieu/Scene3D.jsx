'use client';
// Le coin d'école en 3D : la cour ensoleillée et son mur, le baobab et son ombre, la mare. Un cadre
// (quadrat) marque la station étudiée ; toucher un élément le choisit pour le classer.
import { Canvas, useThree } from '@react-three/fiber';
import { Html, OrbitControls } from '@react-three/drei';
import { useEffect } from 'react';
import * as THREE from 'three';
import { useStore } from 'zustand';
import { NOM_STATION, bienClasse, lecture } from '@/lab-engine/models/milieu/modele';

export const CENTRES = { soleil: [-3.2, 0, 0.6], ombre: [0.4, 0, -1.2], mare: [3.4, 0, 1] };
const DIRECTION = new THREE.Vector3(0, 0.75, 1).normalize();
const P = (s, dx, dz, y = 0) => [CENTRES[s][0] + dx, y, CENTRES[s][2] + dz];

/** Géométrie simple de chaque élément. */
function Objet({ id }) {
  switch (id) {
    case 'lezard':
      return (
        <group position={P('soleil', 0.5, 0.4, 0.06)} rotation={[0, 0.6, 0]}>
          <mesh scale={[0.32, 0.06, 0.09]}>
            <sphereGeometry args={[1, 16, 10]} />
            <meshStandardMaterial color="#8a6d3b" />
          </mesh>
          <mesh position={[-0.38, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
            <coneGeometry args={[0.04, 0.4, 8]} />
            <meshStandardMaterial color="#8a6d3b" />
          </mesh>
        </group>
      );
    case 'sable':
      return (
        <mesh position={P('soleil', -0.5, -0.3, 0.03)}>
          <sphereGeometry args={[0.35, 20, 8, 0, Math.PI * 2, 0, Math.PI / 2]} />
          <meshStandardMaterial color="#e3c88f" />
        </mesh>
      );
    case 'mur':
      return (
        <mesh position={P('soleil', 0, -1.4, 0.6)}>
          <boxGeometry args={[2.6, 1.2, 0.25]} />
          <meshStandardMaterial color="#c9b8a0" />
        </mesh>
      );
    case 'sachet':
      return (
        <mesh position={P('soleil', -0.4, 0.6, 0.05)} rotation={[0.2, 0.5, 0.1]}>
          <boxGeometry args={[0.3, 0.08, 0.22]} />
          <meshStandardMaterial color="#f4f4f4" />
        </mesh>
      );
    case 'baobab':
      return (
        <group position={P('ombre', 0, -0.6)}>
          <mesh position={[0, 1, 0]}>
            <cylinderGeometry args={[0.35, 0.55, 2, 16]} />
            <meshStandardMaterial color="#8d7867" />
          </mesh>
          {[
            [0, 2.3, 0, 1],
            [0.8, 2.1, 0.2, 0.75],
            [-0.8, 2.15, -0.1, 0.75],
          ].map(([x, y, z, r], i) => (
            <mesh key={i} position={[x, y, z]}>
              <sphereGeometry args={[r, 16, 12]} />
              <meshStandardMaterial color="#5f8f3e" />
            </mesh>
          ))}
        </group>
      );
    case 'champignon':
      return (
        <group position={P('ombre', 0.55, 0.1)}>
          <mesh position={[0, 0.08, 0]}>
            <cylinderGeometry args={[0.04, 0.05, 0.16, 10]} />
            <meshStandardMaterial color="#f1e6d0" />
          </mesh>
          <mesh position={[0, 0.17, 0]}>
            <sphereGeometry args={[0.13, 16, 8, 0, Math.PI * 2, 0, Math.PI / 2]} />
            <meshStandardMaterial color="#b5652b" />
          </mesh>
        </group>
      );
    case 'fourmis':
      return (
        <group position={P('ombre', -0.5, 0.5, 0.03)}>
          {[0, 1, 2, 3, 4].map((i) => (
            <mesh key={i} position={[i * 0.09, 0, Math.sin(i) * 0.05]}>
              <sphereGeometry args={[0.03, 8, 6]} />
              <meshStandardMaterial color="#222" />
            </mesh>
          ))}
        </group>
      );
    case 'pierre':
      return (
        <mesh position={P('ombre', 0.2, 0.65, 0.1)}>
          <dodecahedronGeometry args={[0.15]} />
          <meshStandardMaterial color="#8a8f96" />
        </mesh>
      );
    case 'banc':
      return (
        <mesh position={P('ombre', -0.9, -0.1, 0.2)}>
          <boxGeometry args={[0.8, 0.08, 0.3]} />
          <meshStandardMaterial color="#9b6b3e" />
        </mesh>
      );
    case 'eau':
      return (
        <mesh position={P('mare', 0, 0, 0.02)} rotation={[-Math.PI / 2, 0, 0]}>
          <circleGeometry args={[1.1, 40]} />
          <meshStandardMaterial color="#4f8fc0" />
        </mesh>
      );
    case 'boue':
      return (
        <mesh position={P('mare', 0, 0, 0.01)} rotation={[-Math.PI / 2, 0, 0]}>
          <ringGeometry args={[1.1, 1.4, 40]} />
          <meshStandardMaterial color="#6e5a43" />
        </mesh>
      );
    case 'tetards':
      return (
        <group position={P('mare', -0.4, 0.3, 0.04)}>
          {[0, 1, 2].map((i) => (
            <mesh key={i} position={[i * 0.12, 0, (i % 2) * 0.08]}>
              <sphereGeometry args={[0.035, 8, 6]} />
              <meshStandardMaterial color="#1c1c1c" />
            </mesh>
          ))}
        </group>
      );
    case 'nenuphar':
      return (
        <mesh position={P('mare', 0.4, -0.3, 0.04)} rotation={[-Math.PI / 2, 0, 0]}>
          <circleGeometry args={[0.22, 20, 0.3, Math.PI * 1.8]} />
          <meshStandardMaterial color="#3f9a4a" side={THREE.DoubleSide} />
        </mesh>
      );
    case 'grenouille':
      return (
        <mesh position={P('mare', 1.15, 0.6, 0.1)} scale={[1, 0.7, 1.2]}>
          <sphereGeometry args={[0.13, 16, 10]} />
          <meshStandardMaterial color="#5f9f3a" />
        </mesh>
      );
    case 'bouteille':
      return (
        <mesh position={P('mare', -1.2, -0.7, 0.08)} rotation={[0, 0.4, Math.PI / 2]}>
          <cylinderGeometry args={[0.06, 0.06, 0.32, 12]} />
          <meshStandardMaterial color="#9fd3e8" transparent opacity={0.8} />
        </mesh>
      );
    default:
      return null;
  }
}
export const POSITIONS_ETIQUETTES = {
  lezard: P('soleil', 0.5, 0.4, 0.3), sable: P('soleil', -0.5, -0.3, 0.5), mur: P('soleil', 0.9, -1.4, 1.4), sachet: P('soleil', -0.4, 0.6, 0.3),
  baobab: P('ombre', 0, -0.6, 3.3), champignon: P('ombre', 0.55, 0.1, 0.45), fourmis: P('ombre', -0.3, 0.5, 0.25), pierre: P('ombre', 0.2, 0.65, 0.4), banc: P('ombre', -0.9, -0.1, 0.45),
  eau: P('mare', 0.1, 0.1, 0.25), boue: P('mare', -1.25, 0.5, 0.25), tetards: P('mare', -0.3, 0.3, 0.25), nenuphar: P('mare', 0.4, -0.3, 0.3), grenouille: P('mare', 1.15, 0.6, 0.4), bouteille: P('mare', -1.2, -0.7, 0.35),
};

function Contenu({ store, actions, api }) {
  const m = useStore(store, (s) => s.montage);
  const choisi = useStore(store, (s) => s.extra.element ?? null);
  const { camera, controls, invalidate, size } = useThree();
  useEffect(() => {
    const aspect = size.width / Math.max(1, size.height);
    const recentrer = () => {
      const t = Math.tan((20 * Math.PI) / 180);
      const d = Math.max(10, 5.4 / (t * aspect));
      camera.position.copy(DIRECTION.clone().multiplyScalar(d).add(new THREE.Vector3(0, 0, 0.4)));
      controls?.target.set(0, 0.4, 0.4);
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
  useEffect(() => invalidate(), [m, choisi, invalidate]);

  const c = CENTRES[m.station];
  const T = lecture(m, 'thermometre-air');
  return (
    <>
      <hemisphereLight args={['#ffffff', '#c9b48a', 1.05]} />
      <directionalLight position={[-4, 9, 5]} intensity={0.9} />
      <mesh position={[0, -0.05, 0]}>
        <boxGeometry args={[11.5, 0.1, 6]} />
        <meshStandardMaterial color="#e8d3a6" />
      </mesh>
      {/* Ombre du baobab */}
      <mesh position={[CENTRES.ombre[0], 0.005, CENTRES.ombre[2] + 0.2]} rotation={[-Math.PI / 2, 0, 0]}>
        <circleGeometry args={[1.7, 40]} />
        <meshBasicMaterial color="#000" transparent opacity={0.16} />
      </mesh>
      {Object.keys(POSITIONS_ETIQUETTES).map((id) =>
        m.ramasses.includes(id) ? null : (
          <group
            key={id}
            onClick={(e) => {
              e.stopPropagation();
              actions.choisir(id);
            }}
          >
            <Objet id={id} />
          </group>
        ),
      )}
      {Object.entries(POSITIONS_ETIQUETTES).map(([id, p]) =>
        m.ramasses.includes(id) || (id !== choisi && !m.classement[id]) ? null : (
          <Html key={`e${id}`} position={p} center zIndexRange={[20, 0]} className={`mi-tag${id === choisi ? ' is-choisi' : ''} mi-tag--${m.classement[id] ? (bienClasse(m, id) ? 'juste' : 'faux') : 'vide'}`}>
            {id === choisi ? '▼' : bienClasse(m, id) ? '✓' : '✗'}
          </Html>
        ),
      )}
      {/* Quadrat de la station */}
      <mesh position={[c[0], 0.02, c[2]]} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[1.95, 2.05, 4, 1, Math.PI / 4]} />
        <meshBasicMaterial color="#1553c1" />
      </mesh>
      <Html position={[c[0], 0.05, c[2] + 1.75]} center zIndexRange={[20, 0]} className="am-etiquette3d">
        {NOM_STATION[m.station]}
        {T !== null ? ` · ${T} °C` : ''}
      </Html>
      <OrbitControls makeDefault enableDamping={false} minDistance={3} maxDistance={40} maxPolarAngle={1.35} />
    </>
  );
}

export default function Scene3D({ store, actions, api }) {
  return (
    <Canvas frameloop="demand" dpr={[1, 1.75]} camera={{ position: [0, 7, 8], fov: 40, near: 0.05, far: 120 }} gl={{ antialias: true, alpha: true }} aria-label="Coin d’école en 3D : cour, baobab, mare">
      <Contenu store={store} actions={actions} api={api} />
    </Canvas>
  );
}
