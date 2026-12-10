'use client';
// Réseau alimentaire en 2D : schéma avec flèches « est mangé par ».
import { useStore } from 'zustand';
import { ETRES, effets } from '@/lab-engine/models/reseau/modele';
import { COULEURS, PLACES } from './disposition';

const px = (id) => [210 + PLACES[id][0] * 52, 125 + PLACES[id][1] * 40];

export default function Vue2D({ store, actions }) {
  const r = useStore(store, (s) => s.montage);
  const e = effets(r.perturbation);
  return (
    <svg viewBox="0 0 420 250" className="am-paillasse" role="img" aria-label="Schéma du réseau alimentaire ; les flèches se lisent « est mangé par »">
      <defs>
        <marker id="rs-pointe" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto">
          <path d="M0 0 L10 5 L0 10 z" fill="#0a2257" />
        </marker>
      </defs>
      <rect width="420" height="250" fill="#f6efd9" />
      {r.fleches.map((f) => {
        const [x1, y1] = px(f.de);
        const [x2, y2] = px(f.vers);
        const d = Math.hypot(x2 - x1, y2 - y1);
        const k1 = 22 / d;
        const k2 = 26 / d;
        return <line key={`${f.de}-${f.vers}`} x1={x1 + (x2 - x1) * k1} y1={y1 + (y2 - y1) * k1} x2={x2 - (x2 - x1) * k2} y2={y2 - (y2 - y1) * k2} stroke="#0a2257" strokeWidth="2" markerEnd="url(#rs-pointe)" />;
      })}
      {ETRES.map((x) => {
        const [cx, cy] = px(x.id);
        const retire = e.retires.includes(x.id);
        const prive = e.prives.includes(x.id);
        return (
          <g key={x.id} onClick={() => actions.toucher(x.id)} style={{ cursor: 'pointer' }} opacity={retire ? 0.4 : 1}>
            <rect x={cx - 38} y={cy - 12} width="76" height="24" rx="12" fill={COULEURS[x.role]} stroke={r.selection === x.id ? '#1553c1' : prive ? '#c0392b' : '#0a2257'} strokeWidth={r.selection === x.id || prive ? 3 : 1} />
            <text x={cx} y={cy + 4} textAnchor="middle" className="pv-dim" fill="#fff">
              {x.nom}
            </text>
          </g>
        );
      })}
    </svg>
  );
}
