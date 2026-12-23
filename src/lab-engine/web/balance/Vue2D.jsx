'use client';
// La balance en 2D : on touche un sac ou un poids pour l'enlever.
import { useStore } from 'zustand';
import { ecrire, reduire } from '@/lab-engine/models/rationnels/fraction';

export default function Vue2D({ store, actions }) {
  const m = useStore(store, (s) => s.montage);
  const r = useStore(store, (s) => s.resultat);
  const a = Math.max(-7, Math.min(7, r.ecart * 2.2));
  const part = m.parts > 1 ? reduire({ n: m.eq.a ? m.eq.d : m.eq.b, d: m.parts }) : null;
  const plateau = (cote, x, sacs, kg) => {
    const y = 6.2 + (cote === 'g' ? 1 : -1) * Math.sin((a * Math.PI) / 180) * 5;
    const n = m.parts > 1 ? (sacs ? 1 : 0) : sacs;
    return (
      <g transform={`translate(${x} ${y})`}>
        <path d="M-3.4 0 h6.8 l-0.5 0.5 h-5.8 z" fill="#d9a441" stroke="#8a5f1c" strokeWidth="0.06" />
        {Array.from({ length: n }, (_, i) => (
          <g key={i} transform={`translate(${((i % 6) - (Math.min(6, n) - 1) / 2) * 1.05} -2.2)`} role="button" tabIndex={0} aria-label="Enlever un sac" style={{ cursor: 'pointer' }} onClick={() => actions.enlever(cote, 'sac')} onKeyDown={(e) => e.key === 'Enter' && actions.enlever(cote, 'sac')}>
            <path d="M-0.42 0 q-0.12 -0.6 0 -1.1 q0.4 -0.2 0.84 0 q0.12 0.5 0 1.1 z" transform="translate(0 0.6)" fill="#d8b77c" stroke="#7d5a26" strokeWidth="0.05" />
            <text y="0.2" textAnchor="middle" dominantBaseline="central" fontSize="0.62" fontWeight="700" fill="#1553c1">x</text>
          </g>
        ))}
        {part && !sacs ? (
          <text y="-1" textAnchor="middle" fontSize="0.9" fontWeight="700" fill="#17823b">{`${ecrire(part)} kg`}</text>
        ) : (
          Array.from({ length: kg }, (_, i) => (
            <g key={`k${i}`} transform={`translate(${((i % 10) - (Math.min(10, kg - Math.floor(i / 10) * 10) - 1) / 2) * 0.62} ${-0.35 - Math.floor(i / 10) * 0.62})`} role="button" tabIndex={0} aria-label="Enlever 1 kg" style={{ cursor: 'pointer' }} onClick={() => actions.enlever(cote, 'kg')} onKeyDown={(e) => e.key === 'Enter' && actions.enlever(cote, 'kg')}>
              <circle r="0.27" fill="#e2b14e" stroke="#8a5f1c" strokeWidth="0.05" />
              <text textAnchor="middle" dominantBaseline="central" fontSize="0.3">1</text>
            </g>
          ))
        )}
        <line x1="0" y1="0.5" x2="0" y2="1.2" stroke="#7e8b96" strokeWidth="0.16" />
      </g>
    );
  };
  return (
    <div className="fg2">
      <svg viewBox="-9 0 18 13" className="gf-feuille" role="img" aria-label={`Balance : ${r.equation}`}>
        <rect x="-9" y="0" width="18" height="13" fill="#f8f4ea" />
        {m.journal.slice(-3).map((t, i, l) => (
          <text key={i} x="0" y={0.9 + i * 0.85} textAnchor="middle" fontSize={i === l.length - 1 ? 0.8 : 0.6} fontWeight={i === l.length - 1 ? 700 : 400} fill={i === l.length - 1 ? '#0a2257' : '#64748b'}>
            {t}
          </text>
        ))}
        <path d="M-2.4 12 h4.8 l-0.9 -0.8 h-0.9 l-0.3 -3.6 h-0.6 l-0.3 3.6 h-0.9 z" fill="#1f5a46" />
        <line x1={-5 * Math.cos((a * Math.PI) / 180)} y1={7.4 + 5 * Math.sin((a * Math.PI) / 180)} x2={5 * Math.cos((a * Math.PI) / 180)} y2={7.4 - 5 * Math.sin((a * Math.PI) / 180)} stroke="#1f5a46" strokeWidth="0.3" />
        {plateau('g', -5, m.eq.a, m.eq.b)}
        {plateau('d', 5, m.eq.c, m.eq.d)}
      </svg>
    </div>
  );
}
