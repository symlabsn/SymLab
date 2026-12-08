'use client';

// Plante en pot éclairée par un soleil réglable. Les bulles de dioxygène montent
// des feuilles au rythme du taux de photosynthèse ; les molécules de CO₂ sont
// d'autant plus nombreuses que la teneur est forte ; la plante se fane quand l'eau
// manque ; sans chlorophylle, les feuilles sont blanches. Tout suit les réglages
// image par image.

import { useMemo, useRef } from 'react';
import * as THREE from 'three';
import { useFrame } from '@react-three/fiber';
import Stage3D from '../Stage3D';

const AREA_O2 = [1.1, 2.0, 1.1];
const AREA_CO2 = [2.2, 3.4, 2.2];

const LEAVES = [
  [0.9, 1.2, 0.3], [1.5, 2.6, 0.7], [2.1, 4.1, 0.2], [2.7, 0.9, 0.8], [3.2, 3.3, 0.4], [3.7, 5.2, 0.6],
];

function Feuille({ y, angle, tilt, droop, color }) {
  return (
    <group position={[0, y, 0]} rotation={[0, angle, 0]}>
      <group rotation={[0, 0, -(tilt * 0.6 + droop)]}>
        <mesh position={[0.62, 0, 0]} scale={[0.62, 0.05, 0.3]}>
          <sphereGeometry args={[1, 24, 12]} />
          <meshStandardMaterial color={color} roughness={0.55} />
        </mesh>
        <mesh position={[0.6, 0.04, 0]} rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.012, 0.012, 1.1, 6]} />
          <meshStandardMaterial color="#cfe3b8" />
        </mesh>
      </group>
    </group>
  );
}

/** Particules qui montent (O₂) ou descendent vers les feuilles (CO₂). */
function Particules({ count, color, size, rise, area, speed, active }) {
  const ref = useRef();
  const max = 60;
  const seeds = useMemo(() => Array.from({ length: max }, (_, i) => ({
    x: (Math.sin(i * 12.9898) * 0.5) * area[0] * 2,
    z: (Math.cos(i * 78.233) * 0.5) * area[2] * 2,
    phase: (i * 0.618) % 1,
    y0: area[1] + (i % 6) * 0.35,
  })), [area]);
  const m = useMemo(() => new THREE.Matrix4(), []);

  useFrame((state) => {
    if (!ref.current) return;
    const t = state.clock.elapsedTime * speed;
    for (let i = 0; i < max; i += 1) {
      const s = seeds[i];
      const k = (t + s.phase) % 1;
      const y = rise ? s.y0 + k * 2.2 : s.y0 + 2.4 - k * 2.2;
      const visible = active && i < count ? 1 : 0;
      const sc = size * visible * (rise ? 0.6 + 0.4 * Math.sin(k * Math.PI) : 1);
      m.makeScale(sc, sc, sc);
      m.setPosition(s.x + Math.sin(t * 3 + i) * 0.05, y, s.z);
      ref.current.setMatrixAt(i, m);
    }
    ref.current.instanceMatrix.needsUpdate = true;
  });

  return (
    <instancedMesh ref={ref} args={[null, null, max]}>
      <sphereGeometry args={[1, 10, 8]} />
      <meshStandardMaterial color={color} transparent opacity={0.85} roughness={0.2} />
    </instancedMesh>
  );
}

export default function PhotosyntheseScene({ lumiere, co2, eau, chlorophylle, taux }) {
  const leafColor = useMemo(() => {
    if (!chlorophylle) return '#EEEBDC';
    const dry = new THREE.Color('#B7A64A');
    const fresh = new THREE.Color('#3E9A3A');
    return `#${dry.lerp(fresh, Math.min(1, eau / 40)).getHexString()}`;
  }, [chlorophylle, eau]);
  const droop = eau < 40 ? ((40 - eau) / 40) * 0.9 : 0;
  const sunI = lumiere / 100;
  const soil = `#${new THREE.Color('#C9A27A').lerp(new THREE.Color('#5A3A22'), eau / 100).getHexString()}`;

  return (
    <Stage3D camera={[4.5, 3.6, 7.5]} target={[0, 2.2, 0]} animated minDistance={4} maxDistance={16} label="Plante éclairée : production de dioxygène et d'amidon">
      {/* soleil : intensité et halo suivent le curseur */}
      <group position={[2.4, 4.8, -1.8]}>
        <mesh scale={0.45 + 0.25 * sunI}>
          <sphereGeometry args={[1, 32, 24]} />
          <meshBasicMaterial color={sunI > 0 ? '#FFD34D' : '#6E7E85'} />
        </mesh>
        <mesh scale={0.9 + 0.9 * sunI}>
          <sphereGeometry args={[1, 24, 16]} />
          <meshBasicMaterial color="#FFE9A3" transparent opacity={0.18 * sunI} depthWrite={false} />
        </mesh>
        <pointLight intensity={18 * sunI} distance={20} decay={1.6} color="#FFF1C9" />
      </group>
      <directionalLight position={[3, 6, -1]} intensity={1.6 * sunI} color="#FFF4D6" />

      {/* pot et terre (plus sombre quand elle est arrosée) */}
      <mesh position={[0, 0.45, 0]}>
        <cylinderGeometry args={[0.95, 0.7, 0.9, 32]} />
        <meshStandardMaterial color="#C2663A" roughness={0.8} />
      </mesh>
      <mesh position={[0, 0.9, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <circleGeometry args={[0.92, 32]} />
        <meshStandardMaterial color={soil} roughness={1} />
      </mesh>

      {/* tige et feuilles */}
      <mesh position={[0, 0.9 + 2.1 - droop * 0.4, 0]}>
        <cylinderGeometry args={[0.06, 0.09, 4.2 - droop * 0.8, 10]} />
        <meshStandardMaterial color="#5C8A2E" />
      </mesh>
      {LEAVES.map(([a, y, tilt], i) => (
        <Feuille key={i} angle={a} y={0.9 + y * 0.72 - droop * 0.2} tilt={tilt} droop={droop} color={leafColor} />
      ))}

      {/* O₂ qui se dégage, CO₂ qui arrive */}
      <Particules count={Math.round(taux * 40)} active={taux > 0} color="#7CC4E2" size={0.07} rise area={AREA_O2} speed={0.35} />
      <Particules count={Math.round((co2 / 100) * 30)} active={co2 > 0} color="#7E8B83" size={0.05} rise={false} area={AREA_CO2} speed={0.12} />

      <gridHelper args={[14, 14, '#9db3b7', '#cddadc']} />
    </Stage3D>
  );
}
