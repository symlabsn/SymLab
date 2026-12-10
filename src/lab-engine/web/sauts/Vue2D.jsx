'use client';
// Droite des relatifs de −20 à 20 : départ (bleu), arcs des sauts (vert vers la droite, orange vers
// la gauche), position finale du pion (rouge).
import { useStore } from 'zustand';
import { BORNE, positions, texteNb } from '@/lab-engine/models/sauts/modele';

const W = 640;
const X0 = 20;
const Y = 150;
const U = (W - 2 * X0) / (2 * BORNE);
const px = (v) => X0 + (v + BORNE) * U;

export default function Vue2D({ store }) {
  const x = useStore(store, (s) => s.montage);
  const p = positions(x);
  return (
    <svg viewBox={`0 0 ${W} 200`} className="am-paillasse" role="img" aria-label="Droite graduée des relatifs avec les sauts du pion">
      <line x1={X0} x2={W - X0} y1={Y} y2={Y} stroke="#0a2257" strokeWidth="2" />
      {Array.from({ length: 2 * BORNE + 1 }, (_, i) => i - BORNE).map((v) => (
        <g key={v}>
          <line x1={px(v)} x2={px(v)} y1={Y - (v % 5 ? 4 : 8)} y2={Y + (v % 5 ? 4 : 8)} stroke="#0a2257" strokeWidth={v === 0 ? 2.5 : 1} />
          {v % 5 === 0 && (
            <text x={px(v)} y={Y + 24} textAnchor="middle" className="pv-dim">
              {texteNb(v)}
            </text>
          )}
        </g>
      ))}
      {p.slice(1).map((v, i) => {
        const a = px(p[i]);
        const b = px(v);
        const h = Math.min(90, 14 + Math.abs(b - a) * 0.35);
        return <path key={i} d={`M${a} ${Y - 6} Q${(a + b) / 2} ${Y - 6 - 2 * h} ${b} ${Y - 6}`} fill="none" stroke={v > p[i] ? '#2fa24f' : '#e07b00'} strokeWidth="2.5" markerEnd="url(#sr-fleche)" data-saut={i} />;
      })}
      <defs>
        <marker id="sr-fleche" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M0 0 L10 5 L0 10 z" fill="#0a2257" />
        </marker>
      </defs>
      <circle cx={px(p[0])} cy={Y} r="6" fill="#1553c1" />
      <circle cx={px(p[p.length - 1])} cy={Y} r="8" fill="#c0392b" stroke="#fff" strokeWidth="2" />
      <text x={px(p[p.length - 1])} y={Y + 44} textAnchor="middle" className="pv-dim" fontWeight="700">
        {texteNb(p[p.length - 1])}
      </text>
    </svg>
  );
}
