'use client';
// Horloge d'un atelier : tant que `marche`, `f(dt)` est appelée quatre fois par seconde avec le
// temps écoulé (s) ; pause et vitesse des commandes de la scène sont respectées.
import { useEffect, useRef } from 'react';
import { rythme } from '../svt3d/commandes';

export function useTic(marche, f) {
  const g = useRef(f);
  g.current = f;
  useEffect(() => {
    if (!marche) return undefined;
    const id = setInterval(() => {
      const v = rythme();
      if (v && document.visibilityState !== 'hidden') g.current(0.25 * v);
    }, 250);
    return () => clearInterval(id);
  }, [marche]);
}
