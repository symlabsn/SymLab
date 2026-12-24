'use client';
// Quatre récepteurs de lumière, tournés vers +x : panneau solaire, lampadaire automatique, élodée, œil.
import { useMemo } from 'react';
import * as THREE from 'three';
import { Faisceau } from '../optique/Penombre';
import { alea } from '../svt3d/bruit';
import { feuille } from '../svt3d/geometrie';
import { Particules } from '../svt3d/Ambiance';
import { useVerre } from '../svt3d/verrerie';
import { inox, plastiqueNoir, useToile } from '../paillasse/verres';
import { Oeil3D } from '../optique/Oeil3D';

/** Petit boîtier à cristaux liquides. */
export function Afficheur({ texte, sous = '', l = 0.9, ...props }) {
  const h = l * 0.42;
  const t = useToile(
    (g, w, H) => {
      g.fillStyle = '#c9d9b8';
      g.fillRect(0, 0, w, H);
      g.fillStyle = '#11180f';
      g.textAlign = 'center';
      g.textBaseline = 'middle';
      g.font = `800 ${H * 0.52}px ui-monospace, Menlo, monospace`;
      g.fillText(texte, w / 2, H * 0.42, w * 0.94);
      g.font = `700 ${H * 0.2}px system-ui`;
      g.fillText(sous, w / 2, H * 0.84, w * 0.94);
    },
    `${texte}|${sous}`,
    512,
    216,
  );
  return (
    <group {...props}>
      <group rotation={[-0.5, 0, 0]} position={[0, h * 0.62, 0]}>
        <mesh castShadow>
          <boxGeometry args={[l + 0.14, h + 0.14, 0.12]} />
          <meshStandardMaterial color="#2b313a" roughness={0.5} />
        </mesh>
        <mesh position={[0, 0, 0.062]}>
          <planeGeometry args={[l, h]} />
          <meshBasicMaterial map={t} toneMapped={false} color="#dfe6d8" />
        </mesh>
      </group>
    </group>
  );
}
function Panneau() {
  const cellules = useToile(
    (g, l, h) => {
      g.fillStyle = '#e8edf2';
      g.fillRect(0, 0, l, h);
      for (let i = 0; i < 6; i++)
        for (let j = 0; j < 4; j++) {
          const [x, y, w, k] = [6 + (i * (l - 6)) / 6, 6 + (j * (h - 6)) / 4, (l - 6) / 6 - 6, (h - 6) / 4 - 6];
          const f = g.createLinearGradient(x, y, x + w, y + k);
          f.addColorStop(0, '#1c3f86');
          f.addColorStop(1, '#0c1f4c');
          g.fillStyle = f;
          g.fillRect(x, y, w, k);
          g.strokeStyle = 'rgba(210,222,238,0.75)';
          g.lineWidth = 1.5;
          for (let q = 1; q < 7; q++) {
            g.beginPath();
            g.moveTo(x, y + (q * k) / 7);
            g.lineTo(x + w, y + (q * k) / 7);
            g.stroke();
          }
          g.lineWidth = 4;
          for (const q of [0.33, 0.67]) {
            g.beginPath();
            g.moveTo(x + w * q, y);
            g.lineTo(x + w * q, y + k);
            g.stroke();
          }
        }
    },
    'pv',
    768,
    512,
  );
  return (
    <group position={[0, 1.2, 0]} rotation={[0, Math.PI / 2, 0]}>
      <mesh castShadow>
        <boxGeometry args={[1.62, 1.12, 0.07]} />
        <meshStandardMaterial color="#c3cad2" metalness={0.8} roughness={0.35} />
      </mesh>
      <mesh position={[0, 0, 0.037]}>
        <planeGeometry args={[1.52, 1.02]} />
        <meshPhysicalMaterial map={cellules} roughness={0.22} clearcoat={0.9} metalness={0.2} />
      </mesh>
      {[-0.55, 0.55].map((x) => (
        <mesh key={x} position={[x, -0.55, -0.34]} rotation={[0.52, 0, 0]} material={inox()} castShadow>
          <boxGeometry args={[0.05, 1.45, 0.05]} />
        </mesh>
      ))}
      <mesh position={[0, -1.15, -0.3]} material={plastiqueNoir()} castShadow receiveShadow>
        <boxGeometry args={[1.4, 0.08, 0.95]} />
      </mesh>
    </group>
  );
}
function Lampadaire({ allume }) {
  return (
    <group>
      <mesh position={[0, 0.06, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[0.4, 0.46, 0.12, 36]} />
        <meshStandardMaterial color="#8c9198" roughness={0.9} />
      </mesh>
      <mesh position={[0, 1.2, 0]} castShadow>
        <cylinderGeometry args={[0.045, 0.075, 2.3, 24]} />
        <meshStandardMaterial color="#5f6a76" metalness={0.6} roughness={0.42} />
      </mesh>
      <group position={[0, 2.32, 0.35]} rotation={[0.12, 0, 0]}>
        <mesh castShadow>
          <boxGeometry args={[0.3, 0.07, 0.95]} />
          <meshStandardMaterial color="#4b5560" metalness={0.6} roughness={0.4} />
        </mesh>
        <mesh position={[0, -0.09, 0.14]} rotation={[0, 0, Math.PI]} scale={[0.13, 0.11, 0.32]}>
          <sphereGeometry args={[1, 28, 14, 0, Math.PI * 2, 0, Math.PI / 2]} />
          <meshBasicMaterial color={allume ? [2.4, 2.3, 2] : '#59626d'} toneMapped={false} />
        </mesh>
      </group>
      {allume && <Faisceau de={[0, 2.2, 0.48]} vers={[0, 0.02, 0.5]} r0={0.16} r1={0.72} couleur="#f4f1dc" force={0.5} />}
      {allume && (
        <mesh position={[0, 0.015, 0.5]} rotation={[-Math.PI / 2, 0, 0]}>
          <circleGeometry args={[0.72, 40]} />
          <meshBasicMaterial color="#ffe9b8" transparent opacity={0.28} depthWrite={false} />
        </mesh>
      )}
      {/* photorésistance, tournée vers la lampe */}
      <group position={[0.12, 1.3, 0]} rotation={[0, Math.PI / 2, 0]}>
        <mesh material={plastiqueNoir()} position={[0, 0, -0.03]} castShadow>
          <boxGeometry args={[0.44, 0.44, 0.14]} />
        </mesh>
        <mesh position={[0, 0, 0.045]}>
          <circleGeometry args={[0.17, 36]} />
          <meshStandardMaterial color="#d9a441" roughness={0.4} />
        </mesh>
        {[-0.09, -0.03, 0.03, 0.09].map((y, i) => (
          <mesh key={y} position={[i % 2 ? 0.02 : -0.02, y, 0.05]}>
            <boxGeometry args={[0.24, 0.018, 0.006]} />
            <meshStandardMaterial color="#5a2a18" />
          </mesh>
        ))}
      </group>
    </group>
  );
}
function Elodee({ bulles }) {
  const verre = useVerre({ opacite: 0.1 });
  const tiges = useMemo(() => {
    const geo = feuille({ longueur: 0.26, largeur: 0.075, forme: 'ovale', courbure: 0.35, pli: 0.12 });
    const r = alea(9);
    const m = [];
    const o = new THREE.Object3D();
    [[-0.14, 0.02, 0.1], [0.1, 0.1, -0.12], [0.06, -0.14, 0.06]].forEach(([x, z, pente]) => {
      for (let i = 0; i < 17; i++)
        for (let k = 0; k < 4; k++) {
          const y = 0.12 + i * 0.075;
          o.position.set(x + pente * y * 0.5, y, z);
          o.rotation.set(-0.65 + r() * 0.3, (k * Math.PI) / 2 + i * 0.7, 0, 'YXZ');
          o.scale.setScalar(0.75 + r() * 0.35);
          o.updateMatrix();
          m.push(o.matrix.clone());
        }
    });
    return { geo, m };
  }, []);
  // n bulles qui remontent chacune en `cycle` secondes : le débit moyen vaut `bulles` par minute.
  const n = 12;
  const cycle = bulles ? (n * 60) / bulles : 999;
  return (
    <group>
      <mesh position={[0, 0.03, 0]}>
        <cylinderGeometry args={[0.44, 0.44, 0.06, 48]} />
        <meshPhysicalMaterial color="#dcecf2" transparent opacity={0.45} roughness={0.08} />
      </mesh>
      <mesh position={[0, 0.74, 0]} renderOrder={2}>
        <cylinderGeometry args={[0.42, 0.42, 1.36, 48]} />
        <meshPhysicalMaterial color="#cfe9ee" transparent opacity={0.2} roughness={0.05} depthWrite={false} />
      </mesh>
      <instancedMesh
        args={[tiges.geo, null, tiges.m.length]}
        frustumCulled={false}
        castShadow
        ref={(e) => {
          if (!e) return;
          tiges.m.forEach((x, i) => e.setMatrixAt(i, x));
          e.instanceMatrix.needsUpdate = true;
        }}
      >
        <meshStandardMaterial color="#3f8f2f" roughness={0.55} side={THREE.DoubleSide} />
      </instancedMesh>
      <mesh position={[0, 0.8, 0]} material={verre} renderOrder={4}>
        <cylinderGeometry args={[0.44, 0.44, 1.6, 48, 1, true]} />
      </mesh>
      <Particules
        key={bulles}
        nombre={n}
        taille={0.075}
        couleur="#ffffff"
        opacite={0.95}
        actif={bulles > 0}
        init={(i, p, r, debut) => {
          p.x = 0.06 + (i % 3 ? (i % 3 === 1 ? 0.06 : -0.12) : 0) + (r() - 0.5) * 0.03;
          p.z = (r() - 0.5) * 0.12;
          p.age = debut ? -((i + r() * 0.4) / n) * cycle : 0;
          p.y = -5;
          p.vie = cycle;
        }}
        maj={(p, dt) => {
          p.age += dt;
          p.y = p.age < 0 || p.age > 2.6 ? -5 : 1.0 + p.age * 0.16;
          p.x += Math.sin(p.age * 5 + p.i) * 0.0009;
          return p.age < p.vie;
        }}
      />
    </group>
  );
}
export function Recepteur({ id, v }) {
  if (id === 'panneau') return <Panneau />;
  if (id === 'lampadaire') return <Lampadaire allume={v === 1} />;
  if (id === 'elodee') return <Elodee bulles={v} />;
  return <Oeil3D pupille={v} position={[0, 1.16, 0]} rotation={[0, Math.PI / 2, 0]} />;
}
