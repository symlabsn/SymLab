'use client';
// Les dix objets de la chambre noire et la torche. Une source artificielle éteinte n'émet rien.
import { useFrame, useThree } from '@react-three/fiber';
import { useMemo, useRef } from 'react';
import * as THREE from 'three';
import { useAmbiance } from '../svt3d/Ambiance';
import { rythme } from '../svt3d/commandes';
import { alea, fbm3 } from '../svt3d/bruit';
import { revolution, rocher } from '../svt3d/geometrie';
import { fabriquer } from '../svt3d/textures';
import { Flamme, inox, plastiqueNoir, useToile } from '../paillasse/verres';

/** Lumière donnée par chaque source posée sur le plateau : couleur, intensité, hauteur. */
export const LUEURS = {
  bougie: ['#ffb15a', 9, 1.25],
  braise: ['#ff5a22', 4.6, 0.95],
  telephone: ['#a9ccff', 4.2, 0.9],
  luciole: ['#c9ff4a', 1.3, 0.55],
};
function Bougie({ allume }) {
  const cire = useMemo(() => revolution([[0, 0], [0.19, 0], [0.19, 0.78], [0.17, 0.81], [0.1, 0.785], [0, 0.78]], 36), []);
  return (
    <group>
      <mesh castShadow position={[0, 0.03, 0]} material={inox()}>
        <cylinderGeometry args={[0.36, 0.3, 0.06, 36]} />
      </mesh>
      <mesh geometry={cire} castShadow position={[0, 0.05, 0]}>
        <meshPhysicalMaterial color="#f3ead2" roughness={0.45} clearcoat={0.2} emissive="#ff9a45" emissiveIntensity={allume ? 0.42 : 0} />
      </mesh>
      {[[0.17, 0.62, 0.05, 0.22], [-0.12, 0.66, 0.15, 0.15], [0.02, 0.6, -0.18, 0.26]].map(([x, y, z, h], i) => (
        <mesh key={i} position={[x, y, z]} castShadow>
          <capsuleGeometry args={[0.035, h, 6, 12]} />
          <meshPhysicalMaterial color="#efe4c6" roughness={0.4} emissive="#ffa858" emissiveIntensity={allume ? 0.5 : 0} />
        </mesh>
      ))}
      <mesh position={[0, 0.88, 0]} rotation={[0, 0, 0.12]}>
        <cylinderGeometry args={[0.012, 0.014, 0.12, 8]} />
        <meshStandardMaterial color="#1c1410" />
      </mesh>
      {allume && <Flamme h={0.44} position={[0, 0.88, 0]} lumiere={0} />}
    </group>
  );
}
/** Torche métallique, lentille à l'origine, axe +x. */
export function Torche({ allume }) {
  const corps = useMemo(() => revolution([[0, -1.25], [0.13, -1.25], [0.14, -1.2], [0.14, -0.42], [0.16, -0.4], [0.25, -0.18], [0.27, -0.12], [0.27, 0], [0.25, 0.01], [0.24, -0.02], [0, -0.05]], 44), []);
  return (
    <group rotation={[0, 0, -Math.PI / 2]}>
      <mesh geometry={corps} castShadow>
        <meshStandardMaterial color="#2f3640" metalness={0.75} roughness={0.36} side={THREE.DoubleSide} />
      </mesh>
      {Array.from({ length: 10 }, (_, i) => (
        <mesh key={i} position={[0, -1.1 + i * 0.06, 0]} rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[0.142, 0.008, 6, 36]} />
          <meshStandardMaterial color="#1b2027" metalness={0.6} roughness={0.5} />
        </mesh>
      ))}
      <mesh position={[0.15, -0.38, 0]}>
        <boxGeometry args={[0.03, 0.12, 0.08]} />
        <meshStandardMaterial color="#c62828" roughness={0.5} />
      </mesh>
      <mesh position={[0, -0.015, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <circleGeometry args={[0.238, 40]} />
        {allume ? <meshBasicMaterial color={[2.6, 2.4, 1.9]} toneMapped={false} /> : <meshPhysicalMaterial color="#aeb8c0" metalness={0.6} roughness={0.12} clearcoat={1} />}
      </mesh>
    </group>
  );
}
function Telephone({ allume }) {
  const ecran = useToile(
    (g, l, h) => {
      const f = g.createLinearGradient(0, 0, l, h);
      f.addColorStop(0, '#4f8dff');
      f.addColorStop(1, '#8b5cf6');
      g.fillStyle = f;
      g.fillRect(0, 0, l, h);
      g.fillStyle = '#ffffff';
      g.textAlign = 'center';
      g.font = `300 ${l * 0.27}px system-ui`;
      g.fillText('21:40', l / 2, h * 0.24);
      ['#ffcf3a', '#2ecc71', '#ff6b5a', '#ffffff', '#1ec7d6', '#ff8fd0', '#c9d6ff', '#ffa03a'].forEach((c, i) => {
        g.fillStyle = c;
        g.beginPath();
        g.roundRect(l * (0.09 + (i % 4) * 0.22), h * (0.6 + Math.floor(i / 4) * 0.16), l * 0.16, l * 0.16, 12);
        g.fill();
      });
    },
    'tel',
    256,
    512,
  );
  return (
    <group position={[0, 0.72, 0]} rotation={[-0.2, 0, 0]}>
      <mesh castShadow>
        <boxGeometry args={[0.66, 1.34, 0.08]} />
        <meshPhysicalMaterial color="#15181d" roughness={0.25} clearcoat={0.8} />
      </mesh>
      <mesh position={[0, 0, 0.042]}>
        <planeGeometry args={[0.6, 1.26]} />
        {allume ? <meshBasicMaterial map={ecran} toneMapped={false} /> : <meshPhysicalMaterial color="#05070a" roughness={0.08} clearcoat={1} />}
      </mesh>
      <mesh position={[0, -0.5, -0.24]} rotation={[-0.55, 0, 0]} material={plastiqueNoir()} castShadow>
        <boxGeometry args={[0.4, 0.5, 0.04]} />
      </mesh>
    </group>
  );
}
function Braises({ vif }) {
  const ref = useRef();
  const { anime } = useAmbiance();
  const { invalidate } = useThree();
  const charbons = useMemo(() => {
    const r = alea(12);
    return Array.from({ length: 22 }, (_, i) => {
      const a = i * 2.4;
      const d = Math.sqrt(i / 22) * 0.4;
      return { geo: rocher(0.11 + r() * 0.05, 30 + i, { aplati: 0.8, detail: 2, rugosite: 0.5 }), p: [Math.cos(a) * d, 0.5 + r() * 0.1, Math.sin(a) * d], r: [r() * 3, r() * 3, 0] };
    });
  }, []);
  const mat = useMemo(() => new THREE.MeshStandardMaterial({ color: '#2a2421', roughness: 0.95, emissive: '#ff3d0a', emissiveIntensity: 0 }), []);
  const t = useRef(0);
  useFrame((_, dt) => {
    if (anime) t.current += Math.min(dt, 0.05) * rythme();
    mat.emissiveIntensity = vif ? 1.55 + 0.4 * Math.sin(t.current * 1.7) + 0.18 * Math.sin(t.current * 5.1) : 0.0;
    if (vif && anime) invalidate();
  });
  return (
    <group ref={ref}>
      {/* fourneau de terre et de tôle */}
      <mesh position={[0, 0.27, 0]} castShadow>
        <cylinderGeometry args={[0.56, 0.36, 0.5, 40, 1, true]} />
        <meshStandardMaterial color="#8c5a3a" roughness={0.9} side={THREE.DoubleSide} />
      </mesh>
      <mesh position={[0, 0.44, 0]}>
        <cylinderGeometry args={[0.5, 0.5, 0.04, 40]} />
        <meshStandardMaterial color="#1a1512" roughness={1} />
      </mesh>
      <mesh position={[0, 0.52, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[0.56, 0.035, 10, 44]} />
        <meshStandardMaterial color="#6e452b" roughness={0.9} />
      </mesh>
      {[0, 2.1, 4.2].map((a) => (
        <mesh key={a} position={[Math.cos(a) * 0.34, 0.05, Math.sin(a) * 0.34]} castShadow>
          <cylinderGeometry args={[0.045, 0.045, 0.12, 10]} />
          <meshStandardMaterial color="#3a2a20" />
        </mesh>
      ))}
      {charbons.map((c, i) => (
        <mesh key={i} geometry={c.geo} position={c.p} rotation={c.r} material={mat} />
      ))}
    </group>
  );
}
function Luciole({ vif }) {
  const lampe = useRef();
  const corps = useRef();
  const t = useRef(0);
  const { anime } = useAmbiance();
  const { invalidate } = useThree();
  useFrame((_, dt) => {
    if (anime) t.current += Math.min(dt, 0.05) * rythme();
    const k = vif ? 0.35 + 0.65 * Math.max(0, Math.sin(t.current * 2.1)) : 0;
    if (lampe.current) lampe.current.emissiveIntensity = 4 * k;
    if (corps.current) corps.current.position.y = 0.42 + 0.03 * Math.sin(t.current * 0.9);
    if (vif && anime) invalidate();
  });
  return (
    <group>
      <mesh position={[0, 0.42, 0]} renderOrder={3}>
        <cylinderGeometry args={[0.36, 0.36, 0.8, 40, 1, true]} />
        <meshPhysicalMaterial color="#e9f5f2" transparent opacity={0.16} roughness={0.04} clearcoat={1} side={THREE.DoubleSide} depthWrite={false} />
      </mesh>
      <mesh position={[0, 0.02, 0]}>
        <cylinderGeometry args={[0.36, 0.36, 0.04, 40]} />
        <meshPhysicalMaterial color="#dfeeea" transparent opacity={0.4} roughness={0.1} />
      </mesh>
      <mesh position={[0, 0.86, 0]} castShadow>
        <cylinderGeometry args={[0.37, 0.37, 0.12, 40]} />
        <meshStandardMaterial color="#b98a3c" metalness={0.7} roughness={0.4} />
      </mesh>
      <mesh position={[0.08, 0.34, 0]} rotation={[0, 0, 0.5]} castShadow>
        <cylinderGeometry args={[0.016, 0.022, 0.6, 8]} />
        <meshStandardMaterial color="#6b4a2a" roughness={0.9} />
      </mesh>
      <group ref={corps} position={[0.02, 0.42, 0.05]} rotation={[0, 0.5, 0.5]}>
        <mesh scale={[1.7, 0.72, 0.85]} castShadow>
          <sphereGeometry args={[0.075, 20, 14]} />
          <meshPhysicalMaterial color="#2b1c12" roughness={0.3} clearcoat={0.7} />
        </mesh>
        <mesh position={[0.13, 0.005, 0]} scale={[0.8, 0.7, 0.9]}>
          <sphereGeometry args={[0.055, 16, 12]} />
          <meshStandardMaterial color="#c2502a" roughness={0.5} />
        </mesh>
        <mesh position={[-0.12, -0.012, 0]} scale={[1.15, 0.75, 0.85]}>
          <sphereGeometry args={[0.062, 18, 14]} />
          <meshStandardMaterial ref={lampe} color="#d8e07a" emissive="#b9ff2e" emissiveIntensity={0} roughness={0.4} toneMapped={false} />
        </mesh>
        {[-1, 1].map((s) =>
          [0.06, 0, -0.06].map((x) => (
            <mesh key={`${s}${x}`} position={[x, -0.05, s * 0.06]} rotation={[s * 0.8, 0, 0]}>
              <cylinderGeometry args={[0.005, 0.004, 0.1, 5]} />
              <meshStandardMaterial color="#1a120c" />
            </mesh>
          )),
        )}
        {[-1, 1].map((s) => (
          <mesh key={s} position={[0.2, 0.04, s * 0.03]} rotation={[s * 0.3, 0, -1]}>
            <cylinderGeometry args={[0.003, 0.004, 0.11, 5]} />
            <meshStandardMaterial color="#1a120c" />
          </mesh>
        ))}
      </group>
    </group>
  );
}
function Cahier() {
  const page = useToile(
    (g, l, h) => {
      g.fillStyle = '#fbfaf3';
      g.fillRect(0, 0, l, h);
      g.strokeStyle = '#a9c4e6';
      g.lineWidth = 2;
      for (let y = h * 0.12; y < h; y += h * 0.055) {
        g.beginPath();
        g.moveTo(0, y);
        g.lineTo(l, y);
        g.stroke();
      }
      g.strokeStyle = '#e06a6a';
      g.beginPath();
      g.moveTo(l * 0.16, 0);
      g.lineTo(l * 0.16, h);
      g.stroke();
      g.fillStyle = '#1b3f9c';
      g.font = `italic 600 ${h * 0.05}px Georgia, serif`;
      ['La lumière', 'Une source primaire', 'produit sa lumière.', '', 'Une source secondaire', 'renvoie la lumière', 'qu’elle reçoit.'].forEach((t, i) => g.fillText(t, l * 0.2, h * (0.165 + i * 0.11)));
    },
    'cahier',
    384,
    512,
  );
  return (
    <group position={[0, 0.55, 0]} rotation={[-0.95, 0, 0]}>
      {[-1, 1].map((s) => (
        <group key={s} rotation={[0, -s * 0.13, 0]}>
          <mesh position={[s * 0.42, 0, 0]} castShadow receiveShadow>
            <boxGeometry args={[0.84, 1.16, 0.05]} />
            <meshStandardMaterial color="#1f6fae" roughness={0.6} />
          </mesh>
          <mesh position={[s * 0.41, 0, 0.032]} receiveShadow>
            <planeGeometry args={[0.8, 1.1]} />
            <meshStandardMaterial map={page} roughness={0.85} />
          </mesh>
        </group>
      ))}
    </group>
  );
}
export function textureLune() {
  return fabriquer(
    'lune-globe',
    (u, v, o) => {
      const [t, p] = [u * Math.PI * 2, v * Math.PI];
      const d = [Math.sin(p) * Math.cos(t), Math.cos(p), Math.sin(p) * Math.sin(t)];
      const mer = Math.max(0, Math.min(1, (fbm3(d[0] * 1.4 + 3, d[1] * 1.4, d[2] * 1.4, 4) + 0.02) * 5));
      let h = 0.5 + fbm3(d[0] * 7, d[1] * 7, d[2] * 7, 4) * 0.22;
      let c = 0.7 - mer * 0.3 + fbm3(d[0] * 12, d[1] * 12, d[2] * 12, 3) * 0.16;
      for (const [x, y, z, r] of CRATERES) {
        const e = Math.hypot(d[0] - x, d[1] - y, d[2] - z) / r;
        if (e < 1) h -= 0.2 * (1 - e * e);
        if (e > 0.82 && e < 1.25) {
          h += 0.12 * (1 - Math.abs(e - 1.02) / 0.23);
          c += 0.09 * (1 - Math.abs(e - 1.02) / 0.23);
        }
      }
      o.c = [c, c * 0.985, c * 0.95];
      o.h = h;
      o.r = 0.95;
    },
    { largeur: 512, hauteur: 256, relief: 1.6 },
  );
}
const CRATERES = (() => {
  const r = alea(21);
  return Array.from({ length: 46 }, () => {
    const [z, a] = [r() * 2 - 1, r() * Math.PI * 2];
    const s = Math.sqrt(1 - z * z);
    return [s * Math.cos(a), z, s * Math.sin(a), 0.05 + r() * r() * 0.2];
  });
})();
export function GlobeLune({ r = 0.5 }) {
  const tex = useMemo(() => textureLune(), []);
  return (
    <group>
      <mesh position={[0, 0.05, 0]} castShadow>
        <cylinderGeometry args={[0.26, 0.32, 0.1, 36]} />
        <meshStandardMaterial color="#4b3423" roughness={0.6} />
      </mesh>
      <mesh position={[0, 0.16, 0]} material={inox()}>
        <cylinderGeometry args={[0.03, 0.03, 0.2, 12]} />
      </mesh>
      <mesh position={[0, 0.22 + r, 0]} rotation={[0, 0.6, 0.1]} castShadow>
        <sphereGeometry args={[r, 56, 36]} />
        <meshStandardMaterial {...tex} />
      </mesh>
    </group>
  );
}
function Miroir() {
  return (
    <group position={[0, 0.72, 0]} rotation={[-0.12, 0.5, 0]}>
      <mesh rotation={[Math.PI / 2, 0, 0]} castShadow>
        <cylinderGeometry args={[0.56, 0.56, 0.05, 56]} />
        <meshStandardMaterial color="#b98a3c" metalness={0.75} roughness={0.35} />
      </mesh>
      <mesh position={[0, 0, 0.028]}>
        <circleGeometry args={[0.51, 56]} />
        <meshStandardMaterial color="#f3f6f8" metalness={1} roughness={0.03} />
      </mesh>
      <mesh position={[0, -0.62, -0.08]} material={inox()} castShadow>
        <cylinderGeometry args={[0.025, 0.025, 0.2, 10]} />
      </mesh>
      <mesh position={[0, -0.7, -0.08]} castShadow>
        <cylinderGeometry args={[0.28, 0.32, 0.05, 36]} />
        <meshStandardMaterial color="#b98a3c" metalness={0.75} roughness={0.35} />
      </mesh>
    </group>
  );
}
export function Ballon({ r = 0.46, y = 0.46 }) {
  return (
    <group position={[0, y, 0]}>
      <mesh castShadow receiveShadow>
        <sphereGeometry args={[r, 56, 36]} />
        <meshPhysicalMaterial color="#f6bd16" roughness={0.42} clearcoat={0.25} />
      </mesh>
      {[[0, 0, 0], [Math.PI / 2, 0, 0], [0, Math.PI / 2, 0]].map((a, i) => (
        <mesh key={i} rotation={a}>
          <torusGeometry args={[r * 1.001, r * 0.012, 8, 72]} />
          <meshStandardMaterial color="#6b4a08" roughness={0.7} />
        </mesh>
      ))}
    </group>
  );
}
function Catadioptre() {
  const tex = useMemo(
    () =>
      fabriquer(
        'catadioptre',
        (u, v, o) => {
          const [x, y] = [u * 14, v * 12];
          const l = Math.floor(y) % 2 ? 0.5 : 0;
          const [a, b] = [((x + l) % 1) - 0.5, (y % 1) - 0.5];
          const e = Math.max(Math.abs(a), Math.abs(a) * 0.5 + Math.abs(b) * 0.87);
          const k = 1 - Math.min(1, e * 2);
          o.c = [0.62 + 0.38 * k, 0.03 + 0.12 * k, 0.03 + 0.08 * k];
          o.h = 1 - e * 1.6;
          o.r = 0.12;
        },
        { taille: 256, relief: 1.4 },
      ),
    [],
  );
  return (
    <group position={[0, 0.62, 0]} rotation={[-0.15, 0, 0]}>
      <mesh rotation={[Math.PI / 2, 0, 0]} castShadow material={plastiqueNoir()}>
        <cylinderGeometry args={[0.48, 0.48, 0.12, 48]} />
      </mesh>
      <mesh position={[0, 0, 0.063]}>
        <circleGeometry args={[0.43, 48]} />
        <meshPhysicalMaterial {...tex} clearcoat={1} clearcoatRoughness={0.05} />
      </mesh>
      <mesh position={[0, -0.53, -0.05]} material={inox()} castShadow>
        <boxGeometry args={[0.5, 0.06, 0.4]} />
      </mesh>
    </group>
  );
}
/** Un des dix objets, posé en y = 0. */
export function ObjetLumiere({ id, allume = false, enScene = false }) {
  if (id === 'bougie') return <Bougie allume={allume} />;
  if (id === 'torche')
    return (
      <group position={[0.55, 0.55, 0]} rotation={[0, 0.35, 0.12]}>
        <Torche allume={allume} />
        <mesh position={[-0.72, -0.34, 0]} castShadow>
          <boxGeometry args={[0.34, 0.42, 0.4]} />
          <meshStandardMaterial color="#6d7682" roughness={0.6} />
        </mesh>
      </group>
    );
  if (id === 'telephone') return <Telephone allume={allume} />;
  if (id === 'braise') return <Braises vif={enScene} />;
  if (id === 'luciole') return <Luciole vif={enScene} />;
  if (id === 'cahier') return <Cahier />;
  if (id === 'lune') return <GlobeLune />;
  if (id === 'miroir') return <Miroir />;
  if (id === 'ballon') return <Ballon />;
  if (id === 'catadioptre') return <Catadioptre />;
  return null;
}
