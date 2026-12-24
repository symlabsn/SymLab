'use client';
// Pièces communes aux bancs d'optique : rail gradué en centimètres, rayon lumineux fléché, pied.
import { useMemo } from 'react';
import * as THREE from 'three';
import Fleches from '../commun/Fleches';
import { inox, plastiqueNoir, useToile } from '../paillasse/verres';

/** Rail métallique dont le zéro est à x0 ; `k` : unités de scène par centimètre. */
export function RailGradue({ x0, k, max, z = 0.35, pas = 10 }) {
  const L = max * k;
  const regle = useToile(
    (g, l, h) => {
      g.fillStyle = '#f5e7bf';
      g.fillRect(0, 0, l, h);
      g.fillStyle = '#16203a';
      g.textAlign = 'center';
      for (let c = 0; c <= max; c += pas / 2) {
        const X = (c / max) * (l - 40) + 20;
        g.fillRect(X - 1.5, 0, 3, c % pas ? h * 0.22 : h * 0.38);
        if (c % pas === 0) {
          g.font = `800 ${h * 0.42}px system-ui`;
          g.fillText(String(c), X, h * 0.84);
        }
      }
    },
    `rail-${max}`,
    1400,
    96,
  );
  return (
    <>
      <mesh position={[x0 + L / 2, 0.06, z]} castShadow receiveShadow material={inox()}>
        <boxGeometry args={[L + 0.5, 0.1, 0.3]} />
      </mesh>
      <mesh position={[x0 + L / 2, 0.075, z + 0.37]} rotation={[-0.9, 0, 0]}>
        <planeGeometry args={[(L * 1400) / 1360, 0.3]} />
        <meshStandardMaterial map={regle} roughness={0.7} emissive="#ffffff" emissiveMap={regle} emissiveIntensity={0.12} />
      </mesh>
    </>
  );
}
const Y = new THREE.Vector3(0, 1, 0);
/** Rayon lumineux : trait fin et flèches qui avancent dans le sens de la lumière. */
export function Rayon({ de, vers, couleur = '#ffd23a', r = 0.012, taille = 0.6, pas = 0.8, fleches = true, opacite = 0.85 }) {
  const cle = [...de, ...vers].map((x) => x.toFixed(3)).join();
  const { courbe, m, q, L } = useMemo(() => {
    const [a, b] = [new THREE.Vector3(...de), new THREE.Vector3(...vers)];
    const L = Math.max(1e-3, a.distanceTo(b));
    return { courbe: new THREE.LineCurve3(a, b), L, m: a.clone().lerp(b, 0.5), q: new THREE.Quaternion().setFromUnitVectors(Y, b.clone().sub(a).normalize()) };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [cle]);
  return (
    <group>
      <mesh position={m} quaternion={q} scale={[r, L, r]} renderOrder={5}>
        <cylinderGeometry args={[1, 1, 1, 8]} />
        <meshBasicMaterial color={couleur} transparent opacity={opacite} toneMapped={false} />
      </mesh>
      {fleches && L > 0.35 && <Fleches courbe={courbe} couleur={couleur} vitesse={1.4} pas={pas} taille={taille} />}
    </group>
  );
}
/** Pied de banc : embase lourde et tige. */
export function Pied({ h, r = 0.26, x = 0, z = 0 }) {
  return (
    <group position={[x, 0, z]}>
      <mesh position={[0, 0.05, 0]} material={plastiqueNoir()} castShadow receiveShadow>
        <cylinderGeometry args={[r, r * 1.12, 0.1, 32]} />
      </mesh>
      <mesh position={[0, h / 2, 0]} material={inox()} castShadow>
        <cylinderGeometry args={[0.032, 0.032, h, 14]} />
      </mesh>
    </group>
  );
}
