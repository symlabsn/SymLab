'use client';
// Vue 2D de l'atelier « genèse d'un sol » : schémas annotés, mêmes gestes et mêmes valeurs qu'en 3D.
import { useStore } from 'zustand';
import * as S from '@/lab-engine/models/genese/modele';
import { NOM_POSTE, annees, fr } from './affichage';

const appui = (nom, f) => (f ? { role: 'button', tabIndex: 0, 'aria-label': nom, onClick: f, onKeyDown: (e) => (e.key === 'Enter' || e.key === ' ') && f(), style: { cursor: 'pointer' } } : {});
const T = (p) => <text fontSize="12" fontWeight="700" fill="#0a2257" textAnchor="middle" {...p} />;
const hasard = (g) => () => ((g = (g * 16807) % 2147483647) - 1) / 2147483646;
const melange = (a, b, t) => `#${[1, 3, 5].map((i) => Math.round(parseInt(a.slice(i, i + 2), 16) * (1 - t) + parseInt(b.slice(i, i + 2), 16) * t).toString(16).padStart(2, '0')).join('')}`;
const couleur = (id, sol) => ({ litiere: '#5e4122', humifere: melange('#94754e', '#2c1e12', Math.min(1, sol.humus / 5.2)), mineral: '#b08d60', accumulation: melange('#b98a54', '#a5512c', sol.accumulation), alteree: '#b39a78', mere: '#9a938b' })[id];

export function SchemaRoche({ g, res }) {
  const r = hasard(11);
  const { blocs, sable, argile, fissures } = res.roche;
  const cases = Array.from({ length: 30 }, (_, i) => ({ x: i % 6, y: Math.floor(i / 6), k: (i / 30) * 0.7 + r() * 0.3 }));
  const reste = [...cases].sort((a, b) => a.k - b.k).slice(Math.round((30 * (100 - blocs)) / 100));
  const jeu = fissures * 5;
  return (
    <svg className="rs-schema" viewBox="0 0 320 214" role="img" aria-label={`Roche après ${annees(g.ansRoche)}`} data-blocs={Math.round(blocs)}>
      <rect width="320" height="214" rx="14" fill="#e6f1fb" />
      {g.agents.includes('chaleur') && <circle cx="34" cy="28" r="13" fill="#ffc93c" stroke="#e09a12" strokeWidth="2" />}
      {g.agents.includes('eau') && [70, 94, 118, 142, 166].map((x) => <path key={x} d={`M${x} 10 l-5 16 M${x + 10} 20 l-5 14`} stroke="#3f8fd0" strokeWidth="2.2" strokeLinecap="round" />)}
      <path d="M8 180 H200" stroke="#a88457" strokeWidth="4" />
      {reste.map(({ x, y }) => (
        <rect key={`${x}-${y}`} x={28 + x * 25 + jeu / 2} y={54 + y * 25 + jeu / 2} width={25 - jeu} height={25 - jeu} rx={2 + jeu} fill={['#c9b8ac', '#bda59a', '#d3c8bd'][(x + y) % 3]} stroke="#7d6e66" strokeWidth="1" />
      ))}
      {g.agents.includes('racines') && <path d="M100 54 V30 M100 40 q-14 -10 -20 -4 M100 34 q12 -12 20 -5 M100 54 q-22 16 -24 60 M100 54 q4 34 1 74 M100 54 q24 14 26 52" stroke="#8a6a3c" strokeWidth="3" fill="none" strokeLinecap="round" />}
      {[['Blocs', blocs, '#bda59a'], ['Sable', sable, '#e2c890'], ['Argile', argile, '#a5663f']].map(([n, v, c], i) => (
        <g key={n}>
          <rect x={222 + i * 32} y={176 - v * 1.3} width="22" height={v * 1.3} fill={c} stroke="#7d6e66" strokeWidth="0.8" />
          <T x={233 + i * 32} y={170 - v * 1.3} fontSize="10">{`${Math.round(v)} %`}</T>
          <T x={233 + i * 32} y="190" fontSize="9.6">
            {n}
          </T>
        </g>
      ))}
      <path d="M216 176 H314" stroke="#0a2257" />
      <T x="104" y="202">{annees(g.ansRoche)}</T>
    </svg>
  );
}
export function SchemaLitiere({ g, res, actions = null }) {
  return (
    <svg className="rs-schema" viewBox="0 0 320 200" role="img" aria-label={`Sacs de feuilles, semaine ${g.semaines}`} data-semaine={g.semaines}>
      <rect width="320" height="200" rx="14" fill="#eef4fb" />
      {S.SACS.map((s, i) => {
        const r = hasard(5 + i * 9);
        const x = 58 + i * 102;
        const p = res.sacs[s.id] / S.MASSE_FEUILLES;
        const n = Math.round(16 * p);
        return (
          <g key={s.id} {...appui(s.nom, actions && (() => actions.sac(s.id)))} data-sac={s.id}>
            <rect x={x - 46} y="26" width="92" height="104" rx="8" fill={melange('#c9a676', '#4a3320', Math.min(1, g.humidite / 80))} stroke={g.sac === s.id ? '#e09a12' : '#7a5a34'} strokeWidth={g.sac === s.id ? 4 : 2} />
            {Array.from({ length: Math.round(60 * (1 - p)) }, (_, k) => (
              <circle key={`h${k}`} cx={x - 34 + r() * 68} cy={42 + r() * 74} r="2.2" fill="#1f130a" />
            ))}
            {Array.from({ length: n }, (_, k) => (
              <ellipse key={k} cx={x - 26 + r() * 52} cy={48 + r() * 60} rx="14" ry="6.4" fill={['#c98f3c', '#a86a2c', '#d6ac58'][k % 3]} stroke="#6b431b" strokeWidth="0.8" transform={`rotate(${r() * 180} ${x} 78)`} />
            ))}
            {s.id !== 'sterile' && Array.from({ length: s.id === 'large' ? 6 : 16 }, (_, k) => {
              const d = (k + 0.5) * (84 / (s.id === 'large' ? 6 : 16));
              return <path key={`m${k}`} d={`M${x - 42 + d} 34 V122 M${x - 42} ${34 + d * 1.04} H${x + 42}`} stroke={s.id === 'large' ? '#2f7d5a' : '#ffffffaa'} strokeWidth={s.id === 'large' ? 1.6 : 0.7} />;
            })}
            {s.id === 'large' && p > 0.05 && <path d={`M${x - 34} 116 q8 -8 16 0 t16 0`} stroke="#d98c7e" strokeWidth="4" fill="none" strokeLinecap="round" />}
            {s.id === 'sterile' && <rect x={x - 42} y="31" width="84" height="94" rx="6" fill="#dff0fb66" stroke="#7fb4d6" />}
            <T x={x} y="148" fontSize="10.4">
              {s.nom}
            </T>
            <T x={x} y="168" fontSize="13" fill="#7a3f0c">{`${fr(res.sacs[s.id])} g`}</T>
          </g>
        );
      })}
      <T x="160" y="190" fontSize="11">{`Semaine ${g.semaines} · terre à ${g.humidite} % d’eau`}</T>
    </svg>
  );
}
const PX = 1.12;
function Colonne({ x, l, sol, pente, vie, choisi, actions }) {
  const d = (pente * l) / 100 / 1.6;
  const y = (cm) => 44 + cm * PX;
  const bande = (c) => `M${x} ${y(c.de)} L${x + l} ${y(c.de) + d} V${c.id === 'mere' ? y(150) + 6 : y(c.a) + d} ${c.id === 'mere' ? `H${x}` : `L${x} ${y(c.a)}`} Z`;
  const n = Math.round(9 * vie * Math.min(1, sol.epaisseur / 25));
  return (
    <g>
      {sol.couches.map((c) => (
        <path key={c.id} d={bande(c)} fill={couleur(c.id, sol)} stroke={choisi === c.id ? '#f2b705' : '#fff'} strokeWidth={choisi === c.id ? 4 : 0.8} data-couche={c.id} {...appui(S.HORIZONS[c.id].nom, actions && (() => actions.legende(c.id)))} />
      ))}
      <g pointerEvents="none">
        {Array.from({ length: n }, (_, i) => {
          const X = x + ((i + 0.6) / 9.4) * l;
          const Y = y(0) + (d * (X - x)) / l;
          const h = 6 + 20 * Math.min(1, sol.epaisseur / 60);
          return <path key={i} d={`M${X} ${Y} v${-h} M${X} ${Y - h * 0.3} q-6 -6 -8 -${h * 0.5} M${X} ${Y - h * 0.4} q6 -6 8 -${h * 0.5} M${X} ${Y} q-3 ${sol.epaisseur * 0.3} -5 ${sol.epaisseur * 0.7} M${X} ${Y} q3 ${sol.epaisseur * 0.4} 4 ${sol.epaisseur * 0.8}`} stroke="#4f8a2c" strokeWidth="2" fill="none" strokeLinecap="round" />;
        })}
      </g>
    </g>
  );
}
const Echelle = ({ x }) => (
  <g pointerEvents="none">
    {[0, 50, 100, 150].map((cm) => (
      <g key={cm}>
        <path d={`M${x - 7} ${44 + cm * PX} H${x}`} stroke="#0a2257" strokeWidth="1.5" />
        <T x={x - 9} y={48 + cm * PX} fontSize="9.4" textAnchor="end">
          {cm}
        </T>
      </g>
    ))}
    <T x={x - 14} y="28" fontSize="9.4">
      cm
    </T>
  </g>
);
export function SchemaTemps({ g, res, actions = null, choisi = null }) {
  const c = res.temoin.couches;
  let bas = 0;
  return (
    <svg className="rs-schema" viewBox="0 0 320 236" role="img" aria-label={`Sol après ${annees(S.ans(g))}`} data-temps={g.temps}>
      <rect width="320" height="236" rx="14" fill="#e6f1fb" />
      <Colonne x={42} l={136} sol={res.temoin} pente={2} vie={0.8} choisi={choisi} actions={actions} />
      <Echelle x={42} />
      {c.map((k) => {
        const y = 44 + ((k.de + Math.min(k.a, k.de + 60)) / 2) * PX;
        const Y = (bas = Math.max(y, bas + 14));
        return (
          <g key={k.id}>
            <path d={`M179 ${y + 2} L190 ${Y}`} stroke="#0a2257" fill="none" />
            <T x="193" y={Y + 4} fontSize="10" textAnchor="start" fill={g.vus.includes(k.id) ? '#1f7a3d' : '#0a2257'}>
              {S.HORIZONS[k.id].nom}
            </T>
          </g>
        );
      })}
      <T x="110" y="230" fontSize="11.5">{`${annees(S.ans(g))} · ${Math.round(res.temoin.epaisseur)} cm de sol`}</T>
    </svg>
  );
}
export function SchemaFacteurs({ g, res }) {
  return (
    <svg className="rs-schema" viewBox="0 0 320 250" role="img" aria-label={`Témoin et essai après ${annees(S.ans(g))}`} data-temps={g.temps}>
      <rect width="320" height="250" rx="14" fill="#e6f1fb" />
      <Colonne x={40} l={120} sol={res.temoin} pente={S.TEMOIN.pente} vie={S.TEMOIN.vegetation / 100} />
      <Colonne x={184} l={120} sol={res.essai} pente={g.milieu.pente} vie={g.milieu.vegetation / 100} />
      <Echelle x={40} />
      <T x="100" y="232" fontSize="11">{`Témoin : ${Math.round(res.temoin.epaisseur)} cm`}</T>
      <T x="244" y="232" fontSize="11">{`Essai : ${Math.round(res.essai.epaisseur)} cm`}</T>
      <T x="172" y="246" fontSize="10.5" fill="#33507f">{`après ${annees(S.ans(g))}`}</T>
    </svg>
  );
}
export function SchemaChamp({ g, res }) {
  const y = (x, cm) => 52 + (x - 40) * 0.08 + cm * 1.5;
  const bande = (a, b, c) => <path d={`M40 ${y(40, a)} L300 ${y(300, a)} V${y(300, b)} L40 ${y(40, b)} Z`} fill={c} stroke="#fff" strokeWidth="0.8" />;
  const p = res.champ.perdu;
  const a = (id) => g.pratiques.includes(id);
  const h = 8 + 26 * Math.min(1, res.champ.humus / 5) * Math.min(1, res.champ.epaisseur / 45);
  return (
    <svg className="rs-schema" viewBox="0 0 320 226" role="img" aria-label={`Champ après ${annees(g.annees)}`} data-perdu={fr(p)}>
      <rect width="320" height="226" rx="14" fill="#e6f1fb" />
      {bande(Math.min(p, 23.9), 24, melange('#a07a4a', '#33220f', Math.min(1, res.champ.humus / 5)))}
      {bande(Math.max(24, p), 60, '#a5512c')}
      {bande(60, 78, '#b39a78')}
      {bande(78, 92, '#9a938b')}
      <path d={`M40 ${y(40, 0)} L300 ${y(300, 0)}`} stroke="#d42a1c" strokeWidth="2.4" strokeDasharray="7 4" />
      {Array.from({ length: 17 }, (_, i) => {
        const X = 52 + i * 15;
        const Y = y(X, p);
        return <path key={i} d={`M${X} ${Y} v${-h} m0 ${h * 0.6} q-5 -4 -7 -${h * 0.35} M${X} ${Y - h * 0.5} q5 -4 7 -${h * 0.35}`} stroke="#4f8a2c" strokeWidth="2" fill="none" />;
      })}
      {a('paille') && <path d={`M42 ${y(42, p) - 1} L298 ${y(298, p) - 1}`} stroke="#e0c060" strokeWidth="5" strokeDasharray="9 3" />}
      {a('cordons') && [102, 182, 262].map((X) => [0, 1, 2].map((k) => <circle key={`${X}${k}`} cx={X + (k - 1) * 6} cy={y(X, p) - (k === 1 ? 8 : 3)} r="5" fill="#a56a4a" stroke="#5e3a26" />))}
      {a('arbres') && [72, 222].map((X) => (
        <g key={X}>
          <path d={`M${X} ${y(X, p)} V${y(X, p) - 34}`} stroke="#6b4c2d" strokeWidth="4" />
          <ellipse cx={X} cy={y(X, p) - 42} rx="20" ry="12" fill="#5f8f35" />
        </g>
      ))}
      {a('compost') && [142, 282].map((X) => <path key={X} d={`M${X - 11} ${y(X, p)} q11 -20 22 0 Z`} fill="#3a2412" />)}
      <T x="170" y="211" fontSize="11.5">{`${annees(g.annees)} · ${fr(p)} cm perdus · humus ${fr(res.champ.humus)} %`}</T>
      <T x="298" y="16" fontSize="9.6" fill="#b3200f" textAnchor="end">
        - - - surface de départ
      </T>
    </svg>
  );
}
export const Schemas = ({ g, res, actions = null, choisi = null }) =>
  ({
    roche: <SchemaRoche g={g} res={res} />,
    litiere: <SchemaLitiere g={g} res={res} actions={actions} />,
    temps: <SchemaTemps g={g} res={res} actions={actions} choisi={choisi} />,
    facteurs: <SchemaFacteurs g={g} res={res} />,
    proteger: <SchemaChamp g={g} res={res} />,
  })[g.poste];
export default function Vue2D({ store, actions }) {
  const g = useStore(store, (x) => x.montage);
  const res = useStore(store, (x) => x.resultat);
  const choisi = useStore(store, (x) => x.extra?.choisi ?? null);
  return (
    <div className="pg-vue rp-vue" aria-label={`Vue 2D : ${NOM_POSTE[g.poste].toLowerCase()}`}>
      <Schemas g={g} res={res} actions={actions} choisi={choisi} />
    </div>
  );
}
