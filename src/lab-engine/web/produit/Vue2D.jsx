'use client';
// Cadre de multiplication en 2D : quadrillage au dixième, rectangle L × l, pièces.
import { useStore } from 'zustand';
import { MAX_L, MAX_LARG, pieces, texteDixiemes } from '@/lab-engine/models/produit/modele';

const U = 9; // px par dixième
const X0 = 34;
const Y0 = 14;
const COULEURS = { plaque: '#1553c1', 'barre-l': '#1a8f4a', 'barre-L': '#1a8f4a', carre: '#e08a00' };
const px = (x) => X0 + x * U;
const py = (y) => Y0 + (MAX_LARG - y) * U;

export default function Vue2D({ store }) {
  const p = useStore(store, (s) => s.montage);
  const ps = p.decoupe ? pieces(p) : [];
  return (
    <svg viewBox={`0 0 ${X0 + MAX_L * U + 12} ${Y0 + MAX_LARG * U + 30}`} className="am-paillasse" role="img" aria-label={`Rectangle de ${texteDixiemes(p.L)} sur ${texteDixiemes(p.l)}`}>
      <rect x="0" y="0" width="100%" height="100%" fill="#f7faff" />
      {Array.from({ length: MAX_L + 1 }, (_, i) => (
        <line key={`v${i}`} x1={px(i)} x2={px(i)} y1={py(0)} y2={py(MAX_LARG)} stroke={i % 10 ? '#dde6f2' : '#9fb2cc'} />
      ))}
      {Array.from({ length: MAX_LARG + 1 }, (_, j) => (
        <line key={`h${j}`} x1={px(0)} x2={px(MAX_L)} y1={py(j)} y2={py(j)} stroke={j % 10 ? '#dde6f2' : '#9fb2cc'} />
      ))}
      {[0, 1, 2, 3, 4].map((u) => (
        <text key={`x${u}`} x={px(u * 10)} y={py(0) + 12} textAnchor="middle" className="pv-dim">
          {u}
        </text>
      ))}
      {[1, 2, 3].map((u) => (
        <text key={`y${u}`} x={px(0) - 6} y={py(u * 10) + 3} textAnchor="end" className="pv-dim">
          {u}
        </text>
      ))}
      {ps.map((q, i) => (
        <rect key={i} x={px(q.x) + 0.5} y={py(q.y + q.h) + 0.5} width={q.w * U - 1} height={q.h * U - 1} fill={COULEURS[q.type]} data-piece={q.type} />
      ))}
      <rect x={px(0)} y={py(p.l)} width={p.L * U} height={p.l * U} fill={p.decoupe ? 'none' : '#7fa6e6'} fillOpacity="0.5" stroke="#0a2257" strokeWidth="2" />
      <text x={px(p.L / 2)} y={py(0) + 24} textAnchor="middle" className="pv-titre">
        longueur {texteDixiemes(p.L)}
      </text>
    </svg>
  );
}
