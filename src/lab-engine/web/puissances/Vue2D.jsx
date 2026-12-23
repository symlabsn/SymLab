'use client';
// Puissances en 2D : arbre schématique, carré ou cube quadrillé, échelle des grandeurs par
// puissances de 10.
import { useStore } from 'zustand';
import * as P from '@/lab-engine/models/puissances/modele';

const Texte = ({ x, y, children, className = 'fg2-mesure', ancre = 'middle', ...props }) => (
  <text x={x} y={y} textAnchor={ancre} dominantBaseline="central" className={className} {...props}>
    {children}
  </text>
);

function Arbre({ p }) {
  const lignes = Array.from({ length: p.n + 1 }, (_, k) => k);
  const H = 13 / Math.max(1, p.n);
  const x = (k, i) => ((i + 0.5) / p.a ** k - 0.5) * 21 + 1.4;
  const y = (k) => 7 - k * H;
  // Au-delà de 128 bouts, les derniers étages ne se dessinent plus un à un.
  const dessine = lignes.filter((k) => p.a ** k <= 128);
  return (
    <>
      {dessine.slice(1).map((k) =>
        Array.from({ length: p.a ** k }, (_, i) => <line key={`${k}-${i}`} x1={x(k - 1, Math.floor(i / p.a))} y1={y(k - 1)} x2={x(k, i)} y2={y(k)} stroke="#7a4f2c" strokeWidth={0.24 * 0.75 ** k + 0.03} />),
      )}
      {dessine.map((k) => Array.from({ length: p.a ** k }, (_, i) => <circle key={`${k}-${i}`} cx={x(k, i)} cy={y(k)} r={Math.min(0.34, 7 / p.a ** k)} fill={k === p.n ? '#f0a020' : '#2f9a57'} />))}
      {lignes.map((k) => (
        <Texte key={k} x={-12.2} y={y(k)} ancre="start" className={k === p.n ? 'fg2-aire' : 'fg2-mesure'}>
          {`${P.ecrire(p.a, k)} = ${P.grand(P.puissance(p.a, k))}`}
        </Texte>
      ))}
      {dessine.length < lignes.length && <Texte x={1.4} y={y(p.n) + 0.2}>trop de bouts pour les dessiner un à un</Texte>}
    </>
  );
}

function Aires({ p, r }) {
  const s = 5;
  const c = p.cote * s;
  const d = p.dim === 3 ? c * 0.35 : 0;
  const pas = Array.from({ length: Math.round(p.cote * 10) + 1 }, (_, i) => (i * s) / 10);
  const x0 = -c - d / 2 - 0.5;
  const y0 = 6;
  return (
    <>
      {p.dim === 3 && (
        <>
          <polygon points={`${x0},${y0 - c} ${x0 + d},${y0 - c - d} ${x0 + c + d},${y0 - c - d} ${x0 + c},${y0 - c}`} fill="#7fc0d8" stroke="#0a2257" strokeWidth="0.08" />
          <polygon points={`${x0 + c},${y0} ${x0 + c + d},${y0 - d} ${x0 + c + d},${y0 - c - d} ${x0 + c},${y0 - c}`} fill="#4d8fb0" stroke="#0a2257" strokeWidth="0.08" />
        </>
      )}
      <rect x={x0} y={y0 - c} width={c} height={c} fill="#a9cdf0" stroke="#0a2257" strokeWidth="0.12" />
      <g stroke="#0a2257" strokeOpacity="0.35" strokeWidth="0.03">
        {pas.map((t) => (
          <g key={t}>
            <line x1={x0 + t} x2={x0 + t} y1={y0} y2={y0 - c} />
            <line y1={y0 - t} y2={y0 - t} x1={x0} x2={x0 + c} />
          </g>
        ))}
      </g>
      <rect x="3.4" y={y0 - s} width={s} height={s} fill="#ffffff" stroke="#c0392b" strokeWidth="0.12" strokeDasharray="0.4 0.25" />
      <Texte x={3.4 + s / 2} y={y0 - s / 2}>{p.dim === 2 ? 'unité : 1 m²' : 'face de 1 m³'}</Texte>
      <Texte x={x0 + c / 2} y={y0 + 0.7}>{`${P.grand(p.cote)} m`}</Texte>
      <Texte x={6} y={-5.6} className="fg2-aire">{`${P.ecrire(p.cote, p.dim)} = ${P.grand(r.mesure)} ${p.dim === 2 ? 'm²' : 'm³'}`}</Texte>
    </>
  );
}

/** Échelle verticale : chaque graduation est dix fois plus grande que la précédente. */
function Echelle({ p, r }) {
  const y = (m) => 7 - ((Math.log10(m) + 4) / 13) * 14;
  return (
    <>
      <line x1="-3" x2="-3" y1={y(1e-4)} y2={y(1e9)} stroke="#0a2257" strokeWidth="0.12" />
      {Array.from({ length: 14 }, (_, i) => i - 4).map((k) => (
        <g key={k}>
          <line x1="-3.3" x2="-2.7" y1={y(10 ** k)} y2={y(10 ** k)} stroke="#0a2257" strokeWidth="0.08" />
          <Texte x={-3.6} y={y(10 ** k)} ancre="end">{`10${P.exposant(k)} m`}</Texte>
        </g>
      ))}
      {P.REPERES.map((x, i) => (
        <g key={x.id} opacity={x.h <= r.epaisseur ? 1 : 0.55}>
          <circle cx="-3" cy={y(x.h)} r="0.18" fill="#c0392b" />
          <Texte x={x.id === 'avion' ? 5 : -2.3} y={y(x.h) + (i === 6 ? 0.1 : 0)} ancre="start">{`${x.nom} : ${P.longueur(x.h)}`}</Texte>
        </g>
      ))}
      <rect x="-8.6" y={y(r.epaisseur)} width="1.1" height={Math.max(0.05, y(1e-4) - y(r.epaisseur))} fill="#f0c36a" stroke="#7a4f2c" strokeWidth="0.06" />
      <line x1="-8.6" x2="-3" y1={y(r.epaisseur)} y2={y(r.epaisseur)} stroke="#17823b" strokeWidth="0.1" strokeDasharray="0.3 0.2" />
      <Texte x={-9} y={y(r.epaisseur)} ancre="end" className="fg2-aire">{P.longueur(r.epaisseur)}</Texte>
    </>
  );
}

export default function Vue2D({ store }) {
  const p = useStore(store, (s) => s.montage);
  const r = useStore(store, (s) => s.resultat);
  return (
    <div className="fg2">
      <svg viewBox="-13 -8.6 26 17.2" className="fg2-svg" role="img" aria-label={p.station === 'pliage' ? 'Échelle des grandeurs par puissances de 10' : p.station === 'arbre' ? 'Arbre de multiplication' : 'Carré ou cube quadrillé en décimètres'}>
        {p.station === 'arbre' ? <Arbre p={p} /> : p.station === 'aires' ? <Aires {...{ p, r }} /> : <Echelle {...{ p, r }} />}
      </svg>
    </div>
  );
}
