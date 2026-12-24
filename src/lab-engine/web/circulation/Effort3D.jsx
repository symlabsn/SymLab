'use client';
// Repos ou effort : élève sur un tapis, cœur au bon rythme, colonnes de sang reçu chaque minute par chaque organe.
import { useMemo, useRef } from 'react';
import * as THREE from 'three';
import { fr } from '@/lab-engine/core/atelier';
import { EFFORTS, NOM_ORGANE, ORGANES, REPARTITION } from '@/lab-engine/models/circulation/modele';
import { useAnime } from '../figures/Objets3D';
import { Interactif } from '../svt3d/Ambiance';
import { CoeurOuvert } from '../svt3d/coeur';
import { Habitant } from '../svt3d/habitants';
import { useVerre } from '../svt3d/verrerie';
import { Ecriteau } from '../paillasse/appareils';
import { inox, plastiqueNoir, useToile } from '../paillasse/verres';

const HMAX = 2.35;
function Colonne({ x, v, nom }) {
  const verre = useVerre({ opacite: 0.12, bord: 0.6 });
  const ref = useRef();
  const vu = useRef(v);
  useAnime((_, dt) => {
    vu.current += (v - vu.current) * (dt >= 1 ? 1 : 1 - Math.exp(-dt * 3));
    const h = Math.max(0.012, (vu.current / 18000) * HMAX);
    ref.current.scale.y = h;
    ref.current.position.y = 0.1 + h / 2;
  });
  return (
    <group position={[x, 0, 0]}>
      <mesh position={[0, 0.05, 0]} material={plastiqueNoir()} castShadow><cylinderGeometry args={[0.2, 0.22, 0.1, 32]} /></mesh>
      <mesh ref={ref} renderOrder={2}><cylinderGeometry args={[0.135, 0.135, 1, 32]} /><meshPhysicalMaterial color="#c4161c" roughness={0.15} clearcoat={0.8} /></mesh>
      <mesh position={[0, 0.1 + HMAX / 2, 0]} material={verre} renderOrder={5}><cylinderGeometry args={[0.15, 0.15, HMAX, 32, 1, true]} /></mesh>
      <Ecriteau texte={nom} sous={`${fr(v, 0)}`} l={0.5} h={0.3} position={[0, 0, 0.42]} />
    </group>
  );
}
function Tapis({ effort }) {
  const v = { repos: 0, modere: 0.8, intense: 1.7 }[effort];
  const tex = useToile((g, l, h) => { g.fillStyle = '#24272c'; g.fillRect(0, 0, l, h); g.fillStyle = '#3c424a'; for (let i = 0; i < 8; i++) g.fillRect(0, (i * h) / 8, l, h * 0.02); }, 'tapis', 128, 512);
  useMemo(() => { tex.wrapT = THREE.RepeatWrapping; }, [tex]);
  useAnime((_, dt) => { if (dt < 1) tex.offset.y = (tex.offset.y + dt * v * 0.6) % 1; });
  return (
    <group>
      <mesh position={[0, 0.08, 0]} castShadow receiveShadow><boxGeometry args={[0.8, 0.14, 1.9]} /><meshStandardMaterial color="#8c96a3" roughness={0.4} /></mesh>
      <mesh position={[0, 0.156, 0]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow><planeGeometry args={[0.66, 1.84]} /><meshStandardMaterial map={tex} roughness={0.8} /></mesh>
      {[-0.37, 0.37].map((x) => <mesh key={x} position={[x, 0.72, 0.85]} material={inox()} castShadow><cylinderGeometry args={[0.03, 0.03, 1.2, 16]} /></mesh>)}
      <mesh position={[0, 1.32, 0.85]} material={inox()} castShadow><boxGeometry args={[0.8, 0.06, 0.1]} /></mesh>
    </group>
  );
}
export function Effort3D({ m, actions, sel }) {
  const e = EFFORTS[m.effort];
  return (
    <group>
      <Interactif nom="Élève sur le tapis" onSelect={() => actions.effortSuivant()} actif={sel === 'tapis-course'} rayon={0.7} hauteurNom={2.15} position={[-2.2, 0, 0.5]} rotation={[0, 0.65, 0]}>
        <Tapis effort={m.effort} />
        <group position={[0, 0.16, 0]} rotation={[0, -Math.PI / 2, 0]} scale={1.35}><Coureur effort={m.effort} /></group>
      </Interactif>
      <group position={[-0.85, 1.35, -1.1]}>
        <mesh position={[0, -1.3, -0.5]} material={inox()} castShadow><boxGeometry args={[0.7, 0.1, 0.5]} /></mesh>
        <mesh position={[0, -0.4, -0.62]} material={inox()} castShadow><cylinderGeometry args={[0.03, 0.03, 1.9, 12]} /></mesh>
        <Interactif nom="Cœur au rythme de l’effort" onSelect={() => actions.auMateriel('coeur-ouvert')} halo={false} hauteurNom={1.35}><group scale={0.125}><CoeurOuvert bpm={e.bpm} ralenti={1} fuite={m.fuite} /></group></Interactif>
      </group>
      <Interactif nom="Sang reçu par minute" onSelect={() => actions.auMateriel('colonnes-debit')} actif={sel === 'colonnes-debit'} halo={false} hauteurNom={2.7} position={[1.25, 0, -0.25]}>
        <mesh position={[0, 0.02, 0.1]} receiveShadow><boxGeometry args={[4, 0.04, 1.2]} /><meshStandardMaterial color="#dfe5ec" roughness={0.5} /></mesh>
        {ORGANES.map((o, i) => <Colonne key={o} x={-1.62 + i * 0.54} v={REPARTITION[m.effort][o]} nom={{ digestif: 'digestif', autres: 'autres' }[o] ?? NOM_ORGANE[o]} />)}
        <Ecriteau texte="sang reçu, en mL par minute" l={1.9} h={0.24} position={[0, 0, 0.9]} />
      </Interactif>
    </group>
  );
}
function Coureur({ effort }) {
  const v = { repos: 0, modere: 1.6, intense: 3.2 }[effort];
  return <Habitant key={v ? 'm' : 'd'} qui="enfant" allure={2} detail="proche" pose={v ? 'marche' : 'debout'} suivre={v ? () => v : null} />;
}
