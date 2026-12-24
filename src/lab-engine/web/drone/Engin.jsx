'use client';
// Drone quadrirotor du club de robotique : châssis, moteurs, hélices, pieds, caméra et colis.
import { useFrame, useThree } from '@react-three/fiber';
import { useMemo, useRef } from 'react';
import * as THREE from 'three';
import { useAnime } from '../figures/Objets3D';
import { useAmbiance } from '../svt3d/Ambiance';
import { fondre } from '../svt3d/village';
import { une } from '../commun/mesures';

const BRAS = [[0.46, 0.46], [-0.46, 0.46], [0.46, -0.46], [-0.46, -0.46]];
export function Engin() {
  const helices = useRef([]);
  const geo = une('drone', () => {
    const cy = (a, b, h, n = 24) => new THREE.CylinderGeometry(a, b, h, n);
    const l = [
      [new THREE.SphereGeometry(0.25, 32, 20).scale(1.15, 0.42, 0.9), '#f4f6f8', [0, 0.06, 0]],
      [new THREE.BoxGeometry(0.36, 0.1, 0.24), '#26303a', [0, -0.03, 0]],
      [new THREE.BoxGeometry(0.2, 0.035, 0.12), '#1553c1', [0, 0.165, 0]],
      [new THREE.SphereGeometry(0.075, 20, 14), '#14181c', [0.24, -0.06, 0]],
      [cy(0.036, 0.036, 0.05), '#7fb8e6', [0.31, -0.06, 0], [0, 0, Math.PI / 2]],
      [new THREE.BoxGeometry(0.26, 0.17, 0.22), '#d6a35b', [-0.02, -0.17, 0]],
      [new THREE.BoxGeometry(0.265, 0.172, 0.05), '#b9352b', [-0.02, -0.17, 0]],
    ];
    BRAS.forEach(([x, z], i) => {
      const a = Math.atan2(-z, x);
      l.push([new THREE.BoxGeometry(0.56, 0.045, 0.06), '#2b343d', [x / 2, 0.05, z / 2], [0, a, 0]]);
      l.push([cy(0.055, 0.06, 0.13), '#3c464f', [x, 0.09, z]], [cy(0.03, 0.03, 0.05), '#d6a93a', [x, 0.17, z]], [new THREE.SphereGeometry(0.026, 12, 8), i % 2 ? '#ff3b30' : '#33d07a', [x, 0.01, z]]);
    });
    for (const z of [-0.22, 0.22]) {
      l.push([new THREE.CapsuleGeometry(0.017, 0.5, 4, 10), '#2b343d', [0, -0.31, z], [0, 0, Math.PI / 2]]);
      for (const x of [-0.13, 0.13]) l.push([cy(0.014, 0.014, 0.3), '#2b343d', [x, -0.17, z * 0.86], [z > 0 ? -0.24 : 0.24, 0, 0]]);
    }
    return fondre(l);
  });
  const pale = une('drone-pale', () => fondre([[new THREE.BoxGeometry(0.42, 0.008, 0.035), '#1b2126', [0, 0, 0]], [new THREE.BoxGeometry(0.05, 0.009, 0.036), '#ffb21c', [0.19, 0, 0]], [new THREE.BoxGeometry(0.05, 0.009, 0.036), '#ffb21c', [-0.19, 0, 0]]]));
  useAnime((t) => helices.current.forEach((h, i) => { if (h) h.rotation.y = t * (i % 3 ? 31 : -31) + i; }));
  return (
    <group>
      <mesh geometry={geo} castShadow>
        <meshPhysicalMaterial vertexColors roughness={0.34} metalness={0.15} clearcoat={0.5} />
      </mesh>
      {BRAS.map(([x, z], i) => (
        <group key={i} position={[x, 0.195, z]}>
          <mesh ref={(o) => { helices.current[i] = o; }} geometry={pale}>
            <meshStandardMaterial vertexColors roughness={0.5} />
          </mesh>
          <mesh rotation={[-Math.PI / 2, 0, 0]}>
            <circleGeometry args={[0.215, 32]} />
            <meshBasicMaterial color="#5b6b78" transparent opacity={0.2} side={THREE.DoubleSide} depthWrite={false} />
          </mesh>
        </group>
      ))}
    </group>
  );
}
/** Drone qui rejoint `cible` [x, z] à vitesse constante, en s'inclinant vers l'avant. */
export function DroneEnVol({ cible, hauteur = 1.5, vitesse = 3.4, incline = [0, 0] }) {
  const ref = useRef();
  const { anime } = useAmbiance();
  const { invalidate } = useThree();
  const v = useMemo(() => new THREE.Vector2(), []);
  useFrame(({ clock }, dt) => {
    const o = ref.current;
    if (!o) return;
    const d = [cible[0] - o.position.x, cible[1] - o.position.z];
    const L = Math.hypot(...d);
    if (!anime || o.userData.pose === undefined || L < 0.01) {
      o.position.x = cible[0];
      o.position.z = cible[1];
      o.userData.pose = true;
      v.multiplyScalar(0.9);
    } else {
      const pas = Math.min(L, vitesse * Math.min(dt, 0.05));
      o.position.x += (d[0] / L) * pas;
      o.position.z += (d[1] / L) * pas;
      v.lerp(new THREE.Vector2(d[0] / L, d[1] / L), 0.1);
      invalidate();
    }
    o.position.y = hauteur + (anime ? 0.05 * Math.sin(clock.elapsedTime * 2.1) : 0);
    o.rotation.set((v.y + incline[1]) * 0.24, 0, -(v.x + incline[0]) * 0.24);
  });
  return (
    <group ref={ref}>
      <Engin />
    </group>
  );
}
/** Manche à air orientée dans le sens du vent [x, z] ; pendante si le vent est nul. */
export function MancheAir({ vent = [0, 0], ...props }) {
  const L = Math.hypot(...vent);
  const ref = useRef();
  const geo = une('manche-air', () => fondre(Array.from({ length: 5 }, (_, i) => [new THREE.CylinderGeometry(0.2 - i * 0.022, 0.222 - i * 0.022, 0.34, 24, 1, true), i % 2 ? '#ffffff' : '#e2571f', [0.2 + i * 0.34, 0, 0], [0, 0, -Math.PI / 2]])));
  useAnime((t) => {
    if (ref.current) ref.current.rotation.z = -Math.max(0.08, 1.35 - L * 0.42) + 0.05 * Math.sin(t * 5);
  });
  return (
    <group {...props}>
      <mesh position={[0, 1.6, 0]} castShadow>
        <cylinderGeometry args={[0.035, 0.05, 3.2, 12]} />
        <meshStandardMaterial color="#e8ebee" metalness={0.5} roughness={0.4} />
      </mesh>
      <group position={[0, 3.1, 0]} rotation={[0, L ? Math.atan2(-vent[1], vent[0]) : 0.6, 0]}>
        <mesh ref={ref} geometry={geo} castShadow>
          <meshStandardMaterial vertexColors roughness={0.8} side={THREE.DoubleSide} />
        </mesh>
      </group>
    </group>
  );
}
