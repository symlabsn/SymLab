'use client';
// Vue 2D : rayons et angles, symétrie de l'image, trajet de la lumière qui sort de l'eau.
import { useStore } from 'zustand';
import { BASSINE, blocDe } from '@/lab-engine/models/reflexion/modele';
import { texteR } from '@/lab-engine/models/reflexion/moteur';

const T = ({ x, y, t = 0.42, a = 'middle', c = '#16203a', g = 600, children }) => (
  <text x={x} y={y} fontSize={t} textAnchor={a} fill={c} fontWeight={g}>
    {children}
  </text>
);
const Fl = ({ a, b, c = '#d92d20', l = 0.08, k = 0.55, o = 1 }) => {
  const r = (Math.atan2(b[1] - a[1], b[0] - a[0]) * 180) / Math.PI;
  return (
    <g opacity={o}>
      <path d={`M${a.join(' ')}L${b.join(' ')}`} stroke={c} strokeWidth={l} />
      <path d="M0.24 0L-0.2 -0.19V0.19Z" transform={`translate(${a[0] + (b[0] - a[0]) * k} ${a[1] + (b[1] - a[1]) * k}) rotate(${r})`} fill={c} />
    </g>
  );
};
function Angles({ m, r }) {
  const [cx, cy, R] = [5.6, 5.1, 4.3];
  const p = (a, d = R) => [cx + Math.sin((a * Math.PI) / 180) * d, cy - Math.cos((a * Math.PI) / 180) * d];
  const arc = (a, b, d, c) => {
    const [u, v] = [p(a, d), p(b, d)];
    return <path d={`M${u.join(' ')}A${d} ${d} 0 0 1 ${v.join(' ')}`} fill="none" stroke={c} strokeWidth="0.09" />;
  };
  const miroir = m.poste === 'miroir';
  const haut = m.sens === 'sort';
  return (
    <>
      {miroir ? (
        <>
          <path d="M1.6 5.1h8" stroke="#5b6b86" strokeWidth="0.12" />
          {Array.from({ length: 16 }, (_, i) => <path key={i} d={`M${1.8 + i * 0.5} 5.15l-0.25 0.3`} stroke="#5b6b86" strokeWidth="0.05" />)}
        </>
      ) : (
        <path d={haut ? 'M2.9 5.1A2.7 2.7 0 0 1 8.3 5.1Z' : 'M2.9 5.1A2.7 2.7 0 0 0 8.3 5.1Z'} fill="#9fd6f0" opacity="0.6" stroke="#2f7fd6" strokeWidth="0.05" />
      )}
      <path d={`M${cx} 0.7V9.5`} stroke="#5b6b86" strokeWidth="0.05" strokeDasharray="0.25 0.18" />
      <T x={cx + 0.15} y={0.95} a="start" t={0.36} c="#5b6b86">normale</T>
      <Fl a={p(-m.i)} b={[cx, cy]} />
      {(miroir || r.reflet > 0.012) && <Fl a={[cx, cy]} b={p(m.i)} o={miroir ? 1 : Math.max(0.3, r.reflet)} />}
      {!miroir && r.refrac !== null && <Fl a={[cx, cy]} b={p(180 - r.refrac)} />}
      {m.i > 0 && arc(-m.i, 0, 1.5, '#1553c1')}
      {m.i > 0 && (miroir || r.refrac === null) && arc(0, m.i, 1.7, '#c2410c')}
      {!miroir && r.refrac > 0 && arc(180 - r.refrac, 180, 1.5, '#15803d')}
      <T x={10.6} y={1.4} a="start" c="#1553c1" g={800}>{`incidence : ${m.i}°`}</T>
      <T x={10.6} y={2.1} a="start" c="#c2410c" g={800}>{miroir || r.refrac === null ? `réflexion : ${m.i}°` : 'reflet faible'}</T>
      {!miroir && <T x={10.6} y={2.8} a="start" c="#15803d" g={800}>{r.refrac === null ? 'aucune réfraction' : `réfraction : ${texteR(r.refrac)}`}</T>}
      {!miroir && <T x={10.6} y={3.6} a="start" t={0.38}>{haut ? `${blocDe(m.bloc).nom} vers air` : `air vers ${blocDe(m.bloc).nom}`}</T>}
      <T x={10.6} y={4.9} a="start" t={0.36} g={800}>notes</T>
      {(miroir ? m.notesM.map((n) => `${n.i}° et ${n.r}°`) : m.notesR.map((n) => `${blocDe(n.bloc).nom}${n.sens === 'sort' ? ', sortie' : ''} : ${n.i}°, ${texteR(n.r)}`)).slice(-6).map((t, i) => (
        <T key={t} x={10.6} y={5.4 + i * 0.5} a="start" t={0.34}>{t}</T>
      ))}
    </>
  );
}
function Image({ m }) {
  const X = (cm) => 8 + cm * 0.15;
  const B = ({ x, allume, fantome }) => (
    <g transform={`translate(${x} 0)`} opacity={fantome ? 0.45 : 1}>
      <rect x="-0.32" y="3.6" width="0.64" height="2.6" fill="#f3ead2" stroke="#8a6d3b" strokeWidth="0.05" strokeDasharray={fantome ? '0.2 0.12' : undefined} />
      {allume && <path d="M0 3.4q-0.45 -0.6 0 -1.3q0.45 0.7 0 1.3" fill="#ffb02e" />}
    </g>
  );
  return (
    <>
      <path d="M0.8 6.3H15.2" stroke="#8b96a3" strokeWidth="0.08" />
      <path d="M8 1V7.4" stroke="#2f7fd6" strokeWidth="0.12" />
      <T x={8} y={0.75} t={0.38} c="#2f7fd6">{m.glace === 'vitre' ? 'vitre' : 'miroir'}</T>
      <B x={X(-m.d)} allume />
      <B x={X(m.d)} allume fantome />
      {m.glace === 'vitre' && <B x={X(m.t)} />}
      <path d={`M${X(-m.d)} 2.6H${X(m.d)}`} stroke="#c2410c" strokeWidth="0.04" strokeDasharray="0.2 0.15" />
      <T x={(8 + X(-m.d)) / 2} y={7}>{`${m.d} cm`}</T>
      <T x={(8 + X(m.d)) / 2} y={7} c="#c2410c">{`${m.d} cm`}</T>
      <T x={X(-m.d)} y={8} t={0.36}>bougie</T>
      <T x={X(m.d)} y={8} t={0.36} c="#c2410c">image</T>
      {m.glace === 'vitre' && <T x={X(m.t)} y={8.6} t={0.36} c="#5b6b86">{`témoin, ${m.t} cm`}</T>}
      <T x={0.5} y={10.8} a="start" g={800}>L’image est le symétrique</T>
      <T x={0.5} y={11.4} a="start" g={800}>de l’objet par rapport à la vitre.</T>
    </>
  );
}
function Piece({ m, r }) {
  const P = ([x, y]) => [4.6 + x * 0.17, 9.3 - y * 0.17];
  const { r: R, h, piece, oeil } = BASSINE;
  const [a, b, c, d] = [P([-R, h]), P([-R, 0]), P([R, 0]), P([R, h])];
  const e = P([oeil[0] + 7, oeil[1]]);
  const E = P(oeil);
  const pc = P([piece, 0.4]);
  const S = m.eau > 0 ? P(r.vue.sortie) : pc;
  const I = P(r.vue.image);
  const t = (R - r.vue.sortie[0]) / (oeil[0] - r.vue.sortie[0]);
  const bord = P([R, r.vue.sortie[1] + t * (oeil[1] - r.vue.sortie[1])]);
  return (
    <>
      {m.eau > 0 && <path d={`M${P([-R, m.eau]).join(' ')}L${b.join(' ')}L${c.join(' ')}L${P([R, m.eau]).join(' ')}Z`} fill="#9fd6f0" opacity="0.6" />}
      <path d={`M${[a, b, c, d].map((q) => q.join(' ')).join('L')}`} fill="none" stroke="#2f6fb5" strokeWidth="0.16" strokeLinejoin="round" />
      <ellipse cx={pc[0]} cy={pc[1]} rx="0.28" ry="0.08" fill="#d8a02c" stroke="#7a5210" strokeWidth="0.03" />
      {m.eau > 0 && <Fl a={pc} b={S} c="#e08a00" k={0.5} />}
      <Fl a={S} b={r.vue.visible ? E : bord} c={r.vue.visible ? '#e08a00' : '#d92d20'} />
      {!r.vue.visible && <path d={`M${bord[0] - 0.18} ${bord[1] - 0.18}l0.36 0.36m0 -0.36l-0.36 0.36`} stroke="#d92d20" strokeWidth="0.09" />}
      {m.eau > 0 && (
        <>
          <path d={`M${S.join(' ')}L${I.join(' ')}`} stroke="#5b6b86" strokeWidth="0.05" strokeDasharray="0.2 0.14" />
          <ellipse cx={I[0]} cy={I[1]} rx="0.28" ry="0.08" fill="#ffe08a" opacity="0.8" stroke="#7a5210" strokeWidth="0.03" strokeDasharray="0.08 0.06" />
          <T x={I[0] - 0.4} y={I[1] - 0.15} a="end" t={0.34}>image</T>
        </>
      )}
      <path d="M-0.7 0q0.7 -0.75 1.4 0q-0.7 0.75 -1.4 0z" transform={`translate(${(E[0] + e[0]) / 2} ${E[1]})`} fill="#fff" stroke="#6f452a" strokeWidth="0.08" />
      <circle cx={E[0] + 0.25} cy={E[1]} r="0.24" fill="#5a3216" />
      <T x={pc[0]} y={10} t={0.36}>pièce</T>
      <T x={0.5} y={11.3} a="start" g={800}>{`${m.eau} cm d’eau : pièce ${r.vue.visible ? 'visible' : 'cachée par le bord'}`}</T>
    </>
  );
}
export default function Vue2D({ store }) {
  const m = useStore(store, (s) => s.montage);
  const r = useStore(store, (s) => s.resultat);
  const V = { miroir: Angles, bloc: Angles, image: Image, piece: Piece }[m.poste];
  return (
    <div className="fg2">
      <svg viewBox="0 0 16 12" className="gf-feuille" role="img" aria-label="Schéma du poste de travail">
        <rect width="16" height="12" fill="#fdfcf6" />
        <V m={m} r={r} />
      </svg>
    </div>
  );
}
