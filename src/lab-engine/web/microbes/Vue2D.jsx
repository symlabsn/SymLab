'use client';
// Vue 2D : microbes à classer, voies d'entrée, culture, plaie, protections.
import { useStore } from 'zustand';
import { fr } from '@/lab-engine/core/atelier';
import { GROUPES, ISSUES, IST, MICROBES, MODES, N0, OBJETS, PROTECTIONS, SITUATIONS, dureeDivision, microbe, plaie, population } from '@/lab-engine/models/microbes/modele';
import { useTic } from '../paillasse/horloge';

const T = ({ x, y, t = 0.38, a = 'middle', c = '#16203a', g = 600, children }) => <text x={x} y={y} fontSize={t} textAnchor={a} fill={c} fontWeight={g}>{children}</text>;
const cap = (t) => t[0].toUpperCase() + t.slice(1);
const trait = { stroke: '#16203a', strokeWidth: 0.06 };
const DESSINS = {
  paramecie: () => <g transform="rotate(-28)" {...trait}><ellipse rx="1" ry="2.1" fill="#d5efe2" />{Array.from({ length: 26 }, (_, i) => { const a = (i / 26) * 6.283; return <path key={i} d={`M${Math.cos(a)} ${2.1 * Math.sin(a)}L${1.22 * Math.cos(a)} ${2.3 * Math.sin(a)}`} />; })}<ellipse rx="0.35" ry="0.55" fill="#7d3f8c" /><circle cy="-1.3" r="0.3" fill="#fff" /><circle cy="1.3" r="0.3" fill="#fff" /></g>,
  amibe: () => <g {...trait}><path d="M-1.9 0.3Q-2.1 -0.7 -1.1 -0.6Q-1.3 -1.9 -0.2 -1.5Q0.4 -0.8 1 -1.4Q2.1 -1.6 1.7 -0.4Q2.4 0.7 1.2 0.8Q0.9 1.9 -0.1 1.3Q-1.6 2 -1.9 0.3Z" fill="#e3e9cc" /><circle cx="0.2" cy="-0.1" r="0.45" fill="#7d3f8c" /><circle cx="-0.8" cy="0.4" r="0.25" fill="#c8372d" /></g>,
  lactobacille: () => <g {...trait} fill="#8b9be8">{[[-1.3, -1, 20], [0.2, -1.4, -35], [1.3, -0.4, 70], [-0.9, 0.5, -10], [0.5, 0.6, 35], [-0.1, 1.6, 80]].map(([x, y, r]) => <rect key={x} x="-0.55" y="-0.18" width="1.1" height="0.36" rx="0.18" transform={`translate(${x} ${y}) rotate(${r})`} />)}</g>,
  staphylocoque: () => <g {...trait} fill="#f0bb3a">{Array.from({ length: 22 }, (_, i) => <circle key={i} cx={Math.cos(i * 2.4) * 0.36 * Math.sqrt(i)} cy={Math.sin(i * 2.4) * 0.36 * Math.sqrt(i)} r="0.31" />)}</g>,
  tetanos: () => <g {...trait}>{[[-1.2, -0.9, 20], [0.6, -1.2, -35], [1.2, 0.3, 70], [-0.7, 0.8, -15], [0.4, 1.5, 30]].map(([x, y, r]) => <g key={x} transform={`translate(${x} ${y}) rotate(${r})`}><rect x="-0.65" y="-0.13" width="1.2" height="0.26" rx="0.13" fill="#c774a8" /><circle cx="0.65" r="0.25" fill="#f4e9b8" /></g>)}</g>,
  levure: () => <g {...trait}>{[[-0.9, -0.5, 0.8], [0.9, 0.5, 0.95]].map(([x, y, s]) => <g key={x} transform={`translate(${x} ${y}) scale(${s})`}><ellipse rx="0.85" ry="1.1" fill="#f8e8c6" /><ellipse cx="0.35" cy="-1.35" rx="0.38" ry="0.45" fill="#f8e8c6" /><circle cx="0.2" cy="-0.3" r="0.25" fill="#7d3f8c" /></g>)}</g>,
  moisissure: () => <g fill="none" stroke="#5a7d6c" strokeWidth="0.13"><path d="M-2.2 1.5Q-1 1.1 0 1.6T2.2 1.4M-0.9 1.4V-0.4M0.9 1.4V-0.9" />{[[-0.9, -0.4], [0.9, -0.9]].map(([x, y]) => [-1, 0, 1].map((k) => <g key={`${x}${k}`}><path d={`M${x} ${y}L${x + k * 0.35} ${y - 0.4}`} />{[0, 1, 2].map((i) => <circle key={i} cx={x + k * (0.35 + i * 0.06)} cy={y - 0.55 - i * 0.26} r="0.12" fill="#4f9a7a" stroke="none" />)}</g>))}</g>,
  grippe: () => <g><circle r="1.3" fill="#cbbde4" {...trait} />{Array.from({ length: 22 }, (_, i) => { const a = (i / 22) * 6.283; return <path key={i} d={`M${1.3 * Math.cos(a)} ${1.3 * Math.sin(a)}L${1.75 * Math.cos(a)} ${1.75 * Math.sin(a)}`} stroke={i % 4 ? '#d8473b' : '#3f8fd6'} strokeWidth="0.16" strokeLinecap="round" />; })}</g>,
};
function Observer({ m, r, actions }) {
  const x = microbe(m.microbe);
  const rep = m.groupes[x.id];
  const D = DESSINS[x.id];
  return (
    <>
      <circle cx="4.3" cy="4.3" r="2.9" fill="#f7fbff" stroke="#23272d" strokeWidth="0.16" /><g transform="translate(4.3 4.3)"><D /></g>
      <T x={4.3} y={7.75} g={800} c={rep ? (rep === x.groupe ? '#1c7a43' : '#c2431d') : '#16203a'}>{rep ? `${cap(x.nom)} : ${rep === x.groupe ? GROUPES[rep] : 'à revoir'}` : `taille : ${x.taille}`}</T>
      {MICROBES.map((q, i) => { const g = m.groupes[q.id]; return <g key={q.id} onClick={() => actions.microbe(q.id)} style={{ cursor: 'pointer' }}><rect x="8.3" y={1.2 + i * 0.75} width="5.6" height="0.62" rx="0.15" fill={m.microbe === q.id ? '#ffe9ad' : '#eef3fa'} stroke={g ? (g === q.groupe ? '#1c7a43' : '#c2431d') : '#9db0c6'} strokeWidth="0.06" /><T x={8.55} y={1.63 + i * 0.75} a="start" t={0.34}>{`${cap(q.lieu)}${g === q.groupe ? ` : ${q.nom}` : ''}`}</T></g>; })}
      <T x={0.6} y={8.7} a="start" t={0.36} g={800} c="#1553c1">{`${r.reconnus} sur ${MICROBES.length} bien classés`}</T>
    </>
  );
}
const POINTS = { peau: [6.05, 6.9], respiratoire: [4.72, 2.0], digestive: [4.6, 2.4], genitale: [4.3, 5.1] };
function Entrer({ m, r }) {
  const s = SITUATIONS[m.situation];
  const [v, d] = [m.voies[s.id], m.modes[s.id]];
  if (m.ist) return (
    <>
      <T x={0.7} y={1.5} a="start" g={800} t={0.44} c="#1553c1">Infections sexuellement transmissibles</T>
      {IST.map((x, i) => <g key={x.nom}><rect x="0.6" y={2 + i * 1.25} width="13.4" height="1.15" rx="0.12" fill={i % 2 ? '#f7fbff' : '#eaf1fb'} /><T x={0.8} y={2.5 + i * 1.25} a="start" g={800} c="#8b2f38">{`${cap(x.nom)}, ${x.microbe}`}</T><T x={0.8} y={2.98 + i * 1.25} a="start" t={0.32}>{`signes : ${x.signes}`}</T><T x={13.8} y={2.5 + i * 1.25} a="end" t={0.32} c="#14532d">{x.agir}</T></g>)}
      <T x={0.7} y={7.7} a="start" t={0.34} c="#14532d" g={800}>Éviter : abstinence, fidélité après un test, préservatif</T>
    </>
  );
  return (
    <>
      <g fill="#f3e2d6" stroke="#8a5a3d" strokeWidth="0.08"><circle cx="4.3" cy="2" r="0.72" /><path d="M3.5 2.9H5.1L6 5.2L5.6 5.4L4.95 4.1L5 5.2L5.35 7.2H4.6L4.3 5.6L4 7.2H3.25L3.6 5.2L3.65 4.1L3 5.4L2.6 5.2Z" /></g><path d="M5.35 7.05H5.9L6.1 7.3H4.6" fill="#f3e2d6" stroke="#8a5a3d" strokeWidth="0.08" />
      {v && <g fill="none" stroke={v === s.voie ? '#2fbf6b' : '#ff5a2b'} strokeWidth="0.12"><circle cx={POINTS[v][0]} cy={POINTS[v][1]} r="0.3" /><circle cx={POINTS[v][0]} cy={POINTS[v][1]} r="0.09" fill={v === s.voie ? '#2fbf6b' : '#ff5a2b'} /></g>}
      <T x={7.4} y={2.2} a="start" g={800} t={0.36} c="#1553c1">{`Situation ${m.situation + 1}`}</T>{s.texte.split(' ').reduce((l, w) => { if ((`${l.at(-1)} ${w}`).length > 30) l.push(w); else l[l.length - 1] = `${l.at(-1)} ${w}`.trim(); return l; }, ['']).map((q, i) => <T key={q} x={7.4} y={2.85 + i * 0.55} a="start" t={0.4}>{q}</T>)}
      <T x={7.4} y={5.1} a="start" t={0.36} c={d ? (d === s.mode ? '#1c7a43' : '#c2431d') : '#5b6b82'}>{d ? MODES[d] : 'directe ou avec intermédiaire ?'}</T>{v === s.voie && d === s.mode && <><T x={7.4} y={5.7} a="start" t={0.36}>{`intermédiaire : ${s.intermediaire}`}</T><T x={7.4} y={6.3} a="start" t={0.36} c="#8b2f38">{`maladie : ${s.maladie}`}</T></>}
      <T x={0.6} y={8.7} a="start" t={0.36} g={800} c="#1553c1">{`${r.situations} sur ${SITUATIONS.length} comprises`}</T>
    </>
  );
}
const Axes = ({ x0, x1, y0, y1, max, tx, ty, X, pas }) => <g><path d={`M${x0} ${y1}V${y0}H${x1}`} fill="none" stroke="#16203a" strokeWidth="0.06" />{pas.map((v) => <T key={v} x={X(v)} y={y0 + 0.42} t={0.3}>{v}</T>)}<T x={x1} y={y0 + 0.85} t={0.32} a="end">{tx}</T><T x={x0} y={y1 - 0.25} t={0.32} a="start">{ty}</T><T x={x0 - 0.12} y={y1 + 0.25} t={0.3} a="end">{max}</T></g>;
function Culture({ m, r }) {
  const n = m.temperature >= 60 && m.heure >= 0.5 ? 0 : Math.min(64, population(m.temperature, m.heure) / N0);
  const N = Math.max(10, r.bacteries);
  const X = (h) => 7.6 + (h / 10) * 6.2;
  const Y = (v) => 6.1 - (v / N) * 4;
  const l = Array.from({ length: 201 }, (_, i) => (m.heure * i) / 200);
  return (
    <>
      <circle cx="3.4" cy="4.2" r="2.6" fill="#f4e4b8" stroke="#8a6b2c" strokeWidth="0.1" />
      {Array.from({ length: Math.max(1, n) }, (_, i) => <rect key={i} x="-0.2" y="-0.09" width="0.4" height="0.18" rx="0.09" fill={n ? '#4a9a45' : '#8a8f98'} transform={`translate(${3.4 + Math.cos(i * 2.4) * 0.27 * Math.sqrt(i)} ${4.2 + Math.sin(i * 2.4) * 0.27 * Math.sqrt(i)}) rotate(${i * 67})`} />)}
      <T x={3.4} y={7.3} t={0.34}>une bactérie et ses descendants</T>
      <Axes x0={7.6} x1={13.8} y0={6.1} y1={2.1} max={N > 1e6 ? `${fr(N / 1e6, 1)} M` : fr(N, 0)} tx="temps (h)" ty="bactéries" X={X} pas={[0, 2, 4, 6, 8, 10]} />
      <path d={l.map((h, i) => `${i ? 'L' : 'M'}${X(h)} ${Y(population(m.temperature, h))}`).join('')} fill="none" stroke="#c77700" strokeWidth="0.1" />
      <T x={0.6} y={8.3} a="start" g={800} c="#1553c1">{`${m.temperature} °C, ${fr(m.heure, 1)} h`}</T><T x={0.6} y={8.9} a="start" t={0.34}>{`${fr(r.bacteries, 0)} bactéries`}</T><T x={0.6} y={9.45} a="start" t={0.32}>{dureeDivision(m.temperature) ? `une division en ${dureeDivision(m.temperature)} min` : 'pas de division'}</T>
    </>
  );
}
function Plaie({ m, r }) {
  const X = (h) => 7.9 + (h / 24) * 5.9;
  const Y = (v) => 6.1 - (v / 160) * 4;
  const l = Array.from({ length: 97 }, (_, i) => (m.temps * i) / 96);
  const c = m.germe === 'tetanos' ? '#a03f86' : '#e0a51f';
  const g = Math.round(r.globules * 8);
  return (
    <>
      <path d="M0.7 2.4H2.9L3.7 4L4.5 2.4H6.7V6.2H0.7Z" fill="#eeb3a5" /><path d="M0.7 2H2.8L3.05 2.5H0.7ZM6.7 2H4.6L4.35 2.5H6.7Z" fill="#8a5a3d" /><rect x="0.7" y="5.2" width="6" height="0.8" fill="#d8503f" /><rect x="0.7" y="6.2" width="6" height="0.5" fill="#f0c866" />
      {Array.from({ length: Math.min(70, Math.round(r.microbesPlaie / 2) + (r.microbesPlaie > 0.05 ? 1 : 0)) }, (_, i) => <circle key={i} cx={3.7 + Math.cos(i * 2.4) * 0.16 * Math.sqrt(i)} cy={3.9 + Math.sin(i * 2.4) * 0.12 * Math.sqrt(i)} r="0.075" fill={c} />)}
      {Array.from({ length: g }, (_, i) => <circle key={i} cx={2.7 + (i % 4) * 0.65} cy={4.3 + Math.floor(i / 4) * 0.45} r="0.2" fill="#fff" stroke="#6a37a8" strokeWidth="0.09" />)}
      {Array.from({ length: Math.round((m.germe === 'tetanos' ? Math.min(1, r.toxine / 0.9) : r.sang) * 14) }, (_, i) => <circle key={i} cx={1 + i * 0.41} cy={5.45 + (i % 3) * 0.15} r="0.08" fill={m.germe === 'tetanos' ? '#5b14c0' : '#ffd166'} />)}
      <Axes x0={7.9} x1={13.8} y0={6.1} y1={2.1} max="160" tx="temps (h)" ty="millions de microbes" X={X} pas={[0, 6, 12, 18, 24]} /><path d={l.map((h, i) => `${i ? 'L' : 'M'}${X(h)} ${Y(plaie(m.germe, m.defenses, m.soin, h).microbes)}`).join('')} fill="none" stroke="#c77700" strokeWidth="0.1" />{m.soin !== null && <path d={`M${X(m.soin)} 6.1V2.1`} stroke="#8a4412" strokeWidth="0.06" strokeDasharray="0.2 0.15" />}
      <T x={0.6} y={7.9} a="start" g={800} c="#1553c1">{`${fr(m.temps, 1)} h : ${fr(r.microbesPlaie, 1)} millions`}</T><T x={0.6} y={8.5} a="start" t={0.32} c={['septicemie', 'toxemie'].includes(r.issue) ? '#c2431d' : '#16203a'}>{ISSUES[r.issue].split(' : ')[0]}</T><T x={0.6} y={9.05} a="start" t={0.32}>violet cerclé : globule blanc</T>
    </>
  );
}
function Proteger({ m, r, actions }) {
  return (
    <>
      {Object.entries(PROTECTIONS).map(([b, n], i) => <g key={b} onClick={() => actions.ranger(b)} style={{ cursor: 'pointer' }}><rect x={0.7 + i * 4.5} y="1.2" width="4.2" height="3.6" rx="0.2" fill="#eef3fa" stroke={['#3f9d6c', '#2f6fd0', '#c0742a'][i]} strokeWidth="0.1" /><T x={2.8 + i * 4.5} y={1.85} g={800}>{cap(n.split(' : ')[0])}</T><T x={2.8 + i * 4.5} y={2.3} t={0.3} c="#5b6b82">{n.split(' : ')[1] ?? 'du corps'}</T>{OBJETS.filter((x) => m.bacs[x.id] === b).map((x, j) => <T key={x.id} x={2.8 + i * 4.5} y={2.9 + j * 0.5} t={0.34} c={x.bac === b ? '#1c7a43' : '#c2431d'}>{x.nom}</T>)}</g>)}
      {OBJETS.map((x, i) => <g key={x.id} onClick={() => actions.objetProtection(x.id)} style={{ cursor: 'pointer' }}><rect x={0.7 + (i % 4) * 3.38} y={5.4 + Math.floor(i / 4) * 0.85} width="3.2" height="0.7" rx="0.15" fill={m.objet === x.id ? '#ffe9ad' : '#fff'} stroke={m.bacs[x.id] ? (m.bacs[x.id] === x.bac ? '#1c7a43' : '#c2431d') : '#9db0c6'} strokeWidth="0.06" /><T x={2.3 + (i % 4) * 3.38} y={5.86 + Math.floor(i / 4) * 0.85} t={0.33}>{x.nom.replace('cils et mucus du nez', 'cils et mucus')}</T></g>)}
      <T x={0.6} y={8.5} a="start" g={800} c="#1553c1">{`${r.proteges} sur ${OBJETS.length} bien rangés`}</T>
    </>
  );
}
export default function Vue2D({ store, actions }) {
  const m = useStore(store, (s) => s.montage);
  const r = useStore(store, (s) => s.resultat);
  useTic(m.marche, (dt) => actions.passer(dt));
  const V = { observer: Observer, entrer: Entrer, culture: Culture, plaie: Plaie, proteger: Proteger }[m.poste];
  return (
    <div className="fg2">
      <svg className="gf-feuille" viewBox="0 0 16 12" role="img" aria-label={{ observer: 'Microbe vu au microscope', entrer: 'Portes d’entrée du corps', culture: 'Culture de bactéries et courbe', plaie: 'Plaie infectée et courbe', proteger: 'Protections à ranger' }[m.poste]}><V m={m} r={r} actions={actions} /></svg>
    </div>
  );
}
