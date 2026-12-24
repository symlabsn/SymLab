'use client';
// Coupe du solide par son axe, patron à plat ou niveaux des deux moules, à l'échelle.
import { useStore } from 'zustand';
import { fr } from '@/lab-engine/core/atelier';
import { SOLIDES } from '@/lab-engine/models/bougies/modele';

const COULEURS = { cone: '#e2a63a', carree: '#c4513c', hexa: '#3f8f86' };
const pol = (cx, cy, R, a) => [cx + R * Math.sin(a), cy + R * Math.cos(a)];
export default function Vue2D({ store }) {
  const m = useStore(store, (s) => s.montage);
  const r = useStore(store, (s) => s.resultat);
  const n = SOLIDES[m.solide].cotes;
  const c = COULEURS[m.solide];
  const su = (q) => m.resolues.includes(q);
  let dessin;
  if (m.mode === 'patron') {
    if (!n) {
      const s = Math.min(150 / r.laterale, 300 / (2 * r.laterale + 2 * m.base));
      const t = (r.angle * Math.PI) / 360;
      const [cx, cy] = [200, 40 + r.laterale * s * Math.max(0, -Math.cos(t))];
      const [a, b] = [pol(cx, cy, r.laterale * s, -t), pol(cx, cy, r.laterale * s, t)];
      dessin = (
        <g stroke="#7a5a1e" strokeWidth="2">
          <path d={`M${cx} ${cy}L${a.join(' ')}A${r.laterale * s} ${r.laterale * s} 0 ${r.angle > 180 ? 1 : 0} 0 ${b.join(' ')}Z`} fill="#f2dca6" />
          <circle cx={cx} cy={cy + (r.laterale + m.base) * s} r={m.base * s} fill="#f2dca6" />
          <g stroke="none" fontSize="13" fontWeight="700" textAnchor="middle" fill="#12233f">
            <text x={cx} y={cy + r.laterale * s * 0.55}>{su('angle') ? `${fr(r.angle, 1)}°` : 'angle : ?'}</text>
            <text x={cx} y={cy + (r.laterale + m.base) * s + 5}>{`rayon ${m.base} cm`}</text>
            <text x="200" y="22">{`génératrice ${fr(r.laterale)} cm`}</text>
          </g>
        </g>
      );
    } else {
      const s = 145 / (r.r + r.laterale);
      const P = (R, a) => `${200 + R * s * Math.cos(a)},${165 + R * s * Math.sin(a)}`;
      dessin = (
        <g stroke="#7a5a1e" strokeWidth="2" fill="#f2dca6">
          <polygon points={Array.from({ length: n }, (_, i) => P(r.R, ((2 * i + 1) * Math.PI) / n)).join(' ')} />
          {Array.from({ length: n }, (_, i) => <polygon key={i} points={[P(r.R, ((2 * i - 1) * Math.PI) / n), P(r.R, ((2 * i + 1) * Math.PI) / n), P(r.r + r.laterale, (2 * i * Math.PI) / n)].join(' ')} />)}
          <text x="200" y="170" stroke="none" fontSize="13" fontWeight="700" textAnchor="middle" fill="#12233f">{`côté ${m.base} cm`}</text>
        </g>
      );
    }
  } else if (m.mode === 'verser') {
    const s = Math.min(110 / m.h, 75 / r.r);
    const [w, h] = [r.r * s, m.h * s];
    const y = 285;
    dessin = (
      <g strokeWidth="2.5">
        <path d={`M${200 - w} ${y - h - 14 - h}H${200 + w}L200 ${y - h - 14}Z`} fill={m.versees < 3 ? c : '#f7fbfd'} stroke="#5f7d92" />
        <rect x={200 - w} y={y - (h * m.versees) / 3} width={2 * w} height={(h * m.versees) / 3} fill={c} />
        <path d={`M${200 - w} ${y - h}V${y}H${200 + w}V${y - h}`} fill="none" stroke="#5f7d92" />
        {[1, 2].map((i) => <path key={i} d={`M${200 - w} ${y - (h * i) / 3}h14`} stroke="#12233f" />)}
        <text x={200 + w + 40} y={y - h / 2} fontSize="14" fontWeight="800" textAnchor="middle" fill="#12233f">{`${m.versees}/3`}</text>
      </g>
    );
  } else {
    const s = Math.min(210 / m.h, 130 / r.r);
    const [w, h] = [r.r * s, m.h * s];
    const [x, y] = [200, 272];
    const coupe = m.mode === 'couper';
    dessin = (
      <g strokeWidth="2.5" fontSize="13" fontWeight="700" textAnchor="middle">
        <path d={`M${x - w} ${y}H${x + w}L${x} ${y - h}Z`} fill={c} fillOpacity="0.3" stroke="#7a5a1e" />
        {coupe && <path d={`M${x - w * m.k} ${y - h * (1 - m.k)}H${x + w * m.k}L${x} ${y - h}Z`} fill={c} fillOpacity={m.coupee ? 0.75 : 0.35} stroke="#ff5a1f" />}
        <path d={`M${x} ${y}V${y - h}`} stroke="#2f7de0" strokeWidth="3" />
        <path d={`M${x} ${y}H${x + w}`} stroke="#1f9a55" strokeWidth="3" />
        <path d={`M${x + w} ${y}L${x} ${y - h}`} stroke="#f07a1f" strokeWidth="3" />
        <text x={x - 44} y={y - 16} fill="#1553c1">{`SO = ${fr(m.h)} cm`}</text>
        <text x={x + w / 2} y={y + 18} fill="#17733f">{`O${n ? 'I' : 'A'} = ${fr(r.r)} cm`}</text>
        <text x={Math.min(340, x + w / 2 + 58)} y={y - h / 2} fill="#b04a1a">{`S${n ? 'I' : 'A'} = ${su('laterale') ? `${fr(r.laterale)} cm` : '?'}`}</text>
        {coupe && <text x={Math.max(70, x - w * m.k - 62)} y={y - h * (1 - m.k) + 4} fill="#c2410c">{`k = ${fr(m.k)}`}</text>}
      </g>
    );
  }
  return (
    <div className="fg2">
      <svg viewBox="0 0 400 320" className="gf-feuille" role="img" aria-label={r.message}>
        <rect width="400" height="320" fill="#fdfcf6" />
        {dessin}
        <text x="200" y="311" fontSize="12.5" fontWeight="600" textAnchor="middle" fill="#0a2257">{SOLIDES[m.solide].nom}</text>
      </svg>
    </div>
  );
}
