'use client';
// Bacs de culture vus de face, avec une règle graduée en centimètres.
import { useStore } from 'zustand';
import { BACS, HAUTEUR_MAX, hauteurs, moyenne, texteCm } from '@/lab-engine/models/culture/modele';

const SOL = 210;
const ech = 170 / HAUTEUR_MAX;
export default function Vue2D({ store }) {
  const c = useStore(store, (s) => s.montage);
  return (
    <svg viewBox="0 0 420 240" className="am-paillasse" role="img" aria-label={`Bacs de culture, semaine ${c.semaine}`}>
      <rect width="420" height="240" fill="#f7faff" />
      <line x1="22" x2="22" y1={SOL} y2={SOL - HAUTEUR_MAX * ech} stroke="#0a2257" />
      {[0, 20, 40, 60, 80].map((v) => (
        <g key={v}>
          <line x1="18" x2="26" y1={SOL - v * ech} y2={SOL - v * ech} stroke="#0a2257" />
          <text x="15" y={SOL - v * ech + 3} textAnchor="end" className="pv-dim">
            {v}
          </text>
        </g>
      ))}
      <text x="22" y="22" textAnchor="middle" className="pv-dim">
        cm
      </text>
      {BACS.map((b, i) => {
        const x0 = 50 + i * 92;
        const h = hauteurs(c, b);
        return (
          <g key={b}>
            {h.map((v, k) => (
              <line key={k} x1={x0 + 12 + k * 14} x2={x0 + 12 + k * 14} y1={SOL} y2={SOL - v * ech} stroke={c.bacs[b].arrosage === 0 ? '#a8a35a' : '#3f8f3a'} strokeWidth="3" />
            ))}
            <rect x={x0} y={SOL} width="80" height="16" fill={c.bacs[b].sol === 'compost' ? '#4a3626' : '#d9c28f'} stroke="#8f6b48" strokeWidth="2" />
            <text x={x0 + 40} y="236" textAnchor="middle" className="pv-dim">
              {b}
              {c.semaine ? ` : ${texteCm(moyenne(h))}` : ''}
            </text>
          </g>
        );
      })}
      <text x="400" y="22" textAnchor="end" className="pv-titre">
        Semaine {c.semaine}
      </text>
    </svg>
  );
}
