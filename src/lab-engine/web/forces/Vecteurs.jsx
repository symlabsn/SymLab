'use client';
// Vecteurs forces dessinés dans la scène : flèche pleine, nom et valeur, point d'application marqué.
import { useMemo } from 'react';
import * as THREE from 'three';
import { Etiquette } from '../svt3d/Ambiance';

export const TEINTES = { P: '#7b3fb0', T: '#1f6fe0', R: '#159447', F: '#e8590c', f: '#c9253a' };
const HAUT = new THREE.Vector3(0, 1, 0);
/** `de` : point d'application ; `d` : direction (normalisée ici) ; `l` : longueur à l'échelle. */
export function VecteurForce({ de, d, l, couleur, nom, valeur, r = 0.035, cote = 0.2, dy = 0, bout = true }) {
  const { q, fin } = useMemo(() => {
    const v = new THREE.Vector3(...d).normalize();
    return { q: new THREE.Quaternion().setFromUnitVectors(HAUT, v), fin: v };
  }, [d[0], d[1], d[2]]); // eslint-disable-line react-hooks/exhaustive-deps
  if (l < 0.02) return null;
  const p = Math.min(r * 5.5, l * 0.5);
  const e = [de[0] + fin.x * l * (bout ? 1 : 0.5) + cote, de[1] + fin.y * l * (bout ? 1 : 0.5) + dy, de[2] + fin.z * l * (bout ? 1 : 0.5) + 0.02];
  return (
    <group>
      <group position={de} quaternion={q}>
        <mesh renderOrder={9}>
          <sphereGeometry args={[r * 1.7, 16, 12]} />
          <meshBasicMaterial color={couleur} toneMapped={false} depthTest={false} transparent />
        </mesh>
        <mesh position={[0, (l - p) / 2, 0]} renderOrder={9}>
          <cylinderGeometry args={[r, r, l - p, 14]} />
          <meshBasicMaterial color={couleur} toneMapped={false} depthTest={false} transparent />
        </mesh>
        <mesh position={[0, l - p / 2, 0]} renderOrder={9}>
          <coneGeometry args={[r * 2.7, p, 20]} />
          <meshBasicMaterial color={couleur} toneMapped={false} depthTest={false} transparent />
        </mesh>
      </group>
      {nom && <Etiquette position={e} variante="fg-mesure">{valeur ? `${nom} = ${valeur}` : nom}</Etiquette>}
    </group>
  );
}
