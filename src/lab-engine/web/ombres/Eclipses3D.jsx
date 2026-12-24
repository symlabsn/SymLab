'use client';
// Poste 4 : maquette Soleil, Terre, Lune. Les ombres sont calculées en chaque point de la Terre et de la Lune.
import { useFrame, useThree } from '@react-three/fiber';
import { useMemo, useRef } from 'react';
import * as THREE from 'three';
import { ASTRES, lunePosition } from '@/lab-engine/models/ombres/modele';
import { Etiquette, Interactif, useAmbiance } from '../svt3d/Ambiance';
import { rythme } from '../svt3d/commandes';
import { Etoiles, Lune3D, Soleil3D, Terre3D } from '../optique/Astres3D';
import { Faisceau } from '../optique/Penombre';
import { Rayon } from '../optique/Rail';

const { DS, RS, RT, RL } = ASTRES;
export const SOLEIL = [-DS, 0, 0];
const V = (p) => new THREE.Vector3(...p);
function Orbite({ orbite }) {
  const geo = useMemo(() => new THREE.TubeGeometry(new THREE.CatmullRomCurve3(Array.from({ length: 72 }, (_, i) => V(lunePosition(i * 5, orbite))), true), 144, 0.006, 6, true), [orbite]);
  return (
    <mesh geometry={geo}>
      <meshBasicMaterial color="#6f8fc4" transparent opacity={0.75} />
    </mesh>
  );
}
/** Cône d'ombre et de pénombre derrière un astre de rayon r placé en p. */
function Cones({ p, r, L }) {
  const { fin, r1, r2, bout } = useMemo(() => {
    const u = V(p).sub(V(SOLEIL));
    const D = u.length();
    u.normalize();
    const pointe = (r * D) / (RS - r);
    const l = Math.min(L, pointe);
    return { fin: V(p).addScaledVector(u, L).toArray(), bout: V(p).addScaledVector(u, l).toArray(), r1: Math.max(0.004, r * (1 - l / pointe)), r2: r + ((RS + r) * L) / D };
  }, [p, r, L]);
  return (
    <>
      <Faisceau de={p} vers={fin} r0={r} r1={r2} couleur="#4f7fd0" force={0.15} />
      <Faisceau de={p} vers={bout} r0={r} r1={r1} couleur="#7f6bff" force={0.5} />
    </>
  );
}
export function Eclipses3D({ m, r, actions, sel, ciel, pres }) {
  const cible = lunePosition(m.phase, m.orbite);
  const groupe = useRef();
  const lune = useRef(V(cible));
  const angle = useRef(m.phase);
  const { anime } = useAmbiance();
  const { invalidate } = useThree();
  const bouge = useRef(true);
  useFrame((_, dt) => {
    const e = ((((m.phase - angle.current) % 360) + 540) % 360) - 180;
    const pas = Math.min(dt, 0.05) * rythme();
    angle.current = anime && Math.abs(e) > 0.05 ? angle.current + Math.sign(e) * Math.min(Math.abs(e), pas * (30 + Math.abs(e) * 2.5)) : m.phase;
    lune.current.set(...lunePosition(angle.current, m.orbite));
    groupe.current?.position.copy(lune.current);
    if (Math.abs(e) > 0.05 || bouge.current) invalidate();
    bouge.current = Math.abs(e) > 0.05;
  });
  return (
    <>
      <color attach="background" args={['#02040a']} />
      <Etoiles />
      <Interactif nom="Soleil" position={SOLEIL} rayon={RS} halo={false} hauteurNom={1} actif={sel === 'soleil-maquette'} onSelect={() => actions.voir('soleil-maquette')}>
        <Soleil3D r={RS} />
      </Interactif>
      <Interactif nom="Terre" rayon={RT} halo={false} hauteurNom={0.75} actif={sel === 'terre-maquette'} onSelect={() => actions.voir('terre-maquette')}>
        <Terre3D r={RT} soleil={SOLEIL} rs={RS} lune={lune} rl={RL} />
      </Interactif>
      <group ref={groupe} position={cible}>
        <Interactif nom={`Lune, ${r.phase}`} rayon={0.3} halo={false} hauteurNom={0.35} actif={sel === 'lune-maquette'} onSelect={() => actions.avancer(15)}>
          <mesh visible={false}>
            <sphereGeometry args={[0.3, 12, 8]} />
          </mesh>
          <Lune3D r={RL} soleil={SOLEIL} rs={RS} rt={RT} />
        </Interactif>
      </group>
      {!ciel && <Orbite orbite={m.orbite} />}
      {!ciel && !pres && m.rayons && (
        <>
          <Cones p={[0, 0, 0]} r={RT} L={2.7} />
          <Cones p={cible} r={RL} L={1.75} />
          {[RS, -RS].map((y) => (
            <Rayon key={y} de={[SOLEIL[0], y, 0]} vers={[0, (Math.sign(y) * RT), 0]} couleur="#ffd23a" r={0.006} taille={0.45} pas={1.1} opacite={0.5} />
          ))}
        </>
      )}
      {!ciel && r.type !== 'aucune' && <Etiquette position={r.type === 'soleil' ? [0, 0.95, 0] : [cible[0], cible[1] + 0.5, cible[2]]}>{`Éclipse ${r.totale ? 'totale' : 'partielle'} de ${r.type === 'soleil' ? 'Soleil' : 'Lune'}`}</Etiquette>}
    </>
  );
}
