'use client';
// Partage en 2D : tableau du tas (quatre colonnes) et tableau d'une part ; la division posée se lit
// colonne par colonne.
import { useStore } from 'zustand';
import { COLONNES } from '@/lab-engine/models/blocs/modele';

const NOMS = { dizaines: 'Diz.', unites: 'Unités', dixiemes: 'Dixièmes', centiemes: 'Centièmes' };
const COULEURS = { dizaines: '#c0392b', unites: '#1553c1', dixiemes: '#1a8f4a', centiemes: '#e08a00' };

export default function Vue2D({ store, actions }) {
  const p = useStore(store, (s) => s.montage);
  const choisie = useStore(store, (s) => s.extra.colonne ?? 'unites');
  const ligne = (titre, c, y, cliquable) => (
    <g>
      <text x="14" y={y + 26} className="pv-titre">
        {titre}
      </text>
      {COLONNES.map((k, i) => {
        const x = 110 + i * 76;
        return (
          <g key={k} data-colonne={cliquable ? k : undefined} onClick={cliquable ? () => actions.colonne(k) : undefined} className={cliquable ? 'pv-face' : undefined}>
            <rect x={x} y={y} width="72" height="44" rx="6" fill={cliquable && choisie === k ? '#fff3cf' : '#fff'} stroke={cliquable && choisie === k ? '#f2b51d' : '#9fb2cc'} strokeWidth={cliquable && choisie === k ? 2 : 1} />
            <text x={x + 36} y={y + 15} textAnchor="middle" className="pv-dim">
              {NOMS[k]}
            </text>
            <text x={x + 36} y={y + 36} textAnchor="middle" className="bl-compte" fill={COULEURS[k]}>
              {c[k]}
            </text>
          </g>
        );
      })}
    </g>
  );
  return (
    <svg viewBox="0 0 420 240" className="am-paillasse" role="group" aria-label={`Partage en ${p.parts} parts : tas et contenu d’une part`}>
      <rect width="420" height="240" fill="#f7faff" />
      {ligne('Tas', p.tas, 28, true)}
      {ligne(`Chaque part (× ${p.parts})`, p.parPart, 120, false)}
      <text x="210" y="212" textAnchor="middle" className="pv-dim">
        Distribue colonne par colonne en commençant par la gauche ; casse un bloc quand il n’y en a pas assez.
      </text>
    </svg>
  );
}
