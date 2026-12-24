'use client';
// Vue 2D : vaisseau, frottis dessiné, tubes, tableau d'analyse.
import { useEffect, useState } from 'react';
import { useStore } from 'zustand';
import { fr } from '@/lab-engine/core/atelier';
import { CHAMP, DOSSIERS, NORMES, NOM_MALADIE, avis, chute, partFaucilles, prise, serum } from '@/lab-engine/models/sang/modele';
import { peindreFrottis } from './frottis';

const T = ({ x, y, t = 0.4, a = 'middle', c = '#16203a', g = 600, children }) => <text x={x} y={y} fontSize={t} textAnchor={a} fill={c} fontWeight={g}>{children}</text>;
function Frottis({ m, actions }) {
  const [url, setUrl] = useState('');
  useEffect(() => {
    const c = document.createElement('canvas');
    c.width = c.height = 640;
    peindreFrottis(c.getContext('2d'), 640, m);
    setUrl(c.toDataURL('image/png'));
  }, [m]);
  const d = CHAMP[m.objectif];
  return (
    <>
      {url && <image href={url} x="1.6" y="1.3" width="8" height="8" />}
      <circle cx="5.6" cy="5.3" r="4" fill="transparent" stroke="#16181c" strokeWidth="0.18" style={{ cursor: 'crosshair' }} onClick={(e) => { const b = e.currentTarget.getBoundingClientRect(); actions.toucher(m.cx + ((e.clientX - b.left) / b.width - 0.5) * d, m.cy + ((e.clientY - b.top) / b.height - 0.5) * d); }} />
      <T x={0.4} y={10} a="start" t={0.36} g={800}>{`Patient ${m.patient}, ×${m.objectif * 10}`}</T>
    </>
  );
}
function Vaisseau({ m }) {
  const f = partFaucilles(m.patient, m.o2);
  const n = { A: 30, B: 16, C: 18, D: 17 }[m.patient];
  return (
    <>
      <path d="M0.4 2.2H13M0.4 7.2H13" stroke="#c4574c" strokeWidth="0.4" />
      <rect x="0.4" y="2.4" width="12.6" height="4.6" fill="#fdf0cf" />
      {Array.from({ length: n }, (_, i) => {
        const [u, v] = [(i * 0.618) % 1, (i * 0.382 * 1.7) % 1];
        const x = f > 0.5 ? 4 + u * 5 : 0.9 + u * 11.6;
        const y = 2.85 + v * 3.7;
        return i / n < f ? <path key={i} d={`M${x - 0.5} ${y + 0.12}Q${x} ${y - 0.45} ${x + 0.5} ${y + 0.12}Q${x} ${y - 0.05} ${x - 0.5} ${y + 0.12}Z`} fill="#a81f2a" /> : <g key={i}><ellipse cx={x} cy={y} rx="0.36" ry="0.3" fill={m.patient === 'B' ? '#e6a29b' : '#cf2f27'} /><ellipse cx={x} cy={y} rx="0.15" ry="0.12" fill="#fff" opacity="0.35" /></g>;
      })}
      {Array.from({ length: m.patient === 'D' ? 8 : 2 }, (_, i) => <g key={`b${i}`}><circle cx={1.7 + ((i * 3.7) % 10)} cy={3.5 + ((i * 1.9) % 2.8)} r="0.5" fill="#e6e4ff" stroke="#8a78c0" strokeWidth="0.05" /><circle cx={1.7 + ((i * 3.7) % 10)} cy={3.5 + ((i * 1.9) % 2.8)} r="0.34" fill="#6a37a8" /></g>)}
      <T x={0.5} y={8.2} a="start" t={0.36} g={800}>{f > 0.5 ? 'Des hématies en faucille bouchent le vaisseau.' : `Patient ${m.patient} : le sang circule.`}</T>
    </>
  );
}
function Tubes({ m, r }) {
  const h = 5.6;
  const a = r.analyse;
  const p = chute(m.heures) * (1 - a.hematocrite - a.blancs);
  const b = m.heures > 1 ? a.blancs : 0;
  const s = serum(m.heures);
  return (
    <>
      {[2.6, 6.6].map((x) => <path key={x} d={`M${x} 1.2V${7.2}a0.7 .7 0 0 0 1.4 0V1.2`} fill="#f4f8fb" stroke="#16203a" strokeWidth="0.08" />)}
      <path d={`M2.66 ${1.8 + h * (p + b)}V7.2a.64 .64 0 0 0 1.28 0V${1.8 + h * (p + b)}Z`} fill="#8e1119" />
      <rect x="2.66" y={1.8 + h * p} width="1.28" height={h * b} fill="#efe6d8" />
      <rect x="2.66" y="1.8" width="1.28" height={h * p} fill="#f3d67e" />
      <path d="M6.66 1.8V7.2a.64 .64 0 0 0 1.28 0V1.8Z" fill={prise(m.heures) >= 1 ? '#f3d67e' : '#b3141f'} />
      {prise(m.heures) >= 1 && <rect x={6.7 + s * 0.3} y={1.85 + s * 3.6} width={1.2 - s * 0.6} height={5.85 - s * 3.6} rx="0.4" fill="#7c1016" />}
      <T x={3.3} y={8.6} t={0.34} g={800}>avec anticoagulant</T><T x={7.3} y={9.1} t={0.34} g={800}>sans anticoagulant</T>
      <T x={4.2} y={2.4} a="start" t={0.34}>{p > 0.05 ? 'plasma' : ''}</T><T x={4.2} y={6.6} a="start" t={0.34}>hématies</T>
      <T x={8.2} y={2.4} a="start" t={0.34}>{s > 0.05 ? 'sérum' : ''}</T><T x={8.2} y={6.6} a="start" t={0.34}>{prise(m.heures) >= 1 ? 'caillot' : 'sang'}</T>
      <T x={0.5} y={10} a="start" t={0.36} g={800} c="#1553c1">{`Patient ${m.patient}, ${fr(m.heures, 1)} h`}</T>
    </>
  );
}
function Analyse({ m }) {
  const a = DOSSIERS[m.patient].analyse;
  const s = (k, q) => (k === 'hematies' ? `${fr(q / 1e6, 1)} M` : fr(q, 1));
  return (
    <>
      <T x={0.6} y={1.6} a="start" t={0.5} g={800} c="#1553c1">{`Patient ${m.patient}`}</T>
      {['mesuré', 'normal'].map((t, i) => <T key={t} x={[6.6, 10.4][i]} y={2.5} t={0.36} g={800}>{t}</T>)}
      {Object.entries(NORMES).map(([k, n], i) => (
        <g key={k}>
          <rect x="0.5" y={2.8 + i * 1.05} width="12.2" height="0.92" rx="0.12" fill={avis(k, a[k]) === 'normal' ? '#e6f6ec' : '#fde6df'} />
          <T x={0.8} y={3.4 + i * 1.05} a="start" g={800}>{n.nom}</T>
          <T x={6.6} y={3.4 + i * 1.05} g={800} c={avis(k, a[k]) === 'normal' ? '#1c7a43' : '#c2431d'}>{s(k, a[k])}</T>
          <T x={10.4} y={3.4 + i * 1.05} t={0.36}>{`${s(k, n.min)} à ${s(k, n.max)}`}</T>
        </g>
      ))}
      <T x={0.6} y={8} a="start" t={0.38} g={800}>{m.conclusions[m.patient] ? `Ta conclusion : ${NOM_MALADIE[m.conclusions[m.patient]]}` : 'Quelle est ta conclusion ?'}</T>
    </>
  );
}
export default function Vue2D({ store, actions }) {
  const m = useStore(store, (s) => s.montage);
  const r = useStore(store, (s) => s.resultat);
  const V = { vaisseau: Vaisseau, frottis: Frottis, tubes: Tubes, analyse: Analyse }[m.poste];
  return (
    <div className="fg2">
      <svg className="gf-feuille" viewBox="0 0 16 12" role="img" aria-label={{ vaisseau: 'Vaisseau sanguin', frottis: 'Frottis sanguin', tubes: 'Tubes de sang', analyse: 'Résultats d’analyse' }[m.poste]}><V m={m} r={r} actions={actions} /></svg>
    </div>
  );
}
