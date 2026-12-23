'use client';
// Graine de niébé gonflée, ouverte en deux, à plat : on touche chaque partie pour la nommer.
import { NOM_PARTIE, PARTIES } from '@/lab-engine/models/germination/modele';

const ANCRE = { tegument: [150, 16, 150, 30], cotyledons: [52, 134, 66, 100], radicule: [262, 134, 240, 104], tigelle: [190, 150, 206, 112], gemmule: [246, 58, 206, 82] };
export default function GraineOuverte({ vues, onPartie }) {
  const zone = (p, el) => (
    <g key={p} data-partie={p} role="button" tabIndex={0} aria-label={vues.includes(p) ? NOM_PARTIE[p] : 'Partie à découvrir'} onClick={() => onPartie(p)} onKeyDown={(e) => e.key === 'Enter' && onPartie(p)} style={{ cursor: 'pointer' }}>
      {el}
    </g>
  );
  return (
    <svg viewBox="0 0 300 160" className="gm-graine" role="group" aria-label="Graine de niébé ouverte">
      <defs>
        <radialGradient id="gm-coty" cx="45%" cy="38%" r="70%">
          <stop offset="0" stopColor="#f6e7b8" />
          <stop offset="1" stopColor="#d9bd78" />
        </radialGradient>
        <radialGradient id="gm-peau" cx="50%" cy="30%" r="75%">
          <stop offset="0" stopColor="#e6d09c" />
          <stop offset="1" stopColor="#b8935a" />
        </radialGradient>
      </defs>
      {zone(
        'tegument',
        <>
          <path d="M92 52 C92 22 208 20 210 52 C212 66 176 62 152 62 C124 62 92 68 92 52 Z" fill="url(#gm-peau)" stroke="#8b6a3a" />
          <ellipse cx="152" cy="50" rx="24" ry="9" fill="#1e1512" />
          <ellipse cx="152" cy="50" rx="11" ry="3.6" fill="#f6efdc" />
        </>,
      )}
      {zone(
        'cotyledons',
        <>
          <path d="M14 100 C10 62 136 56 140 96 C143 130 96 132 78 122 C60 132 18 134 14 100 Z" fill="url(#gm-coty)" stroke="#b3934e" strokeWidth="1.5" />
          <path d="M158 100 C154 60 284 58 288 98 C290 130 240 134 222 122 C204 132 162 134 158 100 Z" fill="url(#gm-coty)" stroke="#b3934e" strokeWidth="1.5" />
        </>,
      )}
      {zone('radicule', <path d="M221 107 C238 100 252 100 268 112 C254 118 238 120 222 119 Z" fill="#fff9e8" stroke="#a88f50" strokeWidth="1.3" />)}
      {zone('tigelle', <path d="M196 96 C202 104 210 107 221 107 L222 119 C206 119 194 112 188 102 Z" fill="#e4e6a6" stroke="#93994a" strokeWidth="1.3" />)}
      {zone(
        'gemmule',
        <>
          <path d="M194 100 C176 98 172 86 178 74 C192 78 200 88 194 100 Z" fill="#a9c45c" stroke="#66853a" strokeWidth="1.3" />
          <path d="M194 100 C190 84 198 74 210 72 C214 86 208 96 194 100 Z" fill="#95b54c" stroke="#66853a" strokeWidth="1.3" />
        </>,
      )}
      {PARTIES.filter((p) => vues.includes(p)).map((p) => {
        const [x, y, a, b] = ANCRE[p];
        return (
          <g key={p} pointerEvents="none">
            <line x1={x} y1={y > b ? y - 9 : y + 3} x2={a} y2={b} stroke="#0a2257" />
            <text x={x} y={y} textAnchor="middle" className="pv-dim" fontWeight="700">
              {NOM_PARTIE[p]}
            </text>
          </g>
        );
      })}
    </svg>
  );
}
