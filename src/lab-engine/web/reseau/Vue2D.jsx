'use client';
// Réseau alimentaire en 2D (vue légère) : schéma avec flèches « est mangé par » (bleu), restes vers
// les décomposeurs (brun), sels minéraux vers les végétaux (vert), et variation des populations.
import { useMemo } from 'react';
import { useStore } from 'zustand';
import { ETRES, effetsAction, relation, trajectoire, variation } from '@/lab-engine/models/reseau/modele';
import { COULEURS, PLACES } from './disposition';

const px = (id) => [210 + PLACES[id][0] * 52, 122 + PLACES[id][1] * 36];
const TEINTE = { alimentaire: '#1d6ff2', decomposition: '#9a6532', mineraux: '#22a157' };

export default function Vue2D({ store, actions }) {
  const r = useStore(store, (s) => s.montage);
  const e = effetsAction(r.action);
  const t = useMemo(() => trajectoire(r.action, r.saison), [r.action, r.saison]);
  const x = t[t.length - 1];
  return (
    <svg viewBox="0 0 420 250" className="am-paillasse" role="img" aria-label="Schéma du réseau alimentaire ; les flèches bleues se lisent « est mangé par »">
      <defs>
        {Object.entries(TEINTE).map(([k, c]) => (
          <marker key={k} id={`rs-pointe-${k}`} viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto">
            <path d="M0 0 L10 5 L0 10 z" fill={c} />
          </marker>
        ))}
      </defs>
      <rect width="420" height="250" fill="#f6efd9" />
      {r.fleches.map((f) => {
        const [x1, y1] = px(f.de);
        const [x2, y2] = px(f.vers);
        const d = Math.hypot(x2 - x1, y2 - y1);
        const k1 = 22 / d;
        const k2 = 26 / d;
        const type = relation(f.de, f.vers);
        return (
          <line
            key={`${f.de}-${f.vers}`}
            x1={x1 + (x2 - x1) * k1}
            y1={y1 + (y2 - y1) * k1}
            x2={x2 - (x2 - x1) * k2}
            y2={y2 - (y2 - y1) * k2}
            stroke={TEINTE[type]}
            strokeWidth="2"
            strokeDasharray={type === 'alimentaire' ? undefined : '5 3'}
            opacity={x[f.de] <= 0 ? 0.35 : 1}
            markerEnd={`url(#rs-pointe-${type})`}
          />
        );
      })}
      {ETRES.map((y) => {
        const [cx, cy] = px(y.id);
        const disparu = x[y.id] <= 0;
        const prive = e.prives.includes(y.id);
        const v = variation(x[y.id]);
        return (
          <g key={y.id} onClick={() => actions.toucher(y.id)} style={{ cursor: 'pointer' }} opacity={disparu ? 0.4 : 1} data-etre2d={y.id}>
            <rect x={cx - 40} y={cy - 12} width="80" height="24" rx="12" fill={COULEURS[y.role]} stroke={r.selection === y.id ? '#1553c1' : prive ? '#c0392b' : '#0a2257'} strokeWidth={r.selection === y.id || prive ? 3 : 1} />
            <text x={cx} y={cy + 4} textAnchor="middle" className="pv-dim" fill="#fff">
              {y.nom}
            </text>
            {r.action && r.saison > 0 && (disparu || v !== 0) && (
              <text x={cx + 42} y={cy - 8} fontSize="9" fontWeight="700" fill={disparu || v < 0 ? '#c0392b' : '#1d7a3a'}>
                {disparu ? '✕' : `${v > 0 ? '+' : '−'}${Math.abs(v)} %`}
              </text>
            )}
          </g>
        );
      })}
    </svg>
  );
}
