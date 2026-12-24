'use client';
// Vue 2D : schémas de profil synchronisés avec la scène (plaque, trous alignés, ombre, éclipses).
import { useStore } from 'zustand';
import { fr } from '@/lab-engine/core/atelier';
import { ASTRES, CARTONS_CM, ECRAN_CM, MILIEUX, PLAQUES, faisceau, lunePosition, plaqueDe, tailleSource } from '@/lab-engine/models/ombres/modele';
import { texteEclipse } from '@/lab-engine/models/ombres/moteur';

const T = ({ x, y, t = 0.42, a = 'middle', c = '#16203a', g = 600, children }) => (
  <text x={x} y={y} fontSize={t} textAnchor={a} fill={c} fontWeight={g}>
    {children}
  </text>
);
const Fl = ({ a, b, c = '#e08a00', l = 0.07, k = 0.5 }) => {
  const r = (Math.atan2(b[1] - a[1], b[0] - a[0]) * 180) / Math.PI;
  return (
    <g>
      <path d={`M${a.join(' ')}L${b.join(' ')}`} stroke={c} strokeWidth={l} />
      <path d="M0.22 0L-0.18 -0.17V0.17Z" transform={`translate(${a[0] + (b[0] - a[0]) * k} ${a[1] + (b[1] - a[1]) * k}) rotate(${r})`} fill={c} />
    </g>
  );
};
function Milieux({ m, r }) {
  const p = plaqueDe(m.plaque);
  const passe = p ? p.T : 1;
  return (
    <>
      <path d="M0.6 2.4h1.4l0.7 -0.4v1.6l-0.7 -0.4h-1.4z" fill="#6d7888" stroke="#16203a" strokeWidth="0.05" />
      {[-0.35, 0, 0.35].map((d) => (
        <g key={d}>
          <Fl a={[2.75, 2.8 + d]} b={[5.2, 2.8 + d]} />
          {passe > 0 && p?.type !== 'translucide' && <Fl a={[5.5, 2.8 + d]} b={[8.6, 2.8 + d]} />}
        </g>
      ))}
      {p?.type === 'translucide' && [-1.3, -0.7, -0.1, 0.5, 1.1].map((d) => <Fl key={d} a={[5.5, 2.8 + d * 0.25]} b={[7.8, 2.8 + d]} c="#e8b45a" l={0.05} k={0.8} />)}
      {p && <rect x="5.22" y="1.3" width="0.26" height="3" fill={{ transparent: '#bfe3f7', translucide: '#e3e2d8', opaque: '#6a4a30' }[p.type]} stroke="#16203a" strokeWidth="0.05" />}
      <T x={5.35} y={4.85}>{p ? p.nom : 'pas de plaque'}</T>
      <T x={10.8} y={2.95}>{`${fr(r.E, 0)} lx`}</T>
      {MILIEUX.map(([id, nom], i) => (
        <g key={id}>
          <rect x={0.5 + i * 5.05} y="5.4" width="4.85" height="4" rx="0.2" fill="#f2f6fb" stroke={['#3f9fd8', '#e0a21c', '#4a4f58'][i]} strokeWidth="0.06" />
          <T x={0.8 + i * 5.05} y={6} a="start" g={800}>{nom}</T>
          {PLAQUES.filter((q) => m.classement[q.id] === id).map((q, k) => (
            <T key={q.id} x={0.8 + i * 5.05} y={6.65 + k * 0.5} a="start" t={0.36}>{q.nom}</T>
          ))}
        </g>
      ))}
    </>
  );
}
function Trous({ m }) {
  const { hauteurs, atteint } = faisceau(m.trous);
  const X = (cm) => 1.6 + cm * 0.33;
  const Y = (h) => 4.6 - h * 0.45;
  const fin = [X([...CARTONS_CM, ECRAN_CM][atteint - 1]), Y(hauteurs[atteint - 1])];
  return (
    <>
      <circle cx={X(0)} cy={Y(0)} r="0.3" fill="#ffd24a" stroke="#c98a12" strokeWidth="0.06" />
      {CARTONS_CM.map((c, i) => (
        <g key={c}>
          <path d={`M${X(c)} 1V${Y(m.trous[i]) - 0.16}M${X(c)} ${Y(m.trous[i]) + 0.16}V8.2`} stroke={['#d9822b', '#3f8f5b', '#7a55b5'][i]} strokeWidth="0.16" />
          <T x={X(c)} y={8.8} g={800}>{`carton ${i + 1}`}</T>
          <T x={X(c)} y={9.35} t={0.38}>{`trou à ${m.trous[i]} cm`}</T>
        </g>
      ))}
      <path d={`M${X(ECRAN_CM)} 1V8.2`} stroke="#16203a" strokeWidth="0.2" />
      <T x={X(ECRAN_CM) - 0.1} y={8.8} g={800}>écran</T>
      <Fl a={[X(0) + 0.3, Y(0)]} b={fin} l={0.1} />
      <circle cx={fin[0]} cy={fin[1]} r="0.16" fill="#ff9d1f" />
      {m.fil && <path d={`M${X(0)} ${Y(0)}${CARTONS_CM.map((c, i) => `L${X(c)} ${Y(m.trous[i])}`).join('')}L${X(ECRAN_CM)} ${atteint === 4 ? Y(hauteurs[3]) : Y(m.trous[2])}`} fill="none" stroke="#d23a2e" strokeWidth="0.06" />}
      <T x={0.5} y={10.7} a="start" g={700}>{atteint === 4 ? 'La lumière arrive sur l’écran :' : `Lumière arrêtée par le carton ${atteint} :`}</T>
      <T x={0.5} y={11.3} a="start" g={700}>{atteint === 4 ? 'lampe et trous sont sur une droite.' : 'les trous ne sont pas alignés.'}</T>
    </>
  );
}
function Ombre({ m, r }) {
  const s = tailleSource(m.source);
  const X = (cm) => 1 + cm * 0.125;
  const Y = (cm) => 4.7 - cm * 0.125;
  const f = (a, b) => a + ((b - a) * m.D2) / m.D1;
  const R = m.d / 2;
  const rays = s ? [[s / 2, R, '#e08a00'], [-s / 2, -R, '#e08a00'], [-s / 2, R, '#2f7fd6'], [s / 2, -R, '#2f7fd6']] : [[0, R, '#e08a00'], [0, -R, '#e08a00']];
  const [xd, xe] = [X(m.D1), X(m.D2)];
  const bout = s ? (R * 2 <= s ? Math.min(m.D2, m.D1 + (m.d * m.D1) / (s - m.d || 1e-6)) : m.D2) : m.D2;
  const demi = Math.max(0, r.ombre / 2);
  return (
    <>
      <path d={`M${xd} ${Y(R)}L${X(bout)} ${Y(demi)}V${Y(-demi)}L${xd} ${Y(-R)}Z`} fill="#16203a" opacity="0.5" />
      {s > 0 && <path d={`M${xd} ${Y(R)}L${xe} ${Y(r.penombre / 2)}V${Y(-r.penombre / 2)}L${xd} ${Y(-R)}Z`} fill="#4a6da8" opacity="0.28" />}
      {rays.map(([a, b, c], i) => <Fl key={i} a={[X(0), Y(a)]} b={[xe, Y(f(a, b))]} c={c} l={0.05} k={0.3} />)}
      <rect x={X(0) - 0.14} y={Y(s / 2 || 0.7)} width="0.14" height={(s || 1.4) * 0.125} fill="#ffc21f" stroke="#c98a12" strokeWidth="0.04" />
      <rect x={xd - 0.06} y={Y(R)} width="0.12" height={m.d * 0.125} fill="#1f5fae" />
      <path d={`M${xe} 0.6V8.8`} stroke="#16203a" strokeWidth="0.1" />
      <path d={`M${xe + 0.25} ${Y(demi)}V${Y(-demi)}`} stroke="#e08a00" strokeWidth="0.12" />
      <T x={X(0)} y={9.5} t={0.36}>{s ? 'source 6 cm' : 'source'}</T>
      <T x={xd} y={9.5} t={0.36}>{`disque ${m.d} cm`}</T>
      <T x={xd} y={10} t={0.36}>{`${m.D1} cm`}</T>
      <T x={xe + 0.1} y={9.5} t={0.36}>écran</T>
      <T x={xe + 0.1} y={10} t={0.36}>{`${m.D2} cm`}</T>
      <T x={0.5} y={11.3} a="start" g={800}>{`ombre ${fr(r.ombre, 1)} cm${s ? `, pénombre ${fr(r.penombre, 1)} cm` : ''}`}</T>
    </>
  );
}
function Eclipses({ m, r }) {
  const [x, y, z] = lunePosition(m.phase, m.orbite);
  const k = 1.36;
  const Vue = ({ cx, cy, v, titre }) => (
    <g>
      <rect x="0.5" y={cy - 2.3} width="11" height="4.6" rx="0.2" fill="#070b16" />
      <T x={0.75} y={cy - 1.85} a="start" t={0.36} c="#c9d6ea">{titre}</T>
      <circle cx="0.5" cy={cy} r="1" fill="#ffd24a" clipPath="inset(0 0 0 50%)" />
      <path d={`M${cx} ${cy - ASTRES.RT * k}L11.5 ${cy - ASTRES.RT * k * 0.95}V${cy + ASTRES.RT * k * 0.95}L${cx} ${cy + ASTRES.RT * k}Z`} fill="#8a4b2a" opacity="0.5" />
      <circle cx={cx} cy={cy} r={ASTRES.RT * k} fill="#2f7fd6" />
      <path d={`M${cx} ${cy - ASTRES.RT * k}A${ASTRES.RT * k} ${ASTRES.RT * k} 0 0 1 ${cx} ${cy + ASTRES.RT * k}Z`} fill="#0c1f3f" />
      <circle cx={cx + x * k} cy={cy + v * k} r={ASTRES.RL * k} fill={r.type === 'lune' ? '#a5482c' : '#dcdcd4'} />
    </g>
  );
  const [rs, rl] = [0.86, r.type === 'soleil' && r.totale ? 1 : 1];
  const ecart = Math.min(3, Math.hypot(y, z) * 1.6);
  return (
    <>
      <Vue cx={6.6} cy={2.8} v={z} titre="vue de dessus" />
      <Vue cx={6.6} cy={7.7} v={-y} titre="vue de profil" />
      <rect x="11.9" y="0.5" width="3.6" height="4.6" rx="0.2" fill={x < 0 && !(r.type === 'soleil' && r.totale) ? '#7db7e8' : '#070b16'} />
      <T x={13.7} y={1.05} t={0.34} c="#ffffff">depuis la Terre</T>
      <svg x="11.9" y="1.2" width="3.6" height="3.9" viewBox="-1.8 -1.95 3.6 3.9">
        {x < 0 ? (
          <>
            <circle r={rs * 1.35} fill="#fff1b8" opacity="0.4" />
            <circle r={rs} fill="#ffd24a" />
            <circle cx={ecart} r={rl} fill={r.type === 'soleil' ? '#05070b' : 'none'} />
          </>
        ) : (
          <circle r={rl} fill={r.type === 'lune' ? (r.totale ? '#a5482c' : '#b98468') : '#e6e6de'} />
        )}
      </svg>
      <T x={13.7} y={5.6} t={0.38} g={800}>{r.phase}</T>
      <T x={0.5} y={10.8} a="start" g={800}>{texteEclipse(r)}</T>
      <T x={0.5} y={11.4} a="start" t={0.36}>distances et tailles non respectées</T>
    </>
  );
}
export default function Vue2D({ store }) {
  const m = useStore(store, (s) => s.montage);
  const r = useStore(store, (s) => s.resultat);
  const V = { milieux: Milieux, trous: Trous, ombre: Ombre, eclipse: Eclipses }[m.poste];
  return (
    <div className="fg2">
      <svg viewBox="0 0 16 12" className="gf-feuille" role="img" aria-label="Schéma du poste de travail">
        <rect width="16" height="12" fill="#fdfcf6" />
        <V m={m} r={r} />
      </svg>
    </div>
  );
}
