'use client';
// Profil schématique de l'animal choisi : membres en trois segments, articulations, partie au
// contact du sol ; longueurs affichées seulement après la mesure.
import { useStore } from 'zustand';
import { SEGMENTS, texteCm } from '@/lab-engine/models/membres/modele';
import { profil } from './geometrie';

const W = 420;
const H = 240;
const SOL = 205;
export default function Vue2D({ store }) {
  const s = useStore(store, (x) => x.montage);
  const g = profil(s.animal, s.patteLevee);
  const rel = s.releves[s.animal];
  const k = Math.min(300 / (g.xmax - g.xmin), 170 / g.ymax);
  const X = (x) => W / 2 + (x - (g.xmin + g.xmax) / 2) * k;
  const Y = (y) => SOL - y * k;
  const ligne = (pts, couleur, membre, contact = true) =>
    pts.slice(1).map((p, i) => (
      <g key={i}>
        <line x1={X(pts[i][0])} y1={Y(pts[i][1])} x2={X(p[0])} y2={Y(p[1])} stroke={contact && i === 2 && g.a.appui === 'plantigrade' ? '#e8892b' : couleur} strokeWidth="7" strokeLinecap="round" />
        {rel[membre] && (
          <text x={(X(pts[i][0]) + X(p[0])) / 2 + 10} y={(Y(pts[i][1]) + Y(p[1])) / 2} className="pv-dim">
            {SEGMENTS[membre][i]} {texteCm(g.a[membre][i])}
          </text>
        )}
      </g>
    ));
  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="am-paillasse" role="img" aria-label={`Profil du modèle articulé : ${g.a.nom}`}>
      <rect width={W} height={H} fill="#f7faff" />
      <line x1="10" x2={W - 10} y1={SOL} y2={SOL} stroke="#8f6b48" strokeWidth="3" />
      <line x1={X(g.hanche[0])} y1={Y(g.hanche[1])} x2={X(g.epaule[0])} y2={Y(g.epaule[1])} stroke="#6b7fa8" strokeWidth={Math.max(8, g.r * 2 * k)} strokeLinecap="round" opacity="0.55" />
      <circle cx={X(g.tete[0])} cy={Y(g.tete[1])} r={Math.max(6, g.r * 0.6 * k)} fill="#6b7fa8" opacity="0.55" />
      {ligne(g.ant, '#1d4fa8', 'anterieur', !g.a.bipede)}
      {ligne(g.postLevee, '#0a2257', 'posterieur')}
      {[...g.ant.slice(1, 3), ...g.postLevee.slice(1, 3)].map((p, i) => (
        <circle key={i} cx={X(p[0])} cy={Y(p[1])} r="4.5" fill="#fff" stroke="#0a2257" strokeWidth="2" />
      ))}
      {g.a.appui && g.a.appui !== 'plantigrade' &&
        [...(g.a.bipede ? [] : [g.ant[3]]), g.postLevee[3]].map((p, i) => <rect key={i} x={X(p[0]) - (g.a.appui === 'onguligrade' ? 7 : 9)} y={Y(p[1]) - 6} width={g.a.appui === 'onguligrade' ? 14 : 18} height="6" rx="2" fill="#e8892b" />)}
      <text x="14" y="22" className="pv-titre">
        {g.a.nom}
        {g.a.id === 'grenouille' ? ' (agrandie)' : ''}
      </text>
      {g.a.appui && (
        <text x={W - 14} y="22" textAnchor="end" className="pv-dim">
          en orange : partie au contact du sol
        </text>
      )}
    </svg>
  );
}
