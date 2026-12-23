'use client';
// Pièces communes aux paillasses de l'atelier des sols : couleur de la terre, chevalet, eau, graduations.
import { useEffect, useMemo } from 'react';
import * as THREE from 'three';
import { fondSalle } from '../svt3d/textures';

const T = { sable: '#cda56b', limon: '#a98a62', argile: '#7d5f4c', humus: '#2b1e13' };
const K = Object.fromEntries(Object.entries(T).map(([k, v]) => [k, new THREE.Color(v)]));
/** Couleur d'une terre sèche selon sa composition. */
export function couleurTerre(c) {
  const o = new THREE.Color(0, 0, 0);
  for (const f of ['sable', 'limon', 'argile']) o.add(K[f].clone().multiplyScalar(c[f] / 100));
  return o.lerp(K.humus, Math.min(0.9, c.humus / 10));
}

/** Texture dessinée sur une toile, libérée au démontage. */
export function useToile(l, h, dessiner, cle) {
  const t = useMemo(() => {
    const c = document.createElement('canvas');
    c.width = l;
    c.height = h;
    dessiner(c.getContext('2d'), l, h);
    const q = new THREE.CanvasTexture(c);
    q.colorSpace = THREE.SRGBColorSpace;
    q.anisotropy = 8;
    return q;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [l, h, cle]);
  useEffect(() => () => t.dispose(), [t]);
  return t;
}

/** Petit chevalet de carton posé devant un échantillon. */
export function Chevalet({ texte, actif = false, largeur = 1.5, hauteur = 0.5, ...props }) {
  const t = useToile(
    512,
    170,
    (x, l, h) => {
      x.fillStyle = actif ? '#ffd76a' : '#fbf7ec';
      x.fillRect(0, 0, l, h);
      x.strokeStyle = actif ? '#b9770a' : '#b9b2a2';
      x.lineWidth = 10;
      x.strokeRect(5, 5, l - 10, h - 10);
      x.fillStyle = '#17233f';
      x.textAlign = 'center';
      x.textBaseline = 'middle';
      x.font = `800 ${texte.length > 10 ? 70 : 88}px system-ui, sans-serif`;
      const large = x.measureText(texte).width;
      if (large > l - 50) x.font = `800 ${Math.floor(((texte.length > 10 ? 70 : 88) * (l - 50)) / large)}px system-ui, sans-serif`;
      x.fillText(texte, l / 2, h / 2 + 4);
    },
    `${texte}${actif}`,
  );
  return (
    <group {...props}>
      <mesh position={[0, hauteur / 2, 0]} rotation={[-0.3, 0, 0]} castShadow>
        <boxGeometry args={[largeur, hauteur, 0.03]} />
        <meshStandardMaterial map={t} roughness={0.8} />
      </mesh>
    </group>
  );
}

/** Millimètres gravés sur le verre : `max` mm pour une hauteur `h`. */
export function Graduations({ max = 40, h = 4, rayon, ...props }) {
  const t = useToile(
    192,
    1024,
    (x, l, H) => {
      x.clearRect(0, 0, l, H);
      x.fillStyle = 'rgba(255,255,255,.86)';
      x.fillRect(0, 0, l, H);
      x.fillStyle = '#10224a';
      x.textAlign = 'right';
      x.textBaseline = 'middle';
      for (let i = 0; i <= max; i++) {
        const y = H - (i / max) * (H - 6) - 3;
        x.fillRect(0, y - (i % 5 ? 1.5 : 2.5), i % 10 ? (i % 5 ? 34 : 54) : 76, i % 5 ? 3 : 5);
        if (i % 10 === 0 && i) {
          x.font = '800 62px system-ui, sans-serif';
          x.fillText(String(i), l - 10, Math.max(34, y));
        }
      }
    },
    `mm${max}`,
  );
  return (
    <mesh renderOrder={8} {...props}>
      <cylinderGeometry args={[rayon, rayon, h, 24, 1, true, -0.24, 0.48]} />
      <meshBasicMaterial map={t} transparent depthWrite={false} toneMapped={false} />
    </mesh>
  );
}

/** Salle floue agrandie, pour les scènes dont l'unité est petite. */
export function FondSalle({ echelle = 2, y = 3 }) {
  const t = useMemo(() => fondSalle(), []);
  return (
    <mesh position={[0, y, -9 * echelle]}>
      <planeGeometry args={[34 * echelle, 17 * echelle]} />
      <meshBasicMaterial map={t} toneMapped={false} color="#e9e9e9" />
    </mesh>
  );
}
