'use client';
// Ce que l'on voit dans l'oculaire : champ circulaire à l'échelle de l'objectif, flou si la mise
// au point n'est pas faite, noyaux visibles seulement après coloration.
import { useId } from 'react';
import { CADRE, LEVURE, OIGNON, PARAMECIE, champ, flou, objets } from '@/lab-engine/models/cellules/modele';
import { alea } from '@/lab-engine/models/choix/modele';

function Oignon({ m, s, R }) {
  const lignes = Math.ceil(R / OIGNON.largeur) + 1;
  const cols = Math.ceil(R / OIGNON.longueur) + 2;
  const col = m.colorant;
  const els = [];
  for (let j = -lignes; j <= lignes; j++)
    for (let i = -cols; i <= cols; i++) {
      const x = (i * OIGNON.longueur + (j % 2 ? OIGNON.longueur / 2 : 0)) * s;
      const y = j * OIGNON.largeur * s;
      const r = alea(m.champ * 7919 + (j + 999) * 1013 + i + 999);
      els.push(
        <g key={`${i}:${j}`}>
          <rect x={x} y={y} width={OIGNON.longueur * s} height={OIGNON.largeur * s} fill={col ? '#dfe9fb' : '#f4efdc'} stroke={col ? '#4a6fae' : '#cbbf95'} strokeWidth={Math.max(0.25, 3 * s)} />
          {s * OIGNON.largeur > 2 && <ellipse cx={x + (0.25 + r() * 0.5) * OIGNON.longueur * s} cy={y + OIGNON.largeur * s * 0.5} rx={14 * s} ry={11 * s} fill={col ? '#1d3f8a' : '#cbbf95'} opacity={col ? 0.85 : 0.18} />}
        </g>,
      );
    }
  return <g>{els}</g>;
}

function Levures({ m, s, R }) {
  if (m.objectif === 4) {
    return (
      <>
        <defs>
          <pattern id="lv-grain" width="3" height="3" patternUnits="userSpaceOnUse">
            <circle cx="1" cy="1" r="0.35" fill="#b9a46a" />
            <circle cx="2.4" cy="2.2" r="0.3" fill="#b9a46a" />
          </pattern>
        </defs>
        <rect x="-110" y="-110" width="220" height="220" fill="url(#lv-grain)" />
      </>
    );
  }
  return (
    <g>
      {objets('levure', m.champ, R).map((o, k) => {
        const r = (LEVURE / 2) * s;
        const a = (o.angle * Math.PI) / 90;
        return (
          <g key={k} fill={m.colorant ? '#c9d7f2' : '#efe6c4'} stroke="#8a7a46" strokeWidth={Math.max(0.15, 0.6 * s)}>
            <ellipse cx={o.x * s} cy={o.y * s} rx={r * 1.1} ry={r} />
            {o.division && <circle cx={(o.x + Math.cos(a) * LEVURE * 0.85) * s} cy={(o.y + Math.sin(a) * LEVURE * 0.85) * s} r={r * 0.5} />}
          </g>
        );
      })}
      {m.objectif === 40 && <rect x={(-CADRE / 2) * s} y={(-CADRE / 2) * s} width={CADRE * s} height={CADRE * s} fill="none" stroke="#c0392b" strokeWidth="0.8" strokeDasharray="3 2" />}
    </g>
  );
}

function Paramecies({ m, s, R }) {
  return (
    <g>
      {objets('paramecie', m.champ, R).map((o, k) => {
        const L = PARAMECIE.longueur * s;
        const l = PARAMECIE.largeur * s;
        const coul = m.colorant ? '#c9d7f2' : '#efe6c4';
        return (
          <g key={k} transform={`translate(${o.x * s} ${o.y * s}) rotate(${o.angle})`} fill={coul} stroke="#6f6230" strokeWidth={Math.max(0.2, 2 * s)}>
            {o.division ? (
              <>
                <ellipse cx={-L * 0.28} cy="0" rx={L * 0.3} ry={l / 2} />
                <ellipse cx={L * 0.28} cy="0" rx={L * 0.3} ry={l / 2} />
                {m.colorant && [-1, 1].map((q) => <ellipse key={q} cx={q * L * 0.28} cy="0" rx={l * 0.22} ry={l * 0.14} fill="#1d3f8a" stroke="none" />)}
              </>
            ) : (
              <>
                <ellipse cx="0" cy="0" rx={L / 2} ry={l / 2} />
                {m.colorant && <ellipse cx="0" cy="0" rx={l * 0.3} ry={l * 0.18} fill="#1d3f8a" stroke="none" />}
              </>
            )}
          </g>
        );
      })}
    </g>
  );
}

export default function Champ({ m, className = 'cm-champ', reticule = true }) {
  const id = useId().replace(/:/g, '');
  const R = champ(m.objectif) / 2;
  const s = 100 / R;
  const f = flou(m);
  return (
    <svg viewBox="-110 -110 220 220" className={className} role="img" aria-label={m.prep ? `Champ du microscope, objectif ×${m.objectif}` : 'Champ du microscope vide'}>
      <defs>
        <clipPath id={`c${id}`}>
          <circle r="100" />
        </clipPath>
        <filter id={`f${id}`} x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation={Math.min(6, f * 0.6)} />
        </filter>
      </defs>
      <rect x="-110" y="-110" width="220" height="220" fill="#0c1530" />
      <g clipPath={`url(#c${id})`}>
        <circle r="100" fill="#fbf8ec" />
        <g filter={f > 0 ? `url(#f${id})` : undefined}>
          {m.prep === 'oignon' && <Oignon m={m} s={s} R={R} />}
          {m.prep === 'levure' && <Levures m={m} s={s} R={R} />}
          {m.prep === 'paramecie' && <Paramecies m={m} s={s} R={R} />}
        </g>
        {reticule && <line x1="-100" x2="100" y1="0" y2="0" stroke="#c0392b" strokeWidth="0.5" opacity="0.7" />}
      </g>
      <circle r="100" fill="none" stroke="#0c1530" strokeWidth="2" />
    </svg>
  );
}
