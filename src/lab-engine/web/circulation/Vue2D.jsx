'use client';
// Vue 2D de la circulation : schéma du cœur, double circuit, échanges, débits.
import { useStore } from 'zustand';
import { fr } from '@/lab-engine/core/atelier';
import { EFFORTS, NOM_CIBLE, NOM_ORGANE, ORGANES, PARTIES, PHASES, REPARTITION, STATIONS, TENEURS, TISSUS } from '@/lab-engine/models/circulation/modele';

const T = ({ x, y, t = 0.38, a = 'middle', c = '#16203a', g = 600, children }) => <text x={x} y={y} fontSize={t} textAnchor={a} fill={c} fontWeight={g} pointerEvents="none">{children}</text>;
const [R, B] = ['#e2574c', '#6f86d6'];
function Coeur({ m, actions }) {
  const v = m.phase === 'ventricules';
  const o = m.phase === 'oreillettes';
  const k = v ? 0.78 : 1;
  const q = o ? 0.8 : 1;
  const p = (id, d, c) => <path d={d} fill={c} stroke={m.partie === id ? '#1553c1' : '#7a1f1c'} strokeWidth={m.partie === id ? 0.14 : 0.05} style={{ cursor: 'pointer' }} onClick={() => actions.partie(id)} />;
  const e = (id, x, y, rx, ry, c, r = 0) => <ellipse cx={x} cy={y} rx={rx} ry={ry} transform={`rotate(${r} ${x} ${y})`} fill={c} stroke={m.partie === id ? '#1553c1' : '#7a1f1c'} strokeWidth={m.partie === id ? 0.14 : 0.05} style={{ cursor: 'pointer' }} onClick={() => actions.partie(id)} />;
  const av = v ? 0 : 1;
  const ar = v ? 1 : 0;
  return (
    <>
      <path d="M6.6 9.2C3.2 7.6 1.9 5.6 2.2 3.9C2.5 2.6 4 2.3 5 3.1H8.6C10 2.3 11.3 2.9 11.4 4.2C11.5 6.6 9 8.8 6.6 9.2Z" fill="#c8615a" />
      {p('vc', 'M2.7 0.9H3.6V3H2.7Z', B)}
      {p('ap', 'M5.3 5V2.2H4.2V1.5H7.6V2.2H6V5Z', B)}
      {p('aorte', 'M6.9 5V1.9C6.9 0.6 9.6 0.6 9.6 1.9V2.6H8.9V2C8.9 1.4 7.6 1.4 7.6 2V5Z', R)}
      {p('vp', 'M10.7 3.2H12.7V3.7H10.7ZM10.7 4.1H12.7V4.6H10.7Z', R)}
      {e('od', 3.7, 3.9, 1.15 * q, 0.95 * q, B)}
      {e('og', 9.8, 3.95, 1.05 * q, 0.8 * q, R)}
      {e('vd', 4.9, 6.3, 0.95 * k, 1.75 * k, B, -32)}
      {e('vg', 8.3, 6.4, 0.75 * k, 1.7 * k, R, 18)}
      <path d="M6.25 4.6L6.95 8.4" stroke={m.partie === 'cloison' ? '#1553c1' : '#9c3a34'} strokeWidth="0.42" style={{ cursor: 'pointer' }} onClick={() => actions.partie('cloison')} />
      {/* valvules */}
      {[[4.1, 4.95, 0.55, av], [9.2, 4.85, 0.5, av]].map(([x, y, w, ouv], i) => <path key={i} d={ouv ? `M${x - w} ${y}l.12 .6M${x + w} ${y}l-.12 .6` : `M${x - w} ${y}l${w * (i && m.fuite ? 0.6 : 1)} .25M${x + w} ${y}l${-w * (i && m.fuite ? 0.6 : 1)} .25`} stroke="#fff2d8" strokeWidth="0.13" strokeLinecap="round" />)}
      {[[5.65, 4.6, 0.33], [7.25, 4.6, 0.33]].map(([x, y, w], i) => <path key={i} d={ar ? `M${x - w} ${y}l.06 -.45M${x + w} ${y}l-.06 -.45` : `M${x - w} ${y}l${w} -.2M${x + w} ${y}l${-w} -.2`} stroke="#fff2d8" strokeWidth="0.11" strokeLinecap="round" />)}
      <T x={0.5} y={10} a="start" t={0.36} g={800} c="#1553c1">{m.partie ? PARTIES[m.partie].nom : PHASES[m.phase].nom}</T>
    </>
  );
}
const POINTS = { od: [5.1, 4.5], vd: [5.5, 5.5], ap: [3.6, 3.4], poumons: [6.4, 1.9], vp: [9.2, 3.4], og: [7.6, 4.5], vg: [7.2, 5.5], aorte: [10.6, 6.1], organe: [6.4, 8.1], vc: [2.2, 6.1] };
function Circuit({ m, actions }) {
  const s = STATIONS[m.etape];
  return (
    <>
      <path d="M5.5 5.5C4 5 3.2 4.6 3.4 3.2C3.6 2.2 4.8 1.9 5.6 1.9M6.4 8.1H3.2C2.2 8.1 2 7.4 2.1 6C2.2 4.6 3.6 4.4 5.1 4.5" fill="none" stroke={B} strokeWidth="0.3" />
      <path d="M7.2 1.9C8.6 1.9 9.4 2.4 9.3 3.4C9.2 4.4 8.4 4.5 7.6 4.5M7.2 5.5C9 5 10.7 4.7 10.7 6.1C10.7 7.6 10.2 8.1 9 8.1H6.4" fill="none" stroke={R} strokeWidth="0.3" />
      <rect x="5" y="1.2" width="2.8" height="1.4" rx="0.6" fill="#f3c3b9" stroke="#b4685e" strokeWidth="0.05" />
      <path d="M6.35 6.4C4.7 5.8 4.3 4.6 4.9 4H7.9C8.5 4.6 8 5.8 6.35 6.4Z" fill="#c8615a" />
      <rect x="5.1" y="7.5" width="2.6" height="1.2" rx="0.4" fill="#f0c9a8" stroke="#a87850" strokeWidth="0.05" />
      {STATIONS.map((x) => <circle key={x.id} cx={POINTS[x.id][0]} cy={POINTS[x.id][1]} r="0.42" fill={x.id === s.id ? (x.riche ? '#e2261c' : '#2f52c8') : '#ffffffaa'} stroke="#16203a" strokeWidth="0.05" style={{ cursor: 'pointer' }} onClick={() => actions.guider(x.id)} />)}
      <T x={6.4} y={1.05} t={0.34}>poumons</T><T x={6.4} y={9.15} t={0.34}>{NOM_CIBLE[m.organe]}</T>
      <T x={0.5} y={10} a="start" t={0.36} g={800} c="#1553c1">{`La goutte est ici : ${s.nom === 'organe' ? NOM_CIBLE[m.organe] : s.nom}`}</T>
    </>
  );
}
function Echanges({ m }) {
  const t = TISSUS[m.tissu];
  return (
    <>
      <rect x="0.6" y="1.4" width="11.8" height="1.8" rx="0.4" fill="#f0c9a8" /><T x={6.5} y={2.45} g={800}>{t.nom}</T>
      <rect x="0.6" y="4.9" width="11.8" height="1.2" fill="#f6c0b6" stroke="#c4574c" strokeWidth="0.08" /><T x={6.5} y={5.65}>sang dans le capillaire</T>
      {Object.entries(TENEURS).map(([k, n], i) => {
        const d = t.sort[k] - t.entre[k];
        const x = 2.5 + i * 4;
        return (
          <g key={k}>
            {d !== 0 && <path d={d < 0 ? `M${x} 4.7V3.5M${x - 0.25} 3.85L${x} 3.5L${x + 0.25} 3.85` : `M${x} 3.4V4.6M${x - 0.25} 4.25L${x} 4.6L${x + 0.25} 4.25`} stroke={n.couleur} strokeWidth="0.2" fill="none" />}
            <T x={x} y={6.8} t={0.34} g={800}>{n.nom}</T>
            <T x={x} y={7.35} t={0.34}>{`entre : ${fr(t.entre[k], 0)} ${n.unite}`}</T>
            <T x={x} y={7.85} t={0.34}>{`sort : ${fr(t.sort[k], 0)} ${n.unite}`}</T>
          </g>
        );
      })}
      <T x={0.5} y={10} a="start" t={0.34}>Pour 100 mL de sang.</T>
    </>
  );
}
function Effort({ m }) {
  return (
    <>
      <T x={0.6} y={1.5} a="start" t={0.44} g={800} c="#1553c1">{`${EFFORTS[m.effort].nom} : ${EFFORTS[m.effort].bpm} battements par minute`}</T>
      {ORGANES.map((o, i) => {
        const v = REPARTITION[m.effort][o];
        return (
          <g key={o}>
            <T x={3} y={2.5 + i * 0.82} a="end" t={0.36}>{NOM_ORGANE[o]}</T>
            <rect x="3.2" y={2.12 + i * 0.82} width={Math.max(0.04, (v / 18000) * 7.4)} height="0.5" fill="#d32f2f" />
            <T x={3.4 + (v / 18000) * 7.4} y={2.5 + i * 0.82} a="start" t={0.34} g={800}>{fr(v, 0)}</T>
          </g>
        );
      })}
      <T x={0.6} y={8.6} a="start" t={0.34}>Sang reçu, en mL par minute.</T>
    </>
  );
}
export default function Vue2D({ store, actions }) {
  const m = useStore(store, (s) => s.montage);
  const V = { coeur: Coeur, circuit: Circuit, echanges: Echanges, effort: Effort }[m.poste];
  return (
    <div className="fg2">
      <svg className="gf-feuille" viewBox="0 0 16 12" role="img" aria-label={{ coeur: 'Schéma du cœur', circuit: 'Schéma de la double circulation', echanges: 'Échanges entre sang et organe', effort: 'Débits des organes' }[m.poste]}><V m={m} actions={actions} /></svg>
    </div>
  );
}
