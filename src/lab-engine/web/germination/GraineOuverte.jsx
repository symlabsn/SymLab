'use client';
// Graine de niébé gonflée, ouverte en deux : on touche chaque partie pour la nommer.
import { NOM_PARTIE, PARTIES } from '@/lab-engine/models/germination/modele';

export default function GraineOuverte({ vues, onPartie }) {
  const zone = (p, el) => (
    <g key={p} data-partie={p} role="button" tabIndex={0} aria-label={vues.includes(p) ? NOM_PARTIE[p] : `Partie inconnue`} onClick={() => onPartie(p)} onKeyDown={(e) => e.key === 'Enter' && onPartie(p)} style={{ cursor: 'pointer' }}>
      {el}
    </g>
  );
  return (
    <svg viewBox="0 0 240 140" className="gm-graine" role="group" aria-label="Graine de niébé ouverte">
      {zone('tegument', <path d="M20 70 C20 20 200 10 215 60 C228 110 60 130 20 70 Z" fill="#a0522d" opacity="0.9" />)}
      {zone('cotyledons', <path d="M32 70 C34 32 190 24 202 62 C212 98 70 116 32 70 Z" fill="#f2e2b8" stroke="#c9b27a" strokeWidth="2" />)}
      {zone('radicule', <path d="M150 84 L178 104 L172 110 L144 90 Z" fill="#fff8e8" stroke="#b49a5a" strokeWidth="1.5" />)}
      {zone('tigelle', <path d="M128 70 L150 86 L145 92 L122 76 Z" fill="#e8f0c8" stroke="#8ea04a" strokeWidth="1.5" />)}
      {zone('gemmule', <path d="M112 56 C118 48 130 52 128 62 C126 70 116 70 112 66 Z" fill="#b6d38a" stroke="#6f9a3a" strokeWidth="1.5" />)}
      {PARTIES.filter((p) => vues.includes(p)).map((p) => {
        const pos = { tegument: [40, 22], cotyledons: [60, 72], radicule: [188, 124], tigelle: [160, 70], gemmule: [104, 44] }[p];
        return (
          <text key={p} x={pos[0]} y={pos[1]} className="pv-dim" fontWeight="700" pointerEvents="none">
            {NOM_PARTIE[p]}
          </text>
        );
      })}
    </svg>
  );
}
