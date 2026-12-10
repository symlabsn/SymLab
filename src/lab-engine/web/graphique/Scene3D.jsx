'use client';
// En 3D : la plaque carrée posée sur une table quadrillée, et le tableau de graphique dressé
// derrière, avec les points placés par l'élève.
import { Canvas, useThree } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import { useEffect } from 'react';
import { useStore } from 'zustand';
import { CARREAUX_Y, COTE, X_MAX, juste } from '@/lab-engine/models/graphique/modele';

const POSITION_CAMERA = [0, 4.5, 8];
const K = 0.45; // scène par cm de plaque
const BX = 0.62; // scène par unité d'abscisse
const BY = 0.42; // scène par carreau d'ordonnée
const COUL = { aire: '#1553c1', perimetre: '#2fa24f' };

function Contenu({ store, api }) {
  const g = useStore(store, (s) => s.montage);
  const { camera, controls, invalidate, size } = useThree();
  useEffect(() => {
    const recentrer = () => {
      const recul = Math.min(2.6, Math.max(1, 1.4 / (size.width / Math.max(1, size.height))));
      camera.position.set(POSITION_CAMERA[0], POSITION_CAMERA[1] * recul, POSITION_CAMERA[2] * recul);
      controls?.target.set(0, 1.6, 0);
      controls?.update();
      invalidate();
    };
    if (api)
      api.current = {
        zoom: (k) => {
          const v = camera.position.clone().multiplyScalar(k);
          camera.position.copy(v.setLength(Math.min(25, Math.max(3, v.length()))));
          controls?.update();
          invalidate();
        },
        recentrer,
      };
    recentrer();
  }, [api, camera, controls, invalidate, size.width, size.height]);
  useEffect(() => invalidate(), [g, invalidate]);
  const px0 = -4.6;
  const bx0 = -1.2;
  return (
    <>
      <hemisphereLight args={['#ffffff', '#b8c6d8', 1.1]} />
      <directionalLight position={[3, 8, 5]} intensity={0.8} />
      <mesh position={[0, -0.1, 0.6]}>
        <boxGeometry args={[11, 0.16, 4.2]} />
        <meshStandardMaterial color="#c9a46a" />
      </mesh>
      <mesh position={[px0 + (COTE.max * K) / 2, 0.005, 1.4]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[COTE.max * K, COTE.max * K]} />
        <meshStandardMaterial color="#fbfdff" />
      </mesh>
      <gridHelper args={[COTE.max * K, COTE.max, '#9fb2cc', '#9fb2cc']} position={[px0 + (COTE.max * K) / 2, 0.01, 1.4]} />
      <mesh position={[px0 + (g.cote * K) / 2, 0.05, 1.4 + ((COTE.max - g.cote) * K) / 2]}>
        <boxGeometry args={[g.cote * K, 0.06, g.cote * K]} />
        <meshStandardMaterial color="#f6c75a" />
      </mesh>
      <mesh position={[bx0 + (X_MAX * BX) / 2, (CARREAUX_Y * BY) / 2 + 0.3, -0.6]}>
        <boxGeometry args={[X_MAX * BX + 0.8, CARREAUX_Y * BY + 0.8, 0.08]} />
        <meshStandardMaterial color="#f7f9fc" />
      </mesh>
      {Array.from({ length: X_MAX + 1 }, (_, i) => (
        <mesh key={`x${i}`} position={[bx0 + i * BX, (CARREAUX_Y * BY) / 2 + 0.3, -0.55]}>
          <boxGeometry args={[i ? 0.01 : 0.04, CARREAUX_Y * BY, 0.01]} />
          <meshStandardMaterial color={i ? '#c7d3e3' : '#0a2257'} />
        </mesh>
      ))}
      {Array.from({ length: CARREAUX_Y + 1 }, (_, j) => (
        <mesh key={`y${j}`} position={[bx0 + (X_MAX * BX) / 2, 0.3 + j * BY, -0.55]}>
          <boxGeometry args={[X_MAX * BX, j ? 0.01 : 0.04, 0.01]} />
          <meshStandardMaterial color={j ? '#c7d3e3' : '#0a2257'} />
        </mesh>
      ))}
      {['aire', 'perimetre'].map((gr) =>
        g.points[gr]
          .filter((p) => p.y <= CARREAUX_Y * g.pasY)
          .map((p) => (
            <mesh key={`${gr}${p.x}`} position={[bx0 + p.x * BX, 0.3 + (p.y / g.pasY) * BY, -0.48]}>
              <sphereGeometry args={[gr === g.grandeur ? 0.09 : 0.06, 20, 14]} />
              <meshStandardMaterial color={juste(gr, p) ? COUL[gr] : '#c0392b'} />
            </mesh>
          )),
      )}
      <OrbitControls makeDefault enableDamping={false} minDistance={3} maxDistance={25} maxPolarAngle={1.45} />
    </>
  );
}

export default function Scene3D({ store, api }) {
  return (
    <Canvas frameloop="demand" dpr={[1, 1.75]} camera={{ position: POSITION_CAMERA, fov: 40, near: 0.1, far: 80 }} gl={{ antialias: true, alpha: true }} aria-label="Plaque carrée et graphique en 3D">
      <Contenu store={store} api={api} />
    </Canvas>
  );
}
