'use client';
// Table des molécules : bacs d'atomes, socle d'assemblage, modèle éclaté ou compact.
import { useFrame } from '@react-three/fiber';
import { useEffect, useMemo, useRef } from 'react';
import * as THREE from 'three';
import { ATOMES, SYMBOLES, liaisons, moleculeDe, total } from '@/lab-engine/models/matiere/modele';
import { useAmbiance, Interactif } from '../svt3d/Ambiance';
import { rythme } from '../svt3d/commandes';
import { alea } from '../svt3d/bruit';
import { revolution } from '../svt3d/geometrie';
import { Ecriteau } from '../paillasse/appareils';

const materiaux = {};
export const matAtome = (c) => (materiaux[c] ??= new THREE.MeshPhysicalMaterial({ color: c, roughness: 0.24, clearcoat: 0.8, clearcoatRoughness: 0.1 }));
let boule;
export const geoBoule = () => (boule ??= new THREE.SphereGeometry(1, 40, 30));
let boisLiaison;
const matLiaison = () => (boisLiaison ??= new THREE.MeshPhysicalMaterial({ color: '#c9ced6', roughness: 0.35, clearcoat: 0.5 }));

/** Objet qui rejoint sa place en douceur (position, taille). */
function Glisse({ vers, taille = 1, de, retard = 0, children }) {
  const { anime } = useAmbiance();
  const ref = useRef();
  const e = useRef({ p: new THREE.Vector3(...(de ?? vers)), s: taille, t: -retard });
  useEffect(() => {
    if (!anime) {
      e.current.p.set(...vers);
      e.current.s = taille;
    }
    ref.current.position.copy(e.current.p);
    ref.current.scale.setScalar(e.current.s);
  });
  useFrame(({ invalidate }, dt) => {
    const s = e.current;
    s.t += dt;
    if (s.t < 0) return invalidate();
    const k = 1 - Math.exp(-Math.min(dt, 0.05) * 7);
    s.p.x += (vers[0] - s.p.x) * k;
    s.p.y += (vers[1] - s.p.y) * k;
    s.p.z += (vers[2] - s.p.z) * k;
    s.s += (taille - s.s) * k;
    ref.current.position.copy(s.p);
    ref.current.scale.setScalar(s.s);
    if (Math.abs(vers[0] - s.p.x) + Math.abs(vers[1] - s.p.y) + Math.abs(vers[2] - s.p.z) + Math.abs(taille - s.s) > 1e-3) invalidate();
    return undefined;
  });
  return <group ref={ref}>{children}</group>;
}
const XB = (i) => (i - 2.5) * 0.7;
const BAC = [0, 0, 1.45];
const SOCLE = [0, 0, -0.55];
const CENTRE = 1.75;
function Bac({ s }) {
  const geo = useMemo(() => revolution([[0, 0.02], [0.3, 0.02], [0.38, 0.12], [0.39, 0.24], [0.37, 0.24], [0.35, 0.13], [0.28, 0.05], [0, 0.05]], 44), []);
  const { couleur, r } = ATOMES[s];
  const l = useMemo(() => {
    const x = alea(s.charCodeAt(0));
    return Array.from({ length: 9 }, (_, i) => {
      const a = i < 6 ? (i / 6) * 6.28 + x() * 0.3 : (i / 3) * 6.28;
      const d = i < 6 ? 0.21 : 0.1;
      return [Math.cos(a) * d, 0.13 + (i < 6 ? 0 : 0.13), Math.sin(a) * d];
    });
  }, [s]);
  return (
    <group>
      <mesh geometry={geo} castShadow receiveShadow>
        <meshStandardMaterial color="#f4f1ea" roughness={0.5} side={THREE.DoubleSide} />
      </mesh>
      {l.map((p, i) => (
        <mesh key={i} geometry={geoBoule()} material={matAtome(couleur)} position={p} scale={r * 0.28} castShadow />
      ))}
    </group>
  );
}
export function Molecules3D({ m, r, actions, sel }) {
  const { anime } = useAmbiance();
  const tourne = useRef();
  const mol = moleculeDe(m.assemblee);
  useFrame((_, dt) => {
    if (anime && mol && tourne.current) tourne.current.rotation.y += Math.min(dt, 0.05) * rythme() * 0.35;
  });
  const etendue = mol ? Math.max(1.2, ...mol.places.map((p) => Math.hypot(p[1], p[3]) + (m.compact ? ATOMES[p[0]].rc : 0.3))) : 1;
  const k = mol ? Math.min(0.62, 1.55 / etendue) : 0.62;
  // atomes en attente : posés en cercle sur le socle
  const libres = [];
  SYMBOLES.forEach((s) => { for (let i = 0; i < m.compte[s]; i++) libres.push([s, i]); });
  const n = total(m.compte);
  // chaque atome garde sa clé quand la molécule se forme : il voyage du socle à sa place
  const rang = {};
  const places = mol ? mol.places.map((p) => { rang[p[0]] = (rang[p[0]] ?? -1) + 1; return { cle: `${p[0]}${rang[p[0]]}`, s: p[0], v: [p[1] * k, CENTRE + p[2] * k, p[3] * k] }; }) : libres.map(([s, i], j) => {
    const a = (j / Math.max(6, n)) * Math.PI * 2;
    const d = n > 9 ? (j % 2 ? 0.95 : 0.6) : 0.72;
    return { cle: `${s}${i}`, s, v: [Math.cos(a) * d, 0.48 + ATOMES[s].r * 0.62, Math.sin(a) * d] };
  });
  return (
    <group position={[-0.1, 0, 0]}>
      <Interactif nom="Socle d’assemblage" onSelect={() => (sel === 'socle-molecule' ? actions.assembler() : actions.auMateriel('socle-molecule'))} actif={sel === 'socle-molecule'} rayon={1.4} hauteurNom={0.7} position={SOCLE}>
        <mesh position={[0, 0.15, 0]} castShadow receiveShadow>
          <cylinderGeometry args={[1.28, 1.36, 0.3, 64]} />
          <meshPhysicalMaterial color="#1f3d6d" roughness={0.35} clearcoat={0.7} />
        </mesh>
        <mesh position={[0, 0.31, 0]} receiveShadow>
          <cylinderGeometry args={[1.18, 1.18, 0.03, 64]} />
          <meshStandardMaterial color="#e9f0f8" roughness={0.45} />
        </mesh>
        {mol && (
          <mesh position={[0, 0.7, 0]}>
            <cylinderGeometry args={[0.018, 0.018, 0.8, 10]} />
            <meshPhysicalMaterial color="#dfeaf5" transparent opacity={0.5} />
          </mesh>
        )}
        <group ref={tourne} rotation={[0, mol ? 0.35 : 0, 0]}>
          {places.map(({ cle, s, v }) => (
            <Glisse key={cle} vers={v} de={[XB(SYMBOLES.indexOf(s)), 0.5, BAC[2] - SOCLE[2]]} taille={mol ? (m.compact ? ATOMES[s].rc : ATOMES[s].r) * k : ATOMES[s].r * 0.62}>
              <mesh geometry={geoBoule()} material={matAtome(ATOMES[s].couleur)} castShadow />
            </Glisse>
          ))}
          {mol && !m.compact && <Liaisons key={mol.id} places={mol.places} k={k} />}
        </group>
      </Interactif>
      {mol && <Ecriteau texte={r.formule} sous={mol.nom} l={1.3} h={0.42} position={[0, 0, 0.92]} />}
      <Interactif nom="Bacs d’atomes" onSelect={() => actions.auMateriel('boules-atomes')} actif={sel === 'boules-atomes'} rayon={0.1} hauteurNom={0.9} position={BAC} halo={false}>
        {SYMBOLES.map((s, i) => (
          <group key={s} position={[XB(i), 0, 0]} scale={0.84} onClick={(e) => (e.stopPropagation(), actions.ajouter(s))}>
            <Bac s={s} />
            <Ecriteau texte={s} sous={ATOMES[s].nom} l={0.62} h={0.3} position={[0, 0, 0.5]} />
          </group>
        ))}
      </Interactif>
    </group>
  );
}
function Liaisons({ places, k }) {
  const { anime } = useAmbiance();
  const ref = useRef();
  const t = useRef(anime ? 0 : 1);
  useFrame(({ invalidate }, dt) => {
    if (t.current >= 1) return;
    t.current = Math.min(1, t.current + Math.min(dt, 0.05) * 1.1);
    const s = Math.max(0.001, (t.current - 0.55) / 0.45);
    ref.current.children.forEach((c) => c.scale.set(s, 1, s));
    invalidate();
  });
  return (
    <group ref={ref}>
      {liaisons(places).map(([i, j]) => {
        const a = new THREE.Vector3(places[i][1], places[i][2], places[i][3]).multiplyScalar(k);
        const b = new THREE.Vector3(places[j][1], places[j][2], places[j][3]).multiplyScalar(k);
        const d = b.clone().sub(a);
        const q = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.clone().normalize());
        const c = a.clone().add(b).multiplyScalar(0.5);
        return (
          <mesh key={`${i}-${j}`} position={[c.x, c.y + CENTRE, c.z]} quaternion={q} scale={anime ? [0.001, 1, 0.001] : 1} material={matLiaison()} castShadow>
            <cylinderGeometry args={[0.05, 0.05, d.length(), 16]} />
          </mesh>
        );
      })}
    </group>
  );
}
