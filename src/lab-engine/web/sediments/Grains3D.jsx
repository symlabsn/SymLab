'use client';
// Un grain de quartz géant s'use dans l'eau ou dans le vent ; à côté, trois sables à reconnaître à la loupe.
import { useFrame, useThree } from '@react-three/fiber';
import { useEffect, useMemo, useRef } from 'react';
import * as THREE from 'three';
import { SABLES } from '@/lab-engine/models/sediments/modele';
import { useLiberer, useVers } from '../fougere/pieces';
import { FondFlou } from '../respiration/decors';
import { Chevalet, FondSalle } from '../sols/pieces';
import { Interactif, Laboratoire, Particules, TEMPS, useAmbiance } from '../svt3d/Ambiance';
import { alea, fbm2 } from '../svt3d/bruit';
import { mergeSimple } from '../svt3d/faune';
import { rocher, terrain } from '../svt3d/geometrie';
import { repeter, sol } from '../svt3d/textures';
import { geoGrain, materiauGrain } from './matieres';

export const cadrageGrains = (aspect) => {
  const etroit = aspect < 0.95;
  const d = 17.8 * (etroit ? 0.97 / aspect : 1);
  const cible = [etroit ? 0.6 : 0.4, 1.5 + (aspect < 0.9 ? d * 0.015 : -0.7), 0];
  return { position: [cible[0] + d * 0.03, cible[1] + d * 0.24, d * 0.97], cible };
};
export const LIMITES_GRAINS = { min: 2, max: 28, polaire: 1.52 };
const [BX, BY] = [-2.55, 1.75];

function GrainGeant({ usure, agent }) {
  const g = useMemo(() => geoGrain(5, 44), []);
  useEffect(() => () => g.dispose(), [g]);
  const m = useMemo(() => materiauGrain(), []);
  useEffect(() => () => m.dispose(), [m]);
  const { anime } = useAmbiance();
  const { invalidate } = useThree();
  const ref = useRef();
  useVers(usure, 3, (v) => {
    if (ref.current) (ref.current.morphTargetInfluences ??= [0])[0] = v;
    m.userData.user(v, agent);
  });
  useFrame(() => {
    if (!ref.current || !anime) return;
    const t = TEMPS.value;
    // Dans l'eau, il roule ; dans le vent, il bondit et retombe.
    const saut = agent === 'vent' ? Math.abs(Math.sin(t * 1.5)) * 0.55 : 0.1 * Math.abs(Math.sin(t * 2.1));
    ref.current.position.y = BY - 0.2 + saut;
    ref.current.rotation.z = -t * (agent === 'vent' ? 1.1 : 0.55);
    ref.current.rotation.x = 0.35 * Math.sin(t * 0.37);
    invalidate();
  });
  return <mesh ref={ref} geometry={g} material={m} position={[BX, BY - 0.2, 0]} scale={1.08} castShadow receiveShadow />;
}
/** Vitrine : fond de rivière ou sable de dune, avec le courant qui passe. */
function Vitrine({ agent }) {
  const eau = agent === 'eau';
  const g = useMemo(() => {
    const r = alea(12);
    const gs = [];
    for (let i = 0; i < 90; i++) gs.push(rocher(0.12 + 0.14 * r(), i + 1, { detail: 2, aplati: 0.6, rugosite: 0.12 }).translate((r() - 0.5) * 3.7, 0.1 + 0.05 * r(), (r() - 0.5) * 2.6));
    return { galets: mergeSimple(gs), dune: terrain({ l: 4, p: 2.9, seg: 90, relief: (x, z) => 0.13 + 0.045 * Math.sin(x * 11 + 1.4 * fbm2(x, z * 2)) + 0.05 * fbm2(x * 2, z * 2), repetition: 1.4 }) };
  }, []);
  useLiberer(g);
  const t = useMemo(() => ({ sable: sol('sable'), pierre: repeter(sol('basalte'), 0.6) }), []);
  return (
    <group position={[BX, 0, 0]}>
      <mesh position={[0, 0.05, 0]} receiveShadow castShadow>
        <boxGeometry args={[4.2, 0.1, 3.1]} />
        <meshStandardMaterial color="#20304a" roughness={0.5} />
      </mesh>
      {eau ? (
        <mesh geometry={g.galets} receiveShadow castShadow>
          <meshStandardMaterial {...t.pierre} color="#c9b8a0" roughness={0.6} />
        </mesh>
      ) : (
        <mesh geometry={g.dune} position={[0, 0.06, 0]} receiveShadow>
          <meshStandardMaterial {...t.sable} roughness={0.95} />
        </mesh>
      )}
      <mesh position={[0, 1.72, 0]} renderOrder={5}>
        <boxGeometry args={[4, 3.3, 2.9]} />
        <meshPhysicalMaterial color={eau ? '#7cc3df' : '#fff3da'} transparent opacity={eau ? 0.2 : 0.05} roughness={0.05} clearcoat={1} depthWrite={false} />
      </mesh>
      <lineSegments position={[0, 1.72, 0]}>
        <edgesGeometry args={[new THREE.BoxGeometry(4.02, 3.32, 2.92)]} />
        <lineBasicMaterial color="#f4fbff" />
      </lineSegments>
      <Particules
        key={agent}
        nombre={eau ? 70 : 420}
        graine={4}
        taille={eau ? 0.09 : 0.055}
        couleur={eau ? '#eafaff' : '#e9c37c'}
        opacite={eau ? 0.6 : 0.95}
        init={(i, p, r, debut) => {
          p.x = debut ? (r() - 0.5) * 3.8 : -1.95;
          p.y = eau ? 0.3 + r() * 2.9 : 0.25 + r() ** 2.4 * 2.9;
          p.z = (r() - 0.5) * 2.7;
          p.vx = (eau ? 0.9 : 3.2) * (0.6 + r() * 0.8);
          p.vy = r() * 6;
        }}
        maj={(p, dt) => {
          p.x += p.vx * dt;
          p.y += Math.sin(p.x * 3 + p.vy) * dt * (eau ? 0.12 : 0.25);
          return p.x < 1.95;
        }}
      />
    </group>
  );
}
const USURES = { plage: [0.95, 'eau'], granite: [0, 'eau'], dune: [0.95, 'vent'] };
/** Loupe à fond noir posée sur un support, avec une douzaine de grains. */
function Loupe({ sable, x, actif, juste, onSelect }) {
  const [u, agent] = USURES[sable.id];
  const g = useMemo(() => [geoGrain(11, 14), geoGrain(23, 14), geoGrain(37, 14)], []);
  useEffect(() => () => g.forEach((q) => q.dispose()), [g]);
  const m = useMemo(() => {
    const q = materiauGrain();
    q.userData.user(u, agent);
    return q;
  }, [u, agent]);
  useEffect(() => () => m.dispose(), [m]);
  const l = useMemo(() => {
    const r = alea(sable.numero * 13);
    const pts = [];
    for (let i = 0; i < 600 && pts.length < 15; i++) {
      const [a, k, e] = [r() * 6.28, Math.sqrt(r()) * 0.84, 0.15 + r() * 0.07];
      const p = [Math.cos(a) * k, Math.sin(a) * k];
      if (pts.every((q) => Math.hypot(q.p[0] - p[0], q.p[1] - p[1]) > (q.e + e) * 1.02)) pts.push({ p, e, r: [r() * 6, r() * 6, r() * 6], k: Math.floor(r() * 3) });
    }
    return pts;
  }, [sable.numero]);
  return (
    <Interactif nom={`Sable n° ${sable.numero}`} position={[x, 0, 0.3]} scale={0.82} rayon={0.9} actif={actif} hauteurNom={3.2} onSelect={onSelect}>
      <mesh position={[0, 0.06, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[0.55, 0.62, 0.12, 40]} />
        <meshStandardMaterial color="#2a3340" roughness={0.4} />
      </mesh>
      <mesh position={[0, 0.55, -0.08]} castShadow>
        <cylinderGeometry args={[0.07, 0.07, 1, 16]} />
        <meshStandardMaterial color="#9aa5b4" metalness={0.8} roughness={0.3} />
      </mesh>
      <group position={[0, 2, 0]} rotation={[-0.16, 0, 0]}>
        <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, 0, -0.12]} castShadow>
          <cylinderGeometry args={[1.02, 1.02, 0.1, 64]} />
          <meshStandardMaterial color="#14181f" roughness={0.95} />
        </mesh>
        <mesh castShadow>
          <torusGeometry args={[1.03, 0.075, 18, 72]} />
          <meshStandardMaterial color={actif ? '#f2b705' : juste ? '#2f9e58' : '#c3ccd6'} metalness={0.75} roughness={0.28} />
        </mesh>
        {l.map((q, i) => (
          <mesh key={i} geometry={g[q.k]} material={m} position={[q.p[0], q.p[1], 0.04]} rotation={q.r} scale={q.e} morphTargetInfluences={[u]} castShadow receiveShadow />
        ))}
      </group>
      <Chevalet texte={`Sable ${sable.numero}`} actif={actif} largeur={1.35} hauteur={0.42} position={[0, 0.12, 0.62]} />
    </Interactif>
  );
}
export default function Grains3D({ s, res, actions, extra }) {
  return (
    <>
      <Laboratoire table={[44, 18]} plateau="bois" etendueOmbres={8} fond={false} />
      {s.agent === 'eau' ? <FondFlou nom="mare" y={0} /> : <FondSalle echelle={1.6} y={4} />}
      <Vitrine agent={s.agent} />
      <GrainGeant usure={res.usure} agent={s.agent} />
      <Chevalet texte={`${s.km.toLocaleString('fr-FR')} km`} largeur={1.7} hauteur={0.5} position={[BX, 0, 1.95]} />
      {SABLES.map((q, i) => (
        <Loupe key={q.id} sable={q} x={[0.4, 2.2, 4][i]} actif={extra.sable === q.id} juste={s.sables[q.id] === q.reponse} onSelect={() => actions.sable(q.id)} />
      ))}
    </>
  );
}
