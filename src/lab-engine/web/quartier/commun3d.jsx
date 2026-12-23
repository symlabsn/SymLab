'use client';
// Outils communs aux stations « chaîne » et « observation de près » : minuteries d'animation, table.
import { useFrame } from '@react-three/fiber';
import { useMemo, useRef, useState } from 'react';
import * as THREE from 'three';
import { TEMPS, useAmbiance } from '../svt3d/Ambiance';
import { rythme } from '../svt3d/commandes';
import { bois, repeter } from '../svt3d/textures';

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
