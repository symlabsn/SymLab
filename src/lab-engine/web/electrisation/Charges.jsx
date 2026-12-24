'use client';
// Charges et porteurs de charges dessinés : disques + rouges, − bleus, ions nommés. Un seul objet par espèce.
import { useFrame } from '@react-three/fiber';
import { useEffect, useMemo, useRef } from 'react';
import * as THREE from 'three';
import { une } from '../commun/mesures';
import { useAmbiance } from '../svt3d/Ambiance';
import { rythme } from '../svt3d/commandes';

const pastille = (texte, fond) =>
  une(`past${texte}${fond}`, () => {
    const c = document.createElement('canvas');
    c.width = c.height = 128;
    const g = c.getContext('2d');
    g.beginPath();
    g.arc(64, 64, 58, 0, 7);
    g.fillStyle = fond;
    g.fill();
    g.lineWidth = 3;
    g.strokeStyle = '#ffffff';
    g.stroke();
    g.fillStyle = '#ffffff';
    g.textAlign = 'center';
    g.textBaseline = 'middle';
    g.font = `800 ${texte.length > 2 ? 44 : texte.length > 1 ? 58 : 104}px system-ui`;
    g.fillText(texte, 64, texte.length > 1 ? 66 : 62, 108);
    const t = new THREE.CanvasTexture(c);
    t.colorSpace = THREE.SRGBColorSpace;
    return t;
  });
export const ROUGE = '#d2281e';
export const BLEU = '#1f6fe0';
/** Points tournés vers la caméra ; `places` : positions fixes, ou `bouge(i, t)` : position à l'instant t. */
export function Pastilles({ texte, couleur, places = null, n = places?.length ?? 0, bouge = null, taille = 0.14, devant = true, opacite = 1 }) {
  const geo = useRef();
  const pos = useMemo(() => new Float32Array(n * 3), [n]);
  const { anime } = useAmbiance();
  const t = useRef(0);
  const poser = () => {
    if (!geo.current) return;
    for (let i = 0; i < n; i++) pos.set(bouge ? bouge(i, t.current) : places[i], i * 3);
    geo.current.attributes.position.needsUpdate = true;
  };
  useEffect(poser);
  useFrame((_, dt) => {
    if (!bouge) return;
    if (anime) t.current += Math.min(dt, 0.1) * rythme();
    poser();
  });
  if (!n) return null;
  return (
    <points frustumCulled={false} renderOrder={12}>
      <bufferGeometry ref={geo} key={n}>
        <bufferAttribute attach="attributes-position" args={[pos, 3]} />
      </bufferGeometry>
      <pointsMaterial map={pastille(texte, couleur)} size={taille * 2.2} sizeAttenuation transparent opacity={opacite} alphaTest={0.3} depthTest={!devant} depthWrite={false} toneMapped={false} />
    </points>
  );
}
/** Charges + fixes et charges − en excès ou en défaut, réparties par `place(i, signe)`. */
export function Bilan({ place, plus = 8, moins = 8, taille }) {
  const [a, b] = useMemo(() => [Array.from({ length: plus }, (_, i) => place(i, 1)), Array.from({ length: moins }, (_, i) => place(i, -1))], [place, plus, moins]);
  return (
    <>
      <Pastilles texte="+" couleur={ROUGE} places={a} taille={taille} />
      <Pastilles texte="−" couleur={BLEU} places={b} taille={taille} />
    </>
  );
}
