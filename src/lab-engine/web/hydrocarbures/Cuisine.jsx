'use client';
// Une cuisine en coupe : bouteille, tuyau, cuisinière, porte, fenêtre, deux détecteurs. 1 unité = 50 cm.
import { useFrame, useThree } from '@react-three/fiber';
import { useEffect, useMemo, useRef } from 'react';
import * as THREE from 'three';
import { fr } from '@/lab-engine/core/atelier';
import { INFLAMMABLE } from '@/lab-engine/models/hydrocarbures/modele';
import { matBois } from '../commun/marche';
import { inox, plastiqueNoir, useToile } from '../paillasse/verres';
import { useGeste, useLisse } from '../solutions/Verrerie';
import { EnvironnementCalcule, Etiquette, Interactif, Particules, Soleil, useAmbiance } from '../svt3d/Ambiance';
import { rythme } from '../svt3d/commandes';
import { alea } from '../svt3d/bruit';
import { revolution } from '../svt3d/geometrie';
import { bois, enduit, repeter } from '../svt3d/textures';
import { BouteilleGaz, SORTIE, Souple } from './Gaz';
import { prises } from './noms';

const [LX, HM, ZF, ZA] = [6.2, 5, -2.4, 2.1];
const FEN = { x: -1.85, y: 2.75, l: 1.55, h: 1.45 };
const PORTE = { x: 1.98, y: 0, l: 1.5, h: 4.1 };
const GAZ_VU = '#7c4be0';
const BOUT = [-1.62, 0, -1.55];
const EB = 0.86;
/** Points du tuyau, de la bouteille à la cuisinière ; la fente est au milieu. */
const TUYAU = [[BOUT[0] + SORTIE[0] * EB, SORTIE[1] * EB, BOUT[2] + 0.04], [-1.22, 0.86, -1.42], [-1.08, 0.72, -1.3], [-0.98, 0.95, -1.28], [-0.98, 1.35, -1.4], [-0.92, 1.72, -1.6]];
const FENTE = [-1.08, 0.72, -1.27];

const dessinerCour = (g, l, h) => {
  const f = g.createLinearGradient(0, 0, 0, h);
  f.addColorStop(0, '#6cb6ec');
  f.addColorStop(0.5, '#d2ebfa');
  f.addColorStop(0.505, '#e2bd85');
  f.addColorStop(1, '#c99a5e');
  g.fillStyle = f;
  g.fillRect(0, 0, l, h);
  g.fillStyle = '#ead3a4';
  g.fillRect(0, h * 0.4, l, h * 0.12);
  g.fillStyle = '#d6b982';
  g.fillRect(0, h * 0.395, l, h * 0.014);
  const x = alea(9);
  for (const [cx, cy, r] of [[0.16, 0.24, 0.13], [0.72, 0.2, 0.15]]) {
    g.fillStyle = '#6b4a2b';
    g.fillRect(l * cx - l * 0.008, h * (cy + 0.05), l * 0.016, h * 0.3);
    for (let i = 0; i < 420; i++) {
      g.fillStyle = ['#3f7a34', '#5a9440', '#2f6230', '#77ad52'][Math.floor(x() * 4)];
      const [a, d] = [x() * 6.28, Math.sqrt(x())];
      g.beginPath();
      g.ellipse(l * cx + Math.cos(a) * d * l * r, h * cy + Math.sin(a) * d * h * r, l * 0.014, h * 0.012, x() * 3, 0, 7);
      g.fill();
    }
  }
};
const carreaux = (n, m, base, joint) => (g, l, h) => {
  g.fillStyle = joint;
  g.fillRect(0, 0, l, h);
  const x = alea(5);
  for (let i = 0; i < n; i++)
    for (let j = 0; j < m; j++) {
      const c = new THREE.Color(base).offsetHSL((x() - 0.5) * 0.012, 0, (x() - 0.5) * 0.035);
      g.fillStyle = `#${c.getHexString()}`;
      g.fillRect((i * l) / n + 2, (j * h) / m + 2, l / n - 4, h / m - 4);
    }
};
function Murs() {
  const t = useMemo(() => repeter(enduit('#f0dcae'), 2.4, 1.6), []);
  const cour = useToile(dessinerCour, 'cour', 1024, 640);
  const sol = useToile(carreaux(12, 9, '#c9b8a0', '#8d8070'), 'sol', 1024, 768);
  const mur = useToile(carreaux(16, 7, '#e9f1ee', '#b9c4c0'), 'mur', 1024, 448);
  const pan = (x0, x1, y0, y1) => (
    <mesh key={`${x0}${y0}`} position={[(x0 + x1) / 2, (y0 + y1) / 2, ZF - 0.11]} receiveShadow castShadow>
      <boxGeometry args={[x1 - x0, y1 - y0, 0.22]} />
      <meshStandardMaterial {...t} />
    </mesh>
  );
  const [g, d] = [FEN.x - FEN.l / 2, FEN.x + FEN.l / 2];
  const [pg, pd] = [PORTE.x - PORTE.l / 2, PORTE.x + PORTE.l / 2];
  return (
    <group>
      <mesh position={[0, 2.35, ZF - 1.6]}><planeGeometry args={[12, 7.5]} /><meshBasicMaterial map={cour} toneMapped={false} /></mesh>
      {pan(-LX / 2, g, 0, HM)}
      {pan(g, d, 0, FEN.y)}
      {pan(g, d, FEN.y + FEN.h, HM)}
      {pan(d, pg, 0, HM)}
      {pan(pg, pd, PORTE.h, HM)}
      {pan(pd, LX / 2, 0, HM)}
      {[-1, 1].map((c) => <mesh key={c} position={[c * (LX / 2 + 0.1), HM / 2, (ZF + ZA) / 2 - 0.1]} receiveShadow castShadow><boxGeometry args={[0.2, HM, ZA - ZF + 0.2]} /><meshStandardMaterial {...t} /></mesh>)}
      <mesh position={[-0.05, 2.25, ZF + 0.012]} receiveShadow><planeGeometry args={[2.02, 1.1]} /><meshStandardMaterial map={mur} roughness={0.25} /></mesh>
      <mesh position={[0, HM + 0.08, (ZF + ZA) / 2]}><boxGeometry args={[LX + 0.4, 0.16, ZA - ZF + 0.2]} /><meshStandardMaterial color="#efe6d2" roughness={0.95} /></mesh>
      <mesh position={[0, -0.08, (ZF + ZA) / 2]} receiveShadow><boxGeometry args={[LX + 0.4, 0.16, ZA - ZF]} /><meshStandardMaterial map={sol} roughness={0.5} /></mesh>
    </group>
  );
}
function Ouvrant({ cote, l, h, ouvert, angle, children }) {
  const ref = useRef();
  const { anime } = useAmbiance();
  const { invalidate } = useThree();
  const k = useRef(ouvert ? 1 : 0);
  useFrame((_, dt) => {
    const but = ouvert ? 1 : 0;
    if (Math.abs(but - k.current) > 0.002) { k.current = anime ? THREE.MathUtils.damp(k.current, but, 4, Math.min(dt, 0.05)) : but; invalidate(); }
    ref.current.rotation.y = -cote * k.current * angle;
  });
  return <group position={[(-cote * l) / 2, 0, 0]}><group ref={ref}><group position={[(cote * l) / 2, h / 2, 0]}>{children}</group></group></group>;
}
function Fenetre({ ouverte }) {
  const b = useMemo(() => repeter(bois('fonce'), 0.6, 1), []);
  const demi = FEN.l / 2;
  return (
    <group position={[FEN.x, FEN.y, ZF]}>
      {[[0, FEN.h + 0.03, FEN.l + 0.16, 0.09], [0, -0.04, FEN.l + 0.26, 0.11]].map(([x, y, l, h]) => <mesh key={y} position={[x, y, 0.03]} castShadow><boxGeometry args={[l, h, 0.3]} /><meshStandardMaterial {...b} roughness={0.6} /></mesh>)}
      {[1, -1].map((c) => (
        <group key={c} position={[(-c * demi) / 2, 0, 0.06]}>
          <Ouvrant cote={c} l={demi} h={FEN.h} ouvert={ouverte} angle={1.75}>
            <mesh castShadow><boxGeometry args={[demi - 0.02, FEN.h - 0.04, 0.05]} /><meshStandardMaterial color="#4f97b8" roughness={0.55} /></mesh>
            {[-0.48, -0.24, 0, 0.24, 0.48].map((y) => <mesh key={y} position={[0, y, 0.035]} rotation={[0.5, 0, 0]} castShadow><boxGeometry args={[demi - 0.14, 0.15, 0.02]} /><meshStandardMaterial color="#3d7f9d" roughness={0.6} /></mesh>)}
          </Ouvrant>
        </group>
      ))}
    </group>
  );
}
function Porte({ ouverte }) {
  const b = useMemo(() => repeter(bois('fonce'), 0.8, 2), []);
  return (
    <group position={[PORTE.x, 0, ZF]}>
      {[-1, 1].map((c) => <mesh key={c} position={[(c * PORTE.l) / 2, PORTE.h / 2, 0.03]} castShadow><boxGeometry args={[0.1, PORTE.h, 0.28]} /><meshStandardMaterial {...b} roughness={0.6} /></mesh>)}
      <mesh position={[0, PORTE.h, 0.03]} castShadow><boxGeometry args={[PORTE.l + 0.1, 0.1, 0.28]} /><meshStandardMaterial {...b} roughness={0.6} /></mesh>
      <group position={[0, 0.02, 0.06]}>
        <Ouvrant cote={-1} l={PORTE.l - 0.1} h={PORTE.h - 0.08} ouvert={ouverte} angle={1.5}>
          <mesh castShadow receiveShadow><boxGeometry args={[PORTE.l - 0.12, PORTE.h - 0.1, 0.08]} /><meshStandardMaterial color="#2f7d6b" roughness={0.5} /></mesh>
          {[[0.95, 1.5], [-0.95, 1.5]].map(([y, h]) => <mesh key={y} position={[0, y, 0.045]} castShadow><boxGeometry args={[PORTE.l - 0.5, h, 0.03]} /><meshStandardMaterial color="#38917d" roughness={0.5} /></mesh>)}
          <mesh position={[-PORTE.l / 2 + 0.2, 0, 0.1]} material={inox()} castShadow><sphereGeometry args={[0.05, 18, 12]} /></mesh>
        </Ouvrant>
      </group>
    </group>
  );
}
const MARMITE = [[0, 0], [0.3, 0], [0.46, 0.08], [0.55, 0.26], [0.55, 0.42], [0.47, 0.56], [0.45, 0.62], [0.5, 0.66], [0.47, 0.67], [0.42, 0.63], [0.44, 0.56], [0.51, 0.42], [0.51, 0.26], [0.42, 0.1], [0, 0.05]];
const COUVERCLE = [[0.45, 0.66], [0.3, 0.74], [0.08, 0.78], [0.05, 0.8], [0.05, 0.84], [0.09, 0.86], [0.07, 0.9], [0, 0.9]];
function Cuisiniere() {
  const geo = useMemo(() => [revolution(MARMITE, 60), revolution(COUVERCLE, 60)], []);
  const bol = useMemo(() => revolution([[0, 0], [0.14, 0], [0.16, 0.03], [0.3, 0.2], [0.33, 0.24], [0.31, 0.24], [0.14, 0.05], [0, 0.04]], 44), []);
  const plan = useToile(carreaux(14, 5, '#d8e4e4', '#a7b4b4'), 'plan', 896, 320);
  return (
    <group position={[-0.05, 0, -1.85]}>
      {/* plan maçonné, ouvert dessous */}
      <mesh position={[0, 1.6, 0]} castShadow receiveShadow><boxGeometry args={[1.95, 0.14, 1.05]} /><meshStandardMaterial map={plan} roughness={0.3} /></mesh>
      {[-0.91, 0.91].map((x) => <mesh key={x} position={[x, 0.77, 0]} castShadow receiveShadow><boxGeometry args={[0.13, 1.54, 1]} /><meshStandardMaterial color="#efe2c4" roughness={0.9} /></mesh>)}
      <mesh position={[0, 0.7, -0.05]} material={matBois('clair')} castShadow receiveShadow><boxGeometry args={[1.7, 0.06, 0.85]} /></mesh>
      <mesh geometry={bol} position={[-0.4, 0.73, 0.1]} castShadow><meshPhysicalMaterial color="#d95f3c" roughness={0.3} clearcoat={0.6} side={THREE.DoubleSide} /></mesh>
      <mesh geometry={bol} position={[0.35, 0.73, 0]} scale={1.15} castShadow><meshPhysicalMaterial color="#f3f0e6" roughness={0.3} clearcoat={0.6} side={THREE.DoubleSide} /></mesh>
      <group position={[-0.1, 1.67, 0.03]}>
        <mesh position={[0, 0.08, 0]} castShadow receiveShadow><boxGeometry args={[1.35, 0.16, 0.75]} /><meshStandardMaterial color="#cfd5db" metalness={0.7} roughness={0.35} /></mesh>
        {[-0.34, 0.34].map((x) => (
          <group key={x} position={[x, 0.17, -0.04]}>
            <mesh material={plastiqueNoir()} castShadow><cylinderGeometry args={[0.12, 0.14, 0.05, 28]} /></mesh>
            {[0, 1, 2, 3].map((i) => <mesh key={i} rotation={[0, (i * Math.PI) / 2, 0]} position={[Math.sin((i * Math.PI) / 2) * 0.17, 0.05, Math.cos((i * Math.PI) / 2) * 0.17]} material={plastiqueNoir()} castShadow><boxGeometry args={[0.03, 0.03, 0.2]} /></mesh>)}
            <mesh position={[0, -0.09, 0.42]} rotation={[Math.PI / 2, 0, 0]} material={plastiqueNoir()} castShadow><cylinderGeometry args={[0.055, 0.055, 0.05, 20]} /></mesh>
          </group>
        ))}
        <group position={[0.34, 0.24, -0.04]} scale={0.66}>
          {geo.map((g, i) => <mesh key={i} geometry={g} material={inox()} castShadow receiveShadow />)}
          {[-1, 1].map((c) => <mesh key={c} position={[c * 0.56, 0.4, 0]} rotation={[0, Math.PI / 2, 0]} material={plastiqueNoir()} castShadow><torusGeometry args={[0.1, 0.022, 8, 20]} /></mesh>)}
        </group>
      </group>
    </group>
  );
}
function Etagere() {
  const l = useMemo(() => { const x = alea(8); return [['#c9432f', 0.3], ['#e6b53a', 0.36], ['#3c8f6d', 0.28], ['#f1ead8', 0.34], ['#7a4a2c', 0.26]].map(([c, h], i) => ({ c, h, x: -0.72 + i * 0.36 + (x() - 0.5) * 0.04 })); }, []);
  return (
    <group position={[-0.05, 3.3, ZF + 0.2]}>
      <mesh material={matBois('clair')} castShadow receiveShadow><boxGeometry args={[1.95, 0.06, 0.4]} /></mesh>
      {l.map((p) => (
        <group key={p.x} position={[p.x, 0.03, 0]}>
          <mesh position={[0, p.h / 2, 0]} castShadow><cylinderGeometry args={[0.12, 0.12, p.h, 28]} /><meshPhysicalMaterial color={p.c} roughness={0.35} clearcoat={0.5} /></mesh>
          <mesh position={[0, p.h + 0.025, 0]} castShadow><cylinderGeometry args={[0.127, 0.127, 0.05, 28]} /><meshStandardMaterial color="#f6f3ea" roughness={0.5} /></mesh>
        </group>
      ))}
    </group>
  );
}
function Detecteur({ nom, pc, gaz, ...props }) {
  const g = INFLAMMABLE[gaz];
  const [fond, mot] = pc >= g.bas && pc <= g.haut ? ['#b3201a', 'EXPLOSIF'] : pc > g.haut ? ['#8f1d5c', 'TROP DE GAZ'] : pc >= g.bas / 10 ? ['#c56a0c', 'GAZ !'] : ['#1f7a45', 'AIR SAIN'];
  const tex = useToile((c, l, h) => {
    c.fillStyle = fond;
    c.fillRect(0, 0, l, h);
    c.fillStyle = '#ffffff';
    c.textAlign = 'center';
    c.textBaseline = 'middle';
    c.font = `700 ${h * 0.18}px system-ui`;
    c.fillText(nom, l / 2, h * 0.16, l * 0.94);
    c.font = `800 ${h * 0.34}px ui-monospace, monospace`;
    c.fillText(`${fr(pc, 1)} %`, l / 2, h * 0.49, l * 0.94);
    c.font = `800 ${h * 0.2}px system-ui`;
    c.fillText(mot, l / 2, h * 0.82, l * 0.94);
  }, `${nom}|${pc.toFixed(1)}|${mot}`, 420, 300);
  return (
    <group {...props}>
      <mesh castShadow><boxGeometry args={[0.98, 0.74, 0.12]} /><meshPhysicalMaterial color="#f4f6f8" roughness={0.35} clearcoat={0.5} /></mesh>
      <mesh position={[0, 0, 0.0615]}><planeGeometry args={[0.9, 0.643]} /><meshBasicMaterial map={tex} toneMapped={false} /></mesh>
    </group>
  );
}
/** Le gaz est invisible : il est dessiné en violet, en nappe au sol ou sous le plafond. */
function Nappe({ m, c }) {
  const lourd = INFLAMMABLE[m.gazK].zone === 'sol';
  const k = Math.min(1, c.couche / 7);
  const n = Math.round(420 * Math.sqrt(k));
  const sort = m.porte && lourd ? 1 : m.fenetre && !lourd ? 1 : 0;
  const cible = lourd ? [PORTE.x, ZF - 0.5] : [FEN.x, ZF - 0.5];
  const place = (p, x) => { p.x = (x() - 0.5) * (LX - 0.5); p.z = ZF + 0.25 + x() * (ZA - ZF - 0.5); p.e = x() ** 1.6 * 0.62; p.y = lourd ? 0.1 + p.e : HM - 0.12 - p.e; p.a = x() * 6.28; p.v = 0.05 + x() * 0.12; };
  if (n < 4) return null;
  return (
    <Particules key={`${lourd}|${n}|${sort}`} nombre={n} taille={0.85} couleur={GAZ_VU} opacite={0.2 + 0.18 * k} graine={5} ordre={7}
      init={(i, p, x) => place(p, x)}
      maj={(p, dt) => {
        p.a += dt * 0.5;
        p.x += Math.cos(p.a) * p.v * dt;
        p.z += Math.sin(p.a * 0.8) * p.v * dt;
        if (sort) { const [dx, dz] = [cible[0] - p.x, cible[1] - p.z]; const d = Math.hypot(dx, dz) || 1; p.x += (dx / d) * dt * 0.55; p.z += (dz / d) * dt * 0.55; if (d < 0.45) return false; }
        p.x = THREE.MathUtils.clamp(p.x, -LX / 2 + 0.2, LX / 2 - 0.2);
        return true;
      }} />
  );
}
function Fuite({ lourd }) {
  return (
    <Particules key={`${lourd}`} nombre={70} taille={0.16} couleur={GAZ_VU} opacite={0.5} graine={2} ordre={8}
      init={(i, p, x, premier) => { const t = premier ? x() : 0; Object.assign(p, { x: FENTE[0] + (x() - 0.5) * 0.05, y: FENTE[1], z: FENTE[2], vx: 0.12 + x() * 0.4, vy: (x() - 0.3) * 0.4, vz: 0.25 + x() * 0.45, t: t * 2 }); p.x += p.vx * p.t * 0.5; p.z += p.vz * p.t * 0.5; }}
      maj={(p, dt) => { p.t += dt; p.vy += (lourd ? -0.55 : 0.9) * dt; p.x += p.vx * dt; p.y += p.vy * dt; p.z += p.vz * dt; return lourd ? p.y > 0.12 && p.t < 3 : p.y < HM - 0.3 && p.t < 4; }} />
  );
}
/** Mousse de savon sur le tuyau : elle gonfle en bulles là où le gaz sort. */
function Savon({ fuit }) {
  const refs = useRef([]);
  const { anime } = useAmbiance();
  const t = useRef(0);
  const l = useMemo(() => { const x = alea(3); return Array.from({ length: 9 }, () => ({ d: [(x() - 0.5) * 0.14, (x() - 0.2) * 0.1, 0.03 + x() * 0.07], f: x(), s: 0.05 + x() * 0.06 })); }, []);
  useFrame((_, dt) => {
    if (anime) t.current += Math.min(dt, 0.05) * rythme();
    l.forEach((b, i) => refs.current[i]?.scale.setScalar(fuit ? b.s * (0.15 + ((t.current * 0.55 + b.f) % 1)) : 0.022));
  });
  return (
    <group position={FENTE}>
      {l.map((b, i) => <mesh key={i} ref={(x) => { refs.current[i] = x; }} position={b.d} renderOrder={9}><sphereGeometry args={[1, 20, 14]} /><meshPhysicalMaterial color="#ffffff" transparent opacity={0.55} roughness={0.05} iridescence={1} clearcoat={1} depthWrite={false} /></mesh>)}
    </group>
  );
}
function Lampe({ allumee }) {
  return (
    <group position={[-0.1, HM - 0.02, -0.6]}>
      <mesh position={[0, -0.25, 0]} material={plastiqueNoir()}><cylinderGeometry args={[0.012, 0.012, 0.5, 8]} /></mesh>
      <mesh position={[0, -0.58, 0]} castShadow><coneGeometry args={[0.3, 0.2, 36, 1, true]} /><meshStandardMaterial color="#d95f3c" roughness={0.5} side={THREE.DoubleSide} /></mesh>
      <mesh position={[0, -0.68, 0]}><sphereGeometry args={[0.09, 24, 16]} /><meshStandardMaterial color="#fff7df" emissive="#ffe09a" emissiveIntensity={allumee ? 3 : 0.05} /></mesh>
      {allumee && <pointLight position={[0, -0.85, 0]} color="#ffe2ab" intensity={5} distance={9} decay={1.5} />}
    </group>
  );
}
/** Éclair bref : on ne montre que la lumière, pas les dégâts. */
function Eclair({ g, explose, zone }) {
  const boule = useRef();
  const lampe = useRef();
  const y = zone === 'sol' ? 0.7 : HM - 0.9;
  useFrame(() => {
    const { nom, u } = g.current;
    const on = explose && nom === 'interrupteur' && u < 1;
    const q = on ? THREE.MathUtils.clamp((u - 0.12) / 0.6, 0, 1) : 0;
    boule.current.visible = q > 0 && q < 1;
    boule.current.scale.set(0.4 + q * 4, 0.3 + q * 1.5, 0.4 + q * 2.4);
    boule.current.material.opacity = 0.95 * (1 - q) ** 1.4;
    lampe.current.intensity = q > 0 ? 90 * (1 - q) ** 2 : 0;
  });
  return (
    <group position={[0.4, y, -0.9]}>
      <mesh ref={boule} visible={false} renderOrder={12}><sphereGeometry args={[1, 32, 20]} /><meshBasicMaterial color="#ffb347" transparent depthWrite={false} blending={THREE.AdditiveBlending} toneMapped={false} /></mesh>
      <pointLight ref={lampe} color="#ffae4a" intensity={0} distance={14} decay={1.2} />
    </group>
  );
}
function Reflet({ v }) {
  const ref = useRef();
  useEffect(() => { ref.current.intensity = v; });
  return <hemisphereLight ref={ref} args={['#fff4e0', '#8a6a4a', v]} />;
}
export function PosteCuisine({ m, r, actions, sel }) {
  const { g, actif } = useGeste(m, m.explose ? 2.2 : 1.6);
  const I = prises(actions, sel);
  const c = r.cuisine;
  const [sol, plafond] = [useLisse(c.sol, 1.6), useLisse(c.plafond, 1.6)];
  const gaz = INFLAMMABLE[m.gazK];
  const lourd = gaz.zone === 'sol';
  const jour = (m.porte ? 0.18 : 0) + (m.fenetre ? 0.14 : 0);
  return (
    <>
      <EnvironnementCalcule type="salle" intensite={0.5} />
      <color attach="background" args={['#3f556a']} />
      <Soleil direction={[-0.3, 0.8, 0.75]} intensite={1.5 + jour * 2} etendue={5} couleur="#fff0d8" />
      <Reflet v={0.55 + jour} />
      <Murs />
      <Cuisiniere />
      <Etagere />
      <Interactif {...I('bouteille-gaz', { rayon: 0.5, hauteurNom: 1.35, position: BOUT })}>
        {m.gazK === 'butane' ? (
          <BouteilleGaz texte="C₄H₁₀" sous="butane" ouvert={m.robinet} onRobinet={actions.robinet} scale={EB} />
        ) : (
          <group>
            <mesh position={[0, 0.44, -0.3]} castShadow><cylinderGeometry args={[0.05, 0.05, 0.88, 18]} /><meshStandardMaterial color="#e2b81f" roughness={0.45} /></mesh>
            <mesh position={[0.1, 0.88, -0.14]} rotation={[Math.PI / 2, 0, 0.5]} castShadow><cylinderGeometry args={[0.045, 0.045, 0.38, 18]} /><meshStandardMaterial color="#e2b81f" roughness={0.45} /></mesh>
            <mesh position={[0.17, 0.88, 0.02]} rotation={[0, 0, Math.PI / 2]} material={inox()} castShadow><cylinderGeometry args={[0.05, 0.05, 0.16, 18]} /></mesh>
            <group position={[0.14, 0.97, 0.02]} rotation={[0, m.robinet ? 0 : Math.PI / 2, 0]} onClick={(e) => { if (e.delta > 4) return; e.stopPropagation(); actions.robinet(); }}><mesh castShadow><boxGeometry args={[0.3, 0.05, 0.07]} /><meshPhysicalMaterial color={m.robinet ? '#d8352b' : '#2f9e58'} roughness={0.4} clearcoat={0.5} /></mesh></group>
          </group>
        )}
      </Interactif>
      <Interactif nom={m.tuyau === 'use' ? 'Tuyau fendu' : 'Tuyau neuf'} halo={false} rayon={0.2} hauteurNom={1.5} position={[0, 0, 0]} onSelect={() => actions.savon()}>
        <Souple points={TUYAU} couleur={m.tuyau === 'use' ? '#7b5a41' : '#ff8a1f'} r={0.045} />
        {m.tuyau === 'use' && <mesh position={FENTE} rotation={[0.2, 0, 0.5]} scale={[0.07, 0.016, 0.02]}><sphereGeometry args={[1, 14, 10]} /><meshBasicMaterial color="#160d08" /></mesh>}
      </Interactif>
      {m.savon && <Savon fuit={c.fuite} />}
      {c.fuite && !m.explose && <Fuite lourd={lourd} />}
      {!m.explose && <Nappe m={m} c={c} />}
      <Interactif nom={m.fenetre ? 'Fermer la fenêtre' : 'Ouvrir la fenêtre'} halo={false} rayon={0.5} hauteurNom={4.4} actif={sel === 'ouvertures-hc'} onSelect={() => actions.ouvrir('fenetre')}><Fenetre ouverte={m.fenetre} /></Interactif>
      <Interactif nom={m.porte ? 'Fermer la porte' : 'Ouvrir la porte'} halo={false} rayon={0.5} hauteurNom={4.3} onSelect={() => actions.ouvrir('porte')}><Porte ouverte={m.porte} /></Interactif>
      <Interactif nom="Interrupteur" halo={false} rayon={0.2} hauteurNom={0.3} position={[1.09, 2.35, ZF + 0.03]} onSelect={() => actions.interrupteur()}>
        <mesh castShadow><boxGeometry args={[0.2, 0.28, 0.05]} /><meshPhysicalMaterial color="#fbfbf8" roughness={0.3} clearcoat={0.5} /></mesh>
        <mesh position={[0, 0, 0.035]} rotation={[actif === 'interrupteur' ? 0.25 : -0.25, 0, 0]} castShadow><boxGeometry args={[0.1, 0.16, 0.03]} /><meshPhysicalMaterial color="#e4e6e8" roughness={0.3} /></mesh>
      </Interactif>
      <Lampe allumee={actif === 'interrupteur' && !m.explose} />
      <mesh position={[-2.62, HM / 2, -1.05]} material={inox()} castShadow><cylinderGeometry args={[0.025, 0.025, HM, 12]} /></mesh>
      <Detecteur nom="AU PLAFOND" pc={plafond} gaz={m.gazK} position={[-2.5, HM - 0.45, -0.95]} rotation={[0.08, 0.3, 0]} />
      <Detecteur nom="AU SOL" pc={sol} gaz={m.gazK} position={[-2.5, 0.42, -0.95]} rotation={[-0.08, 0.3, 0]} />
      <Eclair g={g} explose={m.explose} zone={gaz.zone} />
      {m.explose && <Particules nombre={70} taille={1} couleur="#5a5450" opacite={0.3} graine={8} ordre={9} init={(i, p, x) => Object.assign(p, { x: (x() - 0.5) * 5.4, y: 0.3 + x() * 4, z: ZF + 0.5 + x() * 3, v: 0.1 + x() * 0.2 })} maj={(p, dt) => ((p.y += p.v * dt), p.y < HM - 0.3)} />}
      {m.explose && <Etiquette position={[0.2, 2.6, 0]}>Explosion : scène arrêtée</Etiquette>}
      {!m.explose && c.couche > 0.4 && <Etiquette position={[0.95, lourd ? 0.75 : HM - 0.95, 0.6]}>{`${gaz.nom} : invisible, coloré ici en violet`}</Etiquette>}
    </>
  );
}
