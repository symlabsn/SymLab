'use client';
// Bouteille de gaz (corps, collerette, robinet) et tuyau souple.
import { useMemo } from 'react';
import * as THREE from 'three';
import { inox, useToile } from '../paillasse/verres';
import { revolution } from '../svt3d/geometrie';

/** Bouteille : pied à l'origine, sortie du robinet en `SORTIE`. */
export const SORTIE = [0.2, 1.02, 0.04];
export function BouteilleGaz({ texte, sous, ouvert, couleur = '#d9772b', onRobinet, ...props }) {
  const corps = useMemo(() => revolution([[0, 0.08], [0.3, 0.09], [0.42, 0.16], [0.46, 0.27], [0.46, 0.62], [0.42, 0.74], [0.28, 0.84], [0.1, 0.87], [0, 0.87]], 56), []);
  const pied = useMemo(() => revolution([[0.32, 0], [0.34, 0], [0.34, 0.12], [0.32, 0.12]], 48), []);
  const eti = useToile((g, l, h) => {
    g.fillStyle = '#fdfbf4';
    g.fillRect(0, 0, l, h);
    g.fillStyle = '#10233f';
    g.textAlign = 'center';
    g.textBaseline = 'middle';
    g.font = `900 ${h * 0.42}px system-ui`;
    g.fillText(texte, l / 2, h * 0.36, l * 0.92);
    g.font = `700 ${h * 0.2}px system-ui`;
    g.fillStyle = '#7a1f14';
    g.fillText(sous, l / 2, h * 0.78, l * 0.92);
  }, `${texte}|${sous}`, 420, 220);
  return (
    <group {...props}>
      <mesh geometry={corps} castShadow receiveShadow><meshPhysicalMaterial color={couleur} roughness={0.38} clearcoat={0.6} metalness={0.1} /></mesh>
      <mesh geometry={pied} castShadow><meshStandardMaterial color="#8a4a18" roughness={0.6} side={THREE.DoubleSide} /></mesh>
      {[0.27, 0.62].map((y) => <mesh key={y} position={[0, y, 0]} rotation={[Math.PI / 2, 0, 0]}><torusGeometry args={[0.462, 0.008, 8, 60]} /><meshStandardMaterial color="#b55e1c" roughness={0.5} /></mesh>)}
      <mesh position={[0, 0.45, 0]} rotation={[0, -0.72, 0]}><cylinderGeometry args={[0.464, 0.464, 0.27, 40, 1, true, 0, 1.44]} /><meshBasicMaterial map={eti} toneMapped={false} /></mesh>
      <mesh position={[0, 1.02, 0]} rotation={[0, 1.9, 0]} castShadow><cylinderGeometry args={[0.26, 0.26, 0.3, 40, 1, true, 0, 4.3]} /><meshStandardMaterial color="#b55e1c" roughness={0.5} side={THREE.DoubleSide} /></mesh>
      <mesh position={[0, 0.96, 0]} castShadow><cylinderGeometry args={[0.055, 0.07, 0.2, 20]} /><meshStandardMaterial color="#c79a3c" metalness={0.8} roughness={0.3} /></mesh>
      <mesh position={[0.1, 1.02, 0.02]} rotation={[0, 0, Math.PI / 2]} castShadow><cylinderGeometry args={[0.028, 0.034, 0.2, 14]} /><meshStandardMaterial color="#c79a3c" metalness={0.8} roughness={0.3} /></mesh>
      <group position={[0, 1.12, 0]} rotation={[0, ouvert ? 0.2 : 1.35, 0]} onClick={onRobinet && ((e) => { if (e.delta > 4) return; e.stopPropagation(); onRobinet(); })}>
        <mesh castShadow><cylinderGeometry args={[0.12, 0.12, 0.045, 28]} /><meshPhysicalMaterial color={ouvert ? '#d8352b' : '#2f9e58'} roughness={0.4} clearcoat={0.5} /></mesh>
        <mesh position={[0, 0.035, 0]} castShadow><boxGeometry args={[0.28, 0.035, 0.06]} /><meshPhysicalMaterial color={ouvert ? '#d8352b' : '#2f9e58'} roughness={0.4} clearcoat={0.5} /></mesh>
      </group>
    </group>
  );
}
/** Tuyau souple opaque. */
export function Souple({ points, couleur = '#e07a2a', r = 0.035 }) {
  const cle = points.join('|');
  const geo = useMemo(() => new THREE.TubeGeometry(new THREE.CatmullRomCurve3(points.map((p) => new THREE.Vector3(...p)), false, 'centripetal'), 90, r, 14), [cle, r]); // eslint-disable-line react-hooks/exhaustive-deps
  return <mesh geometry={geo} castShadow><meshPhysicalMaterial color={couleur} roughness={0.55} clearcoat={0.25} /></mesh>;
}
export { inox };
