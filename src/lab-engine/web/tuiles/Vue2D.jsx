'use client';
// La terrasse vue de dessus, en 2D.
import { useStore } from 'zustand';
import * as M from '@/lab-engine/models/tuiles/modele';

const COUL = { x2: '#cfe0f4', x: '#d5ebd2', 1: '#f7dfb0' };
const NOM = { x2: 'x²', x: 'x', 1: '1' };
export default function Vue2D({ store }) {
  const m = useStore(store, (s) => s.montage);
  const r = useStore(store, (s) => s.resultat);
  const L = Math.max(...r.pieces.map((p) => p.x + p.l));
  const H = Math.max(...r.pieces.map((p) => p.y + p.h));
  const t = Math.max(L, H) + 3;
  return (
    <div className="fg2">
      <svg viewBox={`${(L - t) / 2 - 0.4} ${(H - t) / 2 - 0.4} ${t} ${t}`} className="gf-feuille" role="img" aria-label={`Terrasse : ${r.produit} = ${r.somme}`}>
        <defs>
          <pattern id="tu-moins" width="0.5" height="0.5" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
            <rect width="0.5" height="0.5" fill="#f7b7ae" />
            <rect width="0.2" height="0.5" fill="#d8362a" />
          </pattern>
        </defs>
        <rect x={(L - t) / 2 - 0.4} y={(H - t) / 2 - 0.4} width={t} height={t} fill="#eceae4" />
        {r.pieces.map((p, i) => (
          <g key={i}>
            <rect x={p.x} y={p.y} width={p.l} height={p.h} fill={p.signe < 0 ? 'url(#tu-moins)' : COUL[p.genre]} fillOpacity={p.signe < 0 ? 0.75 : 1} stroke="#0a2257" strokeWidth="0.05" />
            {p.signe > 0 && m.scene !== 'difference' && (
              <text x={p.x + p.l / 2} y={p.y + p.h / 2} textAnchor="middle" dominantBaseline="central" fontSize={p.genre === 'x2' ? 1 : 0.5} fill="#0a2257">
                {NOM[p.genre]}
              </text>
            )}
          </g>
        ))}
        {m.scene === 'difference' && (
          <text x={m.x / 2} y={(m.x - m.n) / 2} textAnchor="middle" dominantBaseline="central" fontSize="0.8" fill="#0a2257">
            {m.coupe ? r.produit : r.somme}
          </text>
        )}
      </svg>
    </div>
  );
}
