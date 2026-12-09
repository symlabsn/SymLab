'use client';
// Expérience virtuelle : les conditions de la germination de graines de niébé. Chaque pot a
// ses conditions (eau, air, chaleur, lumière) ; on compare chaque pot au témoin, jour après
// jour. Modèle : src/lib/svt/experiences.js (stadeGermination).
import { useState } from 'react';
import useMonte from '@/components/useMonte';
import { CONDITIONS_GERMINATION, couleurPlantule, differences, germe, stadeGermination } from '@/lib/svt/experiences';
import './svt.css';

const NOMS = { eau: 'Eau', air: 'Air', chaleur: 'Chaleur (25 °C)', lumiere: 'Lumière' };
const MANQUE = { eau: 'coton sec', air: 'graines sous l’eau bouillie et l’huile', chaleur: 'réfrigérateur, 4 °C', lumiere: 'placard obscur' };
const TEMOIN = { eau: true, air: true, chaleur: true, lumiere: true };
const DEPART = [
  { id: 'A', ...TEMOIN },
  { id: 'B', ...TEMOIN, eau: false },
  { id: 'C', ...TEMOIN, air: false },
  { id: 'D', ...TEMOIN, chaleur: false },
  { id: 'E', ...TEMOIN, lumiere: false },
];

function Graine({ x, stade, couleur }) {
  const vert = couleur === 'verte' ? '#3f8f3a' : '#d8cf7a';
  const r = stade === 'seche' ? 7 : 9;
  return (
    <g>
      {['tigelle', 'plantule'].includes(stade) ? <path d={`M${x} 78 C ${x} 60 ${x + 2} 48 ${x} ${stade === 'plantule' ? 30 : 44}`} stroke={vert} strokeWidth={3} fill="none" /> : null}
      {stade === 'plantule' ? (
        <>
          <ellipse cx={x - 8} cy={30} rx={8} ry={4} fill={vert} />
          <ellipse cx={x + 8} cy={30} rx={8} ry={4} fill={vert} />
        </>
      ) : null}
      {['radicule', 'tigelle', 'plantule'].includes(stade) ? <path d={`M${x} 84 C ${x + 2} 94 ${x - 2} 102 ${x} ${stade === 'radicule' ? 98 : 110}`} stroke="#e9e3cf" strokeWidth={3} fill="none" /> : null}
      <ellipse cx={x} cy={80} rx={r + 3} ry={r} fill="#b98a5a" stroke="#7a5532" strokeWidth={1} />
    </g>
  );
}

export default function Germination() {
  const monte = useMonte();
  const [pots, setPots] = useState(DEPART);
  const [jour, setJour] = useState(0);
  const basculer = (i, k) => setPots(pots.map((p, j) => (j === i ? { ...p, [k]: !p[k] } : p)));
  const temoin = pots[0];
  return (
    <div className="svt" data-pret={monte ? '' : undefined}>
      <label className="svt-reglages" style={{ fontWeight: 700, fontSize: 'var(--fs-sm)' }}>
        Observation au jour {jour}
        <input className="svt-curseur" type="range" min={0} max={8} value={jour} onChange={(e) => setJour(Number(e.target.value))} aria-valuetext={`jour ${jour}`} />
      </label>
      <div className="svt-pots">
        {pots.map((p, i) => {
          const stade = stadeGermination(p, jour);
          const diff = i ? differences(temoin, p) : [];
          return (
            <section key={p.id} className="svt-pot" aria-label={`Pot ${p.id}`}>
              <b>
                Pot {p.id} {i === 0 ? '(témoin)' : ''}
              </b>
              <svg viewBox="0 0 150 120" role="img" aria-label={`Pot ${p.id}, jour ${jour} : ${germe(p, jour) ? `graines germées (${stade})` : stade === 'seche' ? 'graines sèches' : 'graines gonflées, pas de germination'}`}>
                <rect x={0} y={0} width={150} height={120} fill={p.lumiere ? '#fff8dd' : '#3b3f4a'} rx={8} />
                <rect x={10} y={86} width={130} height={26} rx={4} fill={p.eau ? '#e8eef7' : '#f5f5f2'} stroke="#c8ced8" />
                {!p.air ? <rect x={10} y={56} width={130} height={56} fill="rgba(80,140,220,.35)" /> : null}
                {!p.air ? <rect x={10} y={52} width={130} height={6} fill="rgba(230,190,60,.8)" /> : null}
                {[40, 75, 110].map((x) => (
                  <Graine key={x} x={x} stade={stade} couleur={couleurPlantule(p)} />
                ))}
                {!p.chaleur ? (
                  <text x={140} y={18} textAnchor="end" className="svt-txt" style={{ fill: p.lumiere ? '#1d4ed8' : '#bcd3ff' }}>
                    4 °C
                  </text>
                ) : null}
              </svg>
              <fieldset>
                <legend className="svt-note">Conditions</legend>
                {CONDITIONS_GERMINATION.map((k) => (
                  <button key={k} type="button" className="chip" aria-pressed={p[k]} onClick={() => basculer(i, k)}>
                    {NOMS[k]}
                  </button>
                ))}
              </fieldset>
              <p className="svt-note">
                {i === 0
                  ? 'Toutes les conditions réunies.'
                  : diff.length === 0
                    ? 'Identique au témoin.'
                    : diff.length === 1
                      ? `Différence avec le témoin : ${p[diff[0]] ? NOMS[diff[0]].toLowerCase() : MANQUE[diff[0]]}.`
                      : `${diff.length} conditions changent : on ne pourra pas savoir laquelle agit.`}
              </p>
            </section>
          );
        })}
      </div>
      <p className="svt-note" aria-live="polite">
        Jour {jour} :{' '}
        {pots.map((p) => `pot ${p.id} ${germe(p, jour) ? 'germé' : 'pas germé'}`).join(', ')}. Durées indicatives : la radicule sort vers le 2e jour, la tigelle vers le 4e, les premières feuilles vers le 6e.
      </p>
      <div className="svt-barre">
        <button type="button" className="btn-sym btn-sym-sm" onClick={() => { setPots(DEPART); setJour(0); }}>
          Remettre les cinq pots
        </button>
      </div>
    </div>
  );
}
