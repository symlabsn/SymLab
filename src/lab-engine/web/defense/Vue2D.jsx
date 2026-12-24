'use client';
// Les gardiens du corps, vue 2D : organes et voyage, case de la lame, souris et sang, coupe de ganglion et sa mesure.
import { useStore } from 'zustand';
import { fr } from '@/lab-engine/core/atelier';
import { DUREE_GANGLION, DUREE_GREFFE, LISTE_ORGANES, LISTE_PATIENTS, NORMES, ORGANES, PARTIES, PATIENTS, VOYAGES, ganglion, sang } from '@/lab-engine/models/defense/modele';
import { nombre } from '@/lab-engine/models/defense/moteur';
import { T } from '../lentilles/Vue2D';
import { ARRIVEES, COULEUR, FOLLICULES, LOBES, cellulesCase, partieEn, surCoupe } from './noms';

const ptr = { cursor: 'pointer' };
const TAU = Math.PI * 2;
const trace = (l, fin = '') => `M${l.map(([x, y]) => `${x.toFixed(3)} ${y.toFixed(3)}`).join('L')}${fin}`;
const lignes = (t, n) => { const l = ['']; for (const x of t.split(' ')) { if (`${l.at(-1)} ${x}`.length > n) l.push(x); else l[l.length - 1] = l.at(-1) ? `${l.at(-1)} ${x}` : x; } return l; };
function Globule({ type, x, y, R, a = 0, teinte = null }) {
  const n = teinte ?? '#5b2f9a'; const fond = type === 'lymphocyte' ? '#c3d6f5' : type === 'monocyte' ? '#d3d0ea' : '#f4dbe2';
  return <g transform={`translate(${x} ${y}) rotate(${(a * 180) / Math.PI})`}><circle r={R} fill={fond} stroke="#7d6a9e" strokeWidth={R * 0.07} />{type === 'lymphocyte' ? <circle cx={R * 0.05} r={R * 0.78} fill={n} /> : type === 'monocyte' ? <path d={`M${-R * 0.4} ${R * 0.1}A${R * 0.4} ${R * 0.4} 0 0 1 ${R * 0.4} ${R * 0.1}`} fill="none" stroke={n} strokeWidth={R * 0.6} strokeLinecap="round" /> : <><path d={trace(LOBES.map(([u, v]) => [u * R, v * R]))} fill="none" stroke={n} strokeWidth={R * 0.14} />{LOBES.map(([u, v, q]) => <circle key={u} cx={u * R} cy={v * R} r={q * R} fill={n} />)}</>}</g>;
}
// ——— Corps
const VERTS = [[3.62, 2.72], [4.38, 2.72], [3.58, 3.0], [4.42, 3.0], [2.86, 4.3], [5.14, 4.3], [2.95, 4.62], [5.05, 4.62], [3.8, 6.4], [4.2, 6.4], [3.38, 7.35], [4.62, 7.35], [3.52, 7.6], [4.48, 7.6]];
const ROUTES = { B: [[3.35, 8.7], [3.7, 7.5], [4, 6.2], [4, 4.9], [4.25, 3.9], [4.42, 3.0]], T: [[3.35, 8.7], [3.7, 7.4], [4, 5.9], [4.1, 5.0], [4.0, 4.25], [4.25, 4.9], [4.4, 3.9], [4.42, 3.0]], phagocyte: [[3.35, 8.7], [3.8, 7.2], [4, 5.4], [4.6, 4.3], [5.6, 5.1], [6.0, 6.3]] };
const surRoute = (l, u) => { const d = l.slice(1).map((p, i) => Math.hypot(p[0] - l[i][0], p[1] - l[i][1])); let r = u * d.reduce((a, b) => a + b, 0); for (let i = 0; i < d.length; i++) { if (r <= d[i] || i === d.length - 1) { const k = Math.min(1, r / d[i]); return [l[i][0] + (l[i + 1][0] - l[i][0]) * k, l[i][1] + (l[i + 1][1] - l[i][1]) * k]; } r -= d[i]; } return l.at(-1); };
function Corps({ m, r, actions }) {
  const s = (o) => (m.organe === o ? { stroke: '#e0a100', strokeWidth: 0.11 } : { stroke: '#5b3a34', strokeWidth: 0.035 }); const q = (o) => ({ onClick: () => actions.montrer(o), style: ptr }); const os = { fill: '#f1ead8', stroke: '#b9a77f', strokeWidth: 0.035 }; const [x, y] = surRoute(ROUTES[m.voyageur], m.u); const v = VOYAGES[m.voyageur];
  return (
    <>
      <path d="M3.2 2.2C3.1 0.9 4.9 0.9 4.8 2.2C4.8 2.7 4.5 3 4.42 3.1L4.5 3.5C5.3 3.6 5.75 3.8 5.85 4.5L6.35 7.2L5.95 7.3L5.2 5L5.1 6.8C5.2 7.6 5 8.4 4.95 9.75H4.15L4 7.9L3.85 9.75H3.05C3 8.4 2.8 7.6 2.9 6.8L2.8 5L2.05 7.3L1.65 7.2L2.15 4.5C2.25 3.8 2.7 3.6 3.5 3.5L3.58 3.1C3.5 3 3.2 2.7 3.2 2.2Z" fill="#cfe2ef" stroke="#7fa3bd" strokeWidth="0.06" />
      <g {...q('moelle')}>{Array.from({ length: 11 }, (_, i) => <rect key={i} x="3.86" y={3.3 + i * 0.34} width="0.28" height="0.26" rx="0.05" {...os} />)}{[0, 1, 2, 3, 4].map((i) => <path key={i} d={`M4 ${3.8 + i * 0.32}C3.2 ${3.6 + i * 0.32} 2.9 ${4.0 + i * 0.32} 3.5 ${4.35 + i * 0.32}M4 ${3.8 + i * 0.32}C4.8 ${3.6 + i * 0.32} 5.1 ${4.0 + i * 0.32} 4.5 ${4.35 + i * 0.32}`} fill="none" stroke="#e2d6b6" strokeWidth="0.09" />)}
        <path d="M3.1 6.9C3.5 6.6 4.5 6.6 4.9 6.9L4.5 7.5H3.5Z" {...os} /><path d="M3.35 6.95C3.6 6.8 4.4 6.8 4.65 6.95L4.4 7.25H3.6Z" fill="#b3261e" {...s('moelle')} />{[3.35, 4.65].map((a) => <g key={a}><path d={`M${a - 0.13} 7.6H${a + 0.13}V9.6H${a - 0.13}Z`} {...os} /><rect x={a - 0.07} y="7.7" width="0.14" height="1.3" rx="0.06" fill="#b3261e" {...s('moelle')} /></g>)}<rect x="3.88" y="3.95" width="0.24" height="1.35" rx="0.08" fill="#d98a7f" stroke="#b9a77f" strokeWidth="0.035" /></g>
      <path d="M3.72 4.05C3.55 4.3 3.7 4.75 3.95 4.85L4 4.4ZM4.28 4.05C4.45 4.3 4.3 4.75 4.05 4.85L4 4.4Z" fill="#e8a19a" {...s('thymus')} {...q('thymus')} />
      <ellipse cx="4.72" cy="5.85" rx="0.2" ry="0.33" transform="rotate(20 4.72 5.85)" fill="#7a2147" {...s('rate')} {...q('rate')} />{[3.84, 4.16].map((a) => <ellipse key={a} cx={a} cy="2.42" rx="0.09" ry="0.14" fill="#d0504a" {...s('amygdales')} {...q('amygdales')} />)}
      <g {...q('ganglions')}><path d="M3.62 2.7L3.58 3.4L3.9 3.7V6.4L3.5 7.6M4.38 2.7L4.42 3.4L4.1 3.7V6.4L4.5 7.6M2.9 4.3L3.6 3.7M5.1 4.3L4.4 3.7" fill="none" stroke="#7fb35c" strokeWidth="0.05" />{VERTS.map(([a, b]) => <ellipse key={`${a}${b}`} cx={a} cy={b} rx="0.085" ry="0.11" fill="#6cae45" {...s('ganglions')} />)}</g>
      <path d={trace(ROUTES[m.voyageur])} fill="none" stroke={COULEUR[m.voyageur]} strokeWidth="0.06" strokeDasharray="0.16 0.12" /><g onClick={() => actions.voyager()} style={ptr}><Globule type={m.voyageur === 'phagocyte' ? 'polynucleaire' : 'lymphocyte'} x={x} y={y} R={0.25} /><circle cx={x} cy={y} r="0.31" fill="none" stroke={COULEUR[m.voyageur]} strokeWidth="0.09" /></g>
      <T x={7.3} y={1.9} t={0.4} a="start">{`${v.nom} : ${{ moelle: 'moelle rouge', sang: 'sang', thymus: 'thymus', ganglion: 'ganglion', tissu: 'peau' }[r.lieu]}`}</T>
      {v.etapes.map(([l, a, b], i) => <g key={i}><rect x={7.3 + a * 8.2} y="2.25" width={(b - a) * 8.2 - 0.06} height="0.5" rx="0.08" fill={m.u >= a && m.u <= b ? COULEUR[m.voyageur] : '#dfe5ee'} /><T x={7.3 + ((a + b) / 2) * 8.2} y={2.6} t={0.25} c={m.u >= a && m.u <= b ? '#fff' : '#33445e'}>{{ moelle: 'moelle', sang: 'sang', thymus: 'thymus', ganglion: 'ganglion', tissu: 'peau' }[l]}</T></g>)}
      <T x={7.3} y={3.7} t={0.4} a="start">Organe primaire ou secondaire ?</T>
      {LISTE_ORGANES.map((o, i) => { const f = m.tri[o]; const juste = f === ORGANES[o].famille; const yy = 4.0 + i * 0.98; return <g key={o}><rect x="7.3" y={yy} width="8.2" height="0.86" rx="0.12" fill={m.triVu ? (juste ? '#d6f3dd' : '#fbdfd6') : '#fdfbf4'} stroke={m.organe === o ? '#e0a100' : '#c9d3e0'} strokeWidth="0.05" /><g {...q(o)}><rect x="7.3" y={yy} width="4.5" height="0.86" fill="transparent" /><T x={7.55} y={yy + 0.55} t={0.34} a="start">{ORGANES[o].nom}</T></g><g onClick={() => actions.trier(o, f === 'primaire' ? 'secondaire' : 'primaire')} style={ptr}><rect x="12.1" y={yy + 0.12} width="3.2" height="0.62" rx="0.3" fill={f ? COULEUR[f] : '#c6cedb'} /><T x={13.7} y={yy + 0.55} t={0.33} c={f ? '#fff' : '#41506a'}>{f || 'à choisir'}</T></g></g>; })}
    </>
  );
}
// ——— Comptage
function Comptage({ m, r, actions }) {
  const i = Math.min(9, Math.floor(m.cases >= 10 ? 0 : m.cases)); const [X, Y, C] = [0.5, 1.7, 7.7]; const vus = m.cases === 0 ? [m.l, m.p] : r.vus;
  const rang = r.total ? [['lymphocytes', r.total.lymphocytes, NORMES.lymphocytes], ['phagocytes', r.total.phagocytes, NORMES.phagocytes], ['total', r.total.total, NORMES.total]] : null;
  return (
    <>
      <T x={X} y={1.45} t={0.38} a="start">{`Sang de ${PATIENTS[m.patient].nom}, case ${i + 1}`}</T>
      <g onClick={() => actions.voir('microscope-comptage')} style={ptr}><rect x={X} y={Y} width={C} height={C} fill="#f7f0ea" stroke={m.cases ? '#3c9a5e' : '#e0a100'} strokeWidth="0.1" />{[1, 2, 3].map((k) => <path key={k} d={`M${X + (k * C) / 4} ${Y}V${Y + C}M${X} ${Y + (k * C) / 4}H${X + C}`} stroke="#28406033" strokeWidth="0.03" />)}{cellulesCase(m.patient, i).map((c, k) => <Globule key={k} type={c.type} x={X + c.x * C} y={Y + c.y * C} R={C * 0.079 * c.t} a={c.a} />)}</g>
      {LISTE_PATIENTS.map((p, k) => <g key={p} onClick={() => actions.patient(p)} style={ptr}><rect x={8.7 + k * 1.78} y="1.15" width="1.66" height="0.62" rx="0.3" fill={p === m.patient ? '#1553c1' : '#e6edf7'} /><T x={9.53 + k * 1.78} y={1.57} t={0.31} c={p === m.patient ? '#fff' : '#10233f'}>{PATIENTS[p].nom}</T></g>)}
      {lignes(`Signes : ${PATIENTS[m.patient].signes}.`, 40).map((t, k) => <T key={k} x={8.7} y={2.3 + k * 0.4} t={0.29} a="start">{t}</T>)}
      {[['lymphocyte', 'l', 'lymphocyte', 'un gros noyau rond'], ['polynucleaire', 'p', 'phagocyte', 'noyau en morceaux, ou en haricot']].map(([t, k, n, d], j) => <g key={k} onClick={() => actions.plus(k)} style={ptr}><rect x="8.7" y={3.15 + j * 1.3} width="6.95" height="1.16" rx="0.15" fill="#fdfbf4" stroke="#c9d3e0" strokeWidth="0.05" /><Globule type={t} x={9.35} y={3.73 + j * 1.3} R={0.42} /><T x={10} y={3.65 + j * 1.3} t={0.34} a="start">{n}</T><T x={10} y={4.05 + j * 1.3} t={0.25} a="start" g={500}>{d}</T><T x={15.3} y={3.88 + j * 1.3} t={0.5} a="end" c="#1553c1">{vus[j]}</T></g>)}
      <T x={8.7} y={6.25} t={0.3} a="start">{rang ? 'par mm³ de sang (repère vert : valeurs normales)' : m.cases ? 'cellules vues jusqu’ici' : 'touche un modèle : + 1'}</T>
      {rang?.map(([n, v, [a, b]], k) => { const E = (x) => 11.1 + Math.min(1, x / 17000) * 4.5; const y = 6.75 + k * 0.85; const hors = v < a || v > b; return <g key={n}><T x={8.7} y={y + 0.08} t={0.3} a="start">{n}</T><rect x={E(a)} y={y - 0.26} width={E(b) - E(a)} height="0.42" fill="#bfe8cb" /><path d={`M11.1 ${y + 0.16}H15.6`} stroke="#5b6b84" strokeWidth="0.03" /><rect x={E(v) - 0.05} y={y - 0.36} width="0.1" height="0.62" fill={hors ? '#c9281c' : '#10233f'} /><T x={Math.min(15.1, Math.max(11.5, E(v)))} y={y + 0.48} t={0.27} c={hors ? '#c9281c' : '#10233f'}>{nombre(v)}</T></g>; })}
      {!rang && Array.from({ length: 10 }, (_, k) => <rect key={k} x={8.9 + (k % 5) * 0.95} y={6.6 + Math.floor(k / 5) * 0.95} width="0.9" height="0.9" fill={k < Math.floor(m.cases) ? '#cfeed8' : '#f3ede8'} stroke="#3d5878" strokeWidth="0.03" />)}
    </>
  );
}
// ——— Greffe
const SERIE = [['phagocytes', '#8d4ac9', 'phagocytes'], ['B', '#2f72d0', 'lymphocytes B'], ['T', '#d9701a', 'lymphocytes T']];
function Repere({ x0, y0, l, h, max, pas, n, titre, haut, children }) {
  return <g><rect x={x0} y={y0} width={l} height={h} fill="#fbfdff" stroke="#9fb0c8" strokeWidth="0.03" />{Array.from({ length: Math.floor(max / pas) + 1 }, (_, i) => <g key={i}><path d={`M${x0 + (i * pas * l) / max} ${y0}V${y0 + h}`} stroke="#dbe4ef" strokeWidth="0.02" /><T x={x0 + (i * pas * l) / max} y={y0 + h + 0.38} t={0.26}>{i * pas}</T></g>)}{n.map((v) => <g key={v}><path d={`M${x0} ${y0 + h - (v / haut) * h}H${x0 + l}`} stroke="#dbe4ef" strokeWidth="0.02" /><T x={x0 - 0.1} y={y0 + h - (v / haut) * h + 0.09} t={0.25} a="end">{v}</T></g>)}<T x={x0 + l} y={y0 + h + 0.75} t={0.27} a="end">{titre}</T>{children}</g>;
}
function Greffe({ m, r, actions }) {
  const [x0, y0, l, h] = [8.9, 2.0, 6.7, 4.4]; const cartes = [['rayons', 'moelle rouge', m.lot.rayons ? 'détruite' : 'intacte', !m.lot.rayons], ['moelle', 'greffe de moelle', m.lot.moelle ? 'oui' : 'non', !m.lot.moelle], ['thymus', 'thymus', m.lot.thymus ? 'présent' : 'ôté', !m.lot.thymus]];
  const jours = Array.from({ length: Math.floor(m.j) + 1 }, (_, i) => i); if (jours.at(-1) !== m.j) jours.push(m.j); const vivant = Math.round(r.moelle * 16);
  return (
    <>
      <g onClick={() => actions.voir('souris-greffe')} style={ptr}><path d="M7 5.4C8.4 5.6 8.3 4.4 7.6 4.3" fill="none" stroke="#c99a90" strokeWidth="0.14" strokeLinecap="round" /><path d="M1.5 5.5C1.7 4.4 2.6 4.1 3.4 4.2C4.3 2.7 7.2 3 7.2 5.2C7.2 6.1 6.6 6.3 5.8 6.3H2.8C2.2 6.3 1.3 6 1.5 5.5Z" fill="#fbfaf7" stroke="#6b6f7c" strokeWidth="0.06" /><circle cx="3.05" cy="4.15" r="0.42" fill="#f3b9b4" stroke="#6b6f7c" strokeWidth="0.05" /><circle cx="2.15" cy="5" r="0.1" fill="#c22f38" /><circle cx="1.5" cy="5.5" r="0.09" fill="#d98a86" /><path d="M5.3 5.9L6.3 6.05" stroke="#f3e6c6" strokeWidth="0.22" strokeLinecap="round" /></g>
      <path d="M5.8 6L6.5 6.9M4.2 5.4L2.4 6.9" stroke="#7c8ca4" strokeWidth="0.04" strokeDasharray="0.1 0.08" />
      <circle cx="2.1" cy="8.2" r="1.35" fill="#f9d5cd" stroke="#8b2a24" strokeWidth="0.07" />{Array.from({ length: 12 }, (_, i) => { const a = i * 2.4; const q = 1.1 * Math.sqrt((i + 0.4) / 12); return <circle key={i} cx={2.1 + Math.cos(a) * q} cy={8.2 + Math.sin(a) * q} r="0.17" fill="#e4675b" />; })}
      {SERIE.flatMap(([k, c], s) => Array.from({ length: Math.round(r.sang[k] / 25) }, (_, i) => { const a = i * 1.571 + s * 0.52; const q = 0.42 + 0.27 * s; return <Globule key={`${k}${i}`} type={s ? 'lymphocyte' : 'polynucleaire'} x={2.1 + Math.cos(a) * q * 1.15} y={8.2 + Math.sin(a) * q * 1.15} R={0.19} teinte={c} />; }))}<T x={2.1} y={9.88} t={0.28}>son sang</T>
      <circle cx="6.4" cy="8.2" r="1.35" fill="#b9474a" stroke="#8b2a24" strokeWidth="0.07" />{Array.from({ length: vivant }, (_, i) => { const a = i * 2.4; const q = 1.12 * Math.sqrt((i + 0.4) / 16); return <Globule key={i} type="monocyte" x={6.4 + Math.cos(a) * q} y={8.2 + Math.sin(a) * q} R={0.2} a={i} />; })}<path d="M5.15 7.9C5.9 7.7 6.5 8.2 7.65 7.9M5.4 9C6 8.8 6.8 9.1 7.4 8.9" stroke="#f3e6c6" strokeWidth="0.15" fill="none" /><T x={6.4} y={9.88} t={0.28}>dans son os</T>
      {cartes.map(([k, t, e, v], i) => <g key={k} onClick={() => actions.lot({ [k]: v })} style={ptr}><rect x="0.4" y={1.15 + i * 0.62} width="5.4" height="0.54" rx="0.1" fill="#fdfbf4" stroke="#1553c1" strokeWidth="0.04" /><T x={0.6} y={1.53 + i * 0.62} t={0.3} a="start">{t}</T><T x={5.6} y={1.53 + i * 0.62} t={0.3} a="end" c={(k === 'rayons' ? m.lot.rayons : k === 'moelle' ? m.lot.moelle : !m.lot.thymus) ? '#c2471b' : '#2f7d32'}>{e}</T></g>)}
      <Repere x0={x0} y0={y0} l={l} h={h} max={DUREE_GREFFE} pas={10} n={[0, 50, 100]} haut={120} titre="jours après le traitement">{SERIE.map(([k, c], i) => <path key={k} d={trace(jours.map((j) => [x0 + (j * l) / DUREE_GREFFE, y0 + h - (sang(m.lot, j)[k] / 120) * h]))} fill="none" stroke={c} strokeWidth={0.17 - i * 0.045} strokeLinejoin="round" />)}</Repere>
      <T x={x0} y={1.75} t={0.28} a="start">globules blancs du sang, en % du nombre normal</T>
      {SERIE.map(([k, c, t], i) => <g key={k}><rect x="8.9" y={7.6 + i * 0.5} width="0.4" height="0.22" fill={c} /><T x={9.45} y={7.8 + i * 0.5} t={0.29} a="start">{`${t} : ${fr(r.sang[k], 0)} %`}</T></g>)}
      <g onClick={() => actions.tester()} style={ptr}><rect x="8.9" y="9.12" width="6.7" height="0.62" rx="0.3" fill={m.teste ? { bonne: '#cfeed8', partielle: '#fdeec4', nulle: '#fbdfd6' }[r.reponse.defense] : '#1553c1'} /><T x={12.25} y={9.54} t={0.31} c={m.teste ? '#10233f' : '#fff'}>{m.teste ? `jour ${fr(m.j, 0)} : défense ${r.reponse.defense}` : 'Injecter le microbe affaibli'}</T></g>
    </>
  );
}
// ——— Ganglion
const COURBES = [['microbes', '#d99a00', 'microbes'], ['lymphocytes', '#6a55d0', 'lymphocytes'], ['anticorps', '#1f8fd0', 'anticorps']];
const CELLULES = (() => { const l = []; FOLLICULES.forEach(([x, y, R], f) => { for (let i = 0; i < 14; i++) { const a = i * 2.4 + f; const q = R * 0.92 * Math.sqrt((i + 0.5) / 14); l.push(['B', x + Math.cos(a) * q, y + Math.sin(a) * q, i / 14]); } }); for (let i = 0; i < 150; i++) { const a = i * 2.39996; const [x, y] = surCoupe(a, 0.16 + 0.5 * Math.sqrt((i + 0.5) / 150)); if (partieEn(x, y) === 'zoneT') l.push(['T', x, y, (i * 0.37) % 1]); } return l; })();
function Gang({ m, r, actions }) {
  const E = 2.15 * (0.8 + 0.2 * r.g.lymphocytes); const [CX, CY] = [3.75, 4.85]; const P = ([x, y]) => [CX + x * E, CY - y * E]; const contour = (k) => trace(Array.from({ length: 73 }, (_, i) => P(surCoupe((i / 72) * TAU, k))), 'Z'); const g = r.g; const part = 0.3 + 0.7 * g.lymphocytes; const [x0, y0, l, h] = [8.9, 1.75, 6.7, 3.2]; const u = 1.75; const d = g.diametre * u;
  const q = (id) => ({ onClick: () => actions.partie(id), style: ptr }); const t = []; for (let x = 0; x < m.t; x += 0.25) t.push(x); t.push(m.t);
  return (
    <>
      <g {...q('arrivee')}>{ARRIVEES.map((a) => { const [p, v] = [P(surCoupe(a, 1.5)), P(surCoupe(a, 0.95))]; return <g key={a}><path d={trace([p, v])} stroke="#a8cf8a" strokeWidth="0.3" strokeLinecap="round" />{m.malade && [0.2, 0.5, 0.8].map((k, i) => g.microbes > 0.1 + i * 0.25 && <circle key={k} cx={p[0] + (v[0] - p[0]) * k} cy={p[1] + (v[1] - p[1]) * k} r="0.075" fill={COULEUR.microbe} stroke="#8a5a00" strokeWidth="0.015" />)}</g>; })}</g>
      <g {...q('sortie')}><path d={trace([P([0.5, 0]), P([1.62, 0])])} stroke="#a8cf8a" strokeWidth="0.42" strokeLinecap="round" />{Array.from({ length: Math.round(g.anticorps * 6) }, (_, i) => { const [x, y] = P([0.75 + i * 0.15, 0.04 * (i % 2 ? 1 : -1)]); return <path key={i} d={`M${x} ${y + 0.12}V${y}M${x} ${y}L${x - 0.08} ${y - 0.11}M${x} ${y}L${x + 0.08} ${y - 0.11}`} stroke="#1f7fd8" strokeWidth="0.045" />; })}</g>
      <path d={contour(1)} fill="#d8b48a" stroke="#9a7347" strokeWidth="0.05" {...q('capsule')} /><path d={contour(0.96)} fill="#f3ddd6" {...q('macrophages')} /><path d={contour(0.88)} fill="#cdb7e0" {...q('zoneT')} />
      {FOLLICULES.map(([x, y, R]) => <circle key={x} cx={P([x, y])[0]} cy={P([x, y])[1]} r={R * E} fill="#a58fd8" {...q('follicules')} />)}
      <g pointerEvents="none">{CELLULES.map(([k, x, y, s], i) => s < part && <circle key={i} cx={P([x, y])[0]} cy={P([x, y])[1]} r="0.055" fill={k === 'B' ? '#2f62c8' : '#e07a22'} />)}{Array.from({ length: Math.round(16 * (0.3 + 0.7 * g.macrophages)) }, (_, i) => { const [x, y] = P(surCoupe(0.8 + ((i * 7) % 16) * 0.31, 0.92)); return <circle key={i} cx={x} cy={y} r="0.11" fill="#e3a9e0" stroke="#8a3f8c" strokeWidth="0.03" />; })}</g>
      {m.partie && <path d={{ capsule: contour(0.985), macrophages: contour(0.92), zoneT: contour(0.55) }[m.partie] ?? ''} fill="none" stroke="#e0a100" strokeWidth="0.09" />}
      <T x={0.5} y={9.05} t={0.3} a="start" c="#2f62c8">● lymphocytes B</T><T x={3.0} y={9.05} t={0.3} a="start" c="#c2620f">● lymphocytes T</T><T x={5.5} y={9.05} t={0.3} a="start" c="#8a3f8c">● macrophages</T>
      <T x={0.5} y={9.65} t={0.29} a="start">{m.partie ? PARTIES[m.partie].nom : 'Touche une partie du ganglion.'}</T>
      <Repere x0={x0} y0={y0} l={l} h={h} max={DUREE_GANGLION} pas={2} n={[0, 50, 100]} haut={100} titre="jours">{COURBES.map(([k, c]) => <path key={k} d={trace(t.map((x) => [x0 + (x * l) / DUREE_GANGLION, y0 + h - ganglion(m.malade, x)[k] * h]))} fill="none" stroke={c} strokeWidth="0.09" />)}</Repere>
      {COURBES.map(([k, c, n], i) => <T key={k} x={8.9 + i * 2.35} y={1.5} t={0.29} a="start" c={c}>{n}</T>)}
      <T x={8.9} y={6.4} t={0.34} a="start">{`Vrai ganglion, jour ${fr(m.t, 0)} : ${fr(g.diametre, 1)} cm`}</T>
      <g onClick={() => actions.mesurer()} style={ptr}><rect x="8.7" y="8.55" width="6.9" height="0.6" fill="#dfe5ea" stroke="#7d8a99" strokeWidth="0.03" />{Array.from({ length: 36 }, (_, i) => <path key={i} d={`M${9.1 + (i * u) / 10} 8.55V${8.55 + (i % 10 ? 0.18 : 0.34)}`} stroke="#1c2d44" strokeWidth="0.025" />)}{[0, 1, 2, 3].map((i) => <T key={i} x={9.1 + i * u} y={9.1} t={0.22}>{i}</T>)}<path d={`M9.1 8.55V6.75L8.8 7V8.55ZM${9.1 + d} 8.55V6.75L${9.4 + d} 7V8.55Z`} fill="#aab6c2" stroke="#5c6875" strokeWidth="0.03" /><ellipse cx={9.1 + d / 2} cy="7.65" rx={d / 2} ry={Math.min(0.85, d * 0.36)} fill="#d9a77f" stroke="#8f6238" strokeWidth="0.05" /><T x={15.55} y={9.6} t={0.26} a="end">cm</T></g>
    </>
  );
}
const PLANCHES = { corps: Corps, comptage: Comptage, greffe: Greffe, ganglion: Gang };
const TITRES = { corps: 'Les organes de défense', comptage: 'Compter les globules blancs', greffe: 'Souris : moelle rouge et thymus', ganglion: 'Un ganglion pendant une angine' };
export default function Vue2D({ store, actions }) {
  const m = useStore(store, (s) => s.montage); const r = useStore(store, (s) => s.resultat); const P = PLANCHES[m.poste];
  return (
    <div className="fg2"><svg className="gf-feuille" viewBox="0 0 16 10" role="img" aria-label={`${TITRES[m.poste]}. ${r.message}`}><rect width="16" height="10" fill="#fffdf6" /><T x={0.4} y={0.75} t={0.46} a="start">{TITRES[m.poste]}</T><P m={m} r={r} actions={actions} /></svg></div>
  );
}
