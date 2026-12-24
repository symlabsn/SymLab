'use client';
// Matériel des acides et des bases : plaque à godets, compte-gouttes, papier pH, pH-mètre, burette, loupe d'ions,
// erlenmeyer et tube à dégagement. 1 unité = 10 cm.
import { useMemo } from 'react';
import * as THREE from 'three';
import { PAPIER } from '@/lab-engine/models/acides/modele';
import { Tranche, rayonDe } from '../paillasse/montages';
import { inox, plastiqueNoir, useToile } from '../paillasse/verres';
import { alea } from '../svt3d/bruit';
import { revolution } from '../svt3d/geometrie';
import { useVerre } from '../svt3d/verrerie';

const POLICE = 'system-ui, sans-serif';
/** Petit bécher de solution, avec son étiquette devant. */
export function PetitBecher({ nom, couleur, opacite, choisi, bouts, ...props }) {
  const verre = useVerre({ opacite: 0.12, bord: 0.7 });
  const geo = useMemo(() => revolution([[0, 0.01], [0.17, 0.006], [0.2, 0.03], [0.2, 0.42], [0.216, 0.44]], 40), []);
  const eti = useToile(
    (g, l, h) => {
      g.fillStyle = choisi ? '#ffcf3a' : '#ffffff';
      g.fillRect(0, 0, l, h);
      g.fillStyle = '#10233f';
      g.textAlign = 'center';
      g.textBaseline = 'middle';
      const mots = nom.split(' ');
      const lignes = [mots.slice(0, -1).join(' '), mots.at(-1)].filter(Boolean);
      lignes.forEach((t, i) => {
        g.font = `${i ? 800 : 600} ${h * (i || lignes.length === 1 ? 0.42 : 0.32)}px ${POLICE}`;
        g.fillText(t, l / 2, lignes.length === 1 ? h * 0.52 : h * (0.27 + i * 0.42), l * 0.92);
      });
    },
    `${nom}|${choisi}`,
    288,
    128,
  );
  return (
    <group {...props}>
      <mesh geometry={geo} material={verre} renderOrder={6} castShadow />
      <mesh position={[0, 0.16, 0]} renderOrder={3}>
        <cylinderGeometry args={[0.188, 0.178, 0.29, 36]} />
        <meshPhysicalMaterial color={couleur} transparent opacity={opacite} roughness={0.08} clearcoat={0.8} depthWrite={false} />
      </mesh>
      <mesh position={[0, 0.1, 0.27]} rotation={[-0.35, 0, 0]} castShadow>
        <boxGeometry args={[0.5, 0.22, 0.012]} />
        <meshStandardMaterial color="#ffffff" roughness={0.8} />
      </mesh>
      <mesh position={[0, 0.1024, 0.2772]} rotation={[-0.35, 0, 0]}>
        <planeGeometry args={[0.49, 0.215]} />
        <meshBasicMaterial map={eti} toneMapped={false} />
      </mesh>
      {/* Bandelette de papier pH posée sur le bord, bout mouillé coloré. */}
      {bouts && (
        <group position={[0.11, 0.42, 0.06]} rotation={[0.25, 0.4, -0.5]}>
          <mesh castShadow>
            <boxGeometry args={[0.075, 0.44, 0.006]} />
            <meshStandardMaterial color="#e8c65a" roughness={0.9} side={THREE.DoubleSide} />
          </mesh>
          <mesh position={[0, 0.16, 0.004]}>
            <boxGeometry args={[0.078, 0.13, 0.008]} />
            <meshStandardMaterial color={bouts} roughness={0.8} />
          </mesh>
        </group>
      )}
    </group>
  );
}
/** Plaque de porcelaine à neuf godets ; `gouttes` : couleur de chaque goutte ou null. */
export const PAS = 0.33;
export function PlaqueGodets({ gouttes, choisi, marques, onChoisir }) {
  return (
    <group>
      <mesh position={[0, 0.05, 0]} castShadow receiveShadow>
        <boxGeometry args={[1.1, 0.1, 1.1]} />
        <meshPhysicalMaterial color="#f7f8f8" roughness={0.18} clearcoat={0.9} />
      </mesh>
      {gouttes.map((c, i) => (
        <group key={i} position={[((i % 3) - 1) * PAS, 0.1, (Math.floor(i / 3) - 1) * PAS]} onClick={(e) => { e.stopPropagation(); onChoisir(i); }}>
          <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.002, 0]} receiveShadow>
            <circleGeometry args={[0.125, 36]} />
            <meshStandardMaterial color="#e3e7ea" roughness={0.4} />
          </mesh>
          <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, 0.004, 0]}>
            <torusGeometry args={[0.13, i === choisi ? 0.014 : 0.008, 10, 40]} />
            <meshStandardMaterial color={i === choisi ? '#ffb000' : '#cfd6db'} roughness={0.4} />
          </mesh>
          {c && (
            <mesh scale={[1, 0.34, 1]} castShadow>
              <sphereGeometry args={[0.112, 30, 16, 0, Math.PI * 2, 0, Math.PI / 2]} />
              <meshPhysicalMaterial color={c} roughness={0.05} clearcoat={1} transparent opacity={0.92} />
            </mesh>
          )}
          {marques[i] && (
            <mesh position={[0.13, 0.03, 0.13]} castShadow>
              <sphereGeometry args={[0.028, 14, 10]} />
              <meshStandardMaterial color={marques[i]} roughness={0.4} />
            </mesh>
          )}
        </group>
      ))}
    </group>
  );
}
/** Compte-gouttes : la pointe est à l'origine. */
export function CompteGouttes(props) {
  return (
    <group {...props}>
      <mesh position={[0, 0.2, 0]} castShadow>
        <cylinderGeometry args={[0.032, 0.012, 0.4, 16]} />
        <meshPhysicalMaterial color="#e8c04a" roughness={0.08} transparent opacity={0.75} clearcoat={1} />
      </mesh>
      <mesh position={[0, 0.43, 0]} material={plastiqueNoir()} castShadow>
        <cylinderGeometry args={[0.075, 0.075, 0.08, 20]} />
      </mesh>
      <mesh position={[0, 0.56, 0]} castShadow>
        <capsuleGeometry args={[0.05, 0.12, 8, 18]} />
        <meshStandardMaterial color="#2a2a2c" roughness={0.65} />
      </mesh>
    </group>
  );
}
/** Échelle de couleurs du papier pH : `lu` entoure la valeur trouvée. */
export function EchellePapier({ lu, ...props }) {
  const tex = useToile(
    (g, l, h) => {
      g.fillStyle = '#ffffff';
      g.fillRect(0, 0, l, h);
      g.fillStyle = '#10233f';
      g.font = `800 ${h * 0.17}px ${POLICE}`;
      g.textBaseline = 'middle';
      g.textAlign = 'left';
      g.fillText('Papier pH', l * 0.02, h * 0.12);
      g.textAlign = 'right';
      g.font = `600 ${h * 0.13}px ${POLICE}`;
      g.fillText('acide  ←  7  →  basique', l * 0.98, h * 0.12);
      const w = l / 14;
      PAPIER.forEach((c, i) => {
        g.fillStyle = c;
        g.fillRect(i * w + 3, h * 0.26, w - 6, h * 0.42);
        if (lu === i + 1) {
          g.strokeStyle = '#10233f';
          g.lineWidth = 9;
          g.strokeRect(i * w + 4, h * 0.25, w - 8, h * 0.72);
        }
        g.fillStyle = '#10233f';
        g.textAlign = 'center';
        g.font = `800 ${h * 0.2}px ${POLICE}`;
        g.fillText(i + 1, (i + 0.5) * w, h * 0.84);
      });
    },
    `papier${lu ?? ''}`,
    1024,
    300,
  );
  return (
    <group {...props}>
      <mesh castShadow receiveShadow>
        <boxGeometry args={[1.5, 0.44, 0.02]} />
        <meshStandardMaterial color="#ffffff" roughness={0.8} />
      </mesh>
      <mesh position={[0, 0, 0.0115]}>
        <planeGeometry args={[1.48, 0.43]} />
        <meshBasicMaterial map={tex} toneMapped={false} />
      </mesh>
    </group>
  );
}
/** Électrode du pH-mètre : l'extrémité sensible est à l'origine. */
export function Electrode(props) {
  return (
    <group {...props}>
      <mesh position={[0, 0.035, 0]}>
        <sphereGeometry args={[0.04, 20, 14]} />
        <meshPhysicalMaterial color="#dff0f8" roughness={0.05} transparent opacity={0.8} clearcoat={1} />
      </mesh>
      <mesh position={[0, 0.36, 0]} castShadow>
        <cylinderGeometry args={[0.042, 0.042, 0.62, 20]} />
        <meshPhysicalMaterial color="#cfe3ee" roughness={0.12} transparent opacity={0.8} clearcoat={0.8} />
      </mesh>
      <mesh position={[0, 0.78, 0]} castShadow>
        <cylinderGeometry args={[0.062, 0.055, 0.26, 20]} />
        <meshPhysicalMaterial color="#1f4fb0" roughness={0.4} clearcoat={0.4} />
      </mesh>
      <mesh position={[0, 0.95, 0]} material={plastiqueNoir()}>
        <cylinderGeometry args={[0.02, 0.04, 0.12, 14]} />
      </mesh>
    </group>
  );
}
export function BoitierPH({ texte, l = 0.9, ...props }) {
  const tex = useToile(
    (g, w, h) => {
      g.fillStyle = '#c6d8b0';
      g.fillRect(0, 0, w, h);
      g.fillStyle = '#16210f';
      g.textBaseline = 'middle';
      g.textAlign = 'left';
      g.font = `800 ${h * 0.4}px ${POLICE}`;
      g.fillText('pH', w * 0.06, h * 0.52);
      g.textAlign = 'right';
      g.font = `700 ${h * 0.78}px "DejaVu Sans Mono", Menlo, Consolas, monospace`;
      g.fillText(texte, w * 0.94, h * 0.55);
    },
    texte,
    420,
    160,
  );
  return (
    <group {...props}>
      <mesh rotation={[-0.42, 0, 0]} position={[0, 0.24, 0]} castShadow receiveShadow>
        <boxGeometry args={[l, 0.62, 0.14]} />
        <meshPhysicalMaterial color="#26425f" roughness={0.4} clearcoat={0.4} />
      </mesh>
      <group rotation={[-0.42, 0, 0]} position={[0, 0.24, 0]}>
        <mesh position={[0, 0.1, 0.073]}>
          <planeGeometry args={[l * 0.84, l * 0.32]} />
          <meshBasicMaterial map={tex} toneMapped={false} />
        </mesh>
        {[['#e5e9ee', -0.26], ['#e5e9ee', 0], ['#d8452b', 0.26]].map(([c, x]) => (
          <mesh key={x} position={[x * l, -0.2, 0.08]}>
            <boxGeometry args={[l * 0.18, 0.09, 0.03]} />
            <meshStandardMaterial color={c} roughness={0.5} />
          </mesh>
        ))}
      </group>
    </group>
  );
}

// ——— Burette ———————————————————————————————————————————————————————————————————————————————
/** Tube de 25 mL : longueur de la partie graduée et rayon intérieur donnent 25 cm³. */
const LB = 1.5;
const RB = Math.sqrt(0.025 / (Math.PI * LB));
/** Pointe en y = 0 ; `v` : volume déjà versé. */
export function Burette({ v, couleur = '#dcecf2', opacite = 0.5, ouvert, onRobinet, ...props }) {
  const verre = useVerre({ opacite: 0.14, bord: 0.75 });
  const y0 = 0.42;
  const geo = useMemo(() => revolution([[0.012, 0], [0.02, 0.08], [0.028, 0.24], [0.03, 0.34], [RB + 0.01, y0], [RB + 0.01, y0 + LB + 0.2], [RB + 0.035, y0 + LB + 0.24]], 32), []);
  const echelle = useToile(
    (g, l, h) => {
      g.strokeStyle = '#0b2f7a';
      g.fillStyle = '#0b2f7a';
      g.textBaseline = 'middle';
      g.textAlign = 'right';
      for (let i = 0; i <= 25; i++) {
        const y = 14 + (i / 25) * (h - 28);
        g.lineWidth = i % 5 ? 4 : 7;
        g.beginPath();
        g.moveTo(l * (i % 5 ? 0.7 : 0.56), y);
        g.lineTo(l, y);
        g.stroke();
        if (i % 5 === 0) {
          g.font = `800 48px ${POLICE}`;
          g.fillText(i, l * 0.5, y);
        }
      }
    },
    'burette25',
    160,
    1536,
  );
  const H = LB * (1 - v / 25);
  return (
    <group {...props}>
      <mesh geometry={geo} material={verre} renderOrder={6} castShadow />
      <Tranche rayon={() => RB} y0={y0} y1={y0 + Math.max(0.002, H)} couleur={couleur} opacite={opacite} vitesse={4} />
      <mesh position={[-0.06, y0 + LB / 2, RB + 0.02]} renderOrder={8}>
        <planeGeometry args={[0.2, LB * 1.018]} />
        <meshBasicMaterial map={echelle} transparent depthWrite={false} toneMapped={false} />
      </mesh>
      <group position={[0, 0.3, 0]} rotation={[0, 0, ouvert ? 0 : Math.PI / 2]} onClick={onRobinet}>
        <mesh rotation={[Math.PI / 2, 0, 0]} castShadow>
          <cylinderGeometry args={[0.055, 0.055, 0.16, 20]} />
          <meshStandardMaterial color="#f3f5f7" roughness={0.4} />
        </mesh>
        <mesh position={[0, 0, 0.11]} castShadow>
          <boxGeometry args={[0.05, 0.3, 0.05]} />
          <meshPhysicalMaterial color="#d8452b" roughness={0.4} clearcoat={0.4} />
        </mesh>
      </group>
    </group>
  );
}

// ——— Loupe d'ions —————————————————————————————————————————————————————————————————————————————
export const TEINTE_ION = { H: '#d2281e', OH: '#1b55c8', Na: '#8a5cc2', Cl: '#2f9e5a' };
export const NOM_ION = { H: 'H⁺', OH: 'OH⁻', Na: 'Na⁺', Cl: 'Cl⁻' };
/** Dessine les ions présents : `ions` = { H, OH, Na, Cl } en nombre de pastilles. */
export function dessinerIons(g, l, h, ions, fond) {
  const c = l / 2;
  g.clearRect(0, 0, l, h);
  g.save();
  g.beginPath();
  g.arc(c, c, c, 0, 7);
  g.clip();
  g.fillStyle = fond;
  g.fillRect(0, 0, l, h);
  const tous = Object.entries(ions).flatMap(([k, n]) => Array.from({ length: n }, () => k));
  // Places régulières en spirale, mélangées toujours de la même façon.
  const r = alea(11);
  const places = tous.map((_, i) => ({ i, t: r() })).sort((a, b) => a.t - b.t).map((x) => x.i);
  const R = l * 0.052;
  tous.forEach((k, j) => {
    const i = places[j];
    const d = c * 0.84 * Math.sqrt((i + 0.5) / Math.max(12, tous.length));
    const a = i * 2.39996;
    const [x, y] = [c + d * Math.cos(a), c + d * Math.sin(a)];
    g.fillStyle = TEINTE_ION[k];
    g.beginPath();
    g.arc(x, y, R, 0, 7);
    g.fill();
    g.fillStyle = '#ffffff';
    g.font = `800 ${l * 0.044}px ${POLICE}`;
    g.textAlign = 'center';
    g.textBaseline = 'middle';
    g.fillText(NOM_ION[k], x, y + 1);
  });
  g.restore();
}
export function LoupeIons({ ions, fond, ...props }) {
  const tex = useToile((g, l, h) => dessinerIons(g, l, h, ions, fond), `${JSON.stringify(ions)}|${fond}`, 640, 640);
  return (
    <group {...props}>
      <mesh>
        <circleGeometry args={[0.6, 56]} />
        <meshBasicMaterial map={tex} toneMapped={false} />
      </mesh>
      <mesh position={[0, 0, 0.004]}>
        <circleGeometry args={[0.6, 56]} />
        <meshPhysicalMaterial color="#ffffff" transparent opacity={0.07} roughness={0.05} clearcoat={1} depthWrite={false} />
      </mesh>
      <mesh material={plastiqueNoir()} castShadow>
        <torusGeometry args={[0.625, 0.042, 14, 64]} />
      </mesh>
      <mesh position={[0, -0.92, -0.02]} material={inox()} castShadow>
        <cylinderGeometry args={[0.026, 0.026, 0.56, 14]} />
      </mesh>
      <mesh position={[0, -1.2, -0.02]} material={plastiqueNoir()} castShadow receiveShadow>
        <cylinderGeometry args={[0.32, 0.36, 0.06, 36]} />
      </mesh>
    </group>
  );
}

// ——— Erlenmeyer et eau de chaux —————————————————————————————————————————————————————————————————
const ERLEN = [[0, 0], [0.4, 0.006], [0.43, 0.05], [0.42, 0.14], [0.17, 0.8], [0.15, 0.88], [0.15, 1.12]];
const rErlen = rayonDe(ERLEN);
/** Erlenmeyer de 250 mL ; `y` : hauteur du liquide. */
export function Erlenmeyer({ y = 0.4, couleur, opacite, bouche, children, ...props }) {
  const verre = useVerre({ opacite: 0.12, bord: 0.7 });
  const geo = useMemo(() => revolution([...ERLEN.map(([r, h]) => [r + 0.012, h]), [0.18, 1.14]], 56), []);
  return (
    <group {...props}>
      <mesh geometry={geo} material={verre} renderOrder={6} castShadow />
      <Tranche rayon={(h) => rErlen(h) - 0.004} y0={0.008} y1={y} couleur={couleur} opacite={opacite} vitesse={3} />
      {bouche && (
        <mesh position={[0, 1.14, 0]} castShadow>
          <cylinderGeometry args={[0.175, 0.14, 0.18, 26]} />
          <meshStandardMaterial color="#c9723a" roughness={0.8} />
        </mesh>
      )}
      {children}
    </group>
  );
}
/** Tube à essai d'eau de chaux dans son support ; `trouble` de 0 à 1. */
export function TubeChaux({ trouble, ...props }) {
  const verre = useVerre({ opacite: 0.12, bord: 0.7 });
  const geo = useMemo(() => revolution([[0, 0], [0.08, 0.014], [0.118, 0.07], [0.13, 0.15], [0.13, 1.05], [0.146, 1.07]], 36), []);
  const couleur = useMemo(() => `#${new THREE.Color('#dcebf0').lerp(new THREE.Color('#ffffff'), trouble).getHexString()}`, [trouble]);
  return (
    <group {...props}>
      <mesh geometry={geo} material={verre} renderOrder={6} castShadow />
      <mesh position={[0, 0.38, 0]} renderOrder={3}>
        <cylinderGeometry args={[0.118, 0.1, 0.68, 30]} />
        <meshPhysicalMaterial color={couleur} transparent opacity={0.32 + 0.64 * trouble} roughness={0.1 + 0.5 * trouble} depthWrite={trouble > 0.6} />
      </mesh>
      {[0.03, 0.62].map((h) => (
        <mesh key={h} position={[0, h === 0.03 ? -0.03 : h, h === 0.03 ? 0 : -0.16]} castShadow receiveShadow>
          <boxGeometry args={[0.6, 0.06, h === 0.03 ? 0.5 : 0.1]} />
          <meshStandardMaterial color="#c89a5f" roughness={0.8} />
        </mesh>
      ))}
      <mesh position={[0, 0.3, -0.2]} castShadow>
        <boxGeometry args={[0.6, 0.7, 0.03]} />
        <meshStandardMaterial color="#b98a50" roughness={0.8} />
      </mesh>
    </group>
  );
}
/** Tube souple entre deux points, en passant par des points intermédiaires. */
export function Tuyau({ points, r = 0.026 }) {
  const cle = points.join('|');
  const geo = useMemo(() => new THREE.TubeGeometry(new THREE.CatmullRomCurve3(points.map((p) => new THREE.Vector3(...p)), false, 'centripetal'), 70, r, 12), [cle, r]); // eslint-disable-line react-hooks/exhaustive-deps
  return (
    <mesh geometry={geo} castShadow>
      <meshPhysicalMaterial color="#e6edf1" roughness={0.3} transparent opacity={0.7} />
    </mesh>
  );
}
