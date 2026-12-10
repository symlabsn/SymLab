'use client';
// Repère du plan en 2D : quadrillage, axes gradués, points ; toucher le quadrillage place le point
// choisi (arrondi au demi-carreau).
import { useStore } from 'zustand';
import { BORNE, MYSTERE } from '@/lab-engine/models/repere/modele';

const C = 26; // pixels par carreau
const M = 30;
const T = 2 * BORNE * C + 2 * M;
const px = (x) => M + (x + BORNE) * C;
const py = (y) => M + (BORNE - y) * C;
const nb = (i) => String(i).replace('-', '−');

export default function Vue2D({ store, actions }) {
  const r = useStore(store, (s) => s.montage);
  const lignes = [];
  for (let i = -BORNE; i <= BORNE; i++) {
    lignes.push(<line key={`v${i}`} x1={px(i)} x2={px(i)} y1={py(BORNE)} y2={py(-BORNE)} stroke="#c9d7ea" />, <line key={`h${i}`} y1={py(i)} y2={py(i)} x1={px(-BORNE)} x2={px(BORNE)} stroke="#c9d7ea" />);
    if (i)
      lignes.push(
        <text key={`tx${i}`} x={px(i)} y={py(0) + 14} textAnchor="middle" className="pv-dim">
          {nb(i)}
        </text>,
        <text key={`ty${i}`} x={px(0) - 6} y={py(i) + 4} textAnchor="end" className="pv-dim">
          {nb(i)}
        </text>,
      );
  }
  const point = (nom, p, couleur) => (
    <g key={nom} data-point={nom}>
      <path d={`M${px(p.x) - 5} ${py(p.y) - 5} L${px(p.x) + 5} ${py(p.y) + 5} M${px(p.x) - 5} ${py(p.y) + 5} L${px(p.x) + 5} ${py(p.y) - 5}`} stroke={couleur} strokeWidth="2.2" />
      <text x={px(p.x) + 7} y={py(p.y) - 7} className="pv-titre" fill={couleur}>
        {nom}
      </text>
    </g>
  );
  return (
    <svg
      viewBox={`0 0 ${T} ${T}`}
      className="am-paillasse"
      role="img"
      aria-label="Repère du plan gradué de −6 à 6 ; touche le quadrillage pour placer le point choisi"
      data-carte="repere"
      onClick={(e) => {
        const b = e.currentTarget.getBoundingClientRect();
        const sx = ((e.clientX - b.left) / b.width) * T;
        const sy = ((e.clientY - b.top) / b.height) * T;
        actions.placer((sx - M) / C - BORNE, BORNE - (sy - M) / C);
      }}
    >
      <rect width={T} height={T} fill="#fff" />
      {lignes}
      <line x1={px(-BORNE) - 8} x2={px(BORNE) + 12} y1={py(0)} y2={py(0)} stroke="#0a2257" strokeWidth="2" />
      <line y1={py(-BORNE) + 8} y2={py(BORNE) - 12} x1={px(0)} x2={px(0)} stroke="#0a2257" strokeWidth="2" />
      <text x={px(0) - 6} y={py(0) + 14} textAnchor="end" className="pv-dim">
        O
      </text>
      {point(MYSTERE.nom, MYSTERE, '#8e44ad')}
      {Object.entries(r.points).map(([nom, p]) => point(nom, p, nom === r.actif ? '#e08a00' : '#1553c1'))}
    </svg>
  );
}
