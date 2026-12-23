'use client';
// Taxi jaune et noir de Dakar : caisse profilée, vitrage, roues, phares. Le nez est vers +x.
import { useMemo } from 'react';
import * as THREE from 'three';

const LARGEUR = 1.56;
let geos = null;
function geometries() {
  if (geos) return geos;
  const S = THREE.Shape;
  // Caisse basse avec passages de roues, dessinée de profil.
  const R = 0.36;
  const [ar, av] = [-1.22, 1.24];
  const c = new S();
  c.moveTo(-2.02, 0.34);
  c.lineTo(ar - R, 0.3);
  c.absarc(ar, 0.31, R, Math.PI, 0, true);
  c.lineTo(av - R, 0.3);
  c.absarc(av, 0.31, R, Math.PI, 0, true);
  c.lineTo(2.02, 0.36);
  c.quadraticCurveTo(2.1, 0.5, 2.03, 0.66);
  c.quadraticCurveTo(1.9, 0.78, 1.02, 0.9);
  c.lineTo(-1.5, 0.93);
  c.quadraticCurveTo(-1.98, 0.92, -2.05, 0.82);
  c.quadraticCurveTo(-2.1, 0.55, -2.02, 0.34);
  const biseau = { bevelEnabled: true, bevelThickness: 0.05, bevelSize: 0.045, bevelSegments: 4, curveSegments: 20 };
  const caisse = new THREE.ExtrudeGeometry(c, { depth: LARGEUR - 0.1, ...biseau });
  caisse.translate(0, 0, -(LARGEUR - 0.1) / 2);
  const p = new S();
  p.moveTo(-1.62, 0.9);
  p.quadraticCurveTo(-1.3, 1.36, -1.0, 1.42);
  p.lineTo(0.12, 1.42);
  p.quadraticCurveTo(0.42, 1.36, 0.98, 0.9);
  p.closePath();
  const pavillon = new THREE.ExtrudeGeometry(p, { depth: LARGEUR - 0.36, ...biseau });
  pavillon.translate(0, 0, -(LARGEUR - 0.36) / 2);
  const vitre = (pts) => new THREE.ShapeGeometry(new S(pts.map(([x, y]) => new THREE.Vector2(x, y))));
  const vitres = [vitre([[-1.38, 0.98], [-1.08, 1.33], [-0.52, 1.36], [-0.52, 0.98]]), vitre([[-0.44, 0.98], [-0.44, 1.36], [0.1, 1.36], [0.72, 0.98]])];
  const pneu = new THREE.TorusGeometry(0.225, 0.082, 14, 36);
  const jante = new THREE.CylinderGeometry(0.17, 0.17, 0.1, 28).rotateX(Math.PI / 2);
  geos = { caisse, pavillon, vitres, pneu, jante, roues: [ar, av] };
  return geos;
}

export default function Taxi(props) {
  const g = useMemo(geometries, []);
  const m = useMemo(
    () => ({
      jaune: new THREE.MeshPhysicalMaterial({ color: '#e09a00', roughness: 0.34, clearcoat: 0.8, clearcoatRoughness: 0.18 }),
      noir: new THREE.MeshPhysicalMaterial({ color: '#17181b', roughness: 0.35, clearcoat: 0.7 }),
      verre: new THREE.MeshPhysicalMaterial({ color: '#22303a', roughness: 0.08, metalness: 0.2, clearcoat: 1, side: THREE.DoubleSide }),
      pneu: new THREE.MeshStandardMaterial({ color: '#1b1b1c', roughness: 0.92 }),
      jante: new THREE.MeshStandardMaterial({ color: '#b9bfc5', metalness: 0.8, roughness: 0.35 }),
      phare: new THREE.MeshPhysicalMaterial({ color: '#f5f7f2', roughness: 0.1, clearcoat: 1 }),
      feu: new THREE.MeshPhysicalMaterial({ color: '#b3231b', roughness: 0.25, clearcoat: 0.8 }),
    }),
    [],
  );
  const W = LARGEUR / 2;
  return (
    <group {...props}>
      <mesh geometry={g.caisse} material={m.jaune} castShadow receiveShadow />
      <mesh geometry={g.pavillon} material={m.noir} castShadow />
      {[1, -1].map((s) => (
        <group key={s}>
          {g.vitres.map((v, i) => (
            <mesh key={i} geometry={v} material={m.verre} position={[0, 0, s * (W - 0.125)]} />
          ))}
          {/* Portières, poignées, baguette noire, bas de caisse. */}
          {[-1.42, -0.48, 0.74].map((x) => (
            <mesh key={x} position={[x, 0.62, s * (W + 0.0005)]} material={m.noir}>
              <boxGeometry args={[0.008, 0.52, 0.004]} />
            </mesh>
          ))}
          {[-0.62, 0.55].map((x) => (
            <mesh key={x} position={[x, 0.8, s * (W + 0.012)]} material={m.jante} castShadow>
              <boxGeometry args={[0.13, 0.024, 0.02]} />
            </mesh>
          ))}
          <mesh position={[0, 0.56, s * (W + 0.004)]} material={m.noir}>
            <boxGeometry args={[1.62, 0.05, 0.012]} />
          </mesh>
          <mesh position={[0.02, 0.27, s * (W - 0.1)]} material={m.noir}>
            <boxGeometry args={[1.66, 0.05, 0.12]} />
          </mesh>
          {g.roues.map((x) => (
            <group key={x} position={[x, 0.308, s * (W - 0.1)]}>
              <mesh geometry={g.pneu} material={m.pneu} castShadow scale={[1, 1, 1.15]} />
              <mesh geometry={g.jante} material={m.jante} />
              <mesh position={[0, 0, s * 0.055]} rotation={[Math.PI / 2, 0, 0]} material={m.noir}>
                <cylinderGeometry args={[0.04, 0.04, 0.02, 16]} />
              </mesh>
            </group>
          ))}
          <mesh position={[2.03, 0.62, s * 0.56]} rotation={[0, 0, Math.PI / 2]} material={m.phare}>
            <cylinderGeometry args={[0.095, 0.095, 0.06, 24]} />
          </mesh>
          <mesh position={[-2.07, 0.72, s * 0.6]} material={m.feu}>
            <boxGeometry args={[0.05, 0.13, 0.2]} />
          </mesh>
        </group>
      ))}
      <mesh position={[0.72, 1.17, 0]} rotation={[0, 0, -0.69]} material={m.verre}>
        <boxGeometry args={[0.62, 0.012, LARGEUR - 0.42]} />
      </mesh>
      {[2.08, -2.1].map((x) => (
        <mesh key={x} position={[x, 0.42, 0]} material={m.noir} castShadow>
          <boxGeometry args={[0.1, 0.12, LARGEUR - 0.06]} />
        </mesh>
      ))}
      <mesh position={[-0.42, 1.51, 0]} castShadow>
        <boxGeometry args={[0.16, 0.12, 0.4]} />
        <meshStandardMaterial color="#fdf6d8" emissive="#fff2b8" emissiveIntensity={0.25} roughness={0.4} />
      </mesh>
    </group>
  );
}
