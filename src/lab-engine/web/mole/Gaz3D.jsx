'use client';
// Volume molaire et densité : cylindre à piston, bouteilles de gaz, ballon à lâcher. 1 unité = 20 cm.
import { useFrame } from '@react-three/fiber';
import { useEffect, useMemo, useRef } from 'react';
import * as THREE from 'three';
import { fr } from '@/lab-engine/core/atelier';
import { GAZ, N_GAZ_MAX, ecrire, gazDe, molaire, sensBallon, volumeMolaire } from '@/lab-engine/models/mole/modele';
import { composition, ELEMENTS } from '@/lib/pc/chimie';
import { Interactif, useAmbiance } from '../svt3d/Ambiance';
import { rythme } from '../svt3d/commandes';
import { alea } from '../svt3d/bruit';
import { revolution } from '../svt3d/geometrie';
import { Cable, useVerre } from '../svt3d/verrerie';
import { Afficheur } from '../lumiere/Recepteurs';
import { Ecriteau } from '../paillasse/appareils';
import { inox, plastiqueNoir, useToile } from '../paillasse/verres';

/** Litres par unité³ : (2 dm)³ = 8 L. */
const L_U = 8;
const R = 0.86;
const AIRE = Math.PI * R * R;
const H_MAX = (N_GAZ_MAX * volumeMolaire(60)) / L_U / AIRE + 0.12;
const FOND = 0.2;
export const PAR_MOL = 60;
const N = N_GAZ_MAX * PAR_MOL;
const tri = (t) => { const u = ((t % 2) + 2) % 2; return u < 1 ? u : 2 - u; };
const ATOMES_MAX = 5;
/** Molécules en mouvement : trajectoires rectilignes avec rebonds, calculées directement. */
function Molecules({ f, n, h, T }) {
  const ref = useRef();
  const t = useRef(0);
  const { anime } = useAmbiance();
  const atomes = useMemo(() => {
    const l = Object.entries(composition(f)).flatMap(([e, k]) => Array.from({ length: k }, () => e));
    // au plus cinq boules par molécule : les gros atomes d'abord
    return l.sort((a, b) => ELEMENTS[b].M - ELEMENTS[a].M).slice(0, ATOMES_MAX);
  }, [f]);
  const p = useMemo(() => {
    const x = alea(17);
    return Array.from({ length: N }, () => ({ a: x() * 6.283, d: (x() * 2 - 1) * 0.86, s: x() * 2, y: x() * 2, vs: (0.35 + x() * 0.7) * (x() < 0.5 ? -1 : 1), vy: (0.35 + x() * 0.7) * (x() < 0.5 ? -1 : 1), q: x() * 6, w: x() - 0.5 }));
  }, []);
  const o = useMemo(() => ({ m: new THREE.Object3D(), e: new THREE.Euler(), v: new THREE.Vector3(), c: new THREE.Color() }), []);
  const v0 = Math.sqrt(30 / molaire(f)) * Math.sqrt((T + 273) / 293);
  const visibles = Math.round(n * PAR_MOL);
  const poser = () => {
    const re = R - 0.07;
    const he = Math.max(0.01, h.current - 0.14);
    p.forEach((q, i) => {
      const on = i < visibles;
      const demi = Math.sqrt(1 - q.d * q.d) * re;
      const s = (tri(q.s + (t.current * q.vs * v0) / (2 * demi)) * 2 - 1) * demi;
      const [c, z] = [Math.cos(q.a), Math.sin(q.a)];
      const x = c * s - z * q.d * re;
      const zz = z * s + c * q.d * re;
      const y = FOND + 0.07 + tri(q.y + (t.current * q.vy * v0) / he) * he;
      o.e.set(q.q + t.current * q.w * 4, q.q * 2 + t.current * 2 * q.w, 0);
      atomes.forEach((e, j) => {
        const d = atomes.length === 1 ? 0 : 0.034;
        const u = (j * 6.283) / atomes.length;
        o.v.set(Math.cos(u) * d, j % 2 ? 0.012 : -0.012, Math.sin(u) * d).applyEuler(o.e);
        o.m.position.set(x + o.v.x, y + o.v.y, zz + o.v.z);
        o.m.scale.setScalar(on ? (e === 'H' ? 0.024 : 0.035) : 1e-6);
        o.m.updateMatrix();
        ref.current.setMatrixAt(i * atomes.length + j, o.m.matrix);
      });
    });
    ref.current.instanceMatrix.needsUpdate = true;
  };
  useEffect(() => {
    for (let i = 0; i < N; i++) atomes.forEach((e, j) => ref.current.setColorAt(i * atomes.length + j, o.c.set(ELEMENTS[e].couleur)));
    ref.current.instanceColor.needsUpdate = true;
    poser();
  });
  useFrame((_, dt) => {
    if (anime) t.current += Math.min(dt, 0.05) * rythme() * 0.9;
    poser();
  });
  return (
    <instancedMesh key={atomes.length} ref={ref} args={[undefined, undefined, N * atomes.length]} frustumCulled={false}>
      <sphereGeometry args={[1, 12, 9]} />
      <meshStandardMaterial roughness={0.35} />
    </instancedMesh>
  );
}
function Graduations() {
  const tex = useToile((g, L, H) => {
    g.clearRect(0, 0, L, H);
    g.fillStyle = '#10233f';
    g.strokeStyle = '#10233f';
    g.textBaseline = 'middle';
    g.textAlign = 'right';
    const px = H / H_MAX / AIRE / L_U;
    g.font = `800 ${px * 3.6}px system-ui`;
    for (let v = 0; v <= 54; v += 1) {
      const y = H - v * px;
      const gros = v % 10 === 0;
      g.lineWidth = gros ? 6 : 3;
      g.beginPath();
      g.moveTo(L, y);
      g.lineTo(L * (gros ? 0.55 : v % 5 === 0 ? 0.68 : 0.82), y);
      g.stroke();
      if (gros && v) g.fillText(`${v} L`, L * 0.5, y);
    }
  }, 'grad', 256, 1024);
  return (
    <mesh position={[0, FOND + H_MAX / 2, 0]} renderOrder={8}>
      <cylinderGeometry args={[R + 0.025, R + 0.025, H_MAX, 30, 1, true, 0.35, 0.62]} />
      <meshBasicMaterial map={tex} transparent toneMapped={false} depthWrite={false} side={THREE.DoubleSide} />
    </mesh>
  );
}
function Cylindre({ m, r }) {
  const verre = useVerre({ opacite: 0.09, bord: 0.6 });
  const but = r.V / L_U / AIRE;
  const h = useRef(but);
  const piston = useRef();
  const { anime } = useAmbiance();
  useFrame((_, dt) => {
    h.current = anime ? h.current + (but - h.current) * (1 - Math.exp(-Math.min(dt, 0.05) * 3)) : but;
    piston.current.position.y = FOND + Math.max(0.02, h.current);
  });
  const chaud = (m.T - 20) / 40;
  return (
    <group>
      <mesh position={[0, FOND / 2, 0]} material={plastiqueNoir()} castShadow receiveShadow><cylinderGeometry args={[R + 0.16, R + 0.2, FOND, 56]} /></mesh>
      <mesh position={[0, FOND + 0.004, 0]}><cylinderGeometry args={[R, R, 0.01, 56]} /><meshStandardMaterial color={new THREE.Color('#7fb6e8').lerp(new THREE.Color('#e8542a'), Math.min(1, Math.max(0, m.T / 60)))} emissive="#e8542a" emissiveIntensity={Math.max(0, chaud) * 0.6} roughness={0.5} /></mesh>
      <Molecules key={m.gaz} f={gazDe(m.gaz).f} n={m.n} h={h} T={m.T} />
      <mesh position={[0, FOND + H_MAX / 2, 0]} material={verre} renderOrder={7}><cylinderGeometry args={[R + 0.02, R + 0.02, H_MAX, 64, 1, true]} /></mesh>
      <mesh position={[0, FOND + H_MAX, 0]} rotation={[Math.PI / 2, 0, 0]} material={inox()}><torusGeometry args={[R + 0.025, 0.022, 12, 64]} /></mesh>
      <group ref={piston}>
        <mesh position={[0, 0.045, 0]} castShadow><cylinderGeometry args={[R - 0.008, R - 0.008, 0.07, 56]} /><meshStandardMaterial color="#c9ced6" metalness={0.7} roughness={0.3} /></mesh>
        <mesh position={[0, 0.045, 0]}><cylinderGeometry args={[R + 0.004, R + 0.004, 0.024, 56]} /><meshStandardMaterial color="#1b1d21" roughness={0.8} /></mesh>
        <mesh position={[0, 0.17, 0]} castShadow><cylinderGeometry args={[0.13, 0.17, 0.18, 32]} /><meshStandardMaterial color="#ffb000" roughness={0.45} /></mesh>
      </group>
      <Graduations />
    </group>
  );
}
function Bouteille({ g, actif }) {
  const geo = useMemo(() => revolution([[0, 0], [0.19, 0], [0.21, 0.03], [0.21, 0.95], [0.18, 1.08], [0.09, 1.17], [0.075, 1.24], [0, 1.24]], 40), []);
  const tex = useToile((c, L, H) => {
    c.fillStyle = '#fdfbf4';
    c.fillRect(0, 0, L, H);
    c.fillStyle = '#10233f';
    c.textAlign = 'center';
    c.textBaseline = 'middle';
    c.font = `800 ${H * 0.42}px system-ui`;
    c.fillText(ecrire(g.f), L / 2, H * 0.36, L * 0.9);
    c.font = `600 ${H * 0.2}px system-ui`;
    c.fillText(g.nom, L / 2, H * 0.76, L * 0.92);
  }, g.id, 320, 256);
  return (
    <group>
      <mesh geometry={geo} castShadow receiveShadow><meshPhysicalMaterial color={g.couleur} roughness={0.32} clearcoat={0.6} metalness={0.15} /></mesh>
      <mesh position={[0, 0.62, 0]}><cylinderGeometry args={[0.2125, 0.2125, 0.36, 28, 1, true, -0.95, 1.9]} /><meshStandardMaterial map={tex} roughness={0.7} /></mesh>
      <mesh position={[0, 1.3, 0]} material={inox()} castShadow><cylinderGeometry args={[0.05, 0.06, 0.14, 20]} /></mesh>
      <mesh position={[0, 1.4, 0]} rotation={[Math.PI / 2, 0, 0]} castShadow><torusGeometry args={[0.075, 0.022, 10, 26]} /><meshStandardMaterial color={actif ? '#ffb000' : '#2b313a'} roughness={0.5} /></mesh>
    </group>
  );
}
const ATTACHE = 1.45;
const HAUT = 3.35;
function Ballon({ m }) {
  const g = gazDe(m.gaz);
  const ref = useRef();
  const fil = useRef();
  const { anime } = useAmbiance();
  const e = useRef({ y: ATTACHE, v: 0, t: 0 });
  const but = m.lache ? (sensBallon(g.f) === 'monte' ? HAUT : 0.42) : ATTACHE;
  // accélération d'autant plus vive que le gaz est éloigné de la densité de l'air
  const force = Math.min(1.6, 0.35 + Math.abs(molaire(g.f) - 29) / 29) * 1.1;
  const poser = () => {
    const s = e.current;
    ref.current.position.set(Math.sin(s.t * 0.9) * 0.035, s.y, Math.cos(s.t * 0.7) * 0.03);
    ref.current.rotation.z = Math.sin(s.t * 1.1) * 0.05;
    fil.current.scale.y = Math.max(0.01, s.y - 0.52);
    fil.current.visible = !m.lache;
  };
  useEffect(() => {
    if (!anime) e.current.y = but;
    poser();
  });
  useFrame((_, dt0) => {
    if (!anime) return;
    const s = e.current;
    const dt = Math.min(dt0, 0.05) * rythme();
    s.t += dt;
    if (m.lache) {
      const sens = Math.sign(but - s.y) || 1;
      if (Math.abs(but - s.y) > 0.01) {
        s.v += (force * sens - s.v * 1.3) * dt;
        const y = s.y + s.v * dt;
        if ((but - y) * sens <= 0) [s.y, s.v] = [but, Math.abs(s.v) > 0.2 ? -s.v * 0.35 : 0];
        else s.y = y;
      }
    } else {
      s.v = 0;
      s.y += (but - s.y) * (1 - Math.exp(-dt * 3));
    }
    poser();
  });
  const geo = useMemo(() => {
    const s = new THREE.SphereGeometry(0.44, 48, 36);
    const p = s.attributes.position;
    for (let i = 0; i < p.count; i++) { const y = p.getY(i); if (y < 0) { const k = 1 + y * 0.32; p.setXYZ(i, p.getX(i) * k, y * 1.14, p.getZ(i) * k); } }
    s.computeVertexNormals();
    return s;
  }, []);
  return (
    <group>
      <mesh position={[0, 0.07, 0]} castShadow receiveShadow><cylinderGeometry args={[0.2, 0.24, 0.14, 32]} /><meshStandardMaterial color="#5b6570" metalness={0.5} roughness={0.4} /></mesh>
      <group ref={fil} position={[0, 0.1, 0]}><mesh position={[0, 0.5, 0]}><cylinderGeometry args={[0.008, 0.008, 1, 8]} /><meshStandardMaterial color="#f4f1ea" /></mesh></group>
      <group ref={ref}>
        <mesh geometry={geo} castShadow><meshPhysicalMaterial color={g.couleur} roughness={0.18} clearcoat={1} clearcoatRoughness={0.08} transparent opacity={0.9} /></mesh>
        <mesh position={[0, -0.52, 0]} rotation={[Math.PI, 0, 0]}><coneGeometry args={[0.05, 0.08, 16]} /><meshStandardMaterial color={g.couleur} roughness={0.4} /></mesh>
      </group>
    </group>
  );
}
export function Gaz3D({ m, r, actions, sel }) {
  const g = gazDe(m.gaz);
  const prev = m.previsions.find((p) => p.gaz === m.gaz);
  const i = GAZ.indexOf(g);
  return (
    <group>
      <Interactif nom="Bouteilles de gaz" onSelect={() => actions.auMateriel('bouteilles-gaz')} actif={sel === 'bouteilles-gaz'} halo={false} rayon={0.5} hauteurNom={1.6} position={[0.4, 0, -1.55]}>
        {GAZ.map((x, k) => (
          <group key={x.id} position={[(k - 2) * 0.6, 0, 0]} onClick={(e) => (e.stopPropagation(), actions.gaz(x.id))}><Bouteille g={x} actif={x.id === m.gaz} /></group>
        ))}
      </Interactif>
      <Cable de={[0.4 + (i - 2) * 0.6, 1.36, -1.5]} vers={[-0.85, 0.14, -0.85]} mou={0.1} rayon={0.022} couleur="#2b313a" />
      <Interactif nom="Cylindre à piston" onSelect={() => actions.auMateriel('cylindre-gaz')} actif={sel === 'cylindre-gaz'} rayon={1.15} hauteurNom={3.3} position={[-0.95, 0, 0]}>
        <Cylindre m={m} r={r} />
      </Interactif>
      <Afficheur texte={`${fr(r.V, 1)} L`} sous={`${fr(m.n, 2)} mol à ${fr(m.T, 0)} °C`} l={0.95} position={[-1.45, 0, 1.35]} />
      <Afficheur texte={`${fr(r.mGaz, 1)} g`} sous={`masse de ${ecrire(g.f)}`} l={0.95} position={[-0.3, 0, 1.35]} />
      <Interactif nom="Ballon" onSelect={() => actions.auMateriel('ballon-lache')} actif={sel === 'ballon-lache'} rayon={0.55} hauteurNom={2.2} position={[1.2, 0, 0.25]}>
        <Ballon key={m.gaz} m={m} />
      </Interactif>
      <Ecriteau texte={prev ? `d = ${fr(r.d, 2)}` : 'd = M ÷ 29'} sous={prev ? `${ecrire(g.f)} ${sensBallon(g.f)}` : 'monte ou descend ?'} l={1} h={0.42} position={[1.2, 0, 1.05]} />
    </group>
  );
}
