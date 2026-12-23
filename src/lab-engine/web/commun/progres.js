'use client';
import { useFrame, useThree } from '@react-three/fiber';
import { useEffect, useRef } from 'react';
import { useAmbiance } from '../svt3d/Ambiance';

/** Avance de 0 à 1 en `duree` secondes quand `on`, revient à 0 aussitôt sinon ; `f(v)` à chaque pas. */
export function useProgres(on, duree, f, cle = '') {
  const v = useRef(on ? 1 : 0);
  const g = useRef(f);
  g.current = f;
  const { anime } = useAmbiance();
  const { invalidate } = useThree();
  useEffect(() => {
    if (!on) v.current = 0;
    else if (!anime) v.current = 1;
    g.current(v.current);
    invalidate();
  }, [on, anime, cle, invalidate]);
  useFrame((_, dt) => {
    if (!on || v.current >= 1) return;
    v.current = Math.min(1, v.current + Math.min(dt, 0.05) / duree);
    g.current(v.current);
    invalidate();
  });
}
export const doux = (k) => k * k * (3 - 2 * k);
