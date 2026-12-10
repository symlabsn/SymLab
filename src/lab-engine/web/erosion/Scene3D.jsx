'use client';
// Maquette d'érosion en 3D : bac incliné, quatre bandes de roche dont la hauteur diminue, touffes
// de végétation, bassin au pied où se déposent les matériaux, dune poussée par le vent.
import { Canvas, useThree } from '@react-three/fiber';
import { Html, OrbitControls } from '@react-three/drei';
import { useEffect } from 'react';
import * as THREE from 'three';
import { useStore } from 'zustand';
import { BANDES, HAUTEUR, texteCm } from '@/lab-engine/models/erosion/modele';

const DIRECTION = new THREE.Vector3(0.25, 0.75, 1).normalize();
const ECH = 0.12; // unité de scène par cm
export const COULEUR_ROCHE = { dure: '#4b4f58', argile: '#b0653f', sable: '#e2c98f' };

function Contenu({ store, api }) {
  const m = useStore(store, (s) => s.montage);
  const { camera, controls, invalidate, size } = useThree();
  useEffect(() => {
    const aspect = size.width / Math.max(1, size.height);
    const recentrer = () => {
      const t = Math.tan((20 * Math.PI) / 180);
      const d = Math.max(7, 3.6 / (t * aspect), 2.4 / t);
      camera.position.copy(DIRECTION.clone().multiplyScalar(d).add(new THREE.Vector3(0.4, 0.4, 0)));
      controls?.target.set(0.4, 0.4, 0);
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
  useEffect(() => invalidate(), [m, invalidate]);
  return (
    <>
      <hemisphereLight args={['#ffffff', '#c9b48a', 1.05]} />
      <directionalLight position={[3, 8, 5]} intensity={0.8} />
      <mesh position={[0.4, -0.03, 0]}>
        <boxGeometry args={[7, 0.06, 4]} />
        <meshStandardMaterial color="#e6dcc4" />
      </mesh>
      <group rotation={[0.18, 0, 0]} position={[0, 0.25, -0.3]}>
        <mesh position={[0, 0.02, 0]}>
          <boxGeometry args={[5.2, 0.06, 2.4]} />
          <meshStandardMaterial color="#9aa4b8" />
        </mesh>
        {BANDES.map((b, i) => {
          const h = Math.max(0.01, m.hauteurs[b] * ECH);
          const x = (i - 1.5) * 1.25;
          const { roche, vegetation } = m.bandes[b];
          return (
            <group key={b} position={[x, 0, 0]}>
              <mesh position={[0, 0.05 + h / 2, -0.2]}>
                <boxGeometry args={[1.1, h, 1.8]} />
                <meshStandardMaterial color={COULEUR_ROCHE[roche]} />
              </mesh>
              {vegetation &&
                [-0.35, 0, 0.35].map((dx) =>
                  [-0.8, -0.2, 0.4].map((dz) => (
                    <mesh key={`${dx}${dz}`} position={[dx, 0.05 + h + 0.08, dz - 0.2]}>
                      <coneGeometry args={[0.1, 0.22, 6]} />
                      <meshStandardMaterial color="#3f8f3a" />
                    </mesh>
                  )),
                )}
              <Html position={[0, 0.05 + HAUTEUR * ECH + 0.35, -0.2]} center zIndexRange={[20, 0]} className="am-etiquette3d">
                <strong>{b}</strong> · {texteCm(m.hauteurs[b])}
              </Html>
            </group>
          );
        })}
      </group>
      <mesh position={[0, 0.12, 1.35]}>
        <boxGeometry args={[5.2, 0.24, 0.6]} />
        <meshStandardMaterial color="#8fc3e8" transparent opacity={0.7} />
      </mesh>
      <mesh position={[0, 0.02 + Math.min(0.2, m.bassin * 0.05) / 2, 1.35]}>
        <boxGeometry args={[5.1, Math.max(0.005, Math.min(0.2, m.bassin * 0.05)), 0.55]} />
        <meshStandardMaterial color="#9a7a50" />
      </mesh>
      {m.dune > 0 && (
        <mesh position={[3.4, (m.dune * ECH) / 2, -0.2]}>
          <coneGeometry args={[0.25 + m.dune * 0.12, Math.max(0.02, m.dune * ECH), 24]} />
          <meshStandardMaterial color={COULEUR_ROCHE.sable} />
        </mesh>
      )}
      <Html position={[0.4, 2.3, -0.8]} center zIndexRange={[20, 0]} className="am-etiquette3d rp-chrono">
        {m.averses} averse(s) · {m.coupsDeVent} coup(s) de vent
      </Html>
      <OrbitControls makeDefault enableDamping={false} minDistance={2} maxDistance={30} maxPolarAngle={1.45} />
    </>
  );
}

export default function Scene3D({ store, api }) {
  return (
    <Canvas frameloop="demand" dpr={[1, 1.75]} camera={{ position: [2, 5, 7], fov: 40, near: 0.05, far: 100 }} gl={{ antialias: true, alpha: true }} aria-label="Maquette d’érosion en 3D">
      <Contenu store={store} api={api} />
    </Canvas>
  );
}
