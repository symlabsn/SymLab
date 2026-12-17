'use client';
// Paillasse « plantes sous cloche » vue de face, en 2D (repli léger pour les téléphones modestes) :
// les deux cloches avec leur lampe, leur capteur et leur plante (trois feuilles chacune), la boîte
// de Petri de la zone de test et les quatre récipients du test. Chaque objet se touche ; les mêmes
// gestes existent en boutons sous la paillasse.
import { memo } from 'react';
import { useStore } from 'zustand';
import { CLOCHES } from '@/lab-engine/models/amidon/modele';
import { COULEUR_CLOCHE, FEUILLES_2D, TEINTES } from './couleurs';
import { NOMS_ETAPES } from './interactions';

/** Feuille panachée : bordure blanche, centre vert ; bande cachée au milieu. */
export function Feuille({ id, couleurs, cache, montrerCache, x, y, rot = 0, echelle = 1, onClick, selection }) {
  const clip = `am-centre-${id || 'x'}-${Math.round(x)}-${Math.round(y)}`;
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${echelle})`} onClick={onClick} className="am-feuille" data-feuille={id || undefined} role={onClick ? 'button' : undefined} tabIndex={onClick ? 0 : undefined} aria-label={id ? `Feuille ${id}` : undefined} onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && onClick?.()}>
      <defs>
        <clipPath id={clip}>
          <ellipse cx="0" cy="0" rx="25" ry="15" />
        </clipPath>
      </defs>
      <path d="M-40 0 C-40 -22 -18 -30 0 -30 C18 -30 40 -22 40 0 C40 22 18 30 0 30 C-18 30 -40 22 -40 0Z" fill={TEINTES[couleurs.blanche]} stroke={selection ? '#1553c1' : '#7a8a6a'} strokeWidth={selection ? 3 : 1} />
      <ellipse cx="0" cy="0" rx="25" ry="15" fill={TEINTES[couleurs['verte-eclairee']]} />
      {cache && <rect x="-7" y="-18" width="14" height="36" fill={TEINTES[couleurs['verte-cachee']]} clipPath={`url(#${clip})`} />}
      <line x1="-40" y1="0" x2="40" y2="0" stroke="#00000030" strokeWidth="0.8" />
      {cache && montrerCache && <rect x="-8" y="-32" width="16" height="64" rx="2" className="am-cache" />}
      {id && (
        <text x="0" y="-36" className="am-etiquette" textAnchor="middle">
          {id}
        </text>
      )}
    </g>
  );
}

const RECIPIENTS = [
  { etape: 'eau-bouillante', x: 296, couleur: '#cfe6f7', vapeur: true },
  { etape: 'alcool', x: 330, couleur: '#e9f0d0', vapeur: true },
  { etape: 'rincage', x: 364, couleur: '#dbeefc', vapeur: false },
  { etape: 'eau-iodee', x: 392, couleur: '#b9792a', vapeur: false },
];
const X_CLOCHE = { A: 70, B: 186 };

function Cloche2D({ c, p, couleurs, selection, actions }) {
  const k = p.cloches[c];
  const x = X_CLOCHE[c];
  const fletrie = k.turgescence < 0.6;
  return (
    <g transform={`translate(${x} 0)`}>
      {/* lampe */}
      <g className="am-objet" data-objet={`lampe-${c}`} onClick={() => actions.lumiere(c, k.lumiere ? 0 : 100)} role="button" tabIndex={0} aria-label={`Lampe de la cloche ${c} : ${k.lumiere} %`} onKeyDown={(e) => e.key === 'Enter' && actions.lumiere(c, k.lumiere ? 0 : 100)}>
        {k.lumiere > 0 && <path d="M-22 34 L22 34 L52 190 L-52 190 Z" fill="#ffe680" opacity={0.12 + k.lumiere / 400} />}
        <path d="M-20 20 L20 20 L26 34 L-26 34 Z" fill={k.lumiere ? '#ffd23f' : '#7d8794'} stroke="#3e4550" />
        <text x="0" y="14" textAnchor="middle" className="am-note">
          {k.lumiere ? `${k.lumiere} %` : 'éteinte'}
        </text>
      </g>
      {/* cloche, plaque, capteur */}
      <g className="am-objet" data-objet={`cloche-${c}`} onClick={() => actions.choisirCloche(c)}>
        <path d="M-50 192 L-50 96 Q-50 52 0 52 Q50 52 50 96 L50 192" fill="#e8f3fb" fillOpacity="0.35" stroke={COULEUR_CLOCHE[c]} strokeWidth="1.6" />
        <rect x="-58" y="192" width="116" height="5" fill="#b8c8d8" />
        <line x1="-12" y1="48" x2="-12" y2="74" stroke="#2c3440" strokeWidth="3" />
        <rect x="-36" y="58" width="72" height="14" rx="4" fill="#0f2238" />
        <text x="0" y="68" textAnchor="middle" className="am-ecran" data-capteur2d={c}>
          {Math.round(k.co2)} ppm
        </text>
      </g>
      {/* air de la cloche */}
      {k.air === 'potasse' && <ellipse cx="32" cy="188" rx="12" ry="4" fill="#f4f6f8" stroke="#8a96a8" />}
      {k.air === 'enrichi' && <rect x="24" y="170" width="15" height="20" fill="#e9f3fb" stroke="#8a96a8" />}
      {/* plante */}
      <path d="M-18 192 L-21 160 L21 160 L18 192 Z" fill={k.arrosage === 'seche' ? '#c98d5a' : '#a65a33'} onClick={() => actions.racines(c)} className="am-objet" />
      <path d={`M0 160 C${fletrie ? '6 140 10 120 14 104' : '-2 130 2 110 0 84'}`} stroke="#4b7d2c" strokeWidth="3" fill="none" />
      {p.feuilles
        .filter((f) => f.cloche === c)
        .map((f) => {
          const pos = FEUILLES_2D[f.id[1]];
          const y = 160 + pos.y;
          if (f.prelevee) return <circle key={f.id} cx={pos.x * 0.15} cy={y + 4} r="2" fill="#4b7d2c" />;
          return <Feuille key={f.id} id={f.id} couleurs={couleurs[f.id]} cache={f.cache} montrerCache x={pos.x} y={y + (fletrie ? 14 : 0)} rot={pos.rot + (fletrie ? (pos.x < 0 ? -40 : 40) : 0)} echelle={0.55} selection={selection === f.id} onClick={() => actions.choisirFeuille(f.id)} />;
        })}
      <text x="0" y="212" textAnchor="middle" className="am-note">
        Cloche {c}
      </text>
    </g>
  );
}

function Paillasse2D({ store, actions }) {
  const p = useStore(store, (s) => s.montage);
  const couleurs = useStore(store, (s) => s.resultat.couleurs);
  const selection = useStore(store, (s) => s.selection);
  const enTest = p.feuilles.find((f) => f.id === p.enTest);
  return (
    <svg viewBox="0 0 410 240" className="am-paillasse" role="group" aria-label="Paillasse : deux plantes panachées sous cloche, lampes, capteurs de CO₂, zone de test">
      <rect x="0" y="0" width="410" height="240" fill="#eef4fb" />
      <rect x="0" y="197" width="410" height="43" fill="#d9c7a8" />
      {CLOCHES.map((c) => (
        <Cloche2D key={c} c={c} p={p} couleurs={couleurs} selection={selection} actions={actions} />
      ))}
      <text x="128" y="230" textAnchor="middle" className="am-note">
        {p.obscurite48h ? '48 h d’obscurité faites' : 'pas d’obscurité préalable'} · {String(p.heures).replace('.', ',')} h
      </text>
      {/* Zone de test : boîte de Petri */}
      <g className="am-objet" data-objet="zone-test">
        <ellipse cx="344" cy="112" rx="60" ry="34" fill="#f8fbff" stroke="#9fb3c8" strokeWidth="2" />
        {enTest ? (
          <Feuille id={enTest.id} couleurs={couleurs[enTest.id]} cache={enTest.cache} montrerCache={false} x={344} y={112} echelle={0.9} />
        ) : (
          <text x="344" y="116" textAnchor="middle" className="am-note">
            Zone de test
          </text>
        )}
      </g>
      {RECIPIENTS.map((r) => (
        <g key={r.etape} className="am-objet" data-etape={r.etape} onClick={() => actions.traiter(r.etape)} role="button" tabIndex={0} aria-label={NOMS_ETAPES[r.etape]} onKeyDown={(e) => e.key === 'Enter' && actions.traiter(r.etape)}>
          <rect x={r.x - 13} y="162" width="26" height="34" rx="3" fill={r.couleur} stroke="#6b7c90" strokeWidth="1.5" />
          {r.vapeur && <path d={`M${r.x - 5} 156 q4 -6 0 -12 M${r.x + 4} 156 q4 -6 0 -12`} stroke="#9fb3c8" fill="none" />}
          {enTest?.test.includes(r.etape) && (
            <text x={r.x} y="186" textAnchor="middle" className="am-coche">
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
