'use client';
// Vue 2D : lieu d'action des méthodes, calendrier, cent couples, conseils.
import { useStore } from 'zustand';
import { CAS, FEMMES, METHODES, SITES, duree, joursFeconds, methode, ovulation } from '@/lab-engine/models/contraception/modele';
import { temperature } from '@/lab-engine/models/puberte/modele';
import { useTic } from '../paillasse/horloge';

const T = ({ x, y, t = 0.38, a = 'middle', c = '#16203a', g = 600, children }) => <text x={x} y={y} fontSize={t} textAnchor={a} fill={c} fontWeight={g}>{children}</text>;
const cap = (t) => t[0].toUpperCase() + t.slice(1);
const LIEUX = { entree: [5, 7.6], vagin: [5, 6.2], uterus: [5, 3], trompe: [7.2, 1.7], ovaire: [7.6, 3.7] };
function Methodes({ m, actions }) {
  const x = methode(m.methode);
  const rep = m.reponses[m.methode];
  const ok = rep === x.site;
  return (
    <>
      {[1, -1].map((s) => <g key={s} transform={`translate(5 0) scale(${s} 1)`}><path d="M0.9 2.2C2 1.3 3.6 1.4 3.7 2.6L3.4 3.3" fill="none" stroke="#e08d7c" strokeWidth="0.55" /><ellipse cx="2.6" cy="3.7" rx="0.75" ry="0.45" fill="#ecd9c2" stroke="#7c2d2a" strokeWidth="0.06" /></g>)}
      <path d="M3.6 2.1Q5 1.3 6.4 2.1Q6.4 4 5.6 5V7.6H4.4V5Q3.6 4 3.6 2.1Z" fill="#dd8279" stroke="#7c2d2a" strokeWidth="0.07" /><path d="M4 2.3Q5 2.1 6 2.3L5.2 4.6V5.2L5.35 7.6H4.65L4.8 5.2V4.6Z" fill="#a3121b" />
      {Object.entries(LIEUX).map(([s, [a, b]]) => <g key={s} onClick={() => actions.placer(s)} style={{ cursor: 'pointer' }}><circle cx={a} cy={b} r="0.36" fill={rep === s ? (ok ? '#2fbf6b' : '#e2572b') : '#ffd166'} stroke="#16203a" strokeWidth="0.06" /><T x={a} y={b + 0.13} t={0.34} g={800}>{Object.keys(LIEUX).indexOf(s) + 1}</T></g>)}
      {Object.entries(SITES).map(([s, t], i) => <T key={s} x={10} y={1.9 + i * 0.62} a="start" t={0.36} c={rep === s ? (ok ? '#1c7a43' : '#c2431d') : '#16203a'} g={rep === s ? 800 : 600}>{`${i + 1}. ${t}`}</T>)}
      <T x={0.6} y={8.5} a="start" g={800} c="#1553c1">{cap(x.nom)}</T><T x={0.6} y={9.1} a="start" t={0.33}>{rep ? (ok ? 'juste' : 'à corriger') : 'où agit-elle ?'}</T>
    </>
  );
}
function Fecondite({ m, r, actions }) {
  const N = duree(m);
  const vrais = joursFeconds(ovulation(m));
  const X = (j) => 9.3 + (j / 35) * 4.6;
  const Y = (t) => 6.6 - ((t - 36) / 1.6) * 4.4;
  return (
    <>
      {Array.from({ length: N }, (_, i) => i + 1).map((j) => {
        const [x, y] = [1 + ((j - 1) % 7) * 1.02, 1.5 + Math.floor((j - 1) / 7) * 1.05];
        const f = m.feconds.includes(j);
        const fond = m.suivant && !f && vrais.includes(j) ? '#ffb199' : f ? (m.suivant && !vrais.includes(j) ? '#cbd2dc' : '#a9e8c1') : j <= 5 ? '#ffc4c8' : '#fff';
        const o = m.suivant ? j === ovulation(m) : m.marque === j;
        return <g key={j} onClick={() => actions.toucher(j)} style={{ cursor: 'pointer' }}><rect x={x} y={y} width="0.94" height="0.96" rx="0.1" fill={fond} stroke={j === m.jour ? '#1553c1' : '#8593a8'} strokeWidth={j === m.jour ? 0.12 : 0.04} /><T x={x + 0.47} y={y + 0.62} t={0.4}>{j}</T>{o && <circle cx={x + 0.76} cy={y + 0.2} r="0.15" fill="#ffc83d" stroke="#7a5c00" strokeWidth="0.03" />}</g>;
      })}
      <path d="M9.3 2V6.6H14.1" fill="none" stroke="#16203a" strokeWidth="0.06" /><T x={9.3} y={1.75} a="start" t={0.32}>température (°C)</T>{[36.4, 37.2].map((t) => <T key={t} x={9.2} y={Y(t) + 0.1} t={0.28} a="end">{`${t}`.replace('.', ',')}</T>)}{[10, 20, 30].map((j) => <T key={j} x={X(j)} y={7} t={0.3}>{j}</T>)}
      <path d={Array.from({ length: N }, (_, i) => `${i ? 'L' : 'M'}${X(i + 1)} ${Y(temperature(i + 1, N, false))}`).join('')} fill="none" stroke="#c77700" strokeWidth="0.1" /><path d={`M${X(m.jour)} 2V6.6`} stroke="#1553c1" strokeWidth="0.06" strokeDasharray="0.2 0.15" />
      <T x={0.6} y={8.3} a="start" g={800} c="#1553c1">{`${FEMMES[m.femme].nom}, ${N} jours`}</T><T x={0.6} y={8.9} a="start" t={0.32}>{m.suivant ? `${r.oublies} jours féconds oubliés` : `${m.feconds.length} jour${m.feconds.length > 1 ? 's' : ''} colorié${m.feconds.length > 1 ? 's' : ''}`}</T>
    </>
  );
}
function Efficacite({ m, r }) {
  return (
    <>
      {Array.from({ length: 100 }, (_, i) => { const e = (i * 37) % 100 < r.grossesses; return <circle key={i} cx={1.4 + (i % 10) * 0.62} cy={1.6 + Math.floor(i / 10) * 0.62} r="0.23" fill={e ? '#f07b2a' : '#35a37c'} />; })}
      {['aucune', ...METHODES.map((x) => x.id)].map((id, i) => { const v = id === m.essai ? r.grossesses : m.comparees.includes(id) ? (id === 'aucune' ? 85 : methode(id).echecs) : null; return <g key={id}><T x={10.4} y={1.7 + i * 0.6} a="end" t={0.32} g={id === m.essai ? 800 : 600}>{id === 'aucune' ? 'sans méthode' : methode(id).court}</T>{v === null ? <T x={10.7} y={1.7 + i * 0.6} t={0.32}>?</T> : <><rect x="10.6" y={1.43 + i * 0.6} width={Math.max(0.03, v * 0.032)} height="0.34" fill="#f07b2a" /><T x={10.8 + v * 0.032} y={1.7 + i * 0.6} a="start" t={0.3}>{v < 1 && v > 0 ? '< 1' : v}</T></>}</g>; })}
      <T x={0.6} y={8.5} a="start" g={800} c="#1553c1">{`${Math.floor(m.mois)} mois`}</T><T x={0.6} y={9.1} a="start" t={0.32}>{`${r.grossesses} grossesses sur 100`}</T>
    </>
  );
}
function Conseils({ m, actions }) {
  const c = CAS[m.cas];
  const rep = m.conseils[c.id];
  return (
    <>
      <rect x="0.8" y="1.3" width="12.6" height="1.5" rx="0.3" fill="#fff" stroke="#1553c1" strokeWidth="0.06" /><T x={1.1} y={1.9} a="start" g={800} c="#1553c1">{c.nom}</T><T x={1.1} y={2.45} a="start" t={0.36}>{`« ${c.dit} »`}</T>
      {METHODES.map((x, i) => { const s = rep === x.id; return <g key={x.id} onClick={() => actions.conseiller(x.id)} style={{ cursor: 'pointer' }}><rect x={0.8 + (i % 4) * 3.2} y={3.4 + Math.floor(i / 4) * 1.7} width="3" height="1.4" rx="0.2" fill={s ? (c.bonnes.includes(x.id) ? '#c9f2d8' : '#ffd8cc') : '#eef3fa'} stroke="#8593a8" strokeWidth="0.04" /><T x={2.3 + (i % 4) * 3.2} y={4.2 + Math.floor(i / 4) * 1.7} t={0.38}>{x.court}</T></g>; })}
      <T x={0.6} y={8.3} a="start" g={800} c="#1553c1">{`${m.cas + 1} sur ${CAS.length}`}</T>
    </>
  );
}
export default function Vue2D({ store, actions }) {
  const m = useStore(store, (s) => s.montage);
  const r = useStore(store, (s) => s.resultat);
  useTic(m.marche, (dt) => actions.passer(dt));
  const V = { methodes: Methodes, fecondite: Fecondite, efficacite: Efficacite, conseils: Conseils }[m.poste];
  return (
    <div className="fg2">
      <svg className="gf-feuille" viewBox="0 0 16 12" role="img" aria-label={{ methodes: 'Lieu d’action des méthodes', fecondite: 'Calendrier du cycle et température', efficacite: 'Cent couples et résultats', conseils: 'Conseils au poste de santé' }[m.poste]}><V m={m} r={r} actions={actions} /></svg>
    </div>
  );
}
