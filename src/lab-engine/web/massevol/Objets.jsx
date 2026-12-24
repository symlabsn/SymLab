'use client';
// Objets du TP « masse volumique ». Même échelle que l'éprouvette : 1 cm³ = 0,00595 unité³, donc la
// montée du niveau correspond vraiment au volume dessiné.
import { useMemo } from 'react';
import * as THREE from 'three';
import { bosseler, revolution } from '../svt3d/geometrie';
import { metalBrosse, repeter } from '../svt3d/textures';
import { useVerre } from '../svt3d/verrerie';

const metal = (couleur, r = 0.3, m = 0.92) => new THREE.MeshStandardMaterial({ ...repeter(metalBrosse(), 1, 1), color: couleur, metalness: m, roughness: r });
/** demi-hauteur de chaque objet, posé debout */
export const DEMI = { cylindre: 0.379, ecrou: 0.24, barreau: 0.474, olive: 0.393, bille: 0.256, bouchon: 0.49, bracelet: 0.31, couronne: 0.43, vis: 0.24, raisin: 0.13, polyethylene: 0.13, bougie: 0.13, liege: 0.07 };

function Couronne() {
  const geo = useMemo(() => {
    const g = new THREE.CylinderGeometry(0.25, 0.225, 0.86, 80, 12, true);
    const p = g.attributes.position;
    for (let i = 0; i < p.count; i++) {
      const [x, y, z] = [p.getX(i), p.getY(i), p.getZ(i)];
      const a = Math.atan2(z, x);
      const k = Math.max(0, (y + 0.05) / 0.48);
      p.setY(i, y - 0.34 * k * (1 - Math.abs(Math.cos(a * 4))));
    }
    g.computeVertexNormals();
    return g;
  }, []);
  const or = useMemo(() => {
    const m = metal('#f0b92e', 0.22);
    m.side = THREE.DoubleSide;
    return m;
  }, []);
  return (
    <>
      <mesh geometry={geo} material={or} castShadow />
      {Array.from({ length: 8 }, (_, i) => (
        <mesh key={i} position={[0.25 * Math.cos((i * Math.PI) / 4), 0.42, 0.25 * Math.sin((i * Math.PI) / 4)]} material={or}>
          <sphereGeometry args={[0.035, 14, 10]} />
        </mesh>
      ))}
      {Array.from({ length: 4 }, (_, i) => (
        <mesh key={i} position={[0.237 * Math.cos(0.4 + (i * Math.PI) / 2), -0.18, 0.237 * Math.sin(0.4 + (i * Math.PI) / 2)]}>
          <sphereGeometry args={[0.045, 16, 12]} />
          <meshPhysicalMaterial color="#b3122e" roughness={0.05} clearcoat={1} />
        </mesh>
      ))}
    </>
  );
}
function Ecrou({ k = 1 }) {
  const geo = useMemo(() => {
    const f = new THREE.Shape(Array.from({ length: 6 }, (_, i) => new THREE.Vector2(0.25 * Math.cos((i * Math.PI) / 3), 0.25 * Math.sin((i * Math.PI) / 3))));
    f.holes.push(new THREE.Path().absarc(0, 0, 0.11, 0, Math.PI * 2, true));
    const g = new THREE.ExtrudeGeometry(f, { depth: 0.44, bevelEnabled: true, bevelSize: 0.015, bevelThickness: 0.02, bevelSegments: 2, curveSegments: 28 });
    g.translate(0, 0, -0.22);
    g.rotateX(Math.PI / 2);
    return g;
  }, []);
  return <mesh geometry={geo} material={useMemo(() => metal('#8d949c', 0.42), [])} scale={k} castShadow />;
}
function Vis() {
  const acier = useMemo(() => metal('#9aa1a9', 0.35), []);
  return (
    <>
      <mesh position={[0, 0.2, 0]} material={acier} castShadow>
        <cylinderGeometry args={[0.11, 0.11, 0.08, 6]} />
      </mesh>
      <mesh material={acier} castShadow>
        <cylinderGeometry args={[0.05, 0.05, 0.4, 20]} />
      </mesh>
      {Array.from({ length: 9 }, (_, i) => (
        <mesh key={i} position={[0, 0.1 - i * 0.035, 0]} rotation={[Math.PI / 2 + 0.1, 0, 0]} material={acier}>
          <torusGeometry args={[0.053, 0.009, 6, 20]} />
        </mesh>
      ))}
    </>
  );
}
function Cylindre({ r, r2 = r, h, material }) {
  return (
    <mesh material={material} castShadow>
      <cylinderGeometry args={[r2, r, h, 40]} />
    </mesh>
  );
}
function Simple({ id }) {
  const mat = useMemo(
    () =>
      ({
        cylindre: () => metal('#d3d8dd', 0.32, 0.85),
        barreau: () => metal('#c8693a', 0.28),
        olive: () => metal('#5b6068', 0.62, 0.7),
        bouchon: () => new THREE.MeshStandardMaterial({ color: '#c39a63', roughness: 0.95 }),
        liege: () => new THREE.MeshStandardMaterial({ color: '#c39a63', roughness: 0.95 }),
        bracelet: () => {
          const m = metal('#d9a93f', 0.24);
          m.side = THREE.DoubleSide;
          return m;
        },
        raisin: () => new THREE.MeshPhysicalMaterial({ color: '#4a1f45', roughness: 0.35, clearcoat: 0.5 }),
        polyethylene: () => new THREE.MeshPhysicalMaterial({ color: '#f07a24', roughness: 0.3, clearcoat: 0.6 }),
        bougie: () => new THREE.MeshPhysicalMaterial({ color: '#f6f1e2', roughness: 0.5, clearcoat: 0.2 }),
      })[id]?.(),
    [id],
  );
  const geo = useMemo(() => {
    if (id === 'olive') return new THREE.SphereGeometry(1, 40, 28).scale(0.17, 0.393, 0.17);
    if (id === 'bracelet') return revolution([[0.21, -0.305], [0.235, -0.309], [0.25, -0.29], [0.25, -0.12], [0.24, -0.1], [0.24, 0.1], [0.25, 0.12], [0.25, 0.29], [0.235, 0.309], [0.21, 0.305], [0.205, 0], [0.21, -0.305]], 56);
    if (id === 'raisin') return new THREE.SphereGeometry(0.13, 28, 20).scale(0.9, 1, 0.9);
    if (id === 'bouchon' || id === 'liege') {
      const l = id === 'liege';
      const g = new THREE.CylinderGeometry(l ? 0.15 : 0.23, l ? 0.15 : 0.21, l ? 0.12 : 0.98, 48, l ? 4 : 24);
      return bosseler(g, 0.008, 30, 3);
    }
    return null;
  }, [id]);
  if (geo) return <mesh geometry={geo} material={mat} castShadow />;
  if (id === 'cylindre') return <Cylindre r={0.2} h={0.757} material={mat} />;
  if (id === 'barreau') return <Cylindre r={0.1} h={0.947} material={mat} />;
  if (id === 'bougie') return <Cylindre r={0.12} h={0.22} material={mat} />;
  return (
    <mesh material={mat} castShadow>
      <sphereGeometry args={[0.13, 32, 22]} />
    </mesh>
  );
}
function Bille() {
  const verre = useVerre({ opacite: 0.42, bord: 0.5, teinte: '#7fc3b0' });
  return (
    <>
      <mesh castShadow material={verre} renderOrder={2}>
        <sphereGeometry args={[0.256, 40, 28]} />
      </mesh>
      {[0, 1, 2].map((i) => (
        <mesh key={i} rotation={[0.3, (i * Math.PI) / 3, 0.4]} scale={[0.16, 0.2, 0.03]}>
          <sphereGeometry args={[1, 20, 14]} />
          <meshStandardMaterial color={['#1553c1', '#e2533f', '#f0c02e'][i]} roughness={0.4} />
        </mesh>
      ))}
    </>
  );
}
export default function Objet({ id }) {
  if (id === 'couronne') return <Couronne />;
  if (id === 'ecrou') return <Ecrou />;
  if (id === 'vis') return <Vis />;
  if (id === 'bille') return <Bille />;
  return <Simple id={id} />;
}
