'use client';
// Flèches qui avancent le long d'une courbe : courant dans un fil, lumière le long d'un rayon.
import { useFrame, useThree } from '@react-three/fiber';
import { useEffect, useMemo, useRef } from 'react';
import * as THREE from 'three';
import { useAmbiance } from '../svt3d/Ambiance';
import { rythme } from '../svt3d/commandes';

const cone = new THREE.ConeGeometry(0.072, 0.19, 14).rotateX(Math.PI / 2);
/** Flèches qui avancent dans le sens conventionnel du courant ; vitesse proportionnelle à I. */
export default function Fleches({ courbe, I = 1, couleur = '#ffd23a', taille = 1, pas = 0.62, vitesse = null, dessus = false }) {
  const ref = useRef();
  const L = useMemo(() => courbe.getLength(), [courbe]);
  const leve = dessus ? 0 : 0.03;
  const n = Math.max(2, Math.round(L / pas));
  const phase = useRef(0);
  const { anime } = useAmbiance();
  const { invalidate } = useThree();
  const o = useMemo(() => new THREE.Object3D(), []);
  const placer = () => {
    if (!ref.current) return;
    for (let i = 0; i < n; i++) {
      const u = (((i + phase.current) / n) % 1 + 1) % 1;
      const p = courbe.getPointAt(u);
      const t = courbe.getTangentAt(u).multiplyScalar(Math.sign(I) || 1);
      o.position.copy(p);
      o.position.y += leve;
      o.lookAt(p.x + t.x, p.y + leve + t.y, p.z + t.z);
      const bord = Math.min(1, Math.min(u, 1 - u) * n * 2);
      o.scale.setScalar(Math.max(0.01, bord * taille));
      o.updateMatrix();
      ref.current.setMatrixAt(i, o.matrix);
    }
    ref.current.instanceMatrix.needsUpdate = true;
  };
  useEffect(() => {
    placer();
    invalidate();
  });
  useFrame((_, dt) => {
    if (!anime) return;
    const v = vitesse ?? 0.28 + Math.min(3.2, Math.abs(I) * 3.4);
    phase.current += ((Math.sign(I) * v * Math.min(dt, 0.05) * rythme()) / L) * n;
    placer();
    invalidate();
  });
  return (
    <instancedMesh ref={ref} args={[cone, null, n]} frustumCulled={false} renderOrder={4}>
      <meshBasicMaterial color={couleur} toneMapped={false} depthTest={!dessus} transparent={dessus} />
    </instancedMesh>
  );
}
