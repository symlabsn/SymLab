'use client';
// Les quatre boîtes vues de dessus : graines gonflées, radicules et tigelles (vertes à la lumière,
// jaunes à l'obscurité), nombre de graines germées.
import { useStore } from 'zustand';
import { BOITES, germees, graines } from '@/lab-engine/models/germination/modele';

export default function Vue2D({ store }) {
  const g = useStore(store, (s) => s.montage);
  return (
    <svg viewBox="0 0 420 240" className="am-paillasse" role="img" aria-label={`Quatre boîtes de germination, jour ${g.jour}`}>
      <rect width="420" height="240" fill="#f7faff" />
      {BOITES.map((nom, i) => {
        const cx = 55 + i * 103;
        const b = g.boites[nom];
        const gs = graines(g, nom);
        return (
          <g key={nom}>
            <circle cx={cx} cy="110" r="46" fill={b.eau === 'sec' ? '#f6f3ea' : b.eau === 'noye' ? '#cfe4f5' : '#eef4f8'} stroke="#8aa3c0" strokeWidth="2" />
            {b.temperature === 'frigo' && <circle cx={cx} cy="110" r="46" fill="#bfe3ff" opacity="0.35" />}
            {gs.map((s, k) => {
              const a = (k / gs.length) * Math.PI * 2;
              const x = cx + Math.cos(a) * 28;
              const y = 110 + Math.sin(a) * 28;
              const L = Math.min(40, s.longueur * 5);
              return (
                <g key={k}>
                  {s.germee && <line x1={x} y1={y} x2={x + Math.cos(a + 0.6) * L} y2={y + Math.sin(a + 0.6) * L} stroke={s.verte ? '#3f8f3a' : '#e6d27a'} strokeWidth="2.2" strokeLinecap="round" />}
                  <ellipse cx={x} cy={y} rx={s.gonflee ? 6 : 4.5} ry={s.gonflee ? 4.5 : 3.3} fill={b.etat === 'bouillies' ? '#b08a6a' : '#e9d6b0'} stroke="#8b5a2b" strokeWidth="1" />
                </g>
              );
            })}
            {b.lumiere === 'obscurite' && <rect x={cx - 48} y="58" width="96" height="10" rx="3" fill="#3a3a3a" opacity="0.6" />}
            <text x={cx} y="182" textAnchor="middle" className="pv-titre">
              {nom}
            </text>
            <text x={cx} y="200" textAnchor="middle" className="pv-dim">
              {g.jour ? `${germees(g, nom)}/10 germées` : '—'}
            </text>
          </g>
        );
      })}
      <text x="400" y="26" textAnchor="end" className="pv-titre">
        Jour {g.jour}
      </text>
    </svg>
  );
}
