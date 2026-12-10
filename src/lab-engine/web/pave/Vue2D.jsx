'use client';
// Pavé droit en 2D : perspective cavalière (arêtes cachées en pointillés) et patron en croix,
// à l'échelle. Les faces du patron se touchent pour être comptées.
import { memo } from 'react';
import { useStore } from 'zustand';

const COULEURS = { dessous: '#7fb3e6', avant: '#f2b51d', arriere: '#e98a4a', gauche: '#6cc28a', droite: '#5aa7a0', dessus: '#b49ae0' };

function Vue2D({ store, actions }) {
  const p = useStore(store, (s) => s.montage);
  // Échelle : le patron (L + 2h de large, 2(h + l) de haut) doit tenir dans la vue.
  const u = Math.min(12, 196 / (2 * (p.h + p.l)), 175 / (p.L + 2 * p.h));
  // Perspective cavalière : fuyantes à 45°, coefficient 0,5.
  // Échelle propre à la perspective, centrée dans sa moitié de vue.
  const k = 0.5 * Math.SQRT1_2;
  const uc = Math.min(26, 150 / (p.L + k * p.l), 160 / (p.h + k * p.l));
  const fx = k * uc;
  const fy = k * uc;
  const W = p.L * uc;
  const H = p.h * uc;
  const ox = 40 + (150 - W - p.l * fx) / 2;
  const oy = 130 + (H + p.l * fy) / 2;
  const dx = p.l * fx;
  const dy = p.l * fy;
  const A = [ox, oy];
  const B = [ox + W, oy];
  const C = [ox + W, oy - H];
  const D = [ox, oy - H];
  const E = [ox + dx, oy - dy];
  const F = [ox + W + dx, oy - dy];
  const G = [ox + W + dx, oy - H - dy];
  const Hh = [ox + dx, oy - H - dy];
  const seg = (a, b, cache = false) => <line x1={a[0]} y1={a[1]} x2={b[0]} y2={b[1]} stroke="#0a2257" strokeWidth="1.4" strokeDasharray={cache ? '4 3' : undefined} />;
  const remplissage = p.depliage > 0 ? 0 : p.cubes / (p.L * p.l * p.h);
  // Patron en croix : dessous au centre.
  const px = 235;
  const py = 32 + (p.h + p.l) * u;
  const R = (id, x, y, w, h) => (
    <g key={id} data-face={id} onClick={() => actions.toucherFace(id)} role="button" tabIndex={0} aria-label={`Face ${id}, ${Math.round(w / u)} cm sur ${Math.round(h / u)} cm`} className="pv-face" onKeyDown={(e) => e.key === 'Enter' && actions.toucherFace(id)}>
      <rect x={x} y={y} width={w} height={h} fill={COULEURS[id]} fillOpacity={p.facesVues.includes(id) ? 0.95 : 0.55} stroke="#0a2257" strokeWidth="1" />
      <text x={x + w / 2} y={y + h / 2 + 3} textAnchor="middle" className="pv-dim">
        {Math.round(w / u)} × {Math.round(h / u)}
      </text>
    </g>
  );
  return (
    <svg viewBox="0 0 420 240" className="am-paillasse" role="group" aria-label={`Pavé droit ${p.L} × ${p.l} × ${p.h} cm : perspective cavalière et patron`}>
      <rect width="420" height="240" fill="#f7faff" />
      <text x="20" y="20" className="pv-titre">Perspective cavalière</text>
      {remplissage > 0 && <path d={`M${A[0]} ${A[1]} L${B[0]} ${B[1]} L${B[0]} ${B[1] - H * remplissage} L${A[0]} ${A[1] - H * remplissage}Z`} fill="#1553c1" fillOpacity="0.35" />}
      {seg(A, B)}
      {seg(B, C)}
      {seg(C, D)}
      {seg(D, A)}
      {seg(B, F)}
      {seg(C, G)}
      {seg(D, Hh)}
      {seg(Hh, G)}
      {seg(G, F)}
      {seg(A, E, true)}
      {seg(E, F, true)}
      {seg(E, Hh, true)}
      <text x={(A[0] + B[0]) / 2} y={oy + 14} textAnchor="middle" className="pv-dim">{p.L} cm</text>
      <text x={ox - 6} y={oy - H / 2} textAnchor="end" className="pv-dim">{p.h} cm</text>
      <text x={B[0] + dx / 2 + 6} y={oy - dy / 2 + 4} className="pv-dim">{p.l} cm</text>
      <text x={px} y="20" className="pv-titre">Patron</text>
      {R('arriere', px + p.h * u, py - p.h * u, p.L * u, p.h * u)}
      {R('dessus', px + p.h * u, py - p.h * u - p.l * u, p.L * u, p.l * u)}
      {R('gauche', px, py, p.h * u, p.l * u)}
      {R('dessous', px + p.h * u, py, p.L * u, p.l * u)}
      {R('droite', px + p.h * u + p.L * u, py, p.h * u, p.l * u)}
      {R('avant', px + p.h * u, py + p.l * u, p.L * u, p.h * u)}
    </svg>
  );
}

export default memo(Vue2D);
