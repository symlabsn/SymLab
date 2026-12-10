'use client';
// Plan du quartier fictif vu de dessus : lieux, pistes, trajet choisi, règle posée, moto.
import { useStore } from 'zustand';
import { LIEUX, PLAN, longueurPlan, positionMoto } from '@/lab-engine/models/trajet/modele';

const U = 18; // px par cm de plan
const M = 20;
const px = (x) => M + x * U;
const py = (y) => M + (PLAN.hauteur - y) * U;
const NOMS = Object.keys(LIEUX);

export default function Vue2D({ store }) {
  const p = useStore(store, (s) => s.montage);
  const a = LIEUX[p.depart];
  const b = LIEUX[p.arrivee];
  const m = positionMoto(p);
  return (
    <svg viewBox={`0 0 ${2 * M + PLAN.largeur * U} ${2 * M + PLAN.hauteur * U}`} className="am-paillasse" role="img" aria-label="Plan du quartier, vu de dessus">
      <rect x={px(0)} y={py(PLAN.hauteur)} width={PLAN.largeur * U} height={PLAN.hauteur * U} fill="#f4efe2" stroke="#5b7397" />
      {NOMS.flatMap((i, k) => NOMS.slice(k + 1).map((j) => <line key={i + j} x1={px(LIEUX[i].x)} y1={py(LIEUX[i].y)} x2={px(LIEUX[j].x)} y2={py(LIEUX[j].y)} stroke="#d8c9a6" strokeWidth="6" strokeLinecap="round" />))}
      <line x1={px(a.x)} y1={py(a.y)} x2={px(b.x)} y2={py(b.y)} stroke="#e07b00" strokeWidth="5" strokeLinecap="round" />
      {p.regle && (
        <g>
          <line x1={px(a.x)} y1={py(a.y) + 12} x2={px(b.x)} y2={py(b.y) + 12} stroke="#0a2257" strokeWidth="2" />
          <text x={(px(a.x) + px(b.x)) / 2} y={(py(a.y) + py(b.y)) / 2 + 28} textAnchor="middle" className="pv-dim">
            {`${String(longueurPlan(p)).replace('.', ',')} cm`}
          </text>
        </g>
      )}
      {NOMS.map((k) => (
        <g key={k}>
          <rect x={px(LIEUX[k].x) - 9} y={py(LIEUX[k].y) - 9} width="18" height="18" fill={k === p.depart ? '#1553c1' : k === p.arrivee ? '#2fa24f' : '#8a9bb5'} rx="3" />
          <text x={px(LIEUX[k].x)} y={py(LIEUX[k].y) - 14} textAnchor="middle" className="pv-dim">
            {LIEUX[k].nom}
          </text>
        </g>
      ))}
      <circle cx={px(m.x)} cy={py(m.y)} r="7" fill="#c0392b" stroke="#fff" strokeWidth="2" data-moto="" />
      <text x={px(PLAN.largeur) - 4} y={py(0) - 6} textAnchor="end" className="pv-dim">
        {`Échelle 1/${p.echelle} (quartier fictif)`}
      </text>
    </svg>
  );
}
