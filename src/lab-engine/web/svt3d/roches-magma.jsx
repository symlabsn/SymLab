'use client';
// Roches magmatiques (bibliothèque SVT) : matières calculées (grains jointifs, pâte à cristaux,
// verre), échantillons de main et vue de lame mince au microscope.
import { useMemo } from 'react';
import * as THREE from 'three';
import { cristaux, couleurCristal, couleurFond, eclat } from '@/lab-engine/models/magma/lames';
import { useToile } from '../paillasse/verres';
import { alea, fbm2 } from './bruit';
import { rocher } from './geometrie';

// [couleur, part] des grains ; pate : couleur de fond ; taches : grands cristaux dans la pâte.
const RECETTES = {
  granite: { n: 15, grains: [['#c9c6c1', 0.3], ['#efe6da', 0.34], ['#dcb6a0', 0.18], ['#26221f', 0.18]] },
  diorite: { n: 17, grains: [['#e9e6df', 0.56], ['#2b2d2c', 0.32], ['#6d7168', 0.12]] },
  gabbro: { n: 13, grains: [['#30352f', 0.46], ['#454b40', 0.2], ['#b9bbb0', 0.34]] },
  basalte: { pate: '#33353a', taches: [['#7f9a3c', 9, 0.02], ['#17181a', 16, 0.022], ['#0f0f10', 60, 0.006]] },
  andesite: { pate: '#85827f', taches: [['#f1eee6', 40, 0.026], ['#2c2a29', 18, 0.016]] },
  rhyolite: { pate: '#c89f8e', taches: [['#f2ece2', 22, 0.022], ['#a9a7a5', 16, 0.018], ['#2b2724', 12, 0.01]] },
  obsidienne: { pate: '#0d0e11', taches: [] },
  ponce: { pate: '#dcd6ca', taches: [['#8d867a', 420, 0.012]] },
};
const cache = {};
/** Matière répétable d'une roche : { map, bumpMap }. */
export function matiereRoche(id) {
  if (cache[id]) return cache[id];
  const N = 512;
  const [c, b] = [0, 1].map(() => { const x = document.createElement('canvas'); x.width = x.height = N; return x; });
  const [g, gb] = [c.getContext('2d'), b.getContext('2d')];
  const r = RECETTES[id];
  const h = alea(id.length * 7 + 3);
  if (r.grains) {
    const n = r.n;
    const p = Array.from({ length: n * n }, (_, k) => { let [q, i] = [h(), 0]; while (i < r.grains.length - 1 && q > r.grains[i][1]) { q -= r.grains[i][1]; i++; } return [(k % n) + h(), Math.floor(k / n) + h(), new THREE.Color(r.grains[i][0]).multiplyScalar(0.88 + 0.24 * h()), h()]; });
    const [im, ib] = [g.createImageData(N, N), gb.createImageData(N, N)];
    for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) {
      const [u, v] = [(x / N) * n + 0.35 * fbm2(x / 24, y / 24, { octaves: 2 }), (y / N) * n + 0.35 * fbm2(x / 24 + 9, y / 24, { octaves: 2 })];
      const [i, j] = [Math.floor(u), Math.floor(v)];
      let [d1, d2, k] = [9, 9, p[0]];
      for (let a = -1; a <= 1; a++) for (let e = -1; e <= 1; e++) { const [I, J] = [(i + a + n) % n, (j + e + n) % n]; const q = p[J * n + I]; const d = Math.hypot(q[0] - I + i + a - u, q[1] - J + j + e - v); if (d < d1) { d2 = d1; d1 = d; k = q; } else if (d < d2) d2 = d; }
      const s = (0.72 + 0.28 * Math.min(1, (d2 - d1) * 9)) * (0.95 + 0.1 * h());
      const o = (y * N + x) * 4;
      im.data.set([k[2].r ** 0.4545 * 255 * s, k[2].g ** 0.4545 * 255 * s, k[2].b ** 0.4545 * 255 * s, 255], o);
      const w = 90 + 130 * k[3] * Math.min(1, (d2 - d1) * 6); ib.data.set([w, w, w, 255], o);
    }
    g.putImageData(im, 0, 0); gb.putImageData(ib, 0, 0);
  } else {
    g.fillStyle = r.pate; g.fillRect(0, 0, N, N); gb.fillStyle = '#808080'; gb.fillRect(0, 0, N, N);
    if (id !== 'obsidienne') for (let i = 0; i < 9000; i++) { const [x, y, s] = [h() * N, h() * N, 1 + h() * 2.4]; g.fillStyle = h() > 0.5 ? 'rgba(255,255,255,.09)' : 'rgba(0,0,0,.13)'; g.fillRect(x, y, s, s); gb.fillStyle = h() > 0.5 ? 'rgba(255,255,255,.2)' : 'rgba(0,0,0,.2)'; gb.fillRect(x, y, s, s); }
    for (const [couleur, n, t] of r.taches) for (let i = 0; i < n; i++) {
      const [x, y, a0, q] = [h() * N, h() * N, h() * 6, t * N * (0.6 + 0.8 * h())];
      const dessine = (ctx, f, dx, dy) => { ctx.fillStyle = f; ctx.beginPath(); if (id === 'ponce') ctx.ellipse(x + dx, y + dy, q, q * 0.6, a0, 0, 6.3); else for (let k = 0; k < 5; k++) ctx.lineTo(x + dx + Math.cos(a0 + k * 1.257) * q * (k % 2 ? 1.15 : 0.8), y + dy + Math.sin(a0 + k * 1.257) * q * 0.75); ctx.fill(); };
      for (const dx of [-N, 0, N]) for (const dy of [-N, 0, N]) { dessine(g, couleur, dx, dy); dessine(gb, id === 'ponce' ? '#101010' : '#b8b8b8', dx, dy); }
    }
  }
  const tex = (x, srgb) => { const t = new THREE.CanvasTexture(x); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.anisotropy = 8; if (srgb) t.colorSpace = THREE.SRGBColorSpace; return t; };
  return (cache[id] = { map: tex(c, true), bumpMap: tex(b, false) });
}
export function MatiereRoche({ id, teinte = '#ffffff', rx = 2, ry = 1.4 }) {
  const t = useMemo(() => { const m = matiereRoche(id); const f = (x) => { const y = x.clone(); y.repeat.set(rx, ry); y.needsUpdate = true; return y; }; return { map: f(m.map), bumpMap: f(m.bumpMap) }; }, [id, rx, ry]);
  const verre = id === 'obsidienne';
  return <meshPhysicalMaterial {...t} color={teinte} bumpScale={verre ? 0 : id === 'ponce' ? 6 : 1.4} roughness={verre ? 0.06 : 0.72} clearcoat={verre ? 1 : 0.12} clearcoatRoughness={0.08} />;
}
/** Échantillon de main (largeur voisine de 0,8). */
const GRAINES = { granite: 11, gabbro: 4, diorite: 23, basalte: 8, andesite: 15, rhyolite: 31, obsidienne: 6, ponce: 19 };
export function Echantillon({ id, ...props }) {
  const geo = useMemo(() => rocher(0.4, GRAINES[id], { detail: id === 'obsidienne' ? 1 : 5, aplati: 0.78, rugosite: id === 'obsidienne' ? 0.42 : id === 'ponce' ? 0.2 : 0.3 }), [id]);
  return <mesh geometry={geo} position={[0, 0.27, 0]} castShadow receiveShadow {...props}><MatiereRoche id={id} /></mesh>;
}

// ——— Lame mince
function chemin(g, p, R) { g.beginPath(); for (let i = 0; i < p.length; i += 2) g.lineTo(R + p[i] * R, R - p[i + 1] * R); g.closePath(); }
export function dessinerLame(g, L, id, polarise, degres, vise) {
  const R = L / 2;
  g.save(); g.beginPath(); g.arc(R, R, R - 1, 0, 6.3); g.clip();
  g.fillStyle = couleurFond(id, polarise); g.fillRect(0, 0, L, L);
  const h = alea(5);
  if (id === 'obsidienne' && !polarise) for (let i = 0; i < 26; i++) { g.strokeStyle = i % 2 ? 'rgba(90,70,50,.22)' : 'rgba(255,245,225,.2)'; g.lineWidth = 4 + h() * 16; g.beginPath(); const y = (i / 26) * L; for (let x = 0; x <= L; x += 20) g.lineTo(x, y + 26 * Math.sin(x / 150 + i * 0.25)); g.stroke(); }
  cristaux(id).forEach((c, k) => {
    chemin(g, c.pts, R); g.fillStyle = couleurCristal(c, polarise, degres); g.fill();
    if (c.grand && (c.mineral === 'feldspath' || c.mineral === 'mica' || c.mineral === 'pyroxene')) {
      g.save(); g.clip();
      let [x, y] = [0, 0]; const n = c.pts.length / 2; for (let i = 0; i < c.pts.length; i += 2) { x += c.pts[i] / n; y += c.pts[i + 1] / n; }
      g.translate(R + x * R, R - y * R); g.rotate(-c.phase);
      if (c.mineral === 'feldspath') { if (polarise) { g.fillStyle = `rgba(${eclat(c, degres) > 0.5 ? '20,22,28' : '232,236,242'},.42)`; for (let i = -9; i < 9; i++) g.fillRect(-L, i * L * 0.036, 2 * L, L * (0.01 + 0.012 * ((i * i + k) % 3 === 0))); } else { g.fillStyle = 'rgba(120,108,90,.10)'; for (let i = 0; i < 60; i++) g.fillRect((h() - 0.5) * L * 0.5, (h() - 0.5) * L * 0.5, 5, 5); } }
      else { g.strokeStyle = 'rgba(40,20,8,.38)'; g.lineWidth = 1.6; const pas = c.mineral === 'mica' ? 0.016 : 0.045; for (let i = -16; i < 16; i++) { g.beginPath(); g.moveTo(-L, i * L * pas); g.lineTo(L, i * L * pas); g.stroke(); } }
      g.restore();
    }
    chemin(g, c.pts, R); g.lineWidth = c.grand ? 2.4 : 0.8; g.strokeStyle = polarise ? 'rgba(0,0,0,.55)' : 'rgba(60,48,36,.55)'; g.stroke();
  });
  if (vise) { g.strokeStyle = '#ffd23c'; g.lineWidth = 6; g.beginPath(); g.arc(R + vise[0] * R, R - vise[1] * R, L * 0.035, 0, 6.3); g.stroke(); }
  g.restore();
}
/** Vue ronde de rayon 1, qui tourne avec la platine ; `onViser(x, y)` en coordonnées du champ. */
export function VueLame({ id, polarise, degres, vise, onViser, ...props }) {
  const pas = Math.round(degres / 3) * 3;
  const tex = useToile((g, l) => dessinerLame(g, l, id, polarise, pas, vise), `${id}${polarise}${polarise || id === 'granite' ? pas : 0}${vise}`, 1024, 1024);
  return <mesh rotation={[0, 0, (degres * Math.PI) / 180]} onClick={(e) => { e.stopPropagation(); if (e.uv && onViser) onViser(e.uv.x * 2 - 1, e.uv.y * 2 - 1); }} {...props}><circleGeometry args={[1, 96]} /><meshBasicMaterial map={tex} toneMapped={false} /></mesh>;
}
