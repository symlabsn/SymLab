'use client';
// Tapis de numération en 2D : tableau à quatre colonnes avec les blocs dessinés et leur nombre.
import { useStore } from 'zustand';
import { COLONNES } from '@/lab-engine/models/blocs/modele';

const NOMS = { dizaines: 'Dizaines', unites: 'Unités', dixiemes: 'Dixièmes', centiemes: 'Centièmes' };
const COULEURS = { dizaines: '#c0392b', unites: '#1553c1', dixiemes: '#1a8f4a', centiemes: '#e08a00' };
const W = 100;

function Dessin({ k, q, x }) {
  const c = COULEURS[k];
  return Array.from({ length: Math.min(q, 60) }, (_, i) => {
    if (k === 'centiemes') return <rect key={i} x={x + 8 + (i % 10) * 8.4} y={56 + Math.floor(i / 10) * 9} width="7" height="7" fill={c} />;
    if (k === 'dixiemes') return <rect key={i} x={x + 8 + (i % 12) * 7} y={52 + Math.floor(i / 12) * 34} width="5" height="30" fill={c} />;
    if (k === 'unites') return <rect key={i} x={x + 10 + (i % 3) * 28} y={52 + Math.floor(i / 3) * 6} width="24" height="24" fill={c} stroke="#fff" />;
    return <rect key={i} x={x + 10 + (i % 2) * 42} y={52 + Math.floor(i / 2) * 8} width="38" height="38" fill={c} stroke="#fff" />;
  });
}

export default function Vue2D({ store, actions }) {
  const b = useStore(store, (s) => s.montage);
  const r = useStore(store, (s) => s.resultat);
  const choisie = useStore(store, (s) => s.extra.colonne ?? 'unites');
  return (
    <svg viewBox="0 0 420 240" className="am-paillasse" role="group" aria-label="Tableau de numération : dizaines, unités, dixièmes, centièmes">
      <rect width="420" height="240" fill="#f7faff" />
      {COLONNES.map((k, i) => {
        const x = 10 + i * W;
        return (
          <g key={k} data-colonne={k} role="button" tabIndex={0} aria-label={`Colonne des ${NOMS[k].toLowerCase()}`} onClick={() => actions.colonne(k)} onKeyDown={(e) => e.key === 'Enter' && actions.colonne(k)} className="pv-face">
            <rect x={x} y="10" width={W} height="190" fill={choisie === k ? '#fff3cf' : '#fff'} stroke={choisie === k ? '#f2b51d' : '#9fb2cc'} strokeWidth={choisie === k ? 2 : 1} />
            <text x={x + W / 2} y="26" textAnchor="middle" className="pv-titre">
              {NOMS[k]}
            </text>
            <text x={x + W / 2} y="44" textAnchor="middle" className="bl-compte" fill={b.n[k] > 9 && k !== 'dizaines' ? '#b8420f' : '#0a2257'}>
              {b.n[k]}
            </text>
            <Dessin k={k} q={b.n[k]} x={x} />
            {i === 1 && <circle cx={x + W} cy="190" r="3.5" fill="#0a2257" />}
          </g>
        );
      })}
      <text x="210" y="226" textAnchor="middle" className="pv-titre">
        {r.ecriture !== null ? `Nombre écrit : ${r.ecriture}` : 'Plus de 9 blocs dans une colonne : groupe-les pour écrire le nombre.'}
      </text>
    </svg>
  );
}
