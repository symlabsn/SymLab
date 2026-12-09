'use client';
// Largeur réelle (px) d'un cadre, suivie avec ResizeObserver : les dessins SVG gardent ainsi
// des textes à leur vraie taille sur téléphone au lieu d'être réduits avec le dessin.
import { useEffect, useState } from 'react';

export default function useLargeur(ref, { depart = 640, min = 260, max = 900 } = {}) {
  const [largeur, setLargeur] = useState(depart);
  useEffect(() => {
    const el = ref.current;
    if (!el || typeof ResizeObserver === 'undefined') return undefined;
    const ro = new ResizeObserver(([e]) => setLargeur(Math.min(max, Math.max(min, Math.round(e.contentRect.width)))));
    ro.observe(el);
    return () => ro.disconnect();
  }, [ref, min, max]);
  return largeur;
}

/** Coordonnées (unités du SVG) d'un événement de pointeur. */
export function pointSvg(svg, e) {
  const r = svg.getBoundingClientRect();
  const vb = svg.viewBox.baseVal;
  const sx = vb && vb.width ? vb.width / r.width : 1;
  const sy = vb && vb.height ? vb.height / r.height : 1;
  return [(e.clientX - r.left) * sx + (vb?.x || 0), (e.clientY - r.top) * sy + (vb?.y || 0)];
}
