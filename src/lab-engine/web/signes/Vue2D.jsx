'use client';
// Droite des solutions en 2D : position x à faire glisser, drapeaux, intervalles essayés, signes.
import { useRef } from 'react';
import { useStore } from 'zustand';
import { fr } from '@/lab-engine/core/atelier';
import { XMAX, enonceDe, racines } from '@/lab-engine/models/signes/modele';
import { ecrireCalcul, ecrireEnonce } from '@/lab-engine/models/signes/moteur';
import { lignesSignes } from './tableau';

const X = (x) => x * 0.86;
export default function Vue2D({ store, actions }) {
  const m = useStore(store, (s) => s.montage);
  const r = useStore(store, (s) => s.resultat);
  const svg = useRef(null);
  const e = enonceDe(m.enonce);
  const bords = [-XMAX - 0.4, ...racines(e), XMAX + 0.4];
  const t = lignesSignes(m);
  const lire = (ev) => {
    const b = svg.current.getBoundingClientRect();
    actions.placer((((ev.clientX - b.left) / b.width) * 18 - 9) / 0.86);
  };
  const cx = (i, n) => -4 + ((i + 0.5) / n) * 12.4;
  return (
    <div className="fg2">
      <svg ref={svg} viewBox="-9 0 18 13.4" className="gf-feuille" role="img" aria-label={`Droite graduée pour ${ecrireEnonce(e)}`} style={{ touchAction: 'none' }} onPointerMove={(ev) => ev.buttons && lire(ev)}>
        <rect x="-9" y="0" width="18" height="13.4" fill="#fbf7ee" />
        <text x="0" y="1.05" textAnchor="middle" fontSize="0.9" fontWeight="800" fill="#1553c1">{ecrireEnonce(e)}</text>
        <text x="0" y="2.1" textAnchor="middle" fontSize="0.66" fontWeight="700" fill={r.vrai ? '#17823b' : '#b23a1d'}>{`x = ${fr(m.x)} : ${ecrireCalcul(e, m.x)}, ${r.vrai ? 'vrai' : 'faux'}`}</text>
        {m.essais.map((k) => (
          <line key={k.rang} x1={X(bords[k.rang]) + 0.08} x2={X(bords[k.rang + 1]) - 0.08} y1="4.6" y2="4.6" stroke={k.vrai ? '#1f9d4d' : '#d2422f'} strokeWidth="0.55" strokeOpacity={k.vrai ? 0.75 : 0.35} />
        ))}
        <line x1="-8.6" x2="8.6" y1="4.6" y2="4.6" stroke="#1b2740" strokeWidth="0.1" />
        {Array.from({ length: 2 * XMAX + 1 }, (_, i) => i - XMAX).map((x) => (
          <g key={x}>
            <line x1={X(x)} x2={X(x)} y1="4.25" y2="4.95" stroke="#1b2740" strokeWidth="0.07" />
            <text x={X(x)} y="5.75" textAnchor="middle" fontSize="0.55" fontWeight="700" fill={x ? '#1b2740' : '#17823b'}>{fr(x)}</text>
          </g>
        ))}
        {r.antenne && (
          <g>
            <path d={`M${X(r.antenne.x) - 0.25} 4.25L${X(r.antenne.x)} 2.7L${X(r.antenne.x) + 0.25} 4.25`} fill="none" stroke="#c8261e" strokeWidth="0.12" />
            <line x1={X(r.antenne.x)} x2={X(m.x)} y1="3.85" y2="3.85" stroke="#1553c1" strokeWidth="0.12" />
          </g>
        )}
        {m.drapeaux.map((x) => (
          <path key={x} d={`M${X(x)} 4.6V2.75L${X(x) + 0.8} 3.05L${X(x)} 3.35`} fill="#f0a51e" stroke="#7a4a21" strokeWidth="0.09" />
        ))}
        <g
          role="button"
          tabIndex={0}
          aria-label={`Position x égale ${fr(m.x)}, à déplacer`}
          style={{ cursor: 'grab' }}
          onPointerDown={(ev) => svg.current.setPointerCapture(ev.pointerId)}
          onKeyDown={(ev) => {
            const d = { ArrowLeft: -0.5, ArrowRight: 0.5 }[ev.key];
            if (d) ev.preventDefault(), actions.placer(m.x + d);
          }}
        >
          <circle cx={X(m.x)} cy="4.6" r="0.9" fill="transparent" />
          <circle cx={X(m.x)} cy="4.6" r="0.34" fill="#1553c1" stroke="#fff" strokeWidth="0.1" />
        </g>
        {t && (
          <g fontSize="0.6" fontWeight="700" textAnchor="middle">
            <rect x="-8.4" y="6.5" width="16.8" height={(t.lignes.length + 1) * 1.05} fill="#fff" stroke="#94a3b8" strokeWidth="0.06" />
            <text x="-6.2" y="7.2">x</text>
            {t.bornes.map((b, i) => (
              <text key={b} x={-4 + ((i + 1) / (t.bornes.length + 1)) * 12.4} y="7.2" fill="#b9650b">{b}</text>
            ))}
            {t.lignes.map((g, k) => (
              <g key={g.nom}>
                <line x1="-8.4" x2="8.4" y1={7.55 + k * 1.05} y2={7.55 + k * 1.05} stroke="#cbd5e1" strokeWidth="0.05" />
                <text x="-6.2" y={8.27 + k * 1.05}>{g.nom}</text>
                {g.cases.map((v, i) => (
                  <text key={i} x={cx(i, g.cases.length)} y={8.27 + k * 1.05} fill={g.teintes?.[i] === 'ok' ? '#17823b' : g.teintes?.[i] === 'non' ? '#b23a1d' : '#1b2740'}>{v}</text>
                ))}
                {g.zeros.map((v, i) => (
                  <text key={`z${i}`} x={-4 + ((i + 1) / (t.bornes.length + 1)) * 12.4} y={8.27 + k * 1.05} fill="#b9650b">{g.teintes && m.bornes === null ? '?' : v}</text>
                ))}
              </g>
            ))}
          </g>
        )}
        <text x="0" y="12.9" textAnchor="middle" fontSize="0.78" fontWeight="800" fill={r.solution ? '#17823b' : '#64748b'}>{r.solution ? `S = ${r.solution}` : 'S = …'}</text>
      </svg>
    </div>
  );
}
