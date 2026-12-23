'use client';
// Outils communs aux stations « chaîne » et « observation de près » : minuteries d'animation, table,
// doigts vus à la loupe, coin de terre souillé, eau qui coule.
import { useFrame } from '@react-three/fiber';
import { useMemo, useRef, useState } from 'react';
import * as THREE from 'three';
import { Particules, TEMPS, useAmbiance } from '../svt3d/Ambiance';
import { alea } from '../svt3d/bruit';
import { rythme } from '../svt3d/commandes';
import { Herbes } from '../svt3d/flore';
import { bois, repeter, sol } from '../svt3d/textures';

/** Durée écoulée (secondes d'animation) depuis le dernier changement de `cle`. */
export function useDepuis(cle) {
  const debut = useRef({ cle, t: null });
  if (debut.current.cle !== cle) debut.current = { cle, t: null };
  return () => {
    debut.current.t ??= TEMPS.value;
    return TEMPS.value - debut.current.t;
  };
}
/** Renseigne un état React quand l'animation avance (par pas), pour les rares choses qui en dépendent. */
export function useAvance(cle, duree, pas = 24) {
  const depuis = useDepuis(cle);
  const { anime } = useAmbiance();
  const [v, setV] = useState({ cle, k: 0 });
  useFrame(() => {
    const k = anime ? Math.round(Math.min(1, depuis() / duree) * pas) / pas : 1;
    if (v.cle !== cle || v.k !== k) setV({ cle, k });
  });
  return v.cle === cle ? v.k : 0;
}

/** Valeur affichée qui rejoint `cible` à `vitesse` unités par seconde, par paliers de `pas`. */
export function usePaliers(cible, vitesse, pas) {
  const { anime } = useAmbiance();
  const v = useRef(cible);
  const [vu, setVu] = useState(cible);
  useFrame((_, dt) => {
    if (v.current === cible) return;
    const d = Math.min(dt, 0.05) * vitesse * rythme();
    v.current = !anime || Math.abs(cible - v.current) <= d || (pas > 0.1 && cible < v.current) ? cible : v.current + Math.sign(cible - v.current) * d;
    const q = v.current === cible ? cible : Math.round(v.current / pas) * pas;
    if (q !== vu) setVu(q);
  });
  return vu;
}

/** Table de plein air des stations d'observation ; le plateau est à la hauteur T. */
export const T = 0.75;
export function Table() {
  const mat = useMemo(() => new THREE.MeshStandardMaterial({ ...repeter(bois('gris'), 5, 2.4), roughness: 0.85 }), []);
  const pied = useMemo(() => new THREE.MeshStandardMaterial({ ...repeter(bois('fonce'), 0.3, 1) }), []);
  return (
    <>
      <mesh position={[0.1, T - 0.04, 0]} material={mat} castShadow receiveShadow>
        <boxGeometry args={[4.3, 0.08, 1.8]} />
      </mesh>
      {[-1.9, 2.1].flatMap((x) => [-0.8, 0.8].map((z) => (
        <mesh key={`${x}${z}`} position={[x, (T - 0.08) / 2, z]} material={pied} castShadow>
          <boxGeometry args={[0.1, T - 0.08, 0.1]} />
        </mesh>
      )))}
    </>
  );
}

/** Petits œufs et grains de terre vus à la loupe. */
export const semis = (n, graine, r0, r1, z = 0) => {
  const r = alea(graine);
  return Array.from({ length: n }, () => {
    const a = r() * 6.28;
    const d = Math.sqrt(r()) * 0.88;
    return [Math.cos(a) * d, Math.sin(a) * d, z - r() * 0.12, r0 + r() * (r1 - r0)];
  });
};
/** Doigt dont le bas s'arrête au bord rond de la loupe. */
const DOIGTS = new Map();
function doigt(dx, dy) {
  const cle = `${dx}|${dy}`;
  if (DOIGTS.has(cle)) return DOIGTS.get(cle);
  const g = new THREE.CapsuleGeometry(0.235, 0.9, 12, 30, 24);
  const p = g.attributes.position;
  for (let i = 0; i < p.count; i++) {
    const x = p.getX(i) + dx;
    const y = p.getY(i) + dy;
    const k = Math.min(1, 1 / Math.hypot(x, y));
    p.setXY(i, x * k - dx, y * k - dy);
  }
  g.computeVertexNormals();
  DOIGTS.set(cle, g);
  return g;
}
/** Bout de doigt géant dans la loupe : ce qui les salit se met dans `children`. */
export function Doigts({ children }) {
  const peau = useMemo(() => new THREE.MeshPhysicalMaterial({ color: '#a8714c', roughness: 0.5, clearcoat: 0.15 }), []);
  const ongle = useMemo(() => new THREE.MeshPhysicalMaterial({ color: '#e6bda2', roughness: 0.3, clearcoat: 0.6 }), []);
  return (
    <group>
      {[-0.5, 0.02, 0.52].map((x, i) => (
        <group key={i} position={[x, -0.6 + (i === 1 ? 0.12 : 0), -0.14]}>
          <mesh material={peau} geometry={doigt(x, -0.6 + (i === 1 ? 0.12 : 0))} />
          <mesh material={ongle} position={[0, 0.51, 0.15]} rotation={[-0.42, 0, 0]} scale={[0.15, 0.2, 0.08]}>
            <sphereGeometry args={[1, 24, 16]} />
          </mesh>
        </group>
      ))}
      {children}
    </group>
  );
}

const TACHE = (() => {
  const f = new THREE.Shape();
  for (let i = 0; i <= 60; i++) {
    const a = (i / 60) * Math.PI * 2;
    const r = 0.42 + 0.06 * Math.sin(a * 3 + 1) + 0.04 * Math.sin(a * 7) + 0.02 * Math.sin(a * 13 + 2);
    f[i ? 'lineTo' : 'moveTo'](Math.cos(a) * r, Math.sin(a) * r);
  }
  return f;
})();
const ZONE_HERBES = (r) => [(r() - 0.5) * 1.8, -0.95 + r() * 0.55];
/** Coin de terre où l'on a fait ses besoins : sol souillé, herbes. Représentation sobre. */
export function CoinSale() {
  const mat = useMemo(() => new THREE.MeshStandardMaterial({ ...repeter(sol('sable'), 1), color: '#6f5434', transparent: true, polygonOffset: true, polygonOffsetFactor: -2 }), []);
  return (
    <>
      <mesh rotation={[-Math.PI / 2, 0, 0.4]} position={[0, 0.004, 0]} material={mat} receiveShadow scale={[1.25, 0.8, 1]}>
        <shapeGeometry args={[TACHE]} />
      </mesh>
      <Herbes zone={ZONE_HERBES} nombre={620} teintes="verte" hauteur={[0.2, 0.85]} largeur={0.028} graine={6} />
    </>
  );
}

/** Eau et savon qui coulent sur les mains. */
export const EauQuiCoule = ({ y }) => (
  <Particules
    nombre={26}
    taille={0.035}
    couleur="#bfe4ff"
    opacite={0.85}
    init={(i, p, r) => {
      p.vie = 0.7;
      p.age = r() * 0.7;
      p.a = (r() - 0.5) * 0.05;
    }}
    maj={(p, dt) => {
      p.age += dt;
      const k = p.age / p.vie;
      p.x = p.a;
      p.y = y - k * k * 0.5;
      p.z = 0.24 + p.a;
      return p.age < p.vie;
    }}
  />
);
