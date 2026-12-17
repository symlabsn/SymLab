'use client';
// Collection naturaliste en 2D (vue légère) : dix casiers avec la silhouette de chaque spécimen,
// le spécimen posé agrandi sur le plateau, et son squelette quand la radiographie est allumée.
import { useStore } from 'zustand';
import { NOM_GROUPE, SPECIMENS, bienClasse, groupeTrouve, specimen } from '@/lab-engine/models/classification/modele';

/** Silhouettes simples (repère 100 × 60), dessinées à la main. */
export const SILHOUETTES = {
  'chauve-souris': 'M50 22c-4 0-7 3-7 7l-30-9c6 8 6 16 3 24 8-6 15-6 22-2 3 6 8 8 12 8s9-2 12-8c7-4 14-4 22 2-3-8-3-16 3-24l-30 9c0-4-3-7-7-7zM45 20l2-7 3 6 3-6 2 7',
  tisserin: 'M30 34c0-10 10-16 22-14 6-6 14-6 18 0l10 2-9 4c1 9-6 17-17 19l12 9-17-6c-11 0-19-6-19-14zM56 52v6M62 51v7',
  margouillat: 'M8 36c10-6 20-8 30-6l18-1c6-4 14-5 20-2 4 1 6 4 4 6-6 3-14 3-20 2l-6 6 4 8-6 0-3-8-14 1-3 8h-6l2-8c-10 0-19-2-26-6z',
  grenouille: 'M30 40c0-12 10-20 22-20 10 0 18 6 20 14 8 2 14 8 14 14l-10 2-6-6c-4 4-12 6-20 6l4 8-8 0-3-8c-8-2-13-5-13-10z',
  tilapia: 'M10 32c12-14 34-18 56-12l14-10-2 22 2 22-14-10c-22 6-44 2-56-12zM24 30a2 2 0 1 0 0.1 0',
  criquet: 'M16 36c4-6 12-8 20-8l40-2c6 0 8 4 4 6l-44 6c-8 2-16 2-20-2zM36 34l-6 14M46 33l2 15M56 32l10 16M18 32l-10-12',
  araignee: 'M44 30a8 7 0 1 0 0.1 0M58 30a12 10 0 1 0 0.1 0M44 28l-14-12-10 4M44 32l-16-4-10 8M44 34l-14 6-8 12M46 36l-8 12-2 10M52 24l6-14 8-2M54 26l14-8 10 4M54 34l14 4 10 10M52 38l8 12 0 8',
  cloporte: 'M20 30c0-10 14-16 30-16s30 6 30 16-14 16-30 16-30-6-30-16zM28 22v16M36 18v24M44 16v28M52 16v28M60 18v24M68 22v16M80 28l10-6M80 32l10 6',
  escargot: 'M60 30a16 16 0 1 0 0.1 0M60 30a9 9 0 1 0 0.1 0M8 48c10-2 30-2 50 0 6 0 12-2 16-6M10 48c-2-6 0-12 4-14l-4-12M14 34l2-12',
  ver: 'M8 36c10-10 20-10 30-2s20 8 30 0 20-8 26 0',
};

export default function Vue2D({ store, actions }) {
  const c = useStore(store, (s) => s.montage);
  const s = c.courant ? specimen(c.courant) : null;
  return (
    <svg viewBox="0 0 420 260" className="am-paillasse" role="img" aria-label={`Collection naturaliste : ${s ? `${s.nom} sur le plateau` : 'aucun spécimen sur le plateau'}`}>
      <rect width="420" height="260" fill="#f7faff" />
      <rect x="8" y="8" width="250" height="244" rx="6" fill="#8a5a33" />
      {SPECIMENS.map((x, i) => {
        const col = i % 2;
        const lig = Math.floor(i / 2);
        const X = 16 + col * 120;
        const Y = 14 + lig * 47;
        const g = groupeTrouve(c, x.id);
        return (
          <g key={x.id} transform={`translate(${X} ${Y})`} onClick={() => actions.poser(x.id)} style={{ cursor: 'pointer' }} data-specimen2d={x.id}>
            <rect width="114" height="42" rx="3" fill={c.courant === x.id ? '#fff6d6' : '#f4ecdd'} stroke={c.courant === x.id ? '#f5b000' : '#5c3b20'} strokeWidth={c.courant === x.id ? 2.5 : 1} />
            <g transform="translate(4 3) scale(0.5)">
              <path d={SILHOUETTES[x.id]} fill="#3b3128" stroke="#3b3128" strokeWidth="2" strokeLinejoin="round" />
            </g>
            <text x="58" y="18" className="pv-dim" fontSize="9">
              {x.nom.replace(/ \(.*\)/, '')}
            </text>
            <text x="58" y="32" fontSize="9" fill={g ? (bienClasse(c, x.id) ? '#1f7a3a' : '#b3261e') : '#6b6b6b'}>
              {g ? `${bienClasse(c, x.id) ? '✓' : '✗'} ${NOM_GROUPE[g]}` : '?'}
            </text>
          </g>
        );
      })}
      <rect x="270" y="40" width="142" height="150" rx="70" fill={c.loupe ? '#fffbea' : '#eef2f8'} stroke="#0a2257" strokeWidth="2" />
      {s ? (
        <g transform="translate(291 90)">
          <path d={SILHOUETTES[s.id]} fill={c.radiographie ? '#bcd3f0' : '#3b3128'} fillOpacity={c.radiographie ? 0.5 : 1} stroke="#3b3128" strokeWidth="2" strokeLinejoin="round" />
          {c.radiographie && s.caracteres.colonne && <path d="M14 34 Q50 22 86 30" stroke="#ffffff" strokeWidth="4" strokeDasharray="3 2" fill="none" />}
        </g>
      ) : (
        <text x="341" y="118" textAnchor="middle" className="pv-dim">
          plateau vide
        </text>
      )}
      <text x="341" y="28" textAnchor="middle" className="pv-titre">
        {s ? s.nom.replace(/ \(.*\)/, '') : 'Plateau'}
      </text>
      <text x="341" y="210" textAnchor="middle" className="pv-dim">
        {c.loupe ? 'loupe allumée' : ''} {c.radiographie ? '· radiographie' : ''}
      </text>
    </svg>
  );
}
