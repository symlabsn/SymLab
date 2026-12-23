'use client';
// Roue du cycle de la fougère : six places où l'élève range les maquettes ; elle tourne une fois complète.
import { useFrame } from '@react-three/fiber';
import { useMemo, useRef } from 'react';
import * as THREE from 'three';
import { CYCLE, MELANGE, cycleComplet } from '../../models/fougere/modele';
import { membrane } from '../reproduction/gametes3d';
import { Doux } from '../reproduction/outils3d';
import { peindre } from '../respiration/flux3d';
import { Etiquette, Interactif, Laboratoire, TEMPS, useAmbiance } from '../svt3d/Ambiance';
import { alea, fbm3 } from '../svt3d/bruit';
import { mergeSimple, tube } from '../svt3d/faune';
import { rocher } from '../svt3d/geometrie';
import { bois, repeter } from '../svt3d/textures';
import { anneau, antherozoide, demiCapsule, fronde, penne, soresPenne } from './geometrie';
import { Filament, JeuneFougere, Prothalle, useLiberer } from './pieces';

const RAYON = 1.42;
const angle = (i) => -Math.PI / 2 - (i / 6) * Math.PI * 2;
/** Place n° i sur la roue : la première au fond à gauche, puis dans le sens des aiguilles. */
const surRoue = (i) => [Math.cos(angle(i) + Math.PI * 1.17) * RAYON, 0.2, Math.sin(angle(i) + Math.PI * 1.17) * RAYON * -1];
const surPlateau = (k) => [-2.2 + k * 0.86, 0.06, 2.42];
export const cadrageCycle = (aspect) => {
  const etroit = aspect < 0.95;
  const d = 7.3 * (etroit ? 1.02 / aspect : Math.max(1, 1.1 / aspect));
  const cible = [etroit ? 0.4 : 0.12, 0.1, etroit ? 1.9 : 1.35];
  return { position: [cible[0], cible[1] + d * 0.62, cible[2] + d * 0.8], cible };
};
export const LIMITES_CYCLE = { min: 1.4, max: 14, polaire: 1.45 };

/** Fronde retournée, avec ses sores, dressée sur un socle. */
function FrondeSores() {
  const o = useMemo(() => {
    const f = fronde({ points: [[0, 0, 0], [0.02, 0.35, 0.04], [0, 0.72, 0.03]], L: 0.27, n: 11, nu: 0.12, haut: [0, 0, -1], graine: 3, retombe: 0.05 });
    return { ...f, p: peindre(penne({ lobes: 7 }), (x, y, z) => new THREE.Color('#4f8a28').lerp(new THREE.Color('#8dbb42'), z)), s: soresPenne({ lobes: 7 }).scale(1.12, 1.5, 1), mp: new THREE.MeshStandardMaterial({ vertexColors: true, side: THREE.DoubleSide, roughness: 0.55 }), ms: new THREE.MeshStandardMaterial({ color: '#8a4218', roughness: 0.75 }) };
  }, []);
  const lib = useMemo(() => ({ l: [o.p, o.s, o.mp, o.ms, o.rachis] }), [o]);
  useLiberer(lib);
  const poser = (x) => {
    if (!x || x.userData.ok) return;
    o.matrices.forEach((q, i) => x.setMatrixAt(i, q));
    x.instanceMatrix.needsUpdate = true;
    x.userData.ok = true;
    x.computeBoundingSphere();
  };
  return (
    <group position={[0, 0.04, -0.06]} rotation={[-0.42, 0, 0]}>
      <mesh geometry={o.rachis} castShadow scale={[0.4, 1, 0.4]}>
        <meshStandardMaterial color="#8a8440" roughness={0.6} />
      </mesh>
      <instancedMesh ref={poser} args={[o.p, o.mp, o.matrices.length]} castShadow />
      <instancedMesh ref={poser} args={[o.s, o.ms, o.matrices.length]} />
    </group>
  );
}
/** Sporange ouvert et nuage de spores. */
function SporangeOuvert() {
  const o = useMemo(() => {
    const r = alea(6);
    const sp = [];
    for (let i = 0; i < 38; i++) {
      const [a, d] = [r() * 2.4 - 0.7, 0.16 + 0.3 * r()];
      sp.push(new THREE.IcosahedronGeometry(0.016 + r() * 0.006, 1).translate(Math.cos(a) * d, 0.36 + Math.sin(a) * d * 0.8, (r() - 0.5) * 0.3));
    }
    return { bas: demiCapsule(false), haut: demiCapsule(true), fixe: anneau(180, 262, 6), mob: anneau(62, 180, 9), pied: tube([[0.02, 0, 0], [0, 0.12, 0]], 0.03, 0.035, 10, 8), sp: mergeSimple(sp), m: new THREE.MeshPhysicalMaterial({ vertexColors: true, side: THREE.DoubleSide, roughness: 0.35, clearcoat: 0.6 }) };
  }, []);
  useLiberer(o);
  const nuage = useRef();
  useFrame(() => {
    if (nuage.current) nuage.current.position.set(0.02 * Math.sin(TEMPS.value), 0.02 * Math.sin(TEMPS.value * 1.3), 0);
  });
  return (
    <>
      <mesh geometry={o.pied} castShadow>
        <meshPhysicalMaterial color="#c8c070" roughness={0.4} />
      </mesh>
      <group position={[-0.05, 0.3, 0]} scale={0.2} rotation={[0, 0.25, 0]}>
        <mesh geometry={o.bas} material={o.m} castShadow />
        <mesh geometry={o.fixe} material={o.m} castShadow />
        <group position={[-1, 0, 0]} rotation={[0, 0, 0.9]}>
          <group position={[1, 0, 0]}>
            <mesh geometry={o.haut} material={o.m} castShadow />
            <mesh geometry={o.mob} material={o.m} castShadow />
          </group>
        </group>
      </group>
      <group ref={nuage}>
        <mesh geometry={o.sp} castShadow>
          <meshStandardMaterial color="#6a3a14" roughness={0.75} />
        </mesh>
      </group>
    </>
  );
}
/** Motte de terre sous les maquettes. */
function Motte() {
  const o = useMemo(() => ({ g: peindre(rocher(0.33, 7, { aplati: 0.1, detail: 5, rugosite: 0.1 }), (x, y, z) => new THREE.Color('#5a3f2a').lerp(new THREE.Color('#33220f'), fbm3(x * 14, y * 14, z * 14) + 0.2)) }), []);
  useLiberer(o);
  return (
    <mesh geometry={o.g} position={[0, 0.03, 0]} castShadow receiveShadow>
      <meshStandardMaterial vertexColors roughness={0.95} />
    </mesh>
  );
}
/** Gamètes mâles autour du gamète femelle, dans une goutte d'eau. */
function Rencontre() {
  const o = useMemo(() => ({ g: antherozoide(), eau: membrane('#8fcbff', { force: 0.6, fond: 0.07 }), f: new THREE.MeshPhysicalMaterial({ color: '#f0b45c', roughness: 0.25, clearcoat: 1 }), m: new THREE.MeshPhysicalMaterial({ color: '#ffe2a0', emissive: '#d07a18', emissiveIntensity: 0.35, roughness: 0.3 }) }), []);
  useLiberer(o);
  const ref = useRef();
  useFrame(() => {
    if (ref.current) ref.current.rotation.z = Math.sin(TEMPS.value * 0.7) * 0.2;
  });
  return (
    <group position={[0, 0.36, 0]}>
      <mesh material={o.f} scale={0.145} castShadow>
        <sphereGeometry args={[1, 36, 24]} />
      </mesh>
      <group ref={ref}>
        {[2.7, 3.5, 4.2, 1.9, 0.9].map((a, i) => (
          <mesh key={a} geometry={o.g} material={o.m} position={[Math.cos(a) * 0.235, Math.sin(a) * 0.22, 0.08 - i * 0.03]} rotation={[0, 0, a + Math.PI]} scale={0.12} />
        ))}
      </group>
      <mesh material={o.eau} renderOrder={6}>
        <sphereGeometry args={[0.35, 44, 30]} />
      </mesh>
      <mesh position={[0, -0.345, 0]} castShadow>
        <cylinderGeometry args={[0.1, 0.14, 0.05, 30]} />
        <meshStandardMaterial color="#d6dde6" metalness={0.5} roughness={0.35} />
      </mesh>
    </group>
  );
}
function Maquette({ id }) {
  if (id === 'sores') return <FrondeSores />;
  if (id === 'spores') return <SporangeOuvert />;
  if (id === 'fecondation') return <Rencontre />;
  return (
    <>
      <Motte />
      {id === 'filament' && <Filament n={4} scale={0.17} position={[-0.27, 0.2, 0]} rotation={[0.2, 0, 0.12]} />}
      {id === 'prothalle' && <Prothalle scale={0.33} position={[0, 0.24, -0.02]} rotation={[0.62, 0, 0]} organes={false} />}
      {id === 'jeune' && (
        <>
          <Prothalle scale={0.15} position={[0, 0.11, 0.03]} rotation={[0.3, 0, 0]} organes={false} />
          <JeuneFougere n={4} scale={0.62} position={[0, 0.1, 0]} racines={false} />
        </>
      )}
    </>
  );
}

export default function Cycle3D({ f, actions, etroit }) {
  const place = f.ordre;
  const complet = cycleComplet(f);
  const tourne = useRef();
  const { anime } = useAmbiance();
  const tex = useMemo(() => repeter(bois('clair'), 3, 3), []);
  const fleches = useMemo(() => {
    const gs = [];
    for (let i = 0; i < 6; i++) {
      const [a, b] = [i + 0.33, i + 0.67].map((x) => surRoue(x));
      const m = surRoue(i + 0.5);
      const g = tube([a, m, b].map(([x, , z]) => [x, 0.215, z]), 0.03, 0.03, 8, 16);
      const pointe = new THREE.ConeGeometry(0.075, 0.16, 18);
      pointe.rotateX(Math.PI / 2);
      const d = new THREE.Vector3(b[0] - m[0], 0, b[2] - m[2]).normalize();
      pointe.applyQuaternion(new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 0, 1), d));
      pointe.translate(b[0], 0.215, b[2]);
      gs.push(mergeSimple([g, pointe]));
    }
    return gs;
  }, []);
  useLiberer(useMemo(() => ({ l: fleches }), [fleches]));
  useFrame((_, dt) => {
    const g = tourne.current;
    if (!g) return;
    if (complet && anime) g.rotation.y += Math.min(dt, 0.05) * 0.16;
    else g.rotation.y += (Math.round(g.rotation.y / (Math.PI * 2)) * Math.PI * 2 - g.rotation.y) * 0.1;
  });
  return (
    <>
      <Laboratoire table={[9, 10]} moderne plateau="verre" soleil={[-0.35, 0.9, 0.45]} etendueOmbres={4.2} />
      <mesh position={[-0.05, 0.03, 2.47]} castShadow receiveShadow>
        <boxGeometry args={[5.3, 0.06, 0.92]} />
        <meshStandardMaterial {...tex} color="#c89a63" roughness={0.6} />
      </mesh>
      <group ref={tourne}>
        <mesh position={[0, 0.09, 0]} castShadow receiveShadow>
          <cylinderGeometry args={[1.94, 2.0, 0.18, 96]} />
          <meshStandardMaterial {...tex} roughness={0.55} />
        </mesh>
        <mesh position={[0, 0.188, 0]} receiveShadow>
          <cylinderGeometry args={[0.6, 0.6, 0.02, 64]} />
          <meshStandardMaterial color="#1f6b3a" roughness={0.5} />
        </mesh>
        {CYCLE.map((c, i) => {
          const p = surRoue(i);
          return (
            <group key={c.id}>
              <mesh position={[p[0], 0.19, p[2]]} receiveShadow>
                <cylinderGeometry args={[0.45, 0.47, 0.03, 48]} />
                <meshStandardMaterial color={i < place ? '#f7f3ea' : i === place ? '#ffd866' : '#cfc1a8'} roughness={0.6} emissive={i === place ? '#8a6a00' : '#000000'} emissiveIntensity={0.25} />
              </mesh>
              {i < place && (
                <mesh geometry={fleches[(i + 5) % 6]} visible={i > 0 || complet} castShadow>
                  <meshStandardMaterial color="#1f7a3d" roughness={0.45} />
                </mesh>
              )}
              {i >= place && (
                <Etiquette position={[p[0], 0.24, p[2]]} variante="cu-tag">
                  {i + 1}
                </Etiquette>
              )}
            </group>
          );
        })}
        {CYCLE.slice(0, place).map((c, i) => (
          <Doux key={c.id} position={surRoue(i)} taille={1} vitesse={3} arc={0.35}>
            <Maquette id={c.id} />
            <Etiquette position={[0, -0.02, 0.52]} variante="cu-tag cu-tag--choisi" visible={!etroit || i === place - 1}>
              {`${i + 1}. ${c.court}`}
            </Etiquette>
          </Doux>
        ))}
      </group>
      {MELANGE.map((i, k) => {
        const c = CYCLE[i];
        if (i < place) return null;
        return (
          <Interactif key={c.id} position={surPlateau(k)} rayon={0.4} onSelect={() => actions.carte(c.id)}>
            <group scale={0.84}>
              <Maquette id={c.id} />
            </group>
            <Etiquette position={[0, 0, 0.5]} variante="cu-tag rp-nom" visible={!etroit}>
              {c.court}
            </Etiquette>
          </Interactif>
        );
      })}
    </>
  );
}
