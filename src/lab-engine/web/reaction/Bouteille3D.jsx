'use client';
// Bicarbonate et vinaigre : bouteille sur la balance, bulles et mousse, eau de chaux.
import { useFrame } from '@react-three/fiber';
import { useEffect, useMemo, useRef } from 'react';
import * as THREE from 'three';
import { fr } from '@/lab-engine/core/atelier';
import { PINCEE, gazForme } from '@/lab-engine/models/reaction/modele';
import { Interactif, Particules, useAmbiance } from '../svt3d/Ambiance';
import { rythme } from '../svt3d/commandes';
import { alea } from '../svt3d/bruit';
import { revolution } from '../svt3d/geometrie';
import { Cable, useVerre } from '../svt3d/verrerie';
import { bois, papierFiltre, repeter } from '../svt3d/textures';
import { useProgres } from '../commun/progres';
import { BalanceElectronique, Flacon, Liquide, useToile } from '../paillasse/verres';
import { Ecriteau } from '../paillasse/appareils';

const R = 0.36;
const H = 2.05;
const PROFIL = [[0, 0.07], [0.12, 0.03], [0.22, 0], [0.31, 0.02], [R, 0.1], [R, 0.42], [R - 0.022, 0.46], [R - 0.022, 0.5], [R, 0.54], [R, 1.12], [R - 0.022, 1.16], [R - 0.022, 1.2], [R, 1.24], [R - 0.02, 1.4], [0.25, 1.62], [0.15, 1.8], [0.125, 1.86], [0.125, H]];
/** Tas de bicarbonate : grains blancs sur un papier plié. */
function Papier({ n }) {
  const ref = useRef();
  const N = 520;
  const visibles = Math.round((n / 4) * N);
  useEffect(() => {
    const x = alea(3);
    const o = new THREE.Object3D();
    const L = 0.15 * Math.cbrt(n / 2);
    for (let i = 0; i < N; i++) {
      const d = Math.sqrt(x()) * L;
      const a = x() * 6.283;
      o.position.set(Math.cos(a) * d, 0.012 + (1 - d / L) * L * 0.5 * (0.7 + 0.3 * x()), Math.sin(a) * d);
      o.rotation.set(x() * 6, x() * 6, 0);
      o.scale.setScalar(i < visibles ? 0.012 + x() * 0.01 : 1e-6);
      o.updateMatrix();
      ref.current.setMatrixAt(i, o.matrix);
    }
    ref.current.instanceMatrix.needsUpdate = true;
  });
  const tex = useMemo(() => papierFiltre(), []);
  return (
    <group>
      {[-1, 1].map((s) => (
        <mesh key={s} position={[s * 0.115, 0.018, 0]} rotation={[-Math.PI / 2, s * 0.14, 0]} receiveShadow castShadow>
          <planeGeometry args={[0.23, 0.4]} />
          <meshStandardMaterial {...tex} color="#f3ead0" roughness={0.95} side={THREE.DoubleSide} />
        </mesh>
      ))}
      <instancedMesh ref={ref} args={[undefined, undefined, N]} receiveShadow frustumCulled={false}>
        <boxGeometry args={[1, 1, 1]} />
        <meshStandardMaterial color="#ffffff" roughness={0.7} />
      </instancedMesh>
    </group>
  );
}
function Mousse({ m }) {
  const ref = useRef();
  const N = 420;
  const { anime } = useAmbiance();
  const h = useRef(0);
  const t = useRef(0);
  const g = useMemo(() => {
    const x = alea(23);
    return Array.from({ length: N }, () => ({ a: x() * 6.283, d: Math.sqrt(x()) * (R - 0.045), y: x(), s: 0.016 + x() * 0.03, p: x() * 6 }));
  }, []);
  const o = useMemo(() => new THREE.Object3D(), []);
  useFrame((_, dt) => {
    const but = m.melange && m.xb < 1 ? Math.sin(Math.PI * Math.min(1, m.xb * 1.1 + 0.08)) * 0.13 * m.pincees : 0;
    h.current += (but - h.current) * (anime ? 1 - Math.exp(-Math.min(dt, 0.05) * 2.5) : 1);
    if (anime) t.current += Math.min(dt, 0.05) * rythme();
    ref.current.visible = h.current > 0.004;
    if (!ref.current.visible) return;
    g.forEach((b, i) => {
      const y = ((b.y + t.current * 0.12) % 1) * h.current;
      o.position.set(Math.cos(b.a) * b.d, 0.33 + y, Math.sin(b.a) * b.d);
      o.scale.setScalar(b.s * (0.8 + 0.3 * Math.sin(t.current * 3 + b.p)));
      o.updateMatrix();
      ref.current.setMatrixAt(i, o.matrix);
    });
    ref.current.instanceMatrix.needsUpdate = true;
  });
  return (
    <instancedMesh ref={ref} args={[undefined, undefined, N]} frustumCulled={false} renderOrder={4}>
      <sphereGeometry args={[1, 10, 8]} />
      <meshPhysicalMaterial color="#f6fbff" roughness={0.15} clearcoat={1} transparent opacity={0.75} />
    </instancedMesh>
  );
}
function Bouteille({ m, r }) {
  const geo = useMemo(() => revolution(PROFIL, 64), []);
  const verre = useVerre({ opacite: 0.1, bord: 0.6, teinte: '#e4f4fb' });
  const bouchon = useRef();
  const { anime } = useAmbiance();
  const y = useRef(m.bouchon ? 0 : 1);
  useFrame((_, dt) => {
    const but = m.bouchon ? 0 : 1;
    y.current = anime ? y.current + (but - y.current) * (1 - Math.exp(-Math.min(dt, 0.05) * 6)) : but;
    const k = y.current;
    // dévissé : le bouchon va se poser sur le plateau, à côté
    bouchon.current.position.set(0.62 * k, (H + 0.02) * (1 - k) + Math.sin(k * Math.PI) * 0.5 + 0.03 * k, 0.36 * k);
    bouchon.current.rotation.set(0, k * 9, 0);
  });
  const etiq = useToile((g, l, h) => {
    g.fillStyle = '#2f8f5b';
    g.fillRect(0, 0, l, h);
    g.fillStyle = '#fff';
    g.textAlign = 'center';
    g.textBaseline = 'middle';
    g.font = `800 ${h * 0.36}px system-ui`;
    g.fillText('VINAIGRE', l / 2, h * 0.38);
    g.font = `700 ${h * 0.24}px system-ui`;
    g.fillText('100 mL', l / 2, h * 0.74);
  }, 'vin', 512, 200);
  const bulles = m.melange && m.xb < 1;
  const libre = m.melange && !m.bouchon && (bulles || !m.trouble);
  return (
    <group>
      <Liquide rayon={R - 0.02} h={0.33} y={0.03} couleur="#f3ecc4" opacite={0.6} menisque={0.015} />
      <Mousse m={m} />
      {bulles && <Particules nombre={70} taille={0.035} couleur="#ffffff" opacite={0.95} graine={5} init={(i, p, x, premier) => { const a = x() * 6.28; const d = Math.sqrt(x()) * (R - 0.06); p.x = Math.cos(a) * d; p.z = Math.sin(a) * d; p.y = 0.06 + (premier ? x() * 0.28 : 0); p.v = 0.25 + x() * 0.3; }} maj={(p, dt) => { p.y += p.v * dt; return p.y < 0.35; }} />}
      {libre && bulles && <Particules nombre={60} taille={0.12} couleur="#dfeaf2" opacite={0.35} graine={6} init={(i, p, x) => { p.x = (x() - 0.5) * 0.16; p.z = (x() - 0.5) * 0.16; p.y = H; p.v = 0.35 + x() * 0.3; p.w = (x() - 0.5) * 0.5; p.age = 0; }} maj={(p, dt) => { p.y += p.v * dt; p.x += p.w * dt; p.v *= 0.995; return p.y < H + 1.1; }} />}
      <mesh geometry={geo} material={verre} renderOrder={7} castShadow />
      <mesh position={[0, 0.83, 0]} renderOrder={8}>
        <cylinderGeometry args={[R + 0.004, R + 0.004, 0.36, 40, 1, true, -0.9, 1.8]} />
        <meshStandardMaterial map={etiq} roughness={0.5} side={THREE.DoubleSide} />
      </mesh>
      <group ref={bouchon}>
        <mesh castShadow>
          <cylinderGeometry args={[0.15, 0.155, 0.13, 40]} />
          <meshStandardMaterial color="#1553c1" roughness={0.45} />
        </mesh>
        {Array.from({ length: 24 }, (_, i) => (
          <mesh key={i} position={[Math.cos((i / 24) * 6.283) * 0.155, 0, Math.sin((i / 24) * 6.283) * 0.155]} rotation={[0, -(i / 24) * 6.283, 0]}>
            <boxGeometry args={[0.012, 0.11, 0.014]} />
            <meshStandardMaterial color="#0f46a8" roughness={0.5} />
          </mesh>
        ))}
      </group>
      {r.gaz > 0.02 && m.bouchon && <Etat texte={`${fr(gazForme(m), 2)} g de CO₂`} />}
    </group>
  );
}
/** Gaz enfermé : points clairs qui se déplacent au-dessus du liquide. */
function Etat() {
  return <Particules nombre={90} taille={0.05} couleur="#5b6570" opacite={0.5} graine={9} init={(i, p, x) => { const a = x() * 6.28; const d = Math.sqrt(x()) * 0.28; p.x = Math.cos(a) * d; p.z = Math.sin(a) * d; p.y = 0.45 + x() * 0.95; p.vx = (x() - 0.5) * 0.5; p.vy = (x() - 0.5) * 0.5; p.vz = (x() - 0.5) * 0.5; }} maj={(p, dt) => { p.x += p.vx * dt; p.y += p.vy * dt; p.z += p.vz * dt; if (Math.hypot(p.x, p.z) > 0.3) { p.vx = -Math.sign(p.x) * Math.abs(p.vx); p.vz = -Math.sign(p.z) * Math.abs(p.vz); } if (p.y < 0.42) p.vy = Math.abs(p.vy); if (p.y > 1.5) p.vy = -Math.abs(p.vy); return true; }} />;
}
const RACK = [1.55, 0, 0.1];
function EauDeChaux({ m }) {
  const verre = useVerre({ opacite: 0.12, bord: 0.65 });
  const geo = useMemo(() => revolution([[0, 0], [0.1, 0.02], [0.165, 0.09], [0.18, 0.18], [0.18, 1.35], [0.205, 1.38], [0.18, 1.4]], 40), []);
  const b = useMemo(() => repeter(bois('clair'), 1, 0.5), []);
  const mat = useRef();
  const [A, B] = useMemo(() => [new THREE.Color('#d8edf6'), new THREE.Color('#fbfbf8')], []);
  useProgres(m.trouble, 3.2, (k) => {
    if (!mat.current) return;
    mat.current.color.copy(A).lerp(B, k);
    mat.current.opacity = 0.35 + 0.62 * k;
  });
  return (
    <group>
      {[0.08, 0.75].map((y) => (
        <mesh key={y} position={[0, y, 0]} castShadow receiveShadow>
          <boxGeometry args={[0.95, 0.07, 0.6]} />
          <meshStandardMaterial {...b} roughness={0.6} />
        </mesh>
      ))}
      {[-0.44, 0.44].map((x) => <mesh key={x} position={[x, 0.41, 0]} castShadow><boxGeometry args={[0.07, 0.74, 0.6]} /><meshStandardMaterial {...b} roughness={0.6} /></mesh>)}
      <mesh position={[0, 0.79, 0]}><cylinderGeometry args={[0.215, 0.215, 0.012, 32]} /><meshStandardMaterial color="#4b3217" roughness={0.9} /></mesh>
      <group position={[0, 0.13, 0]}>
        <mesh position={[0, 0.56, 0]} renderOrder={4}><cylinderGeometry args={[0.165, 0.165, 0.86, 36]} /><meshPhysicalMaterial ref={mat} color="#d8edf6" transparent opacity={0.35} roughness={0.12} clearcoat={0.8} depthWrite={false} /></mesh>
        <mesh geometry={geo} material={verre} renderOrder={7} />
        {m.trouble && <Particules nombre={26} taille={0.06} couleur="#ffffff" opacite={0.9} graine={2} init={(i, p, x, premier) => { p.x = (x() - 0.5) * 0.12; p.z = (x() - 0.5) * 0.12; p.y = 0.2 + (premier ? x() * 0.8 : 0); p.v = 0.5 + x() * 0.3; }} maj={(p, dt) => { p.y += p.v * dt; return p.y < 1; }} />}
        {m.trouble && <mesh position={[0, 0.95, 0]} renderOrder={5}><cylinderGeometry args={[0.022, 0.022, 1.45, 12]} /><meshStandardMaterial color="#e8f2f8" roughness={0.3} /></mesh>}
      </group>
    </group>
  );
}
export function Bouteille3D({ m, r, actions, sel }) {
  return (
    <group position={[-0.1, 0, 0]}>
      <Interactif nom="Bouteille" onSelect={() => (sel === 'bouteille-reaction' && !m.melange ? actions.melanger() : actions.auMateriel('bouteille-reaction'))} actif={sel === 'bouteille-reaction'} rayon={1.15} hauteurNom={2.8} position={[-0.75, 0, 0.3]}>
        <BalanceElectronique texte={fr(r.masse, 2)}>
          <group position={[-0.24, 0.005, -0.06]}><Bouteille m={m} r={r} /></group>
          {!m.melange && <group position={[0.42, 0.005, 0.1]} rotation={[0, 0.3, 0]}><Papier n={m.pincees} /></group>}
        </BalanceElectronique>
      </Interactif>
      <Interactif nom="Bicarbonate de sodium" onSelect={() => (sel === 'dose-bicarbonate' && !m.melange ? actions.pincees((m.pincees % 4) + 1) : actions.auMateriel('dose-bicarbonate'))} actif={sel === 'dose-bicarbonate'} rayon={0.42} hauteurNom={1.05} position={[0.65, 0, -1.1]}>
        <Flacon etiquette="NaHCO₃" sous="bicarbonate" couleur="#fbfbf8" poudre niveau={0.75} r={0.3} h={0.86} />
      </Interactif>
      <Interactif nom="Eau de chaux" onSelect={() => (sel === 'eau-de-chaux' ? actions.chaux() : actions.auMateriel('eau-de-chaux'))} actif={sel === 'eau-de-chaux'} rayon={0.62} hauteurNom={1.75} position={RACK}>
        <EauDeChaux m={m} />
      </Interactif>
      {m.trouble && <Cable de={[-0.98, 2.52, 0.14]} vers={[RACK[0], 1.79, RACK[2]]} mou={-0.45} rayon={0.028} couleur="#e6b34a" />}
      <Ecriteau texte={m.trouble ? 'laiteuse : CO₂' : 'eau de chaux'} sous={m.trouble ? 'le gaz est identifié' : 'limpide'} l={1.15} h={0.42} position={[RACK[0], 0, 0.85]} />
      <Ecriteau texte={`${fr(m.pincees * PINCEE, 1)} g`} sous={m.melange ? 'versés' : 'de bicarbonate'} l={0.8} h={0.38} position={[0.65, 0, -0.62]} />
    </group>
  );
}
