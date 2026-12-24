'use client';
// Une chambre en coupe : fourneau à charbon, fenêtre, détecteur de monoxyde de carbone. 1 unité = 50 cm.
import { useFrame } from '@react-three/fiber';
import { useEffect, useMemo, useRef } from 'react';
import * as THREE from 'three';
import { fr } from '@/lab-engine/core/atelier';
import { EnvironnementCalcule, Interactif, Particules, Soleil, useAmbiance } from '../svt3d/Ambiance';
import { rythme } from '../svt3d/commandes';
import { alea } from '../svt3d/bruit';
import { revolution, rocher } from '../svt3d/geometrie';
import { bois, coton, enduit, repeter } from '../svt3d/textures';
import { useToile } from '../paillasse/verres';

const LX = 6.4;
const HM = 5.6;
const ZF = -2.4;
/** Fenêtre : centre x, bas, largeur, hauteur. */
const F = { x: -0.95, y: 1.75, l: 1.7, h: 1.75 };
function Murs() {
  const t = useMemo(() => repeter(enduit('#e9c98f'), 2.4, 1.6), []);
  const bas = useMemo(() => repeter(enduit('#b5764a'), 3, 0.5), []);
  const s = useMemo(() => repeter(enduit('#c9b49a'), 3, 2.4), []);
  const pan = (x0, x1, y0, y1, k) => (
    <mesh key={k} position={[(x0 + x1) / 2, (y0 + y1) / 2, ZF - 0.12]} receiveShadow castShadow>
      <boxGeometry args={[x1 - x0, y1 - y0, 0.24]} />
      <meshStandardMaterial {...t} />
    </mesh>
  );
  const [g, d, b, h] = [F.x - F.l / 2, F.x + F.l / 2, F.y, F.y + F.h];
  return (
    <group>
      {pan(-LX / 2, g, 0, HM, 'g')}
      {pan(d, LX / 2, 0, HM, 'd')}
      {pan(g, d, 0, b, 'b')}
      {pan(g, d, h, HM, 'h')}
      {[-1, 1].map((c) => (
        <mesh key={c} position={[c * (LX / 2 + 0.12), HM / 2, 0.1]} receiveShadow castShadow>
          <boxGeometry args={[0.24, HM, 5.1]} />
          <meshStandardMaterial {...t} />
        </mesh>
      ))}
      <mesh position={[0, 0.42, ZF + 0.012]} receiveShadow><boxGeometry args={[LX, 0.84, 0.02]} /><meshStandardMaterial {...bas} /></mesh>
      <mesh position={[0, -0.1, 0.1]} receiveShadow><boxGeometry args={[LX + 0.48, 0.2, 5.1]} /><meshStandardMaterial {...s} roughness={0.95} /></mesh>
    </group>
  );
}
/** Volets de bois : ouverts, ils laissent voir le ciel et la cour. */
function Fenetre({ ouverte }) {
  const b = useMemo(() => repeter(bois('fonce'), 0.6, 1), []);
  const clair = useMemo(() => repeter(bois('clair'), 0.5, 1), []);
  const { anime } = useAmbiance();
  const [g, d] = [useRef(), useRef()];
  const k = useRef(ouverte ? 1 : 0);
  useFrame((_, dt) => {
    const but = ouverte ? 1 : 0;
    k.current += (but - k.current) * (anime ? 1 - Math.exp(-Math.min(dt, 0.05) * 4) : 1);
    g.current.rotation.y = k.current * 1.95;
    d.current.rotation.y = -k.current * 1.95;
  });
  const ciel = useToile((c, l, h) => {
    const f = c.createLinearGradient(0, 0, 0, h);
    f.addColorStop(0, '#5fb0ea');
    f.addColorStop(0.62, '#cfeafb');
    f.addColorStop(0.63, '#d9b27a');
    f.addColorStop(1, '#c08a55');
    c.fillStyle = f;
    c.fillRect(0, 0, l, h);
    const x = alea(4);
    for (let i = 0; i < 260; i++) {
      c.fillStyle = ['#3f7a34', '#5a9440', '#2f6230'][Math.floor(x() * 3)];
      const a = x() * 6.28;
      const r = Math.sqrt(x());
      c.beginPath();
      c.ellipse(l * 0.7 + Math.cos(a) * r * l * 0.2, h * 0.38 + Math.sin(a) * r * h * 0.2, l * 0.03, h * 0.022, x() * 3, 0, 7);
      c.fill();
    }
    c.fillStyle = '#6b4a2b';
    c.fillRect(l * 0.685, h * 0.5, l * 0.03, h * 0.22);
  }, 'ciel', 512, 512);
  const Volet = ({ s }) => (
    <group position={[(s * F.l) / 4, 0, 0]}>
      <mesh castShadow><boxGeometry args={[F.l / 2 - 0.03, F.h - 0.06, 0.07]} /><meshStandardMaterial {...clair} color="#5aa6d2" roughness={0.6} /></mesh>
      {[-0.55, 0, 0.55].map((y) => <mesh key={y} position={[0, y, 0.045]} castShadow><boxGeometry args={[F.l / 2 - 0.08, 0.1, 0.03]} /><meshStandardMaterial color="#2f6d92" roughness={0.6} /></mesh>)}
    </group>
  );
  return (
    <group position={[F.x, F.y + F.h / 2, ZF]}>
      <mesh position={[0, 0, -0.7]}><planeGeometry args={[F.l * 2.2, F.h * 1.9]} /><meshBasicMaterial map={ciel} toneMapped={false} /></mesh>
      {[[0, F.h / 2, F.l + 0.2, 0.1], [0, -F.h / 2, F.l + 0.3, 0.12]].map(([x, y, l, h]) => <mesh key={y} position={[x, y, 0.03]} castShadow><boxGeometry args={[l, h, 0.3]} /><meshStandardMaterial {...b} roughness={0.6} /></mesh>)}
      {[-1, 1].map((s) => <mesh key={s} position={[(s * F.l) / 2, 0, 0.03]} castShadow><boxGeometry args={[0.09, F.h, 0.28]} /><meshStandardMaterial {...b} roughness={0.6} /></mesh>)}
      <group ref={g} position={[-F.l / 2 + 0.02, 0, 0.1]}><group rotation={[0, 0, 0]}><Volet s={1} /></group></group>
      <group ref={d} position={[F.l / 2 - 0.02, 0, 0.1]}><Volet s={-1} /></group>
    </group>
  );
}
const CHAUD = new THREE.Color('#ff5a1a');
function Fourneau({ m, r }) {
  const cuve = useMemo(() => revolution([[0.2, 0.42], [0.24, 0.5], [0.44, 0.78], [0.5, 0.84], [0.5, 0.88], [0.45, 0.87], [0.4, 0.78], [0.2, 0.55], [0, 0.55]], 48), []);
  const pied = useMemo(() => revolution([[0.36, 0], [0.38, 0.02], [0.27, 0.3], [0.21, 0.42], [0.18, 0.42], [0.24, 0.28], [0.34, 0.01]], 40), []);
  const charbons = useMemo(() => { const x = alea(6); return Array.from({ length: 30 }, (_, i) => { const d = Math.sqrt(x()) * 0.33; const a = x() * 6.283; return { g: i % 5, p: [Math.cos(a) * d, 0.72 + x() * 0.15 + (0.33 - d) * 0.28, Math.sin(a) * d], q: [x() * 6, x() * 6, x() * 6], s: 0.75 + x() * 0.6, f: x() }; }); }, []);
  const formes = useMemo(() => Array.from({ length: 5 }, (_, i) => rocher(0.095, i + 3, { aplati: 0.8, detail: 2, rugosite: 0.5 })), []);
  const mats = useMemo(() => [0, 1, 2].map(() => new THREE.MeshStandardMaterial({ color: '#1f1c1b', roughness: 0.95, emissive: CHAUD, emissiveIntensity: 0 })), []);
  const lampe = useRef();
  const { anime } = useAmbiance();
  const t = useRef(0);
  const k = useRef(m.allume ? 1 : 0);
  useFrame((_, dt) => {
    if (anime) t.current += Math.min(dt, 0.05) * rythme();
    const but = m.allume ? (r.incomplete ? 0.55 : 1) : 0;
    k.current += (but - k.current) * (anime ? 1 - Math.exp(-Math.min(dt, 0.05) * 1.6) : 1);
    mats.forEach((x, i) => { x.emissiveIntensity = k.current * (1.5 + 0.5 * Math.sin(t.current * (1.7 + i * 0.6) + i * 2)) * [1.3, 0.8, 0.35][i]; });
    lampe.current.intensity = k.current * (3.4 + 0.4 * Math.sin(t.current * 6));
  });
  return (
    <group>
      {[cuve, pied].map((g, i) => <mesh key={i} geometry={g} castShadow receiveShadow><meshStandardMaterial color="#6e6a66" metalness={0.65} roughness={0.55} side={THREE.DoubleSide} /></mesh>)}
      {Array.from({ length: 10 }, (_, i) => { const a = (i / 10) * 6.283; return <mesh key={i} position={[Math.cos(a) * 0.37, 0.67, Math.sin(a) * 0.37]} rotation={[0, -a, 0]}><boxGeometry args={[0.02, 0.09, 0.05]} /><meshStandardMaterial color="#1b1715" emissive="#ff5a1a" emissiveIntensity={m.allume ? 0.8 : 0} /></mesh>; })}
      {[-1, 1].map((s) => <mesh key={s} position={[s * 0.52, 0.76, 0]} rotation={[Math.PI / 2, 0, 0]} castShadow><torusGeometry args={[0.07, 0.014, 8, 20]} /><meshStandardMaterial color="#4c4844" metalness={0.6} roughness={0.5} /></mesh>)}
      {charbons.map((c, i) => <mesh key={i} geometry={formes[c.g]} material={mats[Math.floor(c.f * 3)]} position={c.p} rotation={c.q} scale={c.s} castShadow />)}
      <pointLight ref={lampe} position={[0, 1.25, 0.1]} color="#ff7a33" intensity={0} distance={6} decay={1.5} />
      {m.allume && <Particules nombre={60} taille={0.03} couleur="#ffb35c" opacite={0.9} additif graine={8} init={(i, p, x, premier) => { p.x = (x() - 0.5) * 0.5; p.z = (x() - 0.5) * 0.5; p.y = 0.85 + (premier ? x() * 0.8 : 0); p.v = 0.4 + x() * 0.6; p.w = (x() - 0.5) * 0.3; }} maj={(p, dt) => { p.y += p.v * dt; p.x += p.w * dt; return p.y < 1.7; }} />}
    </group>
  );
}
/** Molécules agrandies de l'air : O₂ rouge, CO₂ noir et rouge, CO noir et rouge plus petit. */
function Air({ m }) {
  const ref = useRef();
  const N = 90;
  const { anime } = useAmbiance();
  const t = useRef(0);
  const l = useMemo(() => { const x = alea(31); return Array.from({ length: N }, () => ({ x: (x() - 0.5) * 5.6, y: 0.5 + x() * 3.4, z: -1.9 + x() * 2.4, a: x() * 6, v: 0.2 + x() * 0.25, p: x() * 6, r: x() })); }, []);
  const o = useMemo(() => ({ m: new THREE.Object3D(), c: new THREE.Color() }), []);
  useFrame((_, dt) => {
    if (anime) t.current += Math.min(dt, 0.05) * rythme();
    // parts de CO₂ et de CO dessinées, d'après l'air de la pièce
    const co = Math.min(0.45, (m.co / 100) * 0.9);
    const co2 = m.allume ? Math.min(0.5, 0.06 + (21 - m.o2) * 0.075) : 0;
    l.forEach((g, i) => {
      const genre = g.r < co ? 'co' : g.r < co + co2 ? 'co2' : 'o2';
      const x = g.x + Math.sin(t.current * g.v + g.p) * 0.45;
      const y = g.y + Math.sin(t.current * g.v * 1.3 + g.a) * 0.3;
      const z = g.z + Math.cos(t.current * g.v * 0.8 + g.p) * 0.35;
      const u = g.a + t.current * g.v * 1.5;
      const at = genre === 'o2' ? [['#d92e2a', -0.045], ['#d92e2a', 0.045]] : genre === 'co2' ? [['#d92e2a', -0.085], ['#2f3338', 0], ['#d92e2a', 0.085]] : [['#2f3338', -0.045], ['#d92e2a', 0.045]];
      for (let j = 0; j < 3; j++) {
        const s = at[j];
        o.m.position.set(x + (s ? Math.cos(u) * s[1] : 0), y + (s ? Math.sin(u * 0.7) * s[1] : 0), z + (s ? Math.sin(u) * s[1] : 0));
        o.m.scale.setScalar(s ? (genre === 'co' ? 0.075 : 0.055) : 1e-6);
        o.m.updateMatrix();
        ref.current.setMatrixAt(i * 3 + j, o.m.matrix);
        ref.current.setColorAt(i * 3 + j, o.c.set(s ? s[0] : '#fff'));
      }
    });
    ref.current.instanceMatrix.needsUpdate = true;
    ref.current.instanceColor.needsUpdate = true;
  });
  return <instancedMesh ref={ref} args={[undefined, undefined, N * 3]} frustumCulled={false}><sphereGeometry args={[1, 12, 9]} /><meshStandardMaterial roughness={0.35} /></instancedMesh>;
}
function Detecteur({ m, r }) {
  const led = useRef();
  const { anime } = useAmbiance();
  const t = useRef(0);
  const [fond, nom] = { aucun: m.allume && !m.fenetre ? ['#8a6d10', 'AÉRER !'] : ['#1f7a45', 'AIR SAIN'], present: ['#d97a10', 'ALERTE CO'], mortel: ['#b3201a', 'DANGER CO'] }[r.danger];
  const tex = useToile((g, l, h) => {
    g.fillStyle = fond;
    g.fillRect(0, 0, l, h);
    g.fillStyle = '#fff';
    g.textAlign = 'center';
    g.textBaseline = 'middle';
    g.font = `800 ${h * 0.24}px system-ui`;
    g.fillText(nom, l / 2, h * 0.24, l * 0.94);
    g.font = `700 ${h * 0.2}px system-ui`;
    g.fillText(`O₂ : ${fr(m.o2, 1)} %`, l / 2, h * 0.54);
    g.fillStyle = 'rgba(255,255,255,.3)';
    g.fillRect(l * 0.1, h * 0.74, l * 0.8, h * 0.13);
    g.fillStyle = '#fff';
    g.fillRect(l * 0.1, h * 0.74, l * 0.8 * Math.min(1, m.co / 100), h * 0.13);
  }, `${nom}|${m.o2.toFixed(1)}|${Math.round(m.co)}`, 420, 300);
  useFrame((_, dt) => {
    if (anime) t.current += Math.min(dt, 0.05);
    led.current.emissiveIntensity = r.danger === 'aucun' ? 0.7 : 2.6 * (Math.sin(t.current * 9) > 0 ? 1 : 0.1);
  });
  return (
    <group>
      <mesh castShadow><boxGeometry args={[1.32, 1.12, 0.16]} /><meshPhysicalMaterial color="#f4f6f8" roughness={0.35} clearcoat={0.5} /></mesh>
      <mesh position={[0, -0.08, 0.083]}><planeGeometry args={[1.12, 0.8]} /><meshBasicMaterial map={tex} toneMapped={false} /></mesh>
      <mesh position={[0, 0.44, 0.09]}><sphereGeometry args={[0.06, 20, 14]} /><meshStandardMaterial ref={led} color={fond} emissive={r.danger === 'aucun' ? '#2fd070' : '#ff3a20'} /></mesh>
    </group>
  );
}
/** Lit bas, natte et canari : une chambre habitée, sans personne. */
function Mobilier() {
  const b = useMemo(() => repeter(bois('clair'), 1.4, 0.5), []);
  const c = useMemo(() => repeter(coton(), 6, 6), []);
  const canari = useMemo(() => revolution([[0, 0], [0.16, 0], [0.32, 0.14], [0.4, 0.36], [0.34, 0.6], [0.18, 0.74], [0.16, 0.82], [0.23, 0.9], [0.2, 0.9], [0.13, 0.82]], 44), []);
  return (
    <group>
      <group position={[2.05, 0, -0.9]}>
        <mesh position={[0, 0.36, 0]} castShadow receiveShadow><boxGeometry args={[1.95, 0.2, 2.6]} /><meshStandardMaterial {...b} roughness={0.6} /></mesh>
        {[[-0.88, -1.2], [0.88, -1.2], [-0.88, 1.2], [0.88, 1.2]].map(([x, z]) => <mesh key={`${x}${z}`} position={[x, 0.14, z]} castShadow><boxGeometry args={[0.14, 0.28, 0.14]} /><meshStandardMaterial {...b} roughness={0.6} /></mesh>)}
        <mesh position={[0, 0.58, 0]} castShadow receiveShadow><boxGeometry args={[1.84, 0.26, 2.5]} /><meshStandardMaterial {...c} color="#3b7fae" roughness={0.95} /></mesh>
        {[-0.7, -0.35, 0, 0.35, 0.7].map((x) => <mesh key={x} position={[x, 0.712, 0]} rotation={[-Math.PI / 2, 0, 0]}><planeGeometry args={[0.12, 2.48]} /><meshStandardMaterial color="#f3d27a" roughness={0.95} /></mesh>)}
        <mesh position={[0, 0.8, -0.92]} scale={[0.72, 0.16, 0.32]} castShadow><sphereGeometry args={[1, 32, 20]} /><meshStandardMaterial {...c} color="#fbf7ee" roughness={0.95} /></mesh>
      </group>
      <mesh geometry={canari} position={[0.45, 0, -1.8]} castShadow receiveShadow><meshStandardMaterial color="#a5522f" roughness={0.85} side={THREE.DoubleSide} /></mesh>
      <mesh position={[-1.1, 0.012, 0.75]} rotation={[-Math.PI / 2, 0, 0.06]} receiveShadow><planeGeometry args={[3, 1.7]} /><meshStandardMaterial {...c} color="#c9a55a" roughness={0.95} /></mesh>
      {[-0.55, 0, 0.55].map((z) => <mesh key={z} position={[-1.1 + z * 0.06, 0.018, 0.75 + z]} rotation={[-Math.PI / 2, 0, 0.06]}><planeGeometry args={[2.95, 0.1]} /><meshStandardMaterial color="#9c3f2b" roughness={0.95} /></mesh>)}
    </group>
  );
}
function Reflet({ v }) {
  const ref = useRef();
  useEffect(() => { ref.current.intensity = v; });
  return <hemisphereLight ref={ref} args={['#fff4e0', '#8a6a4a', v]} />;
}
export function Fourneau3D({ m, r, actions, sel }) {
  return (
    <group>
      <EnvironnementCalcule type="salle" intensite={0.45} />
      <color attach="background" args={['#3d5163']} />
      <Soleil direction={[-0.35, 0.75, 0.75]} intensite={m.fenetre ? 2.1 : 1.35} etendue={5} couleur="#fff0d8" />
      <Reflet v={m.fenetre ? 0.75 : 0.42} />
      <Murs />
      <Interactif nom={m.fenetre ? 'Fermer la fenêtre' : 'Ouvrir la fenêtre'} onSelect={actions.fenetre} halo={false} rayon={0.5} hauteurNom={0.2} position={[0, 0, 0]}><Fenetre ouverte={m.fenetre} /></Interactif>
      <Mobilier />
      <Interactif nom="Fourneau à charbon" onSelect={() => (sel === 'fourneau-charbon' ? actions.allumer() : actions.auMateriel('fourneau-charbon'))} actif={sel === 'fourneau-charbon'} rayon={0.62} hauteurNom={1.4} position={[-1.35, 0.02, 0.35]}><group scale={1.25}><Fourneau m={m} r={r} /></group></Interactif>
      <Interactif nom="Détecteur" onSelect={() => actions.auMateriel('detecteur-co')} actif={sel === 'detecteur-co'} halo={false} rayon={0.5} hauteurNom={0.8} position={[1.15, 2.75, ZF + 0.1]}><Detecteur m={m} r={r} /></Interactif>
      <Air m={m} />
    </group>
  );
}
