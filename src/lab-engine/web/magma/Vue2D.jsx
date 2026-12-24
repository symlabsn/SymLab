'use client';
// Vue 2D : soufre et courbe, tri des roches, lame mince, bloc de croûte, granite altéré.
import { useStore } from 'zustand';
import { fr } from '@/lab-engine/core/atelier';
import { DUREE_MAGMA, DUREE_SOUFRE, ECHANTILLONS, MILIEUX, SORTIES, STRUCTURES, composition, cristallise, dureeExperience, minutes, sejourDit, tailleChambre, temperatureSoufre, usure } from '@/lab-engine/models/magma/modele';
import { couleurCristal, couleurFond, cristaux, lame } from '@/lab-engine/models/magma/lames';
import { useTic } from '../paillasse/horloge';

const T = ({ x, y, t = 0.38, a = 'middle', c = '#16203a', g = 600, children }) => <text x={x} y={y} fontSize={t} textAnchor={a} fill={c} fontWeight={g}>{children}</text>;
const cap = (t) => t[0].toUpperCase() + t.slice(1);
const Bas = ({ l }) => l.map((t, i) => t && <T key={i} x={0.6} y={8 + i * 0.58} a="start" t={i ? 0.32 : 0.38} g={i ? 600 : 800} c={i ? '#16203a' : '#1553c1'}>{t}</T>);
const etoile = (x, y, L, n) => Array.from({ length: n }, (_, i) => { const a = (i / n) * 6.283; return `M${x} ${y}L${x + L * Math.cos(a)} ${y + L * Math.sin(a)}`; }).join('');
function Soufre({ m, r }) {
  const u = cristallise(m.milieu, m.etuve, m.secondes);
  const D = dureeExperience(m.milieu);
  const X = (t) => 7.9 + (t / D) * 5.6;
  const Y = (t) => 6.6 - (t / 140) * 4.4;
  const n = Math.max(1, Math.round(m.secondes * 6));
  const L = (r.aiguilles / 6) * 2.1 * u;
  const G = r.aiguilles > 5 ? [[2.9, 3.6], [4.9, 5.1], [3.4, 5.7]] : Array.from({ length: 26 }, (_, i) => { const q = Math.sqrt((i + 0.5) / 26) * 1.95; return [3.8 + q * Math.cos(i * 2.4), 4.3 + q * Math.sin(i * 2.4)]; });
  return (
    <>
      <clipPath id="mg-s"><circle cx="3.8" cy="4.3" r="2.35" /></clipPath><circle cx="3.8" cy="4.3" r="2.35" fill={u > 0.5 && r.aiguilles ? '#efd65a' : '#d98a16'} stroke="#334155" strokeWidth="0.12" />
      {r.aiguilles > 0 && u > 0 && <g clipPath="url(#mg-s)">{G.map(([x, y], i) => <path key={i} d={etoile(x, y, L, 12)} stroke="#a77f0c" strokeWidth={r.aiguilles > 5 ? 0.09 : 0.05} />)}</g>}
      <path d="M7.9 2.2V6.6H13.6" fill="none" stroke="#16203a" strokeWidth="0.06" /><path d={`M7.9 ${Y(115)}H13.5`} stroke="#64748b" strokeWidth="0.05" strokeDasharray="0.2 0.14" /><T x={13.5} y={Y(115) - 0.12} a="end" t={0.3}>115 °C</T>
      {[0, 40, 80, 120].map((v) => <T key={v} x={7.75} y={Y(v) + 0.1} a="end" t={0.3}>{v}</T>)}{[0, 0.5, 1].map((k) => <T key={k} x={X(D * k)} y={7} t={0.3}>{fr(D * k, 2)}</T>)}<T x={13.6} y={7.45} a="end" t={0.32}>minutes</T><T x={7.9} y={1.85} a="start" t={0.32}>température (°C)</T>
      <path d={Array.from({ length: n + 1 }, (_, i) => { const t = (minutes(m.milieu, m.secondes) * i) / n; return `${i ? 'L' : 'M'}${X(t)} ${Y(temperatureSoufre(m.milieu, m.etuve, t))}`; }).join('')} fill="none" stroke="#d97706" strokeWidth="0.1" />
      <Bas l={[`${cap(MILIEUX[m.milieu])}${m.milieu === 'etuve' ? `, ${m.etuve} °C` : ''}`, m.secondes >= DUREE_SOUFRE ? (r.aiguilles ? `aiguilles de ${fr(r.aiguilles, 1)} mm` : 'aucun cristal visible') : `soufre à ${fr(r.temperature, 0)} °C`]} />
    </>
  );
}
function Tri({ m, r, actions }) {
  return (
    <>
      {Object.entries(STRUCTURES).map(([b, n], i) => <g key={b} onClick={() => actions.ranger(b)} style={{ cursor: 'pointer' }}><rect x={0.7 + i * 4.5} y="1.2" width="4.2" height="3.4" rx="0.2" fill="#eef3fa" stroke={['#8a6f5a', '#5f7f9f', '#3f4650'][i]} strokeWidth="0.1" /><T x={2.8 + i * 4.5} y={1.75} t={0.28} g={800}>{n}</T>{ECHANTILLONS.filter((x) => m.bacs[x.id] === b).map((x, j) => <T key={x.id} x={2.8 + i * 4.5} y={2.4 + j * 0.45} t={0.34} c={x.structure === b ? '#1c7a43' : '#c2431d'}>{x.nom}</T>)}</g>)}
      {ECHANTILLONS.map((x, i) => <g key={x.id} onClick={() => actions.roche(x.id)} style={{ cursor: 'pointer' }}><rect x={0.7 + (i % 4) * 3.38} y={5.2 + Math.floor(i / 4) * 0.85} width="3.2" height="0.7" rx="0.15" fill={m.roche === x.id ? '#ffe9ad' : '#fff'} stroke={m.bacs[x.id] ? (m.bacs[x.id] === x.structure ? '#1c7a43' : '#c2431d') : '#9db0c6'} strokeWidth="0.06" /><T x={2.3 + (i % 4) * 3.38} y={5.66 + Math.floor(i / 4) * 0.85} t={0.32}>{x.nom}</T></g>)}
      <T x={0.7} y={7.35} a="start" t={0.31}>{cap(ECHANTILLONS.find((x) => x.id === m.roche).note)}</T>
      <Bas l={[`${r.bienRanges} sur ${ECHANTILLONS.length} bien rangés`]} />
    </>
  );
}
const [CX, CY, R] = [7.6, 4.4, 3.05];
function Lame({ m, actions }) {
  const l = lame(m.lame);
  const ok = m.textures[m.lame];
  return (
    <>
      <clipPath id="mg-l"><circle cx="0" cy="0" r="1" /></clipPath>
      <g transform={`translate(${CX} ${CY}) scale(${R}) rotate(${-m.platine})`} clipPath="url(#mg-l)"><circle r="1" fill={couleurFond(m.lame, m.polarise)} onClick={() => actions.viser(3, 3)} />{cristaux(m.lame).map((c, i) => <polygon key={i} points={c.pts.map((v, k) => (k % 2 ? -v : v).toFixed(3)).join(' ')} fill={couleurCristal(c, m.polarise, m.platine)} stroke={m.polarise ? '#000' : '#5b4c3c'} strokeWidth={c.grand ? 0.006 : 0.002} onClick={() => actions.viser(...milieu(c.pts))} style={{ cursor: 'pointer' }} />)}</g>
      <circle cx={CX} cy={CY} r={R} fill="none" stroke="#1b1f25" strokeWidth="0.14" />
      <path d={`M10.95 7.3H${10.95 + (2 * R) / l.champ}`} stroke="#16203a" strokeWidth="0.09" /><T x={10.95} y={7.15} a="start" t={0.32}>1 mm</T>
      <Bas l={[m.lame === 'andesite' ? 'lame mystère' : `lame de ${l.nom}`, m.polarise ? 'lumière polarisée' : 'lumière naturelle', `platine : ${fr(m.platine, 0)}°`, ok && `texture ${ok}${ok === l.texture ? '' : ' : à revoir'}`]} />
    </>
  );
}
const milieu = (p) => { let [x, y] = [0, 0]; for (let i = 0; i < p.length; i += 2) { x += p[i]; y += p[i + 1]; } return [(2 * x) / p.length, (2 * y) / p.length]; };
function Croute({ m, r }) {
  const t = m.avance;
  const sort = m.sortie !== 'profondeur' && m.sejour < 100000;
  const u = Math.max(0, Math.min(1, (t - 4) / 2.4));
  const f = Math.max(0, Math.min(1, (t - 6.4) / 3.2));
  const [x, y] = !sort ? [8.8, 6.3] : u < 0.5 ? [8.8, 6.3 - 3.9 * (u / 0.5)] : [8.8 + (m.sortie === 'eau' ? 4 : 2) * (u / 0.5 - 1), 2.4 + (m.sortie === 'eau' ? 2.5 : 1.55) * (u / 0.5 - 1)];
  const k = Math.min(1, t / 4) * (m.sejour ? (tailleChambre(m.sejour) / 12) * 1.2 : 0);
  return (
    <>
      <path d="M5.6 4.2Q7.8 3.9 8.5 2.4H9.1Q9.8 3.9 11.6 4.1L13 5.1H14.2V7.4H5.6Z" fill="#a88b66" stroke="#6b5744" strokeWidth="0.05" /><path d="M11.8 4.25L13 5.1H14.2V4.25Z" fill="#6db3dc" /><ellipse cx="8.8" cy="6.3" rx="1.9" ry="0.65" fill="#ff6a1a" stroke="#8b2f14" strokeWidth="0.06" /><path d="M8.8 5.7V2.4" stroke="#ff7a2a" strokeWidth="0.16" />
      <circle cx={x} cy={y} r="0.28" fill={f > 0.6 ? '#3a3b40' : '#ffb000'} stroke="#fff" strokeWidth="0.09" />
      <clipPath id="mg-c"><circle cx="2.9" cy="4.3" r="1.9" /></clipPath><circle cx="2.9" cy="4.3" r="1.9" fill={f > 0.5 && sort ? (r.texture === 'vitreuse' ? '#1a1b20' : '#6f6660') : '#f08a3a'} stroke="#334155" strokeWidth="0.1" />
      <g clipPath="url(#mg-c)">{r.texture === 'grenue' && (f > 0 || m.sejour >= 100000) && Array.from({ length: 34 }, (_, i) => { const q = Math.sqrt((i + 0.5) / 34) * 1.85; const s = (m.sejour >= 100000 ? Math.min(1, t / 4) : f) * 0.62; return <rect key={i} x={2.9 + q * Math.cos(i * 2.4) - s / 2} y={4.3 + q * Math.sin(i * 2.4) - s / 2} width={s} height={s * 0.8} fill={(m.origine === 'claire' ? ['#efe6da', '#c9c6c1', '#dcb6a0', '#2a2522'] : ['#30352f', '#b9bbb0', '#4d5a3c', '#23251f'])[i % 4]} stroke="#5b4c3c" strokeWidth="0.02" />; })}
        {r.texture === 'microlitique' && f > 0 && Array.from({ length: 130 }, (_, i) => { const q = Math.sqrt((i + 0.5) / 130) * 1.85; const [a, b] = [2.9 + q * Math.cos(i * 2.4), 4.3 + q * Math.sin(i * 2.4)]; const w = 0.4 + ((i * 0.37) % 1) * 0.9; return <path key={i} d={`M${a} ${b}l${0.18 * f * Math.cos(w)} ${0.18 * f * Math.sin(w)}`} stroke="#efe6da" strokeWidth="0.03" />; })}
        {r.texture !== 'grenue' && k > 0 && [[2.2, 3.7], [3.6, 4], [2.7, 5.1], [3.7, 5.2], [2.9, 3.1]].map(([a, b], i) => <rect key={i} x={a - k / 2} y={b - k / 2} width={k} height={k * 0.7} fill="#f3ece0" stroke="#5b4c3c" strokeWidth="0.03" transform={`rotate(${i * 31} ${a} ${b})`} />)}</g>
      <Bas l={[t >= DUREE_MAGMA ? cap(r.nomRoche) : `chambre : ${sejourDit(m.sejour)}`, t >= DUREE_MAGMA ? `texture ${r.texture}` : SORTIES[m.sortie]]} />
    </>
  );
}
function Alteration({ m }) {
  const u = usure(m.ans);
  const c = composition(m.ans);
  return (
    <>
      <path d={`M${3.9 - 3 * u} 6.6Q3.9 ${6.6 - 2.6 * u} ${3.9 + 3 * u} 6.6Z`} fill="#e3bf8d" />
      {[[2.4, 5.8], [3.9, 5.8], [5.4, 5.8], [3.15, 4.3], [4.65, 4.3]].map(([x, y], i) => { const s = 1.46 * (1 - 0.34 * u); return <rect key={i} x={x - s / 2} y={y - s / 2 + 0.2 * u} width={s} height={s} rx={(s / 2) * Math.min(1, 0.05 + 1.4 * u)} fill={u > 0.5 ? '#cdae8c' : '#d9d0c6'} stroke="#7d6b5a" strokeWidth="0.05" />; })}
      {[['quartz', c.quartz, '#9fb0bf'], ['feldspath', c.feldspath, '#e0a987'], ['mica noir', c.mica, '#5b4330'], ['argile', c.argile, '#d8793a'], ['dissous', c.dissous, '#5fb2e6']].map(([n, v, k], i) => <g key={n}><T x={9.5} y={2.6 + i * 0.95} a="end" t={0.34}>{n}</T><rect x="9.7" y={2.3 + i * 0.95} width={(v / 60) * 3.4} height="0.42" fill={k} /><T x={9.85 + (v / 60) * 3.4} y={2.62 + i * 0.95} a="start" t={0.32}>{`${fr(v, 0)} %`}</T></g>)}
      <Bas l={[m.ans ? sejourDit(m.ans) : 'granite sain', m.lave ? 'arène lavée : quartz gardé' : u > 0.6 ? 'boules et arène' : u > 0.05 ? 'fissures' : 'roche dure']} />
    </>
  );
}
export default function Vue2D({ store, actions }) {
  const m = useStore(store, (s) => s.montage);
  const r = useStore(store, (s) => s.resultat);
  useTic(m.marche, (dt) => actions.passer(dt));
  const V = { soufre: Soufre, echantillons: Tri, lames: Lame, magma: Croute, alteration: Alteration }[m.poste];
  return (
    <div className="fg2">
      <svg className="gf-feuille" viewBox="0 0 16 12" role="img" aria-label={{ soufre: 'Soufre à la loupe et courbe de température', echantillons: 'Roches à ranger', lames: 'Lame mince', magma: 'Magma dans la croûte', alteration: 'Granite altéré' }[m.poste]}><V m={m} r={r} actions={actions} /></svg>
    </div>
  );
}
