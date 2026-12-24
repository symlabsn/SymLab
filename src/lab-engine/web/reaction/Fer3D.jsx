'use client';
// Fer et soufre : dosage, amorçage en un point, incandescence qui avance, essai à l'aimant.
import { useFrame } from '@react-three/fiber';
import { useEffect, useMemo, useRef } from 'react';
import * as THREE from 'three';
import { fr } from '@/lab-engine/core/atelier';
import { bilanFer } from '@/lab-engine/models/reaction/modele';
import { Interactif, Particules, useAmbiance } from '../svt3d/Ambiance';
import { alea, fbm2 } from '../svt3d/bruit';
import { revolution } from '../svt3d/geometrie';
import { doux } from '../commun/progres';
import { BalanceElectronique, Flacon, Flamme, inox } from '../paillasse/verres';
import { Ecriteau } from '../paillasse/appareils';

const N = 1500;
const PENTE = 0.5;
/** Rayon du tas, grossi trois fois en volume pour rester visible. */
const rayonTas = (fe, s) => Math.cbrt((3 * 3 * (fe / 4 + s / 1.1)) / 1000 / (Math.PI * PENTE));
const GRIS = new THREE.Color('#70767d');
const JAUNE = new THREE.Color('#f2cf2a');
const NOIR = new THREE.Color('#2a2627');
const FEU = new THREE.Color(4.2, 0.95, 0.12);
function Melange({ m }) {
  const { anime } = useAmbiance();
  const ref = useRef();
  const lampe = useRef();
  const x = useRef(m.xf);
  const l = useMemo(() => {
    const r = alea(41);
    return Array.from({ length: N }, () => { const a = r() * 6.283; const d = Math.sqrt(r()); return { a, d, u: r(), v: r(), s: 0.7 + r() * 0.7, h: r(), f: (Math.cos(a) * d + 1) / 2 }; });
  }, []);
  const o = useMemo(() => ({ m: new THREE.Object3D(), c: new THREE.Color() }), []);
  const R = rayonTas(m.fe, m.s);
  const partFe = m.fe / 4 / Math.max(1e-6, m.fe / 4 + m.s / 1.1);
  const fin = bilanFer({ ...m, xf: 1 });
  const total = m.fe + m.s || 1;
  const [rFe, rS] = [fin.fe / total, fin.s / total];
  const poser = () => {
    const vide = !m.fe && !m.s;
    l.forEach((g, i) => {
      const d = g.d * R;
      const b = 0.88 + 0.24 * fbm2(Math.cos(g.a) * d * 9 + 5, Math.sin(g.a) * d * 9 + 2, 2, 7);
      o.m.position.set(Math.cos(g.a) * d, Math.max(0.004, (R - d) * PENTE * (0.72 + 0.28 * g.h) * b), Math.sin(g.a) * d);
      o.m.rotation.set(g.u * 6, g.v * 6, 0);
      // le fer en excès ou non part avec l'aimant avant le chauffage
      const fer = g.u < partFe;
      const parti = m.aimant === 'avant' && fer && g.d < 0.75 && g.v < 0.55;
      o.m.scale.setScalar(vide || parti ? 1e-6 : R * 0.052 * g.s);
      o.m.updateMatrix();
      ref.current.setMatrixAt(i, o.m.matrix);
      const front = x.current * 1.3 - (1 - g.f) * 1.02;
      o.c.copy(fer ? GRIS : JAUNE).multiplyScalar(0.85 + g.h * 0.3);
      if (x.current > 0 && front > 0) {
        const reste = g.v < rFe ? GRIS : g.v < rFe + rS ? JAUNE : NOIR;
        const chaud = Math.max(0, 1 - front / 0.24) * (x.current < 1 ? 1 : 0);
        o.c.copy(reste).multiplyScalar(0.8 + g.h * 0.5);
        if (reste === NOIR || chaud > 0.5) o.c.lerp(FEU, chaud * (0.55 + 0.45 * g.h));
      }
      ref.current.setColorAt(i, o.c);
    });
    ref.current.instanceMatrix.needsUpdate = true;
    ref.current.instanceColor.needsUpdate = true;
    const k = x.current;
    lampe.current.intensity = k > 0 && k < 1 ? 2.2 * Math.sin(Math.PI * Math.min(1, k + 0.12)) : 0;
    lampe.current.position.set(R * (1 - 2 * k), R * 0.5 + 0.2, 0.15);
  };
  useEffect(() => {
    if (!anime || m.xf === 0) x.current = m.xf;
    poser();
  });
  useFrame((_, dt) => {
    if (!anime || Math.abs(m.xf - x.current) < 1e-4) return;
    x.current += Math.sign(m.xf - x.current) * Math.min(Math.abs(m.xf - x.current), Math.min(dt, 0.05) * Math.max(0.11, Math.abs(m.xf - x.current) * 3));
    poser();
  });
  return (
    <group>
      <mesh position={[0, (R * PENTE * 0.8) / 2 + 0.002, 0]} visible={R > 0.02} receiveShadow castShadow>
        <coneGeometry args={[R * 0.96, R * PENTE * 0.8, 44]} />
        <meshStandardMaterial color={m.xf >= 0.5 ? '#2a2627' : new THREE.Color('#f2cf2a').lerp(GRIS, partFe * 0.8).multiplyScalar(0.75)} roughness={0.95} />
      </mesh>
      <instancedMesh ref={ref} args={[undefined, undefined, N]} castShadow receiveShadow frustumCulled={false}>
        <icosahedronGeometry args={[1, 0]} />
        <meshStandardMaterial roughness={0.75} flatShading />
      </instancedMesh>
      <pointLight ref={lampe} color="#ff7a2a" intensity={0} distance={4} decay={1.6} />
      {m.chauffe && m.xf < 1 && (
        <Particules nombre={70} taille={0.26} couleur="#d9d4c4" opacite={0.22} graine={4} init={(i, p, r, premier) => { p.x = R * (1 - 2 * m.xf) + (r() - 0.5) * 0.2; p.z = (r() - 0.5) * 0.25; p.y = 0.15 + (premier ? r() * 1.4 : 0); p.v = 0.35 + r() * 0.35; p.w = (r() - 0.5) * 0.25; }} maj={(p, dt) => { p.y += p.v * dt; p.x += p.w * dt; return p.y < 1.9; }} />
      )}
    </group>
  );
}
function Coupelle() {
  const geo = useMemo(() => revolution([[0, 0.06], [0.5, 0.06], [0.62, 0.15], [0.655, 0.155], [0.63, 0.1], [0.52, 0.01], [0, 0]], 64), []);
  return (
    <mesh geometry={geo} castShadow receiveShadow>
      <meshPhysicalMaterial color="#f7f7f4" roughness={0.25} clearcoat={0.9} side={THREE.DoubleSide} />
    </mesh>
  );
}
/** Aimant droit : au repos à droite, il vient au-dessus du tas et emporte le fer. */
const REPOS = [1.35, 0.13, 0.75];
const DESSUS = [-0.55, 1.25, 0.18];
function Aimant({ m, r }) {
  const { anime } = useAmbiance();
  const ref = useRef();
  const grains = useRef();
  const k = useRef(m.aimant ? 1 : 0);
  const collecte = m.aimant && r.mFe > 0.01 ? Math.min(1, 0.25 + r.mFe / 14) : 0;
  const n = 260;
  const l = useMemo(() => { const x = alea(12); return Array.from({ length: n }, () => ({ x: (x() - 0.5) * 0.3, z: (x() - 0.5) * 0.24, y: x(), s: 0.014 + x() * 0.012, a: x() * 6 })); }, []);
  const o = useMemo(() => new THREE.Object3D(), []);
  const bas = r.total > 0 ? 0.75 + rayonTas(m.fe, m.s) * PENTE : 0.8;
  useFrame((_, dt) => {
    const but = m.aimant ? 1 : 0;
    k.current = anime ? Math.min(1, Math.max(0, k.current + Math.sign(but - k.current) * Math.min(dt, 0.05) * 0.75)) : but;
    const t = k.current;
    // aller (0 → 0,45), descente au contact (0,45 → 0,7), remontée (0,7 → 1)
    const a = doux(Math.min(1, t / 0.45));
    const b = t < 0.45 ? 0 : t < 0.7 ? doux((t - 0.45) / 0.25) : 1 - doux((t - 0.7) / 0.3);
    ref.current.position.set(REPOS[0] + (DESSUS[0] - REPOS[0]) * a, REPOS[1] + (DESSUS[1] - REPOS[1]) * a + Math.sin(a * Math.PI) * 0.5 - b * (DESSUS[1] - bas), REPOS[2] + (DESSUS[2] - REPOS[2]) * a);
    ref.current.rotation.set(0, 0.5 * (1 - a), (Math.PI / 2) * (1 - a));
    const c = t > 0.66 ? collecte : 0;
    l.forEach((g, i) => {
      const d = Math.hypot(g.x / 0.15, g.z / 0.12);
      o.position.set(g.x, -0.42 - g.y * 0.13 * Math.max(0.1, 1.3 - d), g.z);
      o.rotation.set(g.a, g.a * 2, 0);
      o.scale.set(g.s, g.s * 1.9, g.s);
      if (i >= n * c) o.scale.setScalar(1e-6);
      o.updateMatrix();
      grains.current.setMatrixAt(i, o.matrix);
    });
    grains.current.instanceMatrix.needsUpdate = true;
  });
  return (
    <group ref={ref} position={REPOS}>
      {[[0.21, '#d23b2e'], [-0.21, '#1553c1']].map(([y, c]) => (
        <mesh key={c} position={[0, y, 0]} castShadow>
          <boxGeometry args={[0.24, 0.42, 0.2]} />
          <meshPhysicalMaterial color={c} roughness={0.35} clearcoat={0.6} />
        </mesh>
      ))}
      <mesh position={[0, 0, 0]}>
        <boxGeometry args={[0.27, 0.88, 0.23]} />
        <meshPhysicalMaterial color="#ffffff" transparent opacity={0.16} roughness={0.1} clearcoat={1} depthWrite={false} />
      </mesh>
      <instancedMesh ref={grains} args={[undefined, undefined, n]} frustumCulled={false}>
        <icosahedronGeometry args={[1, 0]} />
        <meshStandardMaterial color="#70767d" roughness={0.5} metalness={0.5} flatShading />
      </instancedMesh>
    </group>
  );
}
/** Petit brûleur à bras incliné : la flamme lèche un bord du tas. */
function Bruleur({ allume, R }) {
  const { anime } = useAmbiance();
  const ref = useRef();
  const k = useRef(0);
  useFrame((_, dt) => {
    const but = allume ? 1 : 0;
    k.current += (but - k.current) * (anime ? 1 - Math.exp(-Math.min(dt, 0.05) * 5) : 1);
    const u = k.current;
    // au repos, debout sur la table ; allumé, penché au-dessus du bord du tas
    ref.current.position.set(1.8 + (0.12 + R - 1.8) * u, 1.085 + (0.98 - 1.085) * u + Math.sin(u * Math.PI) * 0.25, -0.05 - 0.05 * u);
    ref.current.rotation.set(0, 0, 1.05 * u);
  });
  return (
    <group ref={ref} position={[1.8, 1.085, -0.05]}>
      <group>
        <mesh material={inox()} castShadow position={[0, -0.42, 0]}><cylinderGeometry args={[0.05, 0.05, 0.6, 24]} /></mesh>
        <mesh position={[0, -0.86, 0]} castShadow><cylinderGeometry args={[0.13, 0.13, 0.45, 28]} /><meshStandardMaterial color="#1f5fae" roughness={0.4} /></mesh>
        <mesh material={inox()} position={[0, -0.13, 0]}><cylinderGeometry args={[0.062, 0.05, 0.08, 24]} /></mesh>
        {allume && <Flamme h={0.42} lumiere={0} bleu position={[0, -0.1, 0]} />}
      </group>
    </group>
  );
}
export function Fer3D({ m, r, actions, sel }) {
  const R = rayonTas(m.fe, m.s);
  return (
    <group>
      <Interactif nom="Coupelle" onSelect={() => actions.auMateriel('coupelle-reaction')} actif={sel === 'coupelle-reaction'} rayon={1.15} hauteurNom={1.3} position={[-0.55, 0, 0.3]}>
        <BalanceElectronique texte={fr(r.total, 1)}>
          <mesh position={[0, 0.025, 0]} castShadow receiveShadow><boxGeometry args={[1.25, 0.05, 1.2]} /><meshStandardMaterial color="#b9b2a6" roughness={0.95} /></mesh>
          <group position={[0, 0.05, 0]}>
            <Coupelle />
            <group position={[0, 0.062, 0]}><Melange m={m} /></group>
          </group>
        </BalanceElectronique>
      </Interactif>
      <Interactif nom="Flamme d’amorçage" onSelect={() => (sel === 'bec-amorce' ? actions.chauffer() : actions.auMateriel('bec-amorce'))} actif={sel === 'bec-amorce'} halo={false} rayon={0.5} hauteurNom={1.3} position={[0, 0, 0.2]}>
        <Bruleur allume={m.chauffe && m.xf < 0.16} R={R * 0.75 - 0.55} />
      </Interactif>
      <Interactif nom="Fer et soufre" onSelect={() => actions.auMateriel('poudres-fer-soufre')} actif={sel === 'poudres-fer-soufre'} halo={false} rayon={0.5} hauteurNom={1.2} position={[0.98, 0, -1.4]}>
        <group position={[-0.3, 0, 0]} onClick={(e) => (e.stopPropagation(), actions.doser({ fe: m.fe + 1 }))}><Flacon etiquette="Fe" sous="fer" couleur="#70767d" poudre niveau={0.7} r={0.33} h={0.95} /></group>
        <group position={[0.56, 0, 0]} onClick={(e) => (e.stopPropagation(), actions.doser({ s: m.s + 1 }))}><Flacon etiquette="S" sous="soufre" couleur="#f2cf2a" poudre niveau={0.7} r={0.33} h={0.95} /></group>
      </Interactif>
      <Ecriteau texte={`Fer ${m.fe} g`} sous={m.xf >= 1 ? `reste ${fr(r.mFe, 2)} g` : ''} l={0.84} h={0.38} position={[0.72, 0, -0.78]} />
      <Ecriteau texte={`Soufre ${m.s} g`} sous={m.xf >= 1 ? `reste ${fr(r.mS, 2)} g` : ''} l={0.84} h={0.38} position={[1.6, 0, -0.78]} />
      {m.xf >= 1 && <Ecriteau texte={`FeS ${fr(r.mFeS, 1)} g`} sous="sulfure de fer" encre="#7a1f14" l={1} h={0.42} position={[1.0, 0, 0.12]} />}
      <Interactif nom="Aimant" onSelect={() => (sel === 'aimant-test' ? actions.aimant() : actions.auMateriel('aimant-test'))} actif={sel === 'aimant-test'} rayon={0.45} hauteurNom={0.5} position={[0, 0, 0]} halo={false}>
        <Aimant m={m} r={r} />
      </Interactif>
    </group>
  );
}
