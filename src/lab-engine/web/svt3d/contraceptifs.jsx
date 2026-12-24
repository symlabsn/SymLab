'use client';
// Objets de planification familiale, présentés comme au poste de santé (emballés ou en modèle).
// Unité : 1 = largeur d'un objet ; posés sur y = 0, face vers +z.
import { useMemo } from 'react';
import * as THREE from 'three';
import { inox, useToile } from '../paillasse/verres';
import { boyau } from './corps';

const Plaque = ({ l, h, e = 0.05, texte, fond, encre = '#fff', sous = '', ...props }) => {
  const tex = useToile((g, L, H) => { g.fillStyle = fond; g.fillRect(0, 0, L, H); g.fillStyle = 'rgba(255,255,255,.18)'; g.fillRect(0, H * 0.72, L, H * 0.28); g.fillStyle = encre; g.textAlign = 'center'; g.textBaseline = 'middle'; g.font = `800 ${H * 0.26}px system-ui, sans-serif`; g.fillText(texte, L / 2, H * 0.36, L * 0.9); g.font = `600 ${H * 0.13}px system-ui, sans-serif`; g.fillText(sous, L / 2, H * 0.86, L * 0.9); }, `pl-${texte}${sous}`, 384, Math.round((384 * h) / l));
  return <group {...props}><mesh castShadow receiveShadow><boxGeometry args={[l, h, e]} /><meshStandardMaterial color={fond} roughness={0.55} /></mesh><mesh position={[0, 0, e / 2 + 0.002]}><planeGeometry args={[l, h]} /><meshStandardMaterial map={tex} roughness={0.5} /></mesh></group>;
};
function Abstinence() {
  const tex = useToile((g, l, h) => { g.fillStyle = '#f6fbff'; g.beginPath(); g.arc(l / 2, h / 2, l * 0.49, 0, 7); g.fill(); g.strokeStyle = '#1553c1'; g.lineWidth = l * 0.06; g.stroke(); g.fillStyle = '#1553c1'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.font = `900 ${h * 0.2}px system-ui, sans-serif`; g.fillText('J’attends', l / 2, h * 0.44, l * 0.8); g.font = `700 ${h * 0.11}px system-ui, sans-serif`; g.fillText('je dis non', l / 2, h * 0.64, l * 0.7); }, 'badge-abst', 256, 256);
  return <group position={[0, 0.45, 0]}><mesh rotation={[Math.PI / 2, 0, 0]} castShadow><cylinderGeometry args={[0.42, 0.42, 0.06, 48]} /><meshStandardMaterial color="#1553c1" roughness={0.3} /></mesh><mesh position={[0, 0, 0.035]}><circleGeometry args={[0.4, 48]} /><meshStandardMaterial map={tex} roughness={0.3} /></mesh></group>;
}
function Preservatif() {
  const geo = useMemo(() => { const g = new THREE.PlaneGeometry(0.7, 0.7, 60, 60); const p = g.attributes.position; for (let i = 0; i < p.count; i++) { const [x, y] = [p.getX(i), p.getY(i)]; const d = Math.hypot(x, y); const b = Math.max(Math.abs(x), Math.abs(y)); p.setZ(i, 0.055 * Math.exp(-(((d - 0.2) / 0.045) ** 2)) + (b > 0.29 ? 0.006 * Math.sin((x + y) * 160) : 0)); } g.computeVertexNormals(); return g; }, []);
  return <group position={[0, 0.4, 0]} rotation={[-0.15, 0, 0]}><mesh geometry={geo} castShadow receiveShadow><meshStandardMaterial color="#9fc6ff" metalness={0.75} roughness={0.28} side={THREE.DoubleSide} /></mesh></group>;
}
function Pilule() {
  const l = useMemo(() => Array.from({ length: 28 }, (_, i) => [(i % 7) * 0.115 - 0.345, 0.18 - Math.floor(i / 7) * 0.12, i >= 21]), []);
  return (
    <group position={[0, 0.36, 0]} rotation={[-0.15, 0, 0]}>
      <mesh castShadow receiveShadow><boxGeometry args={[0.92, 0.6, 0.03]} /><meshStandardMaterial color="#cfd5da" metalness={0.6} roughness={0.35} /></mesh>
      {l.map(([x, y, fin], i) => <group key={i} position={[x, y, 0.018]}><mesh scale={[1, 1, 0.55]}><sphereGeometry args={[0.05, 14, 8]} /><meshPhysicalMaterial color="#ffffff" transparent opacity={0.35} roughness={0.05} clearcoat={1} depthWrite={false} /></mesh><mesh rotation={[Math.PI / 2, 0, 0]}><cylinderGeometry args={[0.032, 0.032, 0.02, 14]} /><meshStandardMaterial color={fin ? '#ffffff' : '#f59ab5'} roughness={0.6} /></mesh></group>)}
    </group>
  );
}
const Implant = () => (
  <group position={[0, 0.36, 0]} rotation={[-0.15, 0, 0]}>
    <Plaque l={0.92} h={0.6} e={0.03} fond="#dff1ee" encre="#0e5a4e" texte="" sous="implant" />
    <mesh position={[0, 0.06, 0.04]} rotation={[0, 0, Math.PI / 2 - 0.12]} castShadow><capsuleGeometry args={[0.03, 0.56, 8, 18]} /><meshPhysicalMaterial color="#ffffff" roughness={0.25} clearcoat={0.9} /></mesh>
  </group>
);
/** Stérilet en T, bras en haut ; hauteur 1. */
export function Sterilet(props) {
  const fils = useMemo(() => [0.02, -0.02].map((x) => boyau([[x, -0.45, 0], [x * 2, -0.65, 0.02], [x * 3.4, -0.9, 0]], 0.008, 20, 6)), []);
  const cuivre = useMemo(() => boyau(Array.from({ length: 140 }, (_, i) => { const a = i * 0.62; return [Math.cos(a) * 0.045, 0.27 - i * 0.0043, Math.sin(a) * 0.045]; }), 0.012, 560, 6), []);
  const bras = useMemo(() => boyau([[-0.36, 0.3, 0], [-0.24, 0.41, 0], [-0.08, 0.43, 0], [0.08, 0.43, 0], [0.24, 0.41, 0], [0.36, 0.3, 0]], 0.035, 50, 12), []);
  const blanc = <meshPhysicalMaterial color="#f8fbff" roughness={0.3} clearcoat={0.8} />;
  return (
    <group {...props}>
      <mesh geometry={bras} castShadow>{blanc}</mesh><mesh castShadow><capsuleGeometry args={[0.035, 0.84, 8, 16]} />{blanc}</mesh>
      <mesh geometry={cuivre} castShadow><meshStandardMaterial color="#c9713a" metalness={0.85} roughness={0.3} /></mesh>
      {fils.map((g, i) => <mesh key={i} geometry={g}><meshStandardMaterial color="#4aa3df" /></mesh>)}
    </group>
  );
}
/** Diaphragme : coupole souple et anneau, creux vers le haut ; rayon 1. */
export const Diaphragme = (props) => (
  <group {...props}>
    <mesh castShadow rotation={[Math.PI, 0, 0]} scale={[1, 0.62, 1]}><sphereGeometry args={[0.97, 40, 20, 0, 6.3, 0, Math.PI / 2]} /><meshPhysicalMaterial color="#f3c79b" roughness={0.35} clearcoat={0.6} side={THREE.DoubleSide} transparent opacity={0.92} /></mesh>
    <mesh rotation={[Math.PI / 2, 0, 0]} castShadow><torusGeometry args={[1, 0.08, 16, 56]} /><meshPhysicalMaterial color="#e0a56e" roughness={0.35} clearcoat={0.7} /></mesh>
  </group>
);
function Spermicide() {
  const tex = useToile((g, l, h) => { g.fillStyle = '#fff'; g.fillRect(0, 0, l, h); g.fillStyle = '#7b4bb3'; g.fillRect(0, h * 0.3, l, h * 0.4); g.fillStyle = '#fff'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.font = `800 ${h * 0.2}px system-ui, sans-serif`; for (const x of [0.25, 0.75]) g.fillText('spermicide', l * x, h * 0.5, l * 0.42); }, 'tube-spermicide', 640, 256);
  return (
    <group position={[0, 0.36, 0]} rotation={[0, 0, Math.PI / 2 - 0.25]}>
      <mesh castShadow rotation={[0, -Math.PI / 2, 0]}><cylinderGeometry args={[0.15, 0.15, 0.62, 32]} /><meshStandardMaterial map={tex} roughness={0.35} /></mesh>
      <mesh position={[0, 0.39, 0]} castShadow><cylinderGeometry args={[0.07, 0.15, 0.16, 28]} /><meshStandardMaterial color="#fff" roughness={0.4} /></mesh>
      <mesh position={[0, -0.38, 0]} castShadow><cylinderGeometry args={[0.09, 0.1, 0.16, 28]} /><meshStandardMaterial color="#7b4bb3" roughness={0.4} /></mesh>
    </group>
  );
}
/** Pince qui ferme une trompe. */
export const Pince = (props) => (
  <group {...props}>
    {[0.16, -0.16].map((y) => <mesh key={y} position={[0, y, 0]} material={inox()} castShadow><boxGeometry args={[0.22, 0.09, 0.34]} /></mesh>)}
    <mesh position={[0, 0, -0.16]} material={inox()} castShadow><boxGeometry args={[0.22, 0.4, 0.06]} /></mesh>
  </group>
);
const Sterilisation = () => (
  <group position={[0, 0.1, 0]}>
    <mesh castShadow receiveShadow material={inox()}><cylinderGeometry args={[0.44, 0.34, 0.14, 40]} /></mesh>
    <mesh position={[0, 0.073, 0]} rotation={[-Math.PI / 2, 0, 0]}><circleGeometry args={[0.39, 40]} /><meshStandardMaterial color="#5aa58c" roughness={0.9} /></mesh>
    <Pince position={[-0.13, 0.26, 0]} rotation={[0, 0.5, 0]} scale={0.75} /><Pince position={[0.15, 0.26, 0.05]} rotation={[0, -0.4, 0]} scale={0.75} />
  </group>
);
const OBJETS = {
  abstinence: Abstinence, preservatif: Preservatif, pilule: Pilule, implant: Implant,
  sterilet: () => <Sterilet position={[0, 0.5, 0]} scale={0.8} />,
  diaphragme: () => <Diaphragme position={[0, 0.42, 0]} rotation={[0.75, 0, 0.12]} scale={0.38} />,
  spermicide: Spermicide, sterilisation: Sterilisation,
};
export function ObjetMethode({ id, ...props }) {
  const O = OBJETS[id];
  return <group {...props}><O /></group>;
}
