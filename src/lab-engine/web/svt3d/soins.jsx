'use client';
// Matériel de soin (bibliothèque SVT) : seringue, flacon à capsule, glacière à vaccins, particules qui flottent dans une loupe.
import { useMemo, useRef } from 'react';
import * as THREE from 'three';
import { useAnime } from '../figures/Objets3D';
import { inox, plastiqueNoir, useToile } from '../paillasse/verres';
import { alea } from './bruit';
import { fusionner } from './geometrie';

const POLICE = 'system-ui, sans-serif';
/** Seringue verticale, aiguille en bas (pointe en y = -0,38). `plein` : 0 à 1, valeur ou référence { current }. */
export function Seringue({ couleur = '#e9f4f8', plein = 1, ...props }) {
  const piston = useRef(); const liq = useRef(); const etat = useRef(); etat.current = plein;
  useAnime(() => { const v = typeof etat.current === 'number' ? etat.current : etat.current.current; piston.current.position.y = 0.1 + 0.26 * v; liq.current.scale.y = Math.max(0.001, v); liq.current.position.y = -0.17 + 0.125 * v; });
  return (
    <group {...props}>
      <mesh renderOrder={6}><cylinderGeometry args={[0.065, 0.065, 0.36, 28, 1, true]} /><meshPhysicalMaterial color="#e8f4fa" transparent opacity={0.35} roughness={0.08} clearcoat={1} side={THREE.DoubleSide} depthWrite={false} /></mesh>
      <mesh ref={liq}><cylinderGeometry args={[0.056, 0.056, 0.25, 24]} /><meshPhysicalMaterial color={couleur} roughness={0.2} clearcoat={0.6} /></mesh>
      <group ref={piston}><mesh position={[0, -0.1, 0]} material={plastiqueNoir()}><cylinderGeometry args={[0.056, 0.056, 0.045, 22]} /></mesh><mesh position={[0, 0.06, 0]}><cylinderGeometry args={[0.018, 0.018, 0.3, 12]} /><meshStandardMaterial color="#f4f6f8" /></mesh><mesh position={[0, 0.21, 0]}><cylinderGeometry args={[0.065, 0.065, 0.02, 22]} /><meshStandardMaterial color="#f4f6f8" /></mesh></group>
      <mesh position={[0, 0.185, 0]}><boxGeometry args={[0.24, 0.016, 0.06]} /><meshStandardMaterial color="#f4f6f8" /></mesh><mesh position={[0, -0.205, 0]}><cylinderGeometry args={[0.026, 0.016, 0.06, 16]} /><meshStandardMaterial color="#d2620f" /></mesh><mesh position={[0, -0.3, 0]} material={inox()}><cylinderGeometry args={[0.005, 0.003, 0.14, 8]} /></mesh>
    </group>
  );
}
/** Petit flacon médical à capsule de métal ; `h` : hauteur totale. */
export function FlaconMedical({ texte, liquide = '#eef4f7', capsule = '#1f8f52', bande = '#1f8f52', h = 0.42, r = 0.12, niveau = 0.7, ...props }) {
  const corps = h * 0.68; const tex = useToile((g, w, H) => { g.fillStyle = '#ffffff'; g.fillRect(0, 0, w, H); g.fillStyle = bande; g.fillRect(0, 0, w, H * 0.2); g.fillStyle = '#10233f'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.font = `800 ${H * 0.36}px ${POLICE}`; g.fillText(texte, w / 2, H * 0.62, w * 0.44); }, `fm${texte}${bande}`, 640, 190);
  return (
    <group {...props}>
      <mesh position={[0, corps * niveau * 0.5 + 0.012, 0]}><cylinderGeometry args={[r * 0.9, r * 0.9, corps * niveau, 28]} /><meshPhysicalMaterial color={liquide} roughness={0.18} clearcoat={0.7} transparent opacity={0.92} /></mesh>
      <mesh position={[0, corps / 2, 0]} renderOrder={4} castShadow><cylinderGeometry args={[r, r, corps, 32, 1, true]} /><meshPhysicalMaterial color="#e6f2f8" transparent opacity={0.34} roughness={0.05} clearcoat={1} depthWrite={false} /></mesh><mesh position={[0, corps + h * 0.05, 0]} renderOrder={4}><cylinderGeometry args={[r * 0.55, r, h * 0.1, 32, 1, true]} /><meshPhysicalMaterial color="#e6f2f8" transparent opacity={0.4} roughness={0.05} clearcoat={1} depthWrite={false} /></mesh>
      <mesh position={[0, corps + h * 0.17, 0]} castShadow><cylinderGeometry args={[r * 0.62, r * 0.62, h * 0.15, 28]} /><meshStandardMaterial color="#d6dde4" metalness={0.75} roughness={0.3} /></mesh><mesh position={[0, corps + h * 0.26, 0]} castShadow><cylinderGeometry args={[r * 0.6, r * 0.6, h * 0.05, 28]} /><meshStandardMaterial color={capsule} roughness={0.45} /></mesh>
      <mesh position={[0, corps * 0.5, 0]} rotation={[0, Math.PI, 0]}><cylinderGeometry args={[r * 1.02, r * 1.02, corps * 0.62, 36, 1, true, Math.PI * 0.3, Math.PI * 1.4]} /><meshStandardMaterial map={tex} roughness={0.7} side={2} /></mesh>
    </group>
  );
}
/** Glacière de campagne ouverte, avec ses blocs de glace. */
export function Glaciere({ children, ...props }) {
  const bac = <meshStandardMaterial color="#2f76c8" roughness={0.5} />; const blanc = <meshStandardMaterial color="#f2f6fa" roughness={0.6} />;
  return (
    <group {...props}>
      <mesh position={[0, 0.03, 0]} castShadow receiveShadow><boxGeometry args={[0.72, 0.06, 0.46]} />{bac}</mesh>{[-1, 1].map((s) => <group key={s}><mesh position={[s * 0.335, 0.22, 0]} castShadow><boxGeometry args={[0.05, 0.38, 0.46]} />{bac}</mesh><mesh position={[0, 0.22, s * 0.205]} castShadow><boxGeometry args={[0.72, 0.38, 0.05]} />{bac}</mesh><mesh position={[s * 0.335, 0.42, 0]}><boxGeometry args={[0.07, 0.03, 0.48]} />{blanc}</mesh><mesh position={[0, 0.42, s * 0.205]}><boxGeometry args={[0.74, 0.03, 0.07]} />{blanc}</mesh></group>)}
      {[-0.21, 0.21].map((x) => <mesh key={x} position={[x, 0.24, 0]} castShadow><boxGeometry args={[0.12, 0.32, 0.34]} /><meshPhysicalMaterial color="#bfe3f6" roughness={0.15} transparent opacity={0.85} clearcoat={1} /></mesh>)}
      <group position={[0, 0.42, -0.24]} rotation={[-1.25, 0, 0]}><mesh position={[0, 0.03, 0.22]} castShadow><boxGeometry args={[0.74, 0.07, 0.46]} />{blanc}</mesh><mesh position={[0, 0.075, 0.22]}><boxGeometry args={[0.3, 0.012, 0.1]} /><meshStandardMaterial color="#d62f1f" roughness={0.5} /></mesh><mesh position={[0, 0.075, 0.22]}><boxGeometry args={[0.1, 0.013, 0.3]} /><meshStandardMaterial color="#d62f1f" roughness={0.5} /></mesh></group>
      <group position={[0, 0.2, 0]}>{children}</group>
    </group>
  );
}
/** Particules d'une loupe : les `nombre` premières sont visibles et dérivent doucement dans un disque de rayon `R`. */
export function Flottants({ geo, nombre = 0, max = 30, taille = 0.06, couleur = null, graine = 3, R = 0.84, z = 0.1, vitesse = 1, epais = 0.1, opacite = 1 }) {
  const ref = useRef(); const o = useMemo(() => new THREE.Object3D(), []); const vu = useRef(null); const but = useRef(); but.current = { nombre, vitesse };
  const l = useMemo(() => { const r = alea(graine); return Array.from({ length: max }, (_, i) => { const a = i * 2.39996 + r(); const d = R * Math.sqrt((i + 0.6) / max) * (0.92 + 0.08 * r()); return [Math.cos(a) * d, Math.sin(a) * d, z + (r() - 0.5) * epais, r() * 6.283, 0.75 + 0.45 * r()]; }).map((p) => [p, r()]).sort((a, b) => a[1] - b[1]).map(([p]) => p); }, [graine, max, R, z, epais]);
  useAnime((t, dt) => {
    const b = but.current; vu.current ??= l.map((_, i) => (i < b.nombre ? 1 : 0));
    l.forEach(([x, y, zz, a, s], i) => {
      const k = (vu.current[i] += ((i < b.nombre ? 1 : 0) - vu.current[i]) * Math.min(1, dt * 3)); const w = b.vitesse;
      o.position.set(x + 0.05 * Math.sin(t * 0.6 * w + a), y + 0.05 * Math.cos(t * 0.5 * w + a * 2), zz); o.rotation.set(0.35 * Math.sin(t * 0.3 + a), 0.35 * Math.cos(t * 0.27 + a), a + 0.3 * Math.sin(t * 0.25 * w + a)); o.scale.setScalar(Math.max(1e-4, taille * s * k)); o.updateMatrix(); ref.current.setMatrixAt(i, o.matrix);
    });
    ref.current.instanceMatrix.needsUpdate = true;
  });
  return <instancedMesh ref={ref} args={[geo, undefined, max]} frustumCulled={false} raycast={() => null}><meshPhysicalMaterial {...(couleur ? { color: couleur } : { vertexColors: true })} roughness={0.38} clearcoat={0.5} transparent={opacite < 1} opacity={opacite} /></instancedMesh>;
}
/** Virus bosselé, et chaînette de bactéries rondes, pour les loupes. */
export const geoVirus = (() => { let geo = null; return () => (geo ??= (() => { const g = new THREE.IcosahedronGeometry(1, 3); const p = g.attributes.position; const v = new THREE.Vector3(); for (let i = 0; i < p.count; i++) { v.fromBufferAttribute(p, i); const k = 1 + 0.22 * Math.max(0, Math.sin(v.x * 9) * Math.sin(v.y * 9 + 1) * Math.sin(v.z * 9 + 2)) * 2; p.setXYZ(i, v.x * k, v.y * k, v.z * k); } g.computeVertexNormals(); return g; })()); })();
export const geoChaine = (() => { let geo = null; return () => (geo ??= fusionner([-0.75, -0.25, 0.25, 0.75].map((x, i) => { const g = new THREE.SphereGeometry(0.29, 16, 12); g.translate(x, 0.09 * Math.sin(i * 2.1), 0); return g; }))); })();
