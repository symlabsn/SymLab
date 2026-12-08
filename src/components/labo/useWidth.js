'use client';

import { useEffect, useState } from 'react';

/** Largeur (px) d'un conteneur, mise à jour quand l'écran tourne ou change de taille. */
export function useWidth(ref, fallback = 340, min = 260) {
  const [w, setW] = useState(fallback);
  useEffect(() => {
    if (!ref.current) return undefined;
    const el = ref.current;
    const update = () => setW(Math.max(min, Math.round(el.getBoundingClientRect().width)));
    update();
    if (typeof ResizeObserver === 'undefined') return undefined;
    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => ro.disconnect();
  }, [ref, min]);
  return w;
}
