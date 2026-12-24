'use client';
// Gestion d'un stock : la mer coupée comme un aquarium, avec son banc de thiofs et ses pirogues, ou un gisement qui se creuse.
import { useFrame } from '@react-three/fiber';
import { useEffect, useMemo, useRef } from 'react';
import * as THREE from 'three';
import { fr } from '@/lab-engine/core/atelier';
import { ANNEES, PIROGUES_MAX, RESERVE, STOCK_MAX, etatStock } from '@/lab-engine/models/ressources/modele';
import { TEMPS, Interactif, useAmbiance } from '../svt3d/Ambiance';
import { alea, fbm2, lisse } from '../svt3d/bruit';
import { rocher, terrain } from '../svt3d/geometrie';
import { Pirogue } from '../svt3d/diorama';
import { sol, repeter } from '../svt3d/textures';
import { fondre } from '../svt3d/village';
import { Eau } from '../commun/eau';
import { Moniteur, dessinerGraphe } from '../paillasse/appareils';
import { geoThiof, matPoisson } from './Poisson';

const L = 8.4;
const P = 4.2;
const H = 2.7;
const N = 80;
export const COULEUR_ETAT = { sain: '#2fae5d', baisse: '#e0a01c', effondre: '#d23b2e' };

/** Banc de thiofs : leur nombre suit le stock ; s'il baisse, les poissons restants sont plus petits. */
function Banc({ stock, petits }) {
  const ref = useRef();
  const { anime } = useAmbiance();
  const vu = useRef(stock);
  const g = useMemo(geoThiof, []);
  const l = useMemo(() => { const r = alea(8); return Array.from({ length: N }, () => ({ a: r() * 6.283, r: 0.45 + r() * 1.15, y: 0.42 + r() * 1.75, v: 0.16 + r() * 0.12, e: 0.42 + r() * 0.34, f: r(), s: r() < 0.5 ? 1 : -1, c: (r() - 0.5) * 3.9 })); }, []);
  const o = useMemo(() => new THREE.Object3D(), []);
  useFrame((_, dt) => {
    vu.current += (stock - vu.current) * (anime ? 1 - Math.exp(-Math.min(dt, 0.05) * 2.4) : 1);
    const n = (vu.current / STOCK_MAX) * N;
    const t = anime ? TEMPS.value : 3;
    l.forEach((p, i) => {
      const a = p.a + p.s * t * p.v;
      const x = p.c + Math.cos(a) * p.r * 1.5;
      const z = Math.sin(a) * p.r * 0.95;
      o.position.set(Math.max(-3.75, Math.min(3.75, x)), p.y + Math.sin(t * 0.7 + p.f * 6) * 0.07, z);
      o.rotation.set(0, Math.atan2(-Math.cos(a) * p.r * 0.95 * p.s, -Math.sin(a) * p.r * 1.5 * p.s) + Math.sin(t * 5 + p.f * 9) * 0.1, 0);
      o.scale.setScalar(Math.max(1e-4, p.e * (petits ? 0.72 : 1) * lisse(i, i + 1, n)));
      o.updateMatrix();
      ref.current.setMatrixAt(i, o.matrix);
    });
    ref.current.instanceMatrix.needsUpdate = true;
  });
  return <instancedMesh ref={ref} args={[g, matPoisson(), N]} castShadow frustumCulled={false} />;
}
function Flotte({ pirogues, repos }) {
  const refs = useRef([]);
  const { anime } = useAmbiance();
  const n = Math.ceil(pirogues / 3);
  const l = useMemo(() => { const r = alea(21); return Array.from({ length: PIROGUES_MAX / 3 }, (_, i) => ({ x: -3.4 + (i % 5) * 1.7 + (r() - 0.5) * 0.4, z: (i < 5 ? -1.05 : 0.85) + (r() - 0.5) * 0.4, a: (r() - 0.5) * 0.9, p: r() * 6 })); }, []);
  useFrame(() => {
    const t = anime ? TEMPS.value : 0;
    refs.current.forEach((g, i) => {
      if (!g) return;
      g.position.y = H + Math.sin(t * 1.3 + l[i].p) * 0.025;
      g.rotation.set(Math.sin(t * 1.1 + l[i].p) * 0.05, l[i].a, Math.sin(t * 1.4 + l[i].p) * 0.03);
    });
  });
  return l.map((p, i) => (
    <group key={i} ref={(g) => (refs.current[i] = g)} position={[p.x, H, p.z]} visible={i < n}>
      <Pirogue variante={i} scale={1.35} />
      {/* filet : lignes et flotteurs */}
      {!repos && <group position={[0, 0, 0.12]}><mesh position={[0, -0.42, 0.2]}><planeGeometry args={[0.9, 0.85, 1, 1]} /><meshBasicMaterial color="#f2efe2" wireframe={false} transparent opacity={0.16} side={THREE.DoubleSide} depthWrite={false} /></mesh>{[-0.4, -0.2, 0, 0.2, 0.4].map((x) => <mesh key={x} position={[x, 0.02, 0.2]}><sphereGeometry args={[0.03, 10, 8]} /><meshStandardMaterial color="#e8622c" /></mesh>)}</group>}
    </group>
  ));
}
function Mer({ m }) {
  const fond = useMemo(() => terrain({ l: L, p: P, seg: 70, relief: (x, z) => 0.16 + 0.13 * fbm2(x * 0.7, z * 0.7, { octaves: 4 }) }), []);
  const rocs = useMemo(() => { const r = alea(3); return Array.from({ length: 9 }, (_, i) => ({ g: rocher(0.22 + r() * 0.26, i + 2, { aplati: 0.7 }), p: [-3.7 + r() * 7.4, 0.18, -1.6 + r() * 3] })); }, []);
  const eau = useMemo(() => new THREE.MeshPhysicalMaterial({ color: '#2f95b8', transparent: true, opacity: 0.2, roughness: 0.08, depthWrite: false, side: THREE.DoubleSide }), []);
  const algues = useMemo(() => { const r = alea(9); return fondre(Array.from({ length: 40 }, () => { const h = 0.2 + r() * 0.35; return [new THREE.ConeGeometry(0.02, h, 5), r() < 0.5 ? '#4f7a3a' : '#7d8a3c', [-4 + r() * 8, 0.15 + h / 2, -1.9 + r() * 3.8], [(r() - 0.5) * 0.4, 0, (r() - 0.5) * 0.4]]; })); }, []);
  return (
    <group>
      <mesh geometry={fond} receiveShadow><meshStandardMaterial {...repeter(sol('sable'), 3, 1.6)} color="#d8c69c" /></mesh>
      <mesh position={[0, -0.08, 0]} receiveShadow><boxGeometry args={[L, 0.36, P]} /><meshStandardMaterial color="#c4a978" roughness={0.95} /></mesh>
      {rocs.map((r, i) => <mesh key={i} geometry={r.g} position={r.p} castShadow receiveShadow><meshStandardMaterial color="#6f675c" roughness={0.9} /></mesh>)}
      <mesh geometry={algues}><meshStandardMaterial vertexColors roughness={0.8} /></mesh>
      <mesh position={[0, H / 2 + 0.05, -P / 2]} material={eau}><planeGeometry args={[L, H - 0.1]} /></mesh>
      <mesh position={[0, 0.1 + H / 2, 0]} material={eau} renderOrder={4}><boxGeometry args={[L, H - 0.2, P]} /></mesh>
      <Eau taille={[L, P]} couleur="#2a86a8" opacite={0.5} maille={1.6} relief={0.5} vitesse={1} position={[0, H, 0]} />
      <Banc stock={m.stock} petits={m.petits} />
      <Flotte pirogues={m.pirogues} repos={m.repos} />
    </group>
  );
}

// ——— Gisement ———————————————————————————————————————————————————————————————————————————————————
const FACES = 2.5;
const BAS = -0.25;
const herbe = (x, z) => 0.05 * fbm2(x * 1.1 + 9, z * 1.1, { octaves: 4 });
/** Fosse à gradins : profondeur selon la part déjà extraite. */
const fosse = (x, z, k) => {
  const d = Math.hypot(x / 3.6, (z - P / 2) / 3.1) + 0.05 * fbm2(x * 1.4, z * 1.4, { octaves: 3 });
  const prof = k * 1.95;
  let y = 0;
  for (let i = 1; i <= 5; i++) y -= (prof / 5) * lisse(1.02 - i * 0.155 + 0.02, 1.02 - i * 0.155 - 0.02, d / Math.max(0.35, 0.35 + 0.65 * Math.sqrt(k)));
  return y;
};
const COUCHES = [[0, '#b97a45'], [-0.35, '#c9965c'], [-0.75, '#e6d9ba'], [-1.75, '#8c7a66'], [-2.6, '#6f6257']];
const teinte = (() => { const c = COUCHES.map(([y, h]) => [y, new THREE.Color(h)]); return (y, o) => { let q = c[0][1]; for (const [v, k] of c) if (y <= v + 0.01) q = k; return o.copy(q); }; })();
function Gisement({ m }) {
  const { qualite, anime } = useAmbiance();
  const ref = useRef();
  const k = 1 - m.reserve / RESERVE;
  const vu = useRef(k);
  const [nx, nz] = qualite === 'haute' ? [150, 76] : [96, 48];
  const geo = useMemo(() => { const g = new THREE.PlaneGeometry(L, P, nx, nz).rotateX(-Math.PI / 2); g.setAttribute('color', new THREE.BufferAttribute(new Float32Array(g.attributes.position.count * 3), 3)); return g; }, [nx, nz]);
  // face avant : la coupe suit le bord de la fosse et montre les couches
  const face = useMemo(() => { const g = new THREE.PlaneGeometry(L, 1, nx, 60); g.setAttribute('color', new THREE.BufferAttribute(new Float32Array(g.attributes.position.count * 3), 3)); return g; }, [nx]);
  const poser = (q) => {
    const fp = face.attributes.position;
    const fc = face.attributes.color;
    const k0 = new THREE.Color();
    for (let i = 0; i < fp.count; i++) {
      const x = fp.getX(i);
      const v = 1 - Math.floor(i / (nx + 1)) / 60;
      const haut = FACES + (q > 0.002 ? fosse(x, P / 2, q) : 0) + herbe(x, P / 2);
      const y = BAS + (haut - BAS) * v;
      fp.setY(i, y);
      teinte(y - FACES + 0.09 * fbm2(x * 0.8, 3, { octaves: 3 }), k0).multiplyScalar(0.9 + 0.22 * fbm2(x * 5, y * 14, { octaves: 3 }));
      fc.setXYZ(i, k0.r, k0.g, k0.b);
    }
    fp.needsUpdate = fc.needsUpdate = true;
    face.computeVertexNormals();
    const p = geo.attributes.position;
    const col = geo.attributes.color;
    const c = new THREE.Color();
    for (let i = 0; i < p.count; i++) {
      const [x, z] = [p.getX(i), p.getZ(i)];
      const f = q > 0.002 ? fosse(x, z, q) : 0;
      const b = herbe(x, z);
      p.setY(i, FACES + f + b);
      teinte(f, c).multiplyScalar(0.92 + 0.35 * fbm2(x * 6, z * 6 + f * 9, { octaves: 2 }) * 0.6);
      if (f > -0.02 && fbm2(x * 0.9 + 3, z * 0.9, { octaves: 3 }) > 0.02) c.lerp(new THREE.Color('#7d8a45'), 0.4);
      col.setXYZ(i, c.r, c.g, c.b);
    }
    p.needsUpdate = col.needsUpdate = true;
    geo.computeVertexNormals();
  };
  useEffect(() => { poser(vu.current); }, [geo]); // eslint-disable-line react-hooks/exhaustive-deps
  useFrame((_, dt) => {
    if (Math.abs(k - vu.current) < 0.001) return;
    vu.current += (k - vu.current) * (anime ? 1 - Math.exp(-Math.min(dt, 0.05) * 3) : 1);
    if (Math.abs(k - vu.current) < 0.002) vu.current = k;
    poser(vu.current);
  });
  const bandes = COUCHES.map(([y, c], i) => ({ c, haut: FACES + y, bas: i < COUCHES.length - 1 ? FACES + COUCHES[i + 1][0] : BAS }));
  return (
    <group>
      <mesh ref={ref} geometry={geo} receiveShadow castShadow><meshStandardMaterial vertexColors roughness={0.95} /></mesh>
      {bandes.map((b) => [[0, -P / 2, Math.PI, L], [L / 2, 0, Math.PI / 2, P], [-L / 2, 0, -Math.PI / 2, P]].map(([x, z, a, l]) => <mesh key={`${b.c}${x}${z}`} position={[x, (b.haut + b.bas) / 2, z]} rotation={[0, a, 0]}><planeGeometry args={[l, b.haut - b.bas]} /><meshStandardMaterial color={b.c} roughness={0.95} /></mesh>))}
      <mesh geometry={face} position={[0, 0, P / 2]} receiveShadow><meshStandardMaterial vertexColors roughness={0.95} /></mesh>
      <Camions actifs={m.reserve > 0} k={k} />
    </group>
  );
}
const camion = () => fondre([[new THREE.BoxGeometry(0.4, 0.05, 0.18), '#33373c', [0, 0.1, 0]], [new THREE.BoxGeometry(0.26, 0.13, 0.2), '#e0a21c', [-0.06, 0.2, 0]], [new THREE.BoxGeometry(0.22, 0.05, 0.16), '#e6d9ba', [-0.06, 0.28, 0]], [new THREE.BoxGeometry(0.11, 0.16, 0.19), '#e8b02a', [0.15, 0.2, 0]], [new THREE.BoxGeometry(0.02, 0.07, 0.16), '#22303c', [0.21, 0.23, 0]], ...[[0.14, 0.1], [0.14, -0.1], [-0.12, 0.1], [-0.12, -0.1]].map(([x, z]) => [new THREE.CylinderGeometry(0.06, 0.06, 0.05, 16), '#1b1c1f', [x, 0.06, z], [Math.PI / 2, 0, 0]])]);
function Camions({ actifs, k }) {
  const refs = useRef([]);
  const g = useMemo(camion, []);
  const { anime } = useAmbiance();
  useFrame(() => {
    refs.current.forEach((c, i) => {
      const t = (anime && actifs ? TEMPS.value * 0.14 : 0) + i * 2.1;
      const [x, z] = [Math.cos(t) * 3.7, -1.25 + Math.sin(t) * 0.55];
      c.position.set(x, FACES + herbe(x, z) + fosse(x, z, k) + 0.01, z);
      c.rotation.y = -Math.atan2(Math.cos(t) * 0.55, -Math.sin(t) * 3.7);
    });
  });
  return [0, 1, 2].map((i) => <mesh key={i} ref={(c) => (refs.current[i] = c)} geometry={g} castShadow><meshStandardMaterial vertexColors roughness={0.6} /></mesh>);
}
function Ecran({ m }) {
  const mine = m.exploitee === 'gisement';
  const dessiner = (g, l, h) => dessinerGraphe(g, l, h, { axeX: { min: 0, max: ANNEES, pas: 5 }, axeY: mine ? { min: 0, max: RESERVE, pas: 200 } : { min: 0, max: STOCK_MAX, pas: 250 }, titreX: 'années', titreY: mine ? 'réserve (milliers de t)' : 'poissons (t)', series: [{ points: m.histoire.map((y, i) => [i, y]), couleur: mine ? '#ffd166' : COULEUR_ETAT[etatStock(m.stock)], ronds: 7, l: 6 }] });
  return <Moniteur dessiner={dessiner} cle={`${m.exploitee}${m.histoire.map((x) => Math.round(x)).join()}`} l={3.3} h={2} pied={0.1} />;
}
export function Gestion3D({ m, actions, sel }) {
  const mine = m.exploitee === 'gisement';
  return (
    <group>
      <mesh position={[0, -0.34, 0]} receiveShadow castShadow><boxGeometry args={[L + 0.3, 0.2, P + 0.3]} /><meshStandardMaterial color="#6d4726" roughness={0.6} /></mesh>
      <Interactif nom={mine ? 'Gisement de phosphates' : 'Zone de pêche'} onSelect={() => actions.auMateriel(mine ? 'gisement-coupe' : 'zone-peche')} actif={sel === (mine ? 'gisement-coupe' : 'zone-peche')} halo={false} hauteurNom={3.4}>
        {mine ? <Gisement m={m} /> : <Mer m={m} />}
      </Interactif>
      <Interactif nom="Écran de suivi" position={[0.5, 2.95, -2.9]} onSelect={() => actions.auMateriel('ecran-stock')} actif={sel === 'ecran-stock'} halo={false} hauteurNom={2.4}>
        <Ecran m={m} />
      </Interactif>
    </group>
  );
}
export const legendeStock = (m) => `${fr(m.stock, 0)} t`;
