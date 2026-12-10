'use client';
// À gauche, la plaque carrée sur son quadrillage en cm ; à droite, le repère où l'élève place ses
// points (aire en bleu, périmètre en vert ; un point faux est rouge).
import { useStore } from 'zustand';
import { CARREAUX_Y, COTE, NOMS, X_MAX, juste } from '@/lab-engine/models/graphique/modele';

const fr = (x) => String(x).replace('.', ',');
const COUL = { aire: '#1553c1', perimetre: '#2fa24f' };

export default function Vue2D({ store }) {
  const g = useStore(store, (s) => s.montage);
  const u = 24; // px par cm de plaque
  const P0 = 20;
  const R0 = 230; // origine du repère
  const RY = 300;
  const ux = 48;
  const uy = 26;
  return (
    <svg viewBox="0 0 560 340" className="am-paillasse" role="img" aria-label={`Plaque carrée de côté ${fr(g.cote)} cm et repère du graphique`}>
      <rect x={P0} y={P0} width={COTE.max * u} height={COTE.max * u} fill="#fbfdff" stroke="#b9c8dc" />
      {Array.from({ length: COTE.max + 1 }, (_, i) => (
        <g key={i}>
          <line x1={P0 + i * u} x2={P0 + i * u} y1={P0} y2={P0 + COTE.max * u} stroke="#d5deea" />
          <line y1={P0 + i * u} y2={P0 + i * u} x1={P0} x2={P0 + COTE.max * u} stroke="#d5deea" />
        </g>
      ))}
      <rect x={P0} y={P0 + (COTE.max - g.cote) * u} width={g.cote * u} height={g.cote * u} fill="#f6c75a" fillOpacity="0.7" stroke="#0a2257" strokeWidth="2" data-plaque="" />
      <text x={P0} y={P0 + COTE.max * u + 18} className="pv-dim">{`côté ${fr(g.cote)} cm`}</text>
      <line x1={R0} x2={R0 + X_MAX * ux + 10} y1={RY} y2={RY} stroke="#0a2257" strokeWidth="1.6" />
      <line x1={R0} x2={R0} y1={RY} y2={RY - CARREAUX_Y * uy - 10} stroke="#0a2257" strokeWidth="1.6" />
      {Array.from({ length: X_MAX + 1 }, (_, i) => (
        <g key={`x${i}`}>
          <line x1={R0 + i * ux} x2={R0 + i * ux} y1={RY} y2={RY - CARREAUX_Y * uy} stroke="#e2e8f2" />
          <text x={R0 + i * ux} y={RY + 16} textAnchor="middle" className="pv-dim">
            {i}
          </text>
        </g>
      ))}
      {Array.from({ length: CARREAUX_Y + 1 }, (_, j) => (
        <g key={`y${j}`}>
          <line x1={R0} x2={R0 + X_MAX * ux} y1={RY - j * uy} y2={RY - j * uy} stroke="#e2e8f2" />
          {j % 2 === 0 && (
            <text x={R0 - 6} y={RY - j * uy + 4} textAnchor="end" className="pv-dim">
              {fr(j * g.pasY)}
            </text>
          )}
        </g>
      ))}
      <text x={R0 + X_MAX * ux} y={RY - 6} textAnchor="end" className="pv-dim">
        côté (cm)
      </text>
      <text x={R0 + 6} y={RY - CARREAUX_Y * uy - 2} className="pv-dim">
        {`${NOMS[g.grandeur]} · 1 carreau = ${g.pasY}`}
      </text>
      {['aire', 'perimetre'].map((gr) =>
        g.points[gr]
          .filter((p) => p.y <= CARREAUX_Y * g.pasY)
          .map((p) => <circle key={`${gr}${p.x}`} cx={R0 + p.x * ux} cy={RY - (p.y / g.pasY) * uy} r={gr === g.grandeur ? 6 : 4} fill={juste(gr, p) ? COUL[gr] : '#c0392b'} fillOpacity={gr === g.grandeur ? 1 : 0.45} data-point={`${gr}-${p.x}`} />),
      )}
    </svg>
  );
}
