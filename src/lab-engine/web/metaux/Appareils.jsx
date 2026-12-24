'use client';
// Appareils de l'atelier « métaux usuels » : présentoir, aimant, chalumeau, bouteille de dioxygène, éprouvette
// retournée, loupe animée sur la surface du métal. 1 unité = 10 cm.
import { useFrame, useThree } from '@react-three/fiber';
import { useEffect, useMemo, useRef } from 'react';
import * as THREE from 'three';
import { METAUX } from '@/lab-engine/models/metaux/modele';
import { matBois } from '../commun/marche';
import { Tranche } from '../paillasse/montages';
import { Flamme, inox, plastiqueNoir, useToile } from '../paillasse/verres';
import { useAmbiance } from '../svt3d/Ambiance';
import { rythme } from '../svt3d/commandes';
import { revolution } from '../svt3d/geometrie';
import { useVerre } from '../svt3d/verrerie';
import { TEINTE_ION } from './noms';

const POLICE = 'system-ui, sans-serif';
/** Présentoir incliné : deux longerons, trois traverses, isolateurs de porcelaine. `xs` : place des lames. */
export const PENTE = 0.42;
export function Presentoir({ xs, l }) {
  return (
    <group>
      {[-1, 1].map((c) => (
        <group key={c} position={[c * (l / 2), 0, 0]}>
          <mesh position={[0, 1.25, 0]} material={matBois('fonce')} castShadow receiveShadow><boxGeometry args={[0.14, 2.7, 0.14]} /></mesh>
          <mesh position={[0, 0.98, -0.62]} rotation={[0.86, 0, 0]} material={matBois('fonce')} castShadow><boxGeometry args={[0.1, 2.5, 0.1]} /></mesh>
        </group>
      ))}
      {[0.12, 2.38].map((y) => <mesh key={y} position={[0, y, 0.02]} material={matBois('fonce')} castShadow receiveShadow><boxGeometry args={[l + 0.14, 0.16, 0.1]} /></mesh>)}
      {xs.flatMap((x) => [0.17, 2.34].flatMap((y) => [-0.3, 0.3].map((d) => (
        <mesh key={`${x}${y}${d}`} position={[x + d, y, 0.12]} rotation={[Math.PI / 2, 0, 0]} castShadow>
          <cylinderGeometry args={[0.055, 0.07, 0.12, 16]} />
          <meshPhysicalMaterial color="#f6f4ec" roughness={0.2} clearcoat={0.8} />
        </mesh>
      ))))}
    </group>
  );
}
/** Aimant droit : le pôle rouge regarde vers +z local. */
export function AimantDroit() {
  return (
    <group>
      {[[0.3, '#d23b2e', 'N'], [-0.3, '#1553c1', 'S']].map(([z, c]) => (
        <mesh key={c} position={[0, 0, z]} castShadow>
          <boxGeometry args={[0.24, 0.2, 0.6]} />
          <meshPhysicalMaterial color={c} roughness={0.35} clearcoat={0.6} />
        </mesh>
      ))}
    </group>
  );
}
/** Bloc abrasif : dessus de liège, dessous de papier de verre. */
export function Abrasif(props) {
  return (
    <group {...props}>
      <mesh position={[0, 0.09, 0]} castShadow receiveShadow><boxGeometry args={[0.7, 0.18, 0.4]} /><meshStandardMaterial color="#b98d5b" roughness={0.95} /></mesh>
      <mesh position={[0, -0.01, 0]} castShadow><boxGeometry args={[0.72, 0.03, 0.42]} /><meshStandardMaterial color="#5b3a2a" roughness={1} /></mesh>
    </group>
  );
}
/** Chalumeau à main : la flamme sort vers -x, son extrémité est à l'origine. */
export function Chalumeau({ allume }) {
  return (
    <group>
      <group position={[0.55, 0.12, 0]} rotation={[0, 0, -0.22]}>
        <mesh material={inox()} rotation={[0, 0, Math.PI / 2]} castShadow><cylinderGeometry args={[0.035, 0.035, 0.55, 20]} /></mesh>
        <mesh material={inox()} position={[-0.32, 0, 0]} rotation={[0, 0, Math.PI / 2]} castShadow><cylinderGeometry args={[0.06, 0.075, 0.16, 24]} /></mesh>
        <mesh position={[0.36, -0.12, 0]} material={plastiqueNoir()} castShadow><boxGeometry args={[0.2, 0.34, 0.16]} /></mesh>
        <mesh position={[0.4, -0.72, 0]} castShadow>
          <cylinderGeometry args={[0.24, 0.24, 0.9, 32]} />
          <meshPhysicalMaterial color="#1f5fae" roughness={0.35} clearcoat={0.6} />
        </mesh>
        <mesh position={[0.4, -0.26, 0]} material={inox()} castShadow><cylinderGeometry args={[0.1, 0.24, 0.12, 32]} /></mesh>
        <mesh position={[0.4, -0.72, 0]}><cylinderGeometry args={[0.243, 0.243, 0.18, 32, 1, true]} /><meshStandardMaterial color="#ffcf3a" roughness={0.6} /></mesh>
        {allume && <group position={[-0.4, 0, 0]} rotation={[0, 0, Math.PI / 2]}><Flamme bleu h={0.42} lumiere={0.6} /></group>}
      </group>
    </group>
  );
}
/** Petite bouteille de dioxygène : ogive blanche, manomètre et tuyau souple. */
export function BouteilleO2({ ouverte }) {
  const eti = useToile(
    (g, l, h) => {
      g.fillStyle = '#ffffff';
      g.fillRect(0, 0, l, h);
      g.fillStyle = '#10233f';
      g.textAlign = 'center';
      g.textBaseline = 'middle';
      g.font = `900 ${h * 0.5}px ${POLICE}`;
      g.fillText('O₂', l / 2, h * 0.36);
      g.font = `700 ${h * 0.19}px ${POLICE}`;
      g.fillText('dioxygène', l / 2, h * 0.8);
    },
    'o2',
    320,
    200,
  );
  const corps = useMemo(() => revolution([[0, 0], [0.36, 0], [0.38, 0.03], [0.38, 1.5]], 44), []);
  const ogive = useMemo(() => revolution([[0.38, 1.5], [0.37, 1.62], [0.3, 1.78], [0.16, 1.9], [0.11, 1.98]], 44), []);
  return (
    <group>
      <mesh geometry={corps} castShadow receiveShadow><meshPhysicalMaterial color="#2c6fb7" roughness={0.35} clearcoat={0.6} /></mesh>
      <mesh geometry={ogive} castShadow><meshPhysicalMaterial color="#f4f6f8" roughness={0.35} clearcoat={0.6} /></mesh>
      <mesh position={[0, 2.05, 0]} material={inox()} castShadow><cylinderGeometry args={[0.07, 0.09, 0.2, 20]} /></mesh>
      <mesh position={[0, 2.18, 0]} rotation={[0, ouverte ? 0.9 : 0, 0]} castShadow><cylinderGeometry args={[0.16, 0.16, 0.07, 6]} /><meshStandardMaterial color="#d8452b" roughness={0.5} /></mesh>
      <group position={[0.1, 2.04, 0.14]}>
        <mesh rotation={[Math.PI / 2, 0, 0]} material={inox()} castShadow><cylinderGeometry args={[0.13, 0.13, 0.06, 28]} /></mesh>
        <mesh position={[0, 0, 0.032]}><circleGeometry args={[0.11, 28]} /><meshBasicMaterial color="#fdfdfb" /></mesh>
        <mesh position={[0, 0, 0.036]} rotation={[0, 0, ouverte ? -0.9 : 0.9]}><planeGeometry args={[0.014, 0.17]} /><meshBasicMaterial color="#c9253a" /></mesh>
      </group>
      <mesh position={[0, 0.95, 0]} rotation={[0, -0.5, 0]}>
        <cylinderGeometry args={[0.384, 0.384, 0.72, 40, 1, true, 0, 1.24]} />
        <meshBasicMaterial map={eti} toneMapped={false} side={THREE.FrontSide} />
      </mesh>
    </group>
  );
}
/** Coupelle de porcelaine. */
export function Coupelle() {
  const geo = useMemo(() => revolution([[0, 0.04], [0.42, 0.04], [0.56, 0.16], [0.6, 0.165], [0.58, 0.12], [0.45, 0.005], [0, 0]], 64), []);
  return <mesh geometry={geo} castShadow receiveShadow><meshPhysicalMaterial color="#f7f7f4" roughness={0.25} clearcoat={0.9} side={THREE.DoubleSide} /></mesh>;
}

// ——— Éprouvette retournée ———————————————————————————————————————————————————————————————————————
/** Éprouvette de 250 mL, bouche en bas (y = 0) ; `v` mL de gaz en haut. */
export const HE = 2;
const RE = 0.2;
export function EprouvetteRetournee({ v, ...props }) {
  const verre = useVerre({ opacite: 0.12, bord: 0.75 });
  const geo = useMemo(() => revolution([[RE + 0.03, 0], [RE + 0.008, 0.03], [RE + 0.008, HE + 0.1], [RE - 0.02, HE + 0.16], [0, HE + 0.18]], 44), []);
  const echelle = useToile(
    (g, l, h) => {
      g.strokeStyle = '#0b2f7a';
      g.fillStyle = '#0b2f7a';
      g.textBaseline = 'middle';
      g.textAlign = 'right';
      for (let i = 0; i <= 25; i++) {
        const y = 12 + (i / 25) * (h - 24);
        const gros = i % 5 === 0;
        g.lineWidth = gros ? 8 : 4;
        g.beginPath();
        g.moveTo(l * (gros ? 0.6 : 0.76), y);
        g.lineTo(l, y);
        g.stroke();
        if (gros) {
          g.font = `800 52px ${POLICE}`;
          g.fillText(i * 10, l * 0.56, y + (i === 0 ? 16 : i === 25 ? -14 : 0));
        }
      }
    },
    'eprouvette250',
    256,
    1536,
  );
  return (
    <group {...props}>
      <mesh geometry={geo} material={verre} renderOrder={6} castShadow />
      <Tranche rayon={() => RE - 0.004} y0={0.02} y1={HE + 0.1 - (Math.min(250, v) / 250) * HE} couleur="#a9d6ea" opacite={0.62} vitesse={2.2} />
      <mesh position={[0, 0.1 + HE / 2, 0]} renderOrder={8}>
        <cylinderGeometry args={[RE + 0.014, RE + 0.014, HE * 1.016, 40, 1, true, -0.8, 1.15]} />
        <meshBasicMaterial map={echelle} transparent depthWrite={false} toneMapped={false} />
      </mesh>
    </group>
  );
}
/** Cuve à eau de verre, `y` : niveau de l'eau. */
export function CuveEau({ l = 1.3, p = 0.86, h = 0.72, y = 0.52 }) {
  const verre = useVerre({ opacite: 0.13, bord: 0.7 });
  return (
    <group>
      {[[0, h / 2, p / 2, l, h, 0.02], [0, h / 2, -p / 2, l, h, 0.02], [l / 2, h / 2, 0, 0.02, h, p], [-l / 2, h / 2, 0, 0.02, h, p], [0, 0.012, 0, l, 0.024, p]].map(([a, b, c, d, e, f], i) => (
        <mesh key={i} position={[a, b, c]} material={verre} renderOrder={7}><boxGeometry args={[d, e, f]} /></mesh>
      ))}
      <mesh position={[0, 0.03 + (y - 0.03) / 2, 0]} renderOrder={4}>
        <boxGeometry args={[l - 0.03, y - 0.03, p - 0.03]} />
        <meshPhysicalMaterial color="#a9d6ea" transparent opacity={0.4} roughness={0.04} clearcoat={1} depthWrite={false} />
      </mesh>
    </group>
  );
}

// ——— Loupe sur la surface du métal ——————————————————————————————————————————————————————————————————
const rond = (g, x, y, r, c, t, encre = '#ffffff') => {
  g.fillStyle = c;
  g.beginPath();
  g.arc(x, y, r, 0, 7);
  g.fill();
  if (!t) return;
  g.fillStyle = encre;
  g.font = `800 ${r * (t.length > 3 ? 0.78 : t.length > 2 ? 0.88 : 1.02)}px ${POLICE}`;
  g.textAlign = 'center';
  g.textBaseline = 'middle';
  g.fillText(t, x, y + r * 0.06);
};
const s01 = (a, b, x) => THREE.MathUtils.smoothstep(x, a, b);
/** Dessine la réaction à l'instant `t` (0 à 1) : `vif` faux, les ions H⁺ rebondissent sans réagir. */
export function dessinerSurface(g, L, metal, t, vif) {
  const f = METAUX[metal];
  const c = L / 2;
  g.save();
  g.beginPath();
  g.arc(c, c, c, 0, 7);
  g.clip();
  g.fillStyle = '#e4f1f8';
  g.fillRect(0, 0, L, L);
  const [r, y0] = [L * 0.062, L * 0.66];
  const teinte = new THREE.Color(f.couleur).multiplyScalar(0.82).getStyle();
  const al = metal === 'aluminium';
  // Atomes qui partent en ion : deux pour l'aluminium, un pour le zinc et le fer.
  const partants = vif ? (al ? [3, 5] : [4]) : [];
  for (let j = 0; j < 4; j++)
    for (let i = 0; i < 9; i++) {
      if (j === 0 && partants.includes(i) && t > 0.42) continue;
      rond(g, c + (i - 4 + (j % 2) * 0.5) * r * 2.02, y0 + j * r * 1.76, r, teinte, f.symbole, metal === 'aluminium' || metal === 'zinc' ? '#10233f' : '#ffffff');
    }
  const nH = vif ? (al ? 6 : 2) : 4;
  const rh = L * 0.046;
  for (let i = 0; i < nH; i++) {
    const x = c + (i - (nH - 1) / 2) * L * (vif ? (al ? 0.13 : 0.15) : 0.2);
    const haut = L * (0.14 + 0.1 * ((i * 37) % 3) * 0.5);
    const bas = y0 - r - rh;
    if (!vif) {
      const w = (t * 2 + i * 0.29) % 1;
      rond(g, x + Math.sin((t + i) * 6.28) * L * 0.02, haut + (bas - haut) * (1 - (2 * w - 1) ** 2), rh, '#d2281e', 'H⁺');
      continue;
    }
    if (t < 0.45) rond(g, x, haut + (bas - haut) * s01(0, 0.36, t), rh, '#d2281e', 'H⁺');
    else {
      // Deux par deux, les atomes d'hydrogène forment une molécule qui monte.
      const p = Math.floor(i / 2);
      const m = c + (p * 2 + 0.5 - (nH - 1) / 2) * L * (al ? 0.13 : 0.15);
      const k = s01(0.45, 0.62, t);
      const y = bas - s01(0.58, 1, t) * L * 0.62;
      rond(g, x + (m + (i % 2 ? 1 : -1) * rh * 0.82 - x) * k, y, rh, '#f2a19b', 'H', '#7a1510');
    }
  }
  // Électrons donnés par le métal.
  if (vif && t > 0.3 && t < 0.5) for (let i = 0; i < nH; i++) rond(g, c + (i - (nH - 1) / 2) * L * (al ? 0.13 : 0.15), y0 - r * 0.2 - s01(0.3, 0.45, t) * r * 1.4, L * 0.021, '#ffc400', 'e⁻', '#10233f');
  partants.forEach((i, j) => {
    if (t <= 0.42) return;
    const k = s01(0.42, 1, t);
    const cote = partants.length > 1 ? (j ? 1 : -1) : 1;
    rond(g, c + (i - 4) * r * 2.02 + cote * k * L * 0.24, y0 - Math.sin(k * 2.2) * L * 0.27, r * 1.05, TEINTE_ION[metal], f.ion);
  });
  g.restore();
}
export function LoupeSurface({ metal, vif, ...props }) {
  const { anime } = useAmbiance();
  const { invalidate } = useThree();
  const [c, tex] = useMemo(() => {
    const c = document.createElement('canvas');
    c.width = c.height = 512;
    const t = new THREE.CanvasTexture(c);
    t.colorSpace = THREE.SRGBColorSpace;
    return [c, t];
  }, []);
  useEffect(() => () => tex.dispose(), [tex]);
  const h = useRef({ t: 0.2, d: 1 });
  const peindre = (t) => {
    const g = c.getContext('2d');
    g.clearRect(0, 0, 512, 512);
    dessinerSurface(g, 512, metal, t, vif);
    tex.needsUpdate = true;
  };
  useEffect(() => {
    h.current.t = vif ? 0.2 : 0;
    peindre(anime ? h.current.t : 0.7);
    invalidate();
  }, [metal, vif, anime]); // eslint-disable-line react-hooks/exhaustive-deps
  useFrame((_, dt) => {
    if (!anime) return;
    const x = h.current;
    x.t = (x.t + (Math.min(dt, 0.1) * rythme()) / 5) % 1;
    x.d += dt;
    if (x.d < 1 / 20) return;
    x.d = 0;
    peindre(x.t);
  });
  return (
    <group {...props}>
      <mesh><circleGeometry args={[0.6, 56]} /><meshBasicMaterial map={tex} toneMapped={false} /></mesh>
      <mesh material={plastiqueNoir()} castShadow><torusGeometry args={[0.625, 0.042, 14, 64]} /></mesh>
      <mesh position={[0, -0.86, -0.02]} material={inox()} castShadow><cylinderGeometry args={[0.026, 0.026, 0.44, 14]} /></mesh>
      <mesh position={[0, -1.08, -0.02]} material={plastiqueNoir()} castShadow receiveShadow><cylinderGeometry args={[0.32, 0.36, 0.06, 36]} /></mesh>
    </group>
  );
}
