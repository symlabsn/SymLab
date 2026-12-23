'use client';
// Plan d'eau animé : fleuve, mer calme, marigot. Une matière par teinte, partagée par la scène.
import { useMemo } from 'react';
import * as THREE from 'three';
import { useAnime } from '../figures/Objets3D';
import { vaguelettes } from '../svt3d/textures';

export function Eau({ taille = [120, 60], couleur = '#5f8f8a', maille = 2, opacite = 0.95, relief = 0.7, vitesse = 1, ...props }) {
  const m = useMemo(() => {
    const n = vaguelettes().normalMap.clone();
    n.repeat.set(taille[0] / maille, taille[1] / maille);
    n.needsUpdate = true;
    return new THREE.MeshPhysicalMaterial({ color: couleur, transparent: opacite < 1, opacity: opacite, roughness: 0.1, envMapIntensity: 1.4, clearcoat: 1, clearcoatRoughness: 0.08, normalMap: n, normalScale: new THREE.Vector2(relief, relief), clearcoatNormalMap: n, clearcoatNormalScale: new THREE.Vector2(relief / 2, relief / 2) });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [taille[0], taille[1], couleur, maille, opacite, relief]);
  useAnime((t) => m.normalMap.offset.set(t * 0.012 * vitesse, t * 0.02 * vitesse));
  return (
    <mesh rotation={[-Math.PI / 2, 0, 0]} material={m} receiveShadow {...props}>
      <planeGeometry args={taille} />
    </mesh>
  );
}
