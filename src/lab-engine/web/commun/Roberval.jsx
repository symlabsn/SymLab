'use client';
// Balance de Roberval de boutique : socle de fonte, plateaux de laiton, aiguille. `ecart` : masse
// de droite moins masse de gauche ; `gauche` et `droite` : ce que portent les plateaux.
import { useRef } from 'react';
import * as THREE from 'three';
import { useAnime } from '../figures/Objets3D';

const cache = {};
const mat = (k, f) => (cache[k] ??= f());
export const laiton = () => mat('laiton', () => new THREE.MeshPhysicalMaterial({ color: '#d9a441', metalness: 0.95, roughness: 0.24, clearcoat: 0.3 }));
const fonte = () => mat('fonte', () => new THREE.MeshPhysicalMaterial({ color: '#1f5a46', metalness: 0.35, roughness: 0.38, clearcoat: 0.8 }));
const acier = () => mat('acier', () => new THREE.MeshStandardMaterial({ color: '#c6ccd1', metalness: 0.95, roughness: 0.25 }));
const tour = (l, n = 48) => new THREE.LatheGeometry(l.map(([a, b]) => new THREE.Vector2(a, b)), n);
const geoPlateau = () => mat('g-plateau', () => tour([[0, 0], [0.7, 0], [0.86, 0.05], [0.89, 0.13], [0.86, 0.13], [0.82, 0.065], [0.68, 0.025], [0, 0.025]], 64));
/** Poids de laiton de 1 kg, à la taille des plateaux. */
export const geoPoids = () => mat('g-poids', () => tour([[0, 0], [0.074, 0], [0.078, 0.008], [0.078, 0.11], [0.07, 0.118], [0.026, 0.121], [0.022, 0.135], [0.036, 0.152], [0.036, 0.166], [0.02, 0.176], [0, 0.178]], 28));

const E = 1.12;
export function Roberval({ ecart, gauche, droite }) {
  const fleau = useRef();
  const bras = useRef([]);
  const v = useRef(0);
  const but = Math.max(-0.17, Math.min(0.17, ecart * 0.05));
  const elan = useRef(0);
  useAnime((t, dt) => {
    // Petit balancier amorti : la balance oscille avant de se poser.
    if (t) {
      const n = Math.max(1, Math.round(dt / 0.008));
      for (let i = 0; i < n; i++) {
        elan.current += ((but - v.current) * 60 - elan.current * 5) * (dt / n);
        v.current += elan.current * (dt / n);
      }
    } else v.current = but;
    const a = v.current;
    if (fleau.current) fleau.current.rotation.z = a;
    bras.current.forEach((g, i) => g && g.position.set((i ? 1 : -1) * E * Math.cos(a), (i ? 1 : -1) * E * Math.sin(a), 0));
  });
  return (
    <>
      {/* Socle de fonte et colonne. */}
      <mesh position={[0, 0.09, 0]} material={fonte()} castShadow receiveShadow>
        <boxGeometry args={[2.3, 0.12, 0.62]} />
      </mesh>
      <mesh position={[0, 0.03, 0]} material={fonte()} castShadow>
        <boxGeometry args={[2.5, 0.06, 0.74]} />
      </mesh>
      <mesh position={[0, 0.34, 0]} material={fonte()} castShadow>
        <cylinderGeometry args={[0.09, 0.19, 0.42, 28]} />
      </mesh>
      <mesh position={[0, 0.55, 0.13]} rotation={[Math.PI / 2, 0, 0]} material={laiton()} castShadow>
        <cylinderGeometry args={[0.07, 0.07, 0.05, 28]} />
      </mesh>
      {/* Cadran et aiguille. */}
      <mesh position={[0, 0.98, 0.02]} castShadow>
        <boxGeometry args={[0.52, 0.3, 0.05]} />
        <meshPhysicalMaterial color="#f6f1e2" roughness={0.4} clearcoat={0.5} />
      </mesh>
      {[-2, -1, 0, 1, 2].map((i) => (
        <mesh key={i} position={[i * 0.09, 1.07 - Math.abs(i) * 0.012, 0.05]}>
          <boxGeometry args={[i ? 0.008 : 0.016, i ? 0.05 : 0.08, 0.004]} />
          <meshBasicMaterial color={i ? '#33404d' : '#17823b'} />
        </mesh>
      ))}
      <group position={[0, 0.55, 0]}>
        <group ref={fleau}>
          <mesh material={fonte()} castShadow>
            <boxGeometry args={[2 * E + 0.1, 0.09, 0.09]} />
          </mesh>
          <mesh position={[0, 0.3, 0.09]} castShadow>
            <boxGeometry args={[0.016, 0.5, 0.012]} />
            <meshStandardMaterial color="#c0392b" roughness={0.5} />
          </mesh>
        </group>
        {[0, 1].map((i) => (
          <group key={i} ref={(g) => (bras.current[i] = g)} position={[(i ? 1 : -1) * E, 0, 0]}>
            <mesh position={[0, 0.12, 0]} material={acier()} castShadow>
              <cylinderGeometry args={[0.035, 0.035, 0.3, 16]} />
            </mesh>
            <group position={[0, 0.27, 0]}>
              <mesh geometry={geoPlateau()} material={laiton()} castShadow receiveShadow />
              <group position={[0, 0.03, 0]}>{i ? droite : gauche}</group>
            </group>
          </group>
        ))}
      </group>
    </>
  );
}
