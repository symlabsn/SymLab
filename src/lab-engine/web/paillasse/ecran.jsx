'use client';
// Afficheur sur pied et bulles de gaz dans un liquide.
import { useRef } from 'react';
import { Particules } from '../svt3d/Ambiance';
import { Afficheur } from '../travail/Defile';
import { inox, plastiqueNoir } from './verres';

/** Afficheur sur pied : `lignes` = [[nom, valeur], …]. */
export function Ecran({ titre, lignes, l = 1.15, h = 0.62, y = 1.35, ...props }) {
  const film = useRef({});
  return (
    <group {...props}>
      <Afficheur film={film} titre={titre} texte={() => lignes} l={l} h={h} position={[0, y, 0.05]} />
      <mesh position={[0, y / 2, 0]} material={inox()} castShadow><cylinderGeometry args={[0.03, 0.03, y, 14]} /></mesh>
      <mesh position={[0, 0.03, 0]} material={plastiqueNoir()} castShadow receiveShadow><cylinderGeometry args={[0.24, 0.28, 0.06, 32]} /></mesh>
    </group>
  );
}
/** Bulles de gaz dans un liquide de hauteur `y`, sur un disque de rayon `rayon`. */
export function Bulles({ force, y, rayon, bas = 0.05, taille = 0.035, graine = 1, dense = 1 }) {
  return (
    <Particules nombre={Math.round((12 + 110 * force) * dense)} graine={graine} ordre={5} taille={taille} couleur="#ffffff" opacite={0.92}
      init={(i, p, x) => { const [a, d] = [x() * 6.28, Math.sqrt(x()) * rayon]; Object.assign(p, { x: Math.cos(a) * d, z: Math.sin(a) * d, y: bas + x() * (y - bas) * 0.7, vy: 0.14 + x() * 0.25, w: x() * 6 }); }}
      maj={(p, dt) => { p.y += p.vy * dt; p.x += Math.sin(p.w + p.y * 30) * 0.03 * dt; return p.y < y; }} />
  );
}
