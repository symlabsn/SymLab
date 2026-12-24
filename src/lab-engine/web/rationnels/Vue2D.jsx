'use client';
// Les deux échelles en 2D : droites graduées verticales, eau et prévision au même niveau qu'en 3D.
import { useStore } from 'zustand';
import { MAX, MIN } from '@/lab-engine/models/rationnels/modele';
import { ecrire, valeur } from '@/lab-engine/models/rationnels/fraction';

const U = 1.9;
const y = (v) => -v * U;
function Echelle({ x, grad, niveau, nom, texte, couleur = '#1553c1' }) {
  const traits = [];
  for (let i = MIN * grad; i <= MAX * grad; i++) {
    const entier = i % grad === 0;
    traits.push(<line key={i} x1={x - (entier ? 0.75 : 0.4)} x2={x} y1={y(i / grad)} y2={y(i / grad)} stroke="#0d1830" strokeWidth={entier ? 0.09 : 0.045} />);
  }
  return (
    <g>
      <rect x={x - 3.6} y={y(niveau)} width="7.4" height={y(MIN - 0.4) - y(niveau)} fill="#8fc3d9" opacity="0.55" />
      <rect x={x - 0.8} y={y(MAX) - 0.4} width="1" height={y(MIN) - y(MAX) + 0.8} fill="#fff" stroke="#8a97a8" strokeWidth="0.05" />
      {traits}
      {Array.from({ length: MAX - MIN + 1 }, (_, i) => MIN + i).map((k) => (
        <text key={k} x={x - 1.1} y={y(k)} textAnchor="end" dominantBaseline="central" fontSize="0.72" fontWeight="700" fill={k < 0 ? '#b3261e' : k ? '#1553c1' : '#0d1830'}>
          {ecrire({ n: k, d: 1 })}
        </text>
      ))}
      <line x1={x - 0.8} x2={x + 1.2} y1={y(niveau)} y2={y(niveau)} stroke={couleur} strokeWidth="0.12" />
      <text x={x + 1.35} y={y(niveau)} dominantBaseline="central" fontSize="0.62" fontWeight="700" fill={couleur} data-niveau={nom}>
        {texte}
      </text>
      <text x={x - 0.3} y={y(MAX) - 0.9} textAnchor="middle" fontSize="0.7" fill="#334">
        {nom}
      </text>
    </g>
  );
}

export default function Vue2D({ store }) {
  const f = useStore(store, (s) => s.montage);
  const marque = (q, x, couleur, nom) => (
    <g>
      <path d={`M${x + 0.25} ${y(valeur(q))} l0.55 -0.25 v0.5 Z`} fill={couleur} />
      <text x={x + 0.95} y={y(valeur(q)) - 0.55} fontSize="0.6" fill={couleur}>
        {nom} {ecrire(q)}
      </text>
    </g>
  );
  return (
    <div className="fg2">
      <svg viewBox="-9 -8 18 16" className="gf-feuille" role="img" aria-label={`Deux échelles de crue, chaque mètre coupé en ${f.grad}`}>
        <rect x="-9" y="-8" width="18" height="16" fill="#f4f8fc" />
        <Echelle x={-3.9} grad={f.grad} niveau={valeur(f.amont)} nom="Amont" texte={f.lecture?.juste ? `${ecrire(f.lecture.q)} m` : '? m'} />
        <Echelle x={4.2} grad={f.grad} niveau={valeur(f.aval)} nom="Aval" texte={f.poste === 'comparer' ? `${ecrire(f.aval)} m` : '? m'} couleur="#c26a00" />
        <rect x="-0.35" y={y(MAX) - 0.4} width="0.5" height="12.6" fill="#a9a69c" />
        {f.prevision && marque(f.prevision, -3.9, '#d23b2e', 'prévu')}
        {f.avant && (f.poste === 'crue' || f.poste === 'duree') && marque(f.avant, -3.9, '#1553c1', 'avant')}
      </svg>
    </div>
  );
}
