'use client';
// Vue 2D : maquettes, éruption, coupe du volcan, produits, carte du monde.
import { useStore } from 'zustand';
import { fr } from '@/lab-engine/core/atelier';
import { AUTRES, DUREE_MAQUETTE, ETATS, JOURS, MAMELLES, PARTIES, PHASES, PRODUITS, STYLES, VOLCANS, activite, aTrouver, avanceLave, dome, gonflement, phase, seismes, volcan } from '@/lab-engine/models/volcan/modele';
import { LIMITES_PLAQUES } from '@/lab-engine/models/planete/plaques';
import { TERRES } from '../optique/terres';
import { useTic } from '../paillasse/horloge';

const T = ({ x, y, t = 0.38, a = 'middle', c = '#16203a', g = 600, children }) => <text x={x} y={y} fontSize={t} textAnchor={a} fill={c} fontWeight={g}>{children}</text>;
const cap = (t) => t[0].toUpperCase() + t.slice(1);
function Maquette({ m, r }) {
  const u = m.secondes / DUREE_MAQUETTE;
  const c = m.pate === 'fluide' ? '#d3301f' : '#d8993a';
  const l = (r.distance / 36) * 3.4 * u;
  const jet = m.comprimes && u > 0.1 && u < 0.95 ? (r.hauteurMaquette / 30) * 3 : 0;
  return (
    <>
      <path d="M1.2 7Q4.2 6.4 5.1 4.4H5.9Q6.8 6.4 9.8 7Z" fill="#8b7a6b" stroke="#4a3f38" strokeWidth="0.06" /><path d="M5.35 4.4V7H5.65V4.4Z" fill={c} />
      {[-1, 1].map((s) => <path key={s} d={`M5.5 4.4Q${5.5 + s * l * 0.35} ${4.45 + l * 0.42} ${5.5 + s * l} ${4.4 + Math.min(2.4, l * 0.95)}`} stroke={c} strokeWidth={m.pate === 'fluide' ? 0.22 : 0.4} strokeLinecap="round" fill="none" />)}
      {m.pate === 'epaisse' && !m.comprimes && <ellipse cx="5.5" cy="4.35" rx={0.25 + 0.4 * u} ry={0.1 + 0.55 * u} fill={c} />}
      {jet > 0 && [-0.9, -0.5, -0.15, 0.2, 0.55, 0.95].map((k, i) => <path key={k} d={`M5.5 4.3Q${5.5 + k * jet * 0.4} ${4.3 - jet * (0.7 + 0.25 * (i % 2))} ${5.5 + k * jet * 0.9} ${4.3 - jet * 0.35}`} stroke={c} strokeWidth="0.08" fill="none" strokeDasharray="0.16 0.14" />)}
      <path d="M11 7V4" stroke="#8a6b2c" strokeWidth="0.1" />{[0, 10, 20, 30].map((v) => <g key={v}><path d={`M10.8 ${7 - v / 10}H11.2`} stroke="#8a6b2c" strokeWidth="0.06" /><T x={11.4} y={7.1 - v / 10} a="start" t={0.32}>{`${v} cm`}</T></g>)}
      <T x={0.6} y={8} a="start" g={800} c="#1553c1">{m.pate === 'fluide' ? 'sirop fluide' : 'purée épaisse'}</T><T x={0.6} y={8.6} a="start" t={0.34}>{m.comprimes ? `gaz : ${m.comprimes} comprimé${m.comprimes > 1 ? 's' : ''}` : 'sans gaz'}</T><T x={0.6} y={9.15} a="start" t={0.32}>{u >= 1 ? `coulée ${r.distance} cm, jets ${r.hauteurMaquette} cm` : `${fr(m.secondes, 0)} s`}</T>
    </>
  );
}
function Eruption({ m, r }) {
  const act = activite(m.silice, m.gaz, m.jour);
  const lave = avanceLave(m.silice, m.gaz, m.jour);
  const d = dome(m.silice, m.gaz, m.jour);
  const ex = r.genre === 'explosif';
  const y0 = ex ? 3.9 : 4.9;
  const X = (j) => 8.9 + (j / JOURS) * 5;
  const Y = (v) => 6.2 - (v / 100) * 3.8;
  const n = Math.max(1, Math.round(m.jour * 3));
  const pts = Array.from({ length: n + 1 }, (_, i) => (m.jour * i) / n);
  return (
    <>
      {ex && act > 0 && <g fill="#77706b" opacity={0.35 + 0.6 * act}>{[[0, 0.3, 0.35], [-0.2, 0.9, 0.5], [0.3, 1.4, 0.6], [-0.5, 1.9, 0.75], [0.6, 2, 0.8], [1.4, 1.8, 0.6]].map(([x, y, k], i) => <circle key={i} cx={4.2 + x * act} cy={y0 - y * act} r={k * (0.4 + 0.6 * act)} />)}</g>}
      <path d={ex ? 'M0.8 6.8Q3.1 6.2 3.8 3.9H4.6Q5.3 6.2 7.6 6.8Z' : 'M0.6 6.8Q3 6.1 3.8 4.9H4.6Q5.4 6.1 7.8 6.8Z'} fill={ex ? '#8b8178' : '#5b4a40'} />
      {!ex && lave > 0 && [-1, 1].map((s) => <path key={s} d={`M4.2 ${y0}Q${4.2 + s * 1.2 * lave} ${y0 + 1.3 * lave} ${4.2 + s * 3 * lave} ${y0 + 1.85 * lave}`} stroke="#ff6a1a" strokeWidth="0.2" fill="none" strokeLinecap="round" />)}
      {d > 0 && <ellipse cx="4.2" cy={y0} rx={0.2 + 0.25 * d} ry={0.1 + 0.4 * d} fill="#6b3a2c" stroke="#ff6a1a" strokeWidth="0.05" />}
      {r.style === 'nuee' && act > 0.1 && <path d={`M4.5 ${y0 + 0.3}Q5.6 5.1 ${4.6 + 2.6 * act} 6.3Q6.2 6.9 5.2 5.9Z`} fill="#a59c92" />}
      {r.style === 'fontaine' && act > 0 && [-0.4, -0.15, 0.15, 0.4].map((k) => <path key={k} d={`M4.2 ${y0}Q${4.2 + k} ${y0 - 1.6 * act} ${4.2 + k * 2} ${y0 + 0.2}`} stroke="#ff9a2e" strokeWidth="0.08" fill="none" />)}
      <path d="M8.9 2.4V6.2H13.9" fill="none" stroke="#16203a" strokeWidth="0.06" />{[0, 6, 12, 18, 24, 30].map((v) => <T key={v} x={X(v)} y={6.6} t={0.3}>{v}</T>)}<T x={13.9} y={7.05} a="end" t={0.32}>jours</T>
      <path d={pts.map((j, i) => `${i ? 'L' : 'M'}${X(j)} ${Y(seismes(j))}`).join('')} fill="none" stroke="#d6452a" strokeWidth="0.1" /><path d={pts.map((j, i) => `${i ? 'L' : 'M'}${X(j)} ${Y(gonflement(j, m.gaz))}`).join('')} fill="none" stroke="#1f7fc4" strokeWidth="0.1" />
      <T x={9} y={1.55} a="start" t={0.32} c="#d6452a">séismes par jour</T><T x={9} y={2.05} a="start" t={0.32} c="#1f7fc4">sol gonflé (cm)</T>
      <T x={0.6} y={8} a="start" g={800} c="#1553c1">{`Jour ${fr(m.jour, 0)} : ${PHASES[phase(m.jour)]}`}</T><T x={0.6} y={8.6} a="start" t={0.32}>{m.jour >= 12 ? STYLES[r.style] : `silice ${m.silice} %, gaz ${m.gaz} %`}</T>{m.evacue !== null && <T x={0.6} y={9.15} a="start" t={0.32} c="#14532d">{`village évacué au jour ${m.evacue}`}</T>}
    </>
  );
}
function Coupe({ m, actions }) {
  const c = aTrouver(m);
  const P = (id) => ({ onClick: () => actions.toucherPartie(id), style: { cursor: 'pointer' } });
  const nom = (id, x, y, a = 'start') => m.trouves.includes(id) && <T x={x} y={y} a={a} t={0.34} g={800}>{PARTIES.find((q) => q.id === id).nom}</T>;
  return (
    <>
      <rect x="0.8" y="5" width="13.2" height="3" fill="#a88b66" /><g {...P('cone')}><path d="M2 5Q6 4.2 7.1 1.9H7.9Q9 4.2 13 5Z" fill="#6b5a4c" /><path d="M3.2 5Q6.4 4.2 7.2 2.6H7.8Q8.600 4.2 11.8 5ZM4.6 5Q6.8 4.3 7.3 3.4H7.7Q8.2 4.3 10.4 5Z" fill="none" stroke="#c9b196" strokeWidth="0.12" /></g>
      <g {...P('coulee')}><path d="M7.1 1.95Q5.9 4.2 2.4 4.95" fill="none" stroke="#ff6a1a" strokeWidth="0.26" strokeLinecap="round" /></g>
      <g {...P('chambre')}><ellipse cx="7.5" cy="6.9" rx="2.3" ry="0.8" fill="#ff5a1a" stroke="#8b2f14" strokeWidth="0.08" /></g>
      <g {...P('cheminee')}><path d="M7.35 6.3V2H7.65V6.3Z" fill="#ff7a2a" stroke="#8b2f14" strokeWidth="0.05" /></g>
      <g {...P('secondaire')}><path d="M7.6 5.3Q9 4.9 10.3 3.9" fill="none" stroke="#ff7a2a" strokeWidth="0.18" /><path d="M9.9 4.35L10.2 3.75H10.55L11 4.5Z" fill="#4f3f39" /></g>
      <g {...P('cratere')}><path d="M7 1.8Q7.5 2.4 8 1.8" fill="none" stroke="#2b1d17" strokeWidth="0.2" /><rect x="6.9" y="1.4" width="1.2" height="0.7" fill="transparent" /></g>
      {nom('chambre', 10, 7)}{nom('cheminee', 7.85, 5.75)}{nom('cratere', 8.3, 1.75)}{nom('cone', 5.3, 2.6, 'end')}{nom('coulee', 3.6, 3.7, 'end')}{nom('secondaire', 11, 3.7)}
      <T x={0.6} y={8.7} a="start" g={800} c="#1553c1">{c ? `Touche : ${c.nom}` : 'Volcan complet'}</T><T x={0.6} y={9.3} a="start" t={0.34}>{`${m.trouves.length} sur ${PARTIES.length}`}</T>
    </>
  );
}
function Produits({ m, r, actions }) {
  return (
    <>
      {Object.entries(ETATS).map(([b, n], i) => <g key={b} onClick={() => actions.ranger(b)} style={{ cursor: 'pointer' }}><rect x={0.7 + i * 4.5} y="1.2" width="4.2" height="3.6" rx="0.2" fill="#eef3fa" stroke={['#7d6656', '#d9541e', '#6f94b8'][i]} strokeWidth="0.1" /><T x={2.8 + i * 4.5} y={1.85} g={800}>{cap(n)}</T>{PRODUITS.filter((x) => m.bacs[x.id] === b).map((x, j) => <T key={x.id} x={2.8 + i * 4.5} y={2.5 + j * 0.5} t={0.34} c={x.etat === b ? '#1c7a43' : '#c2431d'}>{x.nom}</T>)}</g>)}
      {PRODUITS.map((x, i) => <g key={x.id} onClick={() => actions.produit(x.id)} style={{ cursor: 'pointer' }}><rect x={0.7 + (i % 4) * 3.38} y={5.4 + Math.floor(i / 4) * 0.85} width="3.2" height="0.7" rx="0.15" fill={m.produit === x.id ? '#ffe9ad' : '#fff'} stroke={m.bacs[x.id] ? (m.bacs[x.id] === x.etat ? '#1c7a43' : '#c2431d') : '#9db0c6'} strokeWidth="0.06" /><T x={2.3 + (i % 4) * 3.38} y={5.86 + Math.floor(i / 4) * 0.85} t={0.31}>{x.nom}</T></g>)}
      <T x={0.6} y={8.5} a="start" g={800} c="#1553c1">{`${r.produits} sur ${PRODUITS.length} bien rangés`}</T>
    </>
  );
}
export const [LX, LY] = [(l) => 7.4 + (l / 360) * 13.2, (l) => 4.4 - (l / 180) * 6.6];
const CONTINENTS = TERRES.map((t) => { let s = ''; for (let i = 0; i < t.length; i += 2) s += `${i && Math.abs(t[i] - t[i - 2]) < 180 ? 'L' : 'M'}${LX(t[i]).toFixed(2)} ${LY(t[i + 1]).toFixed(2)}`; return s; }).join('');
export const Continents = () => <><rect x="0.8" y="1.1" width="13.2" height="6.6" fill="#cfe4f1" /><path d={CONTINENTS} fill="#b9cc94" stroke="#6f8457" strokeWidth="0.025" /></>;
export const Plaques = () => <path d={LIMITES_PLAQUES.map((l) => l.map(([a, b], i) => `${i ? 'L' : 'M'}${LX(a)} ${LY(b)}`).join('')).join('')} fill="none" stroke="#d11f4a" strokeWidth="0.07" />;
function Monde({ m, r, actions }) {
  const v = volcan(m.volcan);
  const g = m.genres[v.id];
  return (
    <>
      <Continents />{m.plaques && <Plaques />}
      {AUTRES.map(([a, b], i) => <path key={i} d={`M${LX(a) - 0.07} ${LY(b) + 0.05}L${LX(a)} ${LY(b) - 0.09}L${LX(a) + 0.07} ${LY(b) + 0.05}Z`} fill="#d8402b" />)}<circle cx={LX(MAMELLES.lon)} cy={LY(MAMELLES.lat)} r="0.07" fill="#1c8f4d" />
      {VOLCANS.map((x) => { const q = m.genres[x.id]; return <g key={x.id} onClick={() => actions.volcan(x.id)} style={{ cursor: 'pointer' }}><path d={`M${LX(x.lon) - 0.2} ${LY(x.lat) + 0.14}L${LX(x.lon)} ${LY(x.lat) - 0.24}L${LX(x.lon) + 0.2} ${LY(x.lat) + 0.14}Z`} fill={q ? (q === x.genre ? (q === 'effusif' ? '#ff7a1a' : '#b0263a') : '#8a8f98') : '#ffd23c'} stroke={m.volcan === x.id ? '#16203a' : '#7a5a00'} strokeWidth={m.volcan === x.id ? 0.08 : 0.03} /></g>; })}
      <T x={0.6} y={8.4} a="start" g={800} c="#1553c1">{v.nom}</T><T x={0.6} y={8.95} a="start" t={0.32}>{g ? (g === v.genre ? g : 'à revoir') : v.pays}</T><T x={0.6} y={9.5} a="start" t={0.32}>{`${r.volcans} sur ${VOLCANS.length} classés`}</T>
    </>
  );
}
export default function Vue2D({ store, actions }) {
  const m = useStore(store, (s) => s.montage);
  const r = useStore(store, (s) => s.resultat);
  useTic(m.marche, (dt) => actions.passer(dt));
  const V = { maquette: Maquette, eruption: Eruption, coupe: Coupe, produits: Produits, monde: Monde }[m.poste];
  return (
    <div className="fg2">
      <svg className="gf-feuille" viewBox="0 0 16 12" role="img" aria-label={{ maquette: 'Maquette de volcan', eruption: 'Éruption et mesures', coupe: 'Coupe d’un volcan', produits: 'Produits à ranger', monde: 'Carte des volcans' }[m.poste]}><V m={m} r={r} actions={actions} /></svg>
    </div>
  );
}
