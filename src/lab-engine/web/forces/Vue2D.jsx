'use client';
// Vue 2D : schéma des forces de chaque poste, à l'échelle.
import { useStore } from 'zustand';
import { ARMOIRE, COUPLES, DEMI, OBJETS, TROUS, place, pose, poulie, trou } from '@/lab-engine/models/forces/modele';
import { SURFACES } from '@/lab-engine/models/forces/moteur';
import { fr } from '@/lab-engine/core/atelier';
import { T } from '../lentilles/Vue2D';
import { TEINTES } from './Vecteurs';

/** Vecteur : point d'application `a`, extrémité `b`. */
export function V({ a, b, c, nom, n = [0.35, 0], w = 0.11 }) {
  const L = Math.hypot(b[0] - a[0], b[1] - a[1]);
  if (L < 0.06) return null;
  const r = (Math.atan2(b[1] - a[1], b[0] - a[0]) * 180) / Math.PI;
  const t = Math.min(0.42, L * 0.6);
  return (
    <g>
      <circle cx={a[0]} cy={a[1]} r={w} fill={c} />
      <path d={`M${a.join(' ')}L${b.join(' ')}`} stroke={c} strokeWidth={w} />
      <path d={`M0.05 0L${-t} ${-t * 0.42}V${t * 0.42}Z`} transform={`translate(${b[0]} ${b[1]}) rotate(${r})`} fill={c} />
      {nom && <T x={b[0] + n[0]} y={b[1] + n[1]} a={n[0] < 0 ? 'end' : n[0] === 0 ? 'middle' : 'start'} c={c} t={0.42}>{nom}</T>}
    </g>
  );
}
const Echelle = ({ x, y, l, t }) => (
  <g>
    <path d={`M${x} ${y}h${l}M${x} ${y - 0.12}v0.24M${x + l} ${y - 0.12}v0.24`} stroke="#16203a" strokeWidth="0.05" />
    <T x={x + l / 2} y={y - 0.25} t={0.36}>{t}</T>
  </g>
);
function Suspendre({ m, r }) {
  const a = r.appui;
  const k = 1 / 13;
  const leve = a.leve * 0.03;
  const y0 = 7.6 - leve;
  const rond = m.objet === 'pasteque' || m.objet === 'pierre';
  return (
    <>
      <rect x="0.8" y="9" width="13" height="0.25" fill="#9a6b3a" />
      <rect x="4.6" y="8" width="4.8" height="1" rx="0.15" fill="#e6e8ec" stroke="#5b6b86" strokeWidth="0.05" />
      <rect x="4.2" y="7.75" width="5.6" height="0.25" rx="0.1" fill="#8d99ab" />
      <rect x="7.3" y="8.2" width="1.9" height="0.62" fill="#c6d8b0" />
      <T x={8.25} y={8.67} t={0.46}>{`${fr(a.R)} N`}</T>
      <path d={`M2.2 9V0.6H7V1`} stroke="#5b6b86" strokeWidth="0.14" fill="none" />
      <rect x="6.7" y="1" width="0.6" height="2.9" rx="0.12" fill="#eaf2fb" stroke="#1f6fe0" strokeWidth="0.06" />
      {Array.from({ length: 11 }, (_, i) => <path key={i} d={`M6.7 ${1.3 + i * 0.23}h${i % 2 ? 0.16 : 0.28}`} stroke="#16203a" strokeWidth="0.03" />)}
      <rect x="6.55" y={1.27 + (a.T / 50) * 2.3} width="0.9" height="0.08" fill="#e0261a" />
      <T x={8} y={2.6} a="start" c={TEINTES.T} t={0.46}>{`${fr(a.T)} N`}</T>
      <path d={`M7 3.9V${y0 - 2.3}`} stroke="#5b6b86" strokeWidth="0.06" />
      {rond ? <circle cx="7" cy={y0 - 1.05} r="1.05" fill={m.objet === 'pasteque' ? '#5f9a45' : '#a39e94'} stroke="#33402c" strokeWidth="0.06" /> : <rect x="5.9" y={y0 - 1.9} width="2.2" height="1.9" rx="0.4" fill={m.objet === 'riz' ? '#d9bd8b' : '#bcc4cf'} stroke="#5d4a2a" strokeWidth="0.06" />}
      <path d={`M7 ${y0 - 2.3}V${y0 - 1.9}`} stroke="#5b6b86" strokeWidth="0.06" />
      <V a={[7, y0 - 1.05]} b={[7, y0 - 1.05 + a.P * k]} c={TEINTES.P} nom={m.objet === 'pierre' && a.R > 0 ? 'P' : `P = ${fr(a.P)} N`} n={[-0.4, -0.3]} />
      <V a={[7, y0 - 2.3]} b={[7, y0 - 2.3 - a.T * k]} c={TEINTES.T} nom={`T = ${fr(a.T)} N`} n={[-0.4, 0.3]} />
      <V a={[7.55, y0]} b={[7.55, y0 - a.R * k]} c={TEINTES.R} nom={`R = ${fr(a.R)} N`} n={[0.7, 0.3]} />
      <Echelle x={11.5} y={1.2} l={10 * k} t="10 N" />
      <T x={13.6} y={9.8} a="end" t={0.36} g={500}>{OBJETS[m.objet].nom}</T>
    </>
  );
}
function Plaque({ m, r, actions }) {
  const p = pose(m);
  const k = 0.105;
  const S = ([x, y]) => [7.6 + x * k, 4.6 - y * k];
  const coins = [[-22, 15], [22, 15], [22, -15], [-22, -15]].map((q) => S(place(p, q)).join(' '));
  return (
    <>
      <rect x="0.7" y="0.6" width="13.8" height="8" rx="0.15" fill="#f0dfbe" stroke="#a87a45" strokeWidth="0.1" />
      <path d={`M${coins.join('L')}Z`} fill="#ffffff" stroke="#8ea2b5" strokeWidth="0.07" />
      {['gauche', 'droite'].map((c) => {
        const A = S(place(p, trou(m, c)));
        const G = S(poulie(m, c));
        const F = c === 'gauche' ? r.F1 : r.F2;
        const L = Math.hypot(G[0] - A[0], G[1] - A[1]);
        const b = [A[0] + ((G[0] - A[0]) / L) * F * 1, A[1] + ((G[1] - A[1]) / L) * F * 1];
        const s = c === 'gauche' ? -1 : 1;
        return (
          <g key={c}>
            <path d={`M${A.join(' ')}L${G.join(' ')}M${G[0] + s * 0.25} ${G[1]}V${G[1] + 1.3}`} stroke="#c9253a" strokeWidth="0.05" fill="none" />
            <circle cx={G[0]} cy={G[1]} r="0.28" fill="#e6ebf2" stroke="#2f5fa8" strokeWidth="0.09" />
            <rect x={G[0] + s * 0.25 - 0.35} y={G[1] + 1.3} width="0.7" height={0.35 + m.masses[c] / 300} fill="#d6a13f" stroke="#7a5a1c" strokeWidth="0.04" />
            <T x={G[0] + s * 0.25} y={G[1] + 2.15 + m.masses[c] / 300} t={0.36}>{`${m.masses[c]} g`}</T>
            {Object.entries(TROUS).map(([t, y]) => {
              const q = S(place(p, [s * DEMI, y]));
              return <circle key={t} cx={q[0]} cy={q[1]} r="0.17" fill={m.trous[c] === t ? '#c9253a' : '#cbd6e1'} stroke="#5b6b86" strokeWidth="0.03" role="button" aria-label={`Attacher le fil ${c === 'gauche' ? 'gauche' : 'droit'} au trou du ${t}`} tabIndex={0} style={{ cursor: 'pointer' }} onClick={() => actions.trou(c, t)} onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && actions.trou(c, t)} />;
            })}
            <V a={A} b={b} c={c === 'gauche' ? TEINTES.T : TEINTES.F} />
          </g>
        );
      })}
      <T x={1} y={1.2} a="start" c={TEINTES.T} t={0.42}>{`F₁ = ${fr(r.F1, 1)} N`}</T>
      <T x={14.2} y={1.2} a="end" c={TEINTES.F} t={0.42}>{`F₂ = ${fr(r.F2, 1)} N`}</T>
      <T x={7.6} y={8.3} t={0.42} c={m.lachee ? (r.equilibre ? '#15803d' : '#c2410c') : '#475569'}>{m.lachee ? (r.equilibre ? 'équilibre' : 'pas d’équilibre') : 'plaque tenue à la main'}</T>
      <Echelle x={6.6} y={1.35} l={2} t="2 N" />
    </>
  );
}
function Pousser({ m, r }) {
  const a = r.armoire;
  const k = 3.1;
  const [L, H] = [(ARMOIRE.l / 100) * k, (ARMOIRE.h / 100) * k];
  const dx = a.etat === 'glisse' ? 2.4 : 0;
  const [x0, y0] = [5 + dx, 8.6];
  const n = 1 / 110;
  const h = (m.hauteur / 100) * k;
  const g = (a.angle * Math.PI) / 180;
  const F = m.force * n;
  return (
    <>
      <rect x="0.5" y={y0} width="15" height="0.5" fill={{ carrelage: '#c98a6c', ciment: '#a9a9a4', sable: '#dcc08a' }[m.surface]} />
      <T x={15.3} y={9.6} a="end" t={0.38}>{`${SURFACES[m.surface]}, frottement f`}</T>
      <g transform={a.etat === 'bascule' ? `rotate(9 ${x0 + L} ${y0})` : undefined}>
        <rect x={x0} y={y0 - H} width={L} height={H} fill="#a8713c" stroke="#5d3512" strokeWidth="0.08" />
        {[0.27, 0.5, 0.74].map((t) => <path key={t} d={`M${x0 + 0.1} ${y0 - H * t}h${L - 0.2}`} stroke="#5d3512" strokeWidth="0.06" />)}
        {Array.from({ length: Math.round(m.charge / 4) }, (_, i) => <rect key={i} x={x0 + 0.2 + (i % 5) * 0.45} y={y0 - H * [0.27, 0.5][Math.floor(i / 5)] - 0.85} width="0.3" height="0.85" fill={['#c9253a', '#1f6fe0', '#159447', '#e8a21c', '#7b3fb0'][i % 5]} />)}
      </g>
      <V a={[x0 + L / 2, y0 - H / 2]} b={[x0 + L / 2, y0 - H / 2 + a.P * n]} c={TEINTES.P} />
      <T x={0.6} y={1.4} a="start" c={TEINTES.P} t={0.42}>{`P = ${fr(a.P)} N`}</T>
      <V a={[a.etat === 'bascule' ? x0 + L - 0.1 : x0 + Math.min(L * 0.94, L / 2 + ((m.force * m.hauteur) / 100 / a.P) * k), y0]} b={[a.etat === 'bascule' ? x0 + L - 0.1 : x0 + Math.min(L * 0.94, L / 2 + ((m.force * m.hauteur) / 100 / a.P) * k), y0 - a.R * n]} c={TEINTES.R} />
      <T x={0.6} y={2.1} a="start" c={TEINTES.R} t={0.42}>{`R = ${fr(a.R)} N`}</T>
      {m.force > 0 && <V a={[x0 - F * Math.cos(g), y0 - h + F * Math.sin(g)]} b={[x0, y0 - h]} c={TEINTES.F} />}
      {m.force > 0 && <T x={0.6} y={y0 - h - 0.35} a="start" c={TEINTES.F} t={0.42}>{`F = ${fr(m.force)} N à ${m.hauteur} cm`}</T>}
      {m.force > 0 && <V a={[x0 + L, y0 + 0.2]} b={[x0 + L - a.f * n, y0 + 0.2]} c={TEINTES.f} nom={`f = ${fr(a.f)} N`} n={[-0.3, 0.7]} />}
      <Echelle x={12.6} y={1.2} l={200 * n} t="200 N" />
    </>
  );
}
function Aimants({ m, r }) {
  const s = COUPLES[m.couple].sens;
  const e = m.distance * 0.27;
  const F = r.F * 1.1;
  const y = 5;
  const bloc = (x, c) => (
    <g>
      {m.couple === 'ressort' ? (
        <rect x={c > 0 ? x - 2.2 : x} y={y - 0.55} width="2.2" height="1.1" fill={c > 0 ? '#2f7d74' : '#b9773f'} />
      ) : m.couple === 'bille' && c < 0 ? (
        <circle cx={x + 0.75} cy={y} r="0.75" fill="#c9d1db" stroke="#5b6b86" strokeWidth="0.05" />
      ) : (
        [0, 1].map((i) => {
          const nord = c > 0 ? i === 1 : m.couple === 'identiques' ? i === 0 : i === 1;
          const xx = (c > 0 ? x - 2.2 : x) + i * 1.1;
          return (
            <g key={i}>
              <rect x={xx} y={y - 0.55} width="1.1" height="1.1" fill={nord ? '#d2281e' : '#2f5fd0'} />
              <T x={xx + 0.55} y={y + 0.18} c="#ffffff" t={0.5}>{nord ? 'N' : 'S'}</T>
            </g>
          );
        })
      )}
    </g>
  );
  const [g, d] = [8 - e, 8 + e];
  return (
    <>
      <rect x="0.6" y="6.2" width="14.8" height="0.25" fill="#8d99ab" />
      {bloc(g, 1)}
      {bloc(d, -1)}
      {m.couple === 'ressort' && <path d={`M${g} ${y}${Array.from({ length: 12 }, (_, i) => `L${g + ((i + 0.5) * Math.min(m.distance, 8) * 0.54) / 12} ${y + (i % 2 ? 0.4 : -0.4)}`).join('')}L${g + Math.min(m.distance, 8) * 0.54} ${y}`} stroke="#5b6b86" strokeWidth="0.08" fill="none" />}
      <path d={`M${g} 7.1H${d}M${g} 6.9v0.4M${d} 6.9v0.4`} stroke="#16203a" strokeWidth="0.05" />
      <T x={8} y={7.8} t={0.44}>{`${fr(m.distance, 1)} cm`}</T>
      {r.F > 0 && (
        <>
          <V a={[g - 0.5, y - 1.1]} b={[g - 0.5 + s * Math.max(F, 0.3), y - 1.1]} c={TEINTES.T} />
          <V a={[d + 0.5, y - 1.1]} b={[d + 0.5 - s * Math.max(F, 0.3), y - 1.1]} c={TEINTES.F} />
        </>
      )}
      <T x={3.6} y={2.2} c={TEINTES.T} t={0.5}>{`F₁ = ${fr(r.F, 2)} N`}</T>
      <T x={12.4} y={2.2} c={TEINTES.F} t={0.5}>{`F₂ = ${fr(r.F, 2)} N`}</T>
      <T x={8} y={9} t={0.4} g={500}>{COUPLES[m.couple].nom}</T>
    </>
  );
}
const LABEL = { suspendre: 'Objet, dynamomètre et balance avec les vecteurs forces', plaque: 'Plaque et deux fils avec les vecteurs forces', pousser: 'Armoire poussée avec les vecteurs forces', aimants: 'Deux objets en interaction et leurs forces' };
export default function Vue2D({ store, actions }) {
  const m = useStore(store, (s) => s.montage);
  const r = useStore(store, (s) => s.resultat);
  const Dessin = { suspendre: Suspendre, plaque: Plaque, pousser: Pousser, aimants: Aimants }[m.poste];
  return (
    <div className="fg2">
      <svg viewBox="0 0 16 10" className="gf-feuille" role="img" aria-label={LABEL[m.poste]}>
        <rect width="16" height="10" fill="#fdfcf6" />
        <Dessin m={m} r={r} actions={actions} />
      </svg>
    </div>
  );
}
