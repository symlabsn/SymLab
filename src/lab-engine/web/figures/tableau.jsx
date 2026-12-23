'use client';
// Tableau noir de la classe : ardoise encadrée de bois, craies et éponge, plaquettes aimantées et
// traits de craie. Partagé par l'arbre de calcul et l'arbre de facteurs.
import { useCursor } from '@react-three/drei';
import { useMemo, useRef, useState } from 'react';
import * as THREE from 'three';
import { fbm2, perlin2 } from '../svt3d/bruit';
import { bois, fabriquer, repeter } from '../svt3d/textures';
import { useAnime } from './Objets3D';

/** Dimensions du tableau dans son propre repère, centre en (0, 0), z = 0 sur l'ardoise. */
export const L = 8.2;
export const H = 4.5;
/** Hauteur du centre et échelle : le tableau mesure environ 5 m sur 2,7 m. */
export const CENTRE = 2.2;
export const ECHELLE = 0.61;

const ardoise = () =>
  fabriquer(
    'tableau-noir',
    (u, v, o) => {
      // Traces d'éponge et poussière de craie.
      const p = fbm2(u * 5, v * 3, { octaves: 4 }) * 0.5 + perlin2(u * 3, v * 40, 3, 40) * 0.18;
      const k = 0.02 + Math.max(0, p) * 0.07;
      o.c = [0.055 + k, 0.17 + k, 0.13 + k];
      o.h = 0.5 + p * 0.1;
      o.r = 0.92;
    },
    { largeur: 1024, hauteur: 512, relief: 0.4 },
  );

const cache = new Map();
/** Plaquette peinte : texte centré sur un fond uni (texture gardée en mémoire). */
function plaquette(texte, fond, encre, large) {
  const cle = `${texte}|${fond}|${encre}|${large}`;
  if (!cache.has(cle)) {
    const c = document.createElement('canvas');
    c.width = large;
    c.height = 144;
    const x = c.getContext('2d');
    x.fillStyle = fond;
    x.fillRect(0, 0, large, 144);
    x.fillStyle = encre;
    x.textAlign = 'center';
    x.textBaseline = 'middle';
    let s = 92;
    x.font = `800 ${s}px system-ui, sans-serif`;
    s = Math.min(s, (s * (large - 26)) / Math.max(1, x.measureText(texte).width));
    x.font = `800 ${s}px system-ui, sans-serif`;
    x.fillText(texte, large / 2, 78);
    const t = new THREE.CanvasTexture(c);
    t.colorSpace = THREE.SRGBColorSpace;
    t.anisotropy = 8;
    if (cache.size > 160) cache.clear();
    cache.set(cle, t);
  }
  return cache.get(cle);
}

/** Plaquette aimantée peinte ; `entree` : elle descend en place, `refus` : elle tremble en rouge. */
export function Plaque({ position, l = 1, h = 0.56, texte, fond = '#f7f0dc', encre = '#1b2a44', onClick, entree = false, refus = false }) {
  const [survol, setSurvol] = useState(false);
  useCursor(survol && !!onClick);
  const g = useRef();
  const k = useRef(entree ? 0 : 1);
  const secousse = useRef(0);
  const dernier = useRef(false);
  useAnime((t, dt) => {
    if (refus && !dernier.current) secousse.current = 1;
    dernier.current = refus;
    k.current = Math.min(1, k.current + dt * 2.6);
    secousse.current = Math.max(0, secousse.current - dt * 1.8);
    const e = 1 - (1 - k.current) ** 3;
    if (g.current) {
      g.current.scale.setScalar(Math.max(0.01, e) * (survol && onClick ? 1.08 : 1));
      g.current.position.set(position[0] + Math.sin(t * 45) * 0.05 * secousse.current, position[1] + (1 - e) * 0.7, position[2]);
    }
  });
  const tex = plaquette(texte, fond, encre, Math.min(1536, Math.max(96, Math.round((l / h) * 18) * 8)));
  return (
    <group ref={g} position={position}>
      <mesh
        castShadow
        receiveShadow
        onClick={
          onClick &&
          ((e) => {
            e.stopPropagation();
            onClick();
          })
        }
        onPointerOver={onClick && (() => setSurvol(true))}
        onPointerOut={onClick && (() => setSurvol(false))}
      >
        <boxGeometry args={[l, h, 0.07]} />
        <meshPhysicalMaterial color={refus ? '#d2432f' : fond} roughness={0.45} clearcoat={0.35} />
      </mesh>
      <mesh position={[0, 0, 0.0365]}>
        <planeGeometry args={[l * 0.96, h * 0.94]} />
        <meshStandardMaterial map={tex} roughness={0.5} />
      </mesh>
    </group>
  );
}

/** Trait de craie entre deux points du tableau. */
export function Craie({ a, b, r = 0.022 }) {
  const d = Math.hypot(b[0] - a[0], b[1] - a[1]);
  return (
    <mesh position={[(a[0] + b[0]) / 2, (a[1] + b[1]) / 2, 0.012]} rotation={[0, 0, Math.atan2(b[1] - a[1], b[0] - a[0])]}>
      <planeGeometry args={[d, r * 2]} />
      <meshBasicMaterial color="#eef3ea" transparent opacity={0.82} />
    </mesh>
  );
}

/** Le tableau et son cadre ; `children` se place dans le repère de l'ardoise. */
export function TableauNoir({ children }) {
  const cadreBois = useMemo(() => new THREE.MeshStandardMaterial({ ...repeter(bois('brun'), 3, 0.3), roughness: 0.7 }), []);
  const fond = ardoise();
  return (
    <group position={[0, CENTRE, -1.2]} scale={ECHELLE}>
      <mesh receiveShadow>
        <planeGeometry args={[L, H]} />
        <meshStandardMaterial map={fond.map} normalMap={fond.normalMap} roughness={0.95} />
      </mesh>
      {[[0, H / 2 + 0.09, L + 0.36, 0.18], [0, -H / 2 - 0.09, L + 0.36, 0.18], [-L / 2 - 0.09, 0, 0.18, H], [L / 2 + 0.09, 0, 0.18, H]].map(([px, py, l, h], i) => (
        <mesh key={i} position={[px, py, 0.02]} material={cadreBois} castShadow receiveShadow>
          <boxGeometry args={[l, h, 0.14]} />
        </mesh>
      ))}
      <mesh position={[0, -H / 2 - 0.16, 0.2]} material={cadreBois} castShadow receiveShadow>
        <boxGeometry args={[L * 0.7, 0.05, 0.3]} />
      </mesh>
      {[[-1.4, '#ffffff'], [-1, '#f2d06b'], [1.6, '#8fc4ea']].map(([px, coul]) => (
        <mesh key={px} position={[px, -H / 2 - 0.11, 0.22]} rotation={[0, 0.2 * px, Math.PI / 2]} castShadow>
          <cylinderGeometry args={[0.028, 0.032, 0.3, 14]} />
          <meshStandardMaterial color={coul} roughness={1} />
        </mesh>
      ))}
      <mesh position={[2.3, -H / 2 - 0.08, 0.22]} castShadow>
        <boxGeometry args={[0.46, 0.12, 0.2]} />
        <meshStandardMaterial color="#4a5a78" roughness={1} />
      </mesh>
      {children}
    </group>
  );
}

export const cadrageTableau = (aspect) => {
  const d = Math.max(8.2, 7.9 / Math.min(1, aspect));
  return { position: [0, CENTRE + 0.15, d - 1.2], cible: [-0.12, CENTRE - 0.02, -1.2] };
};
