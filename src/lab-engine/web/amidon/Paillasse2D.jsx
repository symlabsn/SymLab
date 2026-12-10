'use client';
// Paillasse « amidon » vue de face, en 2D : la plante panachée et ses trois feuilles, la lampe,
// l'horloge, la boîte de Petri de la zone de test et les quatre récipients du test. Chaque objet
// se touche ; les mêmes gestes existent en boutons sous la paillasse.
import { memo } from 'react';
import { useStore } from 'zustand';
import { TEINTES, FEUILLES_2D } from './couleurs';
import { NOMS_ETAPES } from './interactions';

/** Feuille panachée : bordure blanche, centre vert ; bande cachée au milieu. */
export function Feuille({ id, couleurs, cache, montrerCache, x, y, rot = 0, echelle = 1, onClick, selection }) {
  const clip = `am-centre-${id}-${Math.round(x)}`;
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${echelle})`} onClick={onClick} className="am-feuille" data-feuille={id} role="button" tabIndex={0} aria-label={`Feuille ${id}`} onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && onClick?.()}>
      <defs>
        <clipPath id={clip}>
          <ellipse cx="0" cy="0" rx="25" ry="11" />
        </clipPath>
      </defs>
      <path d="M-40 0 Q0 -26 40 0 Q0 26 -40 0Z" fill={TEINTES[couleurs.blanche]} stroke={selection ? '#1553c1' : '#7a8a6a'} strokeWidth={selection ? 2.4 : 1} />
      <ellipse cx="0" cy="0" rx="25" ry="11" fill={TEINTES[couleurs['verte-eclairee']]} />
      {cache && <rect x="-7" y="-14" width="14" height="28" fill={TEINTES[couleurs['verte-cachee']]} clipPath={`url(#${clip})`} />}
      <line x1="-40" y1="0" x2="40" y2="0" stroke="#00000030" strokeWidth="0.8" />
      {cache && montrerCache && <rect x="-8" y="-17" width="16" height="34" rx="2" className="am-cache" />}
      <text x="0" y="-15" className="am-etiquette" textAnchor="middle" transform="translate(0 -6)">
        {id}
      </text>
    </g>
  );
}

const RECIPIENTS = [
  { etape: 'eau-bouillante', x: 236, couleur: '#cfe6f7', vapeur: true },
  { etape: 'alcool', x: 278, couleur: '#e9f0d0', vapeur: true },
  { etape: 'rincage', x: 320, couleur: '#dbeefc', vapeur: false },
  { etape: 'eau-iodee', x: 362, couleur: '#b9792a', vapeur: false },
];

function Paillasse2D({ store, actions }) {
  const p = useStore(store, (s) => s.montage);
  const couleurs = useStore(store, (s) => s.resultat.couleurs);
  const selection = useStore(store, (s) => s.selection);
  const enTest = p.feuilles.find((f) => f.id === p.enTest);
  return (
    <svg viewBox="0 0 400 240" className="am-paillasse" role="group" aria-label="Paillasse : plante panachée, lampe, zone de test">
      <rect x="0" y="0" width="400" height="240" fill="#eef4fb" />
      <rect x="0" y="196" width="400" height="44" fill="#d9c7a8" />
      {/* Lampe */}
      <g className="am-objet" data-objet="lampe-eclairage" onClick={() => actions.lampe()} role="button" tabIndex={0} aria-label={p.plante.lampe ? 'Éteindre la lampe' : 'Allumer la lampe'} onKeyDown={(e) => e.key === 'Enter' && actions.lampe()}>
        <line x1="196" y1="196" x2="196" y2="22" stroke="#59616e" strokeWidth="4" />
        <line x1="196" y1="22" x2="140" y2="22" stroke="#59616e" strokeWidth="4" />
        {p.plante.lampe && <path d="M112 36 L168 36 L200 190 L40 190 Z" fill="#ffe680" opacity="0.35" />}
        <path d="M118 22 L162 22 L170 38 L110 38 Z" fill={p.plante.lampe ? '#ffd23f' : '#7d8794'} stroke="#3e4550" />
        <rect x="186" y="190" width="22" height="8" fill="#59616e" />
      </g>
      {/* Plante */}
      <g className="am-objet" data-objet="plante-panachee">
        <path d="M70 196 L76 162 L124 162 L130 196 Z" fill="#b5653a" onClick={() => actions.voir('plante-panachee')} />
        <path d="M100 162 C98 120 104 80 100 34" stroke="#4b7d2c" strokeWidth="4" fill="none" />
        {p.feuilles.map((f) => {
          const pos = FEUILLES_2D[f.id];
          if (f.prelevee) return <circle key={f.id} cx={100} cy={pos.y + 4} r="2.5" fill="#4b7d2c" />;
          return <Feuille key={f.id} id={f.id} couleurs={couleurs[f.id]} cache={f.cache} montrerCache x={pos.x} y={pos.y} rot={pos.rot} echelle={0.9} selection={selection === f.id} onClick={() => actions.choisirFeuille(f.id)} />;
        })}
      </g>
      {p.plante.obscurite48h && (
        <text x="100" y="214" textAnchor="middle" className="am-note">
          48 h d’obscurité faites
        </text>
      )}
      {/* Horloge */}
      <g transform="translate(372 30)" aria-label={`Temps écoulé : ${p.plante.heures} h`} role="img">
        <circle r="20" fill="#fff" stroke="#0a2257" strokeWidth="2" />
        <line x1="0" y1="0" x2={14 * Math.sin(((p.plante.heures % 12) / 12) * 2 * Math.PI)} y2={-14 * Math.cos(((p.plante.heures % 12) / 12) * 2 * Math.PI)} stroke="#0a2257" strokeWidth="2.5" strokeLinecap="round" />
        <text y="34" textAnchor="middle" className="am-note">
          {p.plante.heures} h
        </text>
      </g>
      {/* Zone de test : boîte de Petri */}
      <g className="am-objet" data-objet="zone-test">
        <ellipse cx="296" cy="112" rx="70" ry="34" fill="#f8fbff" stroke="#9fb3c8" strokeWidth="2" />
        {enTest ? (
          <Feuille id={enTest.id} couleurs={couleurs[enTest.id]} cache={enTest.cache} montrerCache={false} x={296} y={114} echelle={1.2} selection={false} />
        ) : (
          <text x="296" y="116" textAnchor="middle" className="am-note">
            Zone de test : prélève une feuille
          </text>
        )}
      </g>
      {RECIPIENTS.map((r) => (
        <g key={r.etape} className="am-objet" data-etape={r.etape} onClick={() => actions.traiter(r.etape)} role="button" tabIndex={0} aria-label={NOMS_ETAPES[r.etape]} onKeyDown={(e) => e.key === 'Enter' && actions.traiter(r.etape)}>
          <rect x={r.x - 15} y="160" width="30" height="36" rx="3" fill={r.couleur} stroke="#6b7c90" strokeWidth="1.5" />
          {r.vapeur && <path d={`M${r.x - 6} 154 q4 -6 0 -12 M${r.x + 4} 154 q4 -6 0 -12`} stroke="#9fb3c8" fill="none" />}
          {enTest?.test.includes(r.etape) && (
            <text x={r.x} y="184" textAnchor="middle" className="am-coche">
              ✓
            </text>
          )}
          <text x={r.x} y="208" textAnchor="middle" className="am-legende">
            {NOMS_ETAPES[r.etape].split(' ')[0]}
          </text>
          <text x={r.x} y="217" textAnchor="middle" className="am-legende">
            {NOMS_ETAPES[r.etape].split(' ').slice(1).join(' ')}
          </text>
        </g>
      ))}
    </svg>
  );
}

export default memo(Paillasse2D);
