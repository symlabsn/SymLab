'use client';
// Arbre de calcul en 2D : schéma de calcul, nombres en haut, opérations dessous, résultat en bas.
import { useStore } from 'zustand';
import { calculFini, disposition, texteNb } from '@/lab-engine/models/calcul/modele';

export default function Vue2D({ store }) {
  const c = useStore(store, (s) => s.montage);
  const { pos, feuilles } = disposition(c);
  const prof = disposition(calculFini(c)).profondeur;
  const W = Math.max(320, feuilles * 80);
  const H = 70 + prof * 70;
  const xy = (id) => {
    const p = pos.get(id);
    return [40 + p.x * ((W - 80) / Math.max(1, feuilles - 1)), 35 + p.y * 70];
  };
  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="am-paillasse" role="img" aria-label={`Schéma de calcul de ${c.depart}`} data-schema="arbre">
      <rect width={W} height={H} fill="#f7faff" />
      {c.noeuds.map((n) => {
        const [x, y] = xy(n.id);
        return (
          <g key={n.id}>
            {n.enfants.map((e) => {
              const [ex, ey] = xy(e);
              return <line key={e} x1={ex} y1={ey + 12} x2={x} y2={y - 12} stroke="#0a2257" strokeWidth="1.4" />;
            })}
            {n.op && (
              <text x={x + 26} y={y - 14} className="pv-titre" textAnchor="middle">
                {n.op === '^' ? 'xⁿ' : n.op}
              </text>
            )}
            <rect x={x - 26} y={y - 12} width="52" height="24" rx="5" fill={n.op ? '#f6c75a' : '#dbe8fb'} stroke="#0a2257" />
            <text x={x} y={y + 5} textAnchor="middle" className="pv-dim" data-noeud={n.id}>
              {texteNb(n.v)}
            </text>
          </g>
        );
      })}
    </svg>
  );
}
