'use client';
// Germoir en 3D : quatre boîtes de Petri sur coton, dix graines de niébé chacune ; les graines
// gonflent, la radicule sort puis la tigelle se dresse (verte à la lumière, jaune pâle à
// l'obscurité) ; carton pour l'obscurité, givre pour le réfrigérateur.
import { Canvas, useThree } from '@react-three/fiber';
import { Html, OrbitControls } from '@react-three/drei';
import { useEffect } from 'react';
import * as THREE from 'three';
import { useStore } from 'zustand';
import { BOITES, germees, graines } from '@/lab-engine/models/germination/modele';

const DIRECTION = new THREE.Vector3(0, 0.9, 1).normalize();
const X = (i) => (i - 1.5) * 1.55;

function Boite3D({ g, nom, i }) {
  const b = g.boites[nom];
  const gs = graines(g, nom);
  return (
    <group position={[X(i), 0, 0]}>
      <mesh position={[0, 0.04, 0]}>
        <cylinderGeometry args={[0.62, 0.62, 0.08, 40]} />
        <meshStandardMaterial color="#dce8f2" transparent opacity={0.6} />
      </mesh>
      <mesh position={[0, 0.07, 0]}>
        <cylinderGeometry args={[0.58, 0.58, 0.03, 40]} />
        <meshStandardMaterial color={b.eau === 'sec' ? '#fbfaf5' : b.eau === 'noye' ? '#8fc3e8' : '#eaf2f8'} transparent={b.eau === 'noye'} opacity={b.eau === 'noye' ? 0.9 : 1} />
      </mesh>
      {gs.map((s, k) => {
        const a = (k / gs.length) * Math.PI * 2;
        const x = Math.cos(a) * 0.36;
        const z = Math.sin(a) * 0.36;
        const L = Math.min(0.9, s.longueur * 0.11);
        const coul = s.verte ? '#3f8f3a' : '#e6d27a';
        return (
          <group key={k} position={[x, 0.11, z]} rotation={[0, -a, 0]}>
            <mesh scale={s.gonflee ? [1.25, 0.9, 0.95] : [1, 0.75, 0.8]}>
              <sphereGeometry args={[0.06, 14, 10]} />
              <meshStandardMaterial color={b.etat === 'bouillies' ? '#a7825f' : '#e9d6b0'} />
            </mesh>
            {s.germee && (
              <>
                <mesh position={[0.04 + L * 0.25, -0.01, 0]} rotation={[0, 0, Math.PI / 2]}>
                  <cylinderGeometry args={[0.012, 0.006, L * 0.5, 6]} />
                  <meshStandardMaterial color="#fff6e0" />
                </mesh>
                {L > 0.15 && (
                  <mesh position={[0, L * 0.25, 0]}>
                    <cylinderGeometry args={[0.014, 0.016, L * 0.5, 6]} />
                    <meshStandardMaterial color={coul} />
                  </mesh>
                )}
              </>
            )}
          </group>
        );
      })}
      {b.lumiere === 'obscurite' && (
        <mesh position={[0, 0.45, 0]}>
          <boxGeometry args={[1.35, 0.9, 1.35]} />
          <meshStandardMaterial color="#8a6a45" transparent opacity={0.28} />
        </mesh>
      )}
      {b.temperature === 'frigo' && (
        <mesh position={[0, 0.5, 0]}>
          <boxGeometry args={[1.4, 1, 1.4]} />
          <meshStandardMaterial color="#cfe9ff" transparent opacity={0.25} />
        </mesh>
      )}
      <Html position={[0, -0.05, 0.95]} center zIndexRange={[20, 0]} className="am-etiquette3d">
        <strong>{nom}</strong>
        {g.jour ? ` · ${germees(g, nom)}/10` : ''}
        {b.temperature === 'frigo' ? ' · ❄' : ''}
      </Html>
    </group>
  );
}

function Contenu({ store, api }) {
  const g = useStore(store, (s) => s.montage);
  const { camera, controls, invalidate, size } = useThree();
  useEffect(() => {
    const aspect = size.width / Math.max(1, size.height);
    const recentrer = () => {
      const t = Math.tan((20 * Math.PI) / 180);
      const d = Math.max(5.5, 3.4 / (t * aspect));
      camera.position.copy(DIRECTION.clone().multiplyScalar(d).add(new THREE.Vector3(0, 0.2, 0)));
      controls?.target.set(0, 0.2, 0);
      controls?.update();
      invalidate();
    };
    if (api)
      api.current = {
        zoom: (q) => {
          const t = controls?.target ?? new THREE.Vector3();
          const d = camera.position.clone().sub(t).multiplyScalar(q);
          camera.position.copy(t.clone().add(d.setLength(Math.min(30, Math.max(1.2, d.length())))));
          controls?.update();
          invalidate();
        },
        recentrer,
      };
    recentrer();
  }, [api, camera, controls, invalidate, size.width, size.height]);
  useEffect(() => invalidate(), [g, invalidate]);
  return (
    <>
      <hemisphereLight args={['#ffffff', '#c9b48a', 1.05]} />
      <directionalLight position={[3, 8, 5]} intensity={0.8} />
      <mesh position={[0, -0.03, 0]}>
        <boxGeometry args={[7, 0.06, 2.6]} />
        <meshStandardMaterial color="#e6dcc4" />
      </mesh>
      {BOITES.map((nom, i) => (
        <Boite3D key={nom} g={g} nom={nom} i={i} />
      ))}
      <Html position={[0, 1.4, -0.6]} center zIndexRange={[20, 0]} className="am-etiquette3d rp-chrono">
        Jour {g.jour}
      </Html>
      <OrbitControls makeDefault enableDamping={false} minDistance={1.2} maxDistance={30} maxPolarAngle={1.45} />
    </>
  );
}

export default function Scene3D({ store, api }) {
  return (
    <Canvas frameloop="demand" dpr={[1, 1.75]} camera={{ position: [0, 4, 4], fov: 40, near: 0.05, far: 100 }} gl={{ antialias: true, alpha: true }} aria-label="Quatre boîtes de germination en 3D">
      <Contenu store={store} api={api} />
    </Canvas>
  );
}
