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

/** Contour irrégulier d'un marigot, en repère local (x, z). */
export function contourMare(rx, rz, graine = 1, k = 1) {
  return Array.from({ length: 72 }, (_, i) => {
    const a = (i / 72) * Math.PI * 2;
    const b = k * (1 + 0.07 * Math.sin(3 * a + graine) + 0.05 * Math.sin(5 * a + graine * 2.3));
    return [Math.cos(a) * rx * b, Math.sin(a) * rz * b];
  });
}
/** Marigot posé sur un sol plat : berge de boue humide, puis l'eau animée. */
export function Mare({ rx = 3, rz = 1.6, graine = 1, couleur = '#6d8f7f', boue, ...props }) {
  const [berge, eau] = useMemo(
    () =>
      [1.16, 1].map((k) => {
        const f = new THREE.Shape(contourMare(rx, rz, graine, k).map(([x, z]) => new THREE.Vector2(x, -z)));
        return new THREE.ShapeGeometry(f).rotateX(-Math.PI / 2);
      }),
    [rx, rz, graine],
  );
  const m = useMemo(() => {
    const n = vaguelettes().normalMap.clone();
    n.repeat.set(0.4, 0.4);
    n.needsUpdate = true;
    return new THREE.MeshPhysicalMaterial({ color: couleur, roughness: 0.08, envMapIntensity: 1.5, clearcoat: 1, clearcoatRoughness: 0.06, normalMap: n, normalScale: new THREE.Vector2(0.35, 0.35) });
  }, [couleur]);
  useAnime((t) => m.normalMap.offset.set(t * 0.01, t * 0.016));
  return (
    <group {...props}>
      <mesh geometry={berge} position={[0, 0.009, 0]} receiveShadow>
        <meshStandardMaterial {...boue} color="#8d7452" roughness={0.6} />
      </mesh>
      <mesh geometry={eau} position={[0, 0.016, 0]} material={m} receiveShadow />
    </group>
  );
}
