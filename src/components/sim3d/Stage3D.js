'use client';

// Scène 3D commune : rendu léger pour les téléphones d'entrée de gamme
// (densité de pixels plafonnée, pas d'ombres, aucun fichier téléchargé), et
// rotation au doigt. `animated` : redessin continu (bulles, division) ; sinon la
// scène ne se redessine que lorsqu'un réglage ou la caméra change.

import { Canvas } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';

export default function Stage3D({ children, camera = [4, 3, 6], fov = 45, animated = false, minDistance = 3, maxDistance = 18, target = [0, 0, 0], label }) {
  return (
    <Canvas
      aria-label={label}
      role="img"
      dpr={[1, 1.75]}
      frameloop={animated ? 'always' : 'demand'}
      gl={{ antialias: true, alpha: true, powerPreference: 'low-power' }}
      camera={{ position: camera, fov, near: 0.1, far: 200 }}
    >
      <ambientLight intensity={0.55} />
      <hemisphereLight args={['#f4fbff', '#36474d', 0.65]} />
      <directionalLight position={[5, 8, 6]} intensity={1.15} />
      <directionalLight position={[-6, 3, -4]} intensity={0.35} />
      {children}
      <OrbitControls
        makeDefault
        enablePan={false}
        enableDamping
        dampingFactor={0.12}
        minDistance={minDistance}
        maxDistance={maxDistance}
        target={target}
      />
    </Canvas>
  );
}
