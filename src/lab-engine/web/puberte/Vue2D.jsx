'use client';
// Vue 2D : courbes de taille, organes et rôles, ablation, cycle sexuel.
import { useStore } from 'zustand';
import { useTic } from '../paillasse/horloge';
import { fr } from '@/lab-engine/core/atelier';
import { BETES, CHANGEMENTS, ORGANES, QUI, caractere, jourDuCycle, jourFin, muqueuse, taille, temperature } from '@/lab-engine/models/puberte/modele';

const T = ({ x, y, t = 0.38, a = 'middle', c = '#16203a', g = 600, children }) => <text x={x} y={y} fontSize={t} textAnchor={a} fill={c} fontWeight={g}>{children}</text>;
const [F, G] = ['#d6336c', '#1c7ed6'];
const trace = (l) => l.map(([x, y], i) => `${i ? 'L' : 'M'}${x.toFixed(3)} ${y.toFixed(3)}`).join('');
function Croissance({ m, r }) {
  const X = (a) => 1.5 + ((a - 9) / 8) * 5.6;
  const Y = (t) => 6.9 - ((t - 120) / 60) * 5.2;
  const cols = [['fille', 8.5, F], ['garcon', 10.7, G], ['deux', 12.9, '#7a5c00']];
  const c = CHANGEMENTS[m.carte];
  return (
    <>
      <path d="M1.5 1.4V6.9H7.4" fill="none" stroke="#16203a" strokeWidth="0.07" />
      {[120, 140, 160, 180].map((t) => <T key={t} x={1.4} y={Y(t) + 0.12} t={0.32} a="end">{t}</T>)}
      {[9, 11, 13, 15, 17].map((a) => <T key={a} x={X(a)} y={7.35} t={0.32}>{a}</T>)}
      <T x={1.7} y={1.35} a="start" t={0.32}>taille (cm), âge (ans)</T>
      {[['fille', F], ['garcon', G]].map(([s, k]) => <g key={s}><path d={trace(Array.from({ length: Math.round((m.age - 9) * 4) + 1 }, (_, i) => [X(9 + i / 4), Y(taille(s, 9 + i / 4))]))} fill="none" stroke={k} strokeWidth="0.13" /><circle cx={X(m.age)} cy={Y(r[s])} r="0.16" fill={k} /></g>)}
      <T x={1.7} y={8.1} a="start" t={0.36} c={F} g={800}>{`fille : ${fr(r.fille, 0)} cm`}</T><T x={1.7} y={8.7} a="start" t={0.36} c={G} g={800}>{`garçon : ${fr(r.garcon, 0)} cm`}</T>
      {cols.map(([q, x, k]) => <g key={q}><T x={x} y={1.5} t={0.4} g={800} c={k}>{{ fille: 'Fille', garcon: 'Garçon', deux: 'Les deux' }[q]}</T>{CHANGEMENTS.filter((z) => m.classement[z.id] === q).map((z, i) => <T key={z.id} x={x} y={2.3 + i * 0.6} t={0.34} c={z.qui === q ? '#14532d' : '#c2431d'}>{z.court}</T>)}</g>)}
      <T x={0.6} y={9.6} a="start" t={0.32} g={800}>{c ? c.texte : 'cartes posées'}</T>
    </>
  );
}
function Organes({ m, a }) {
  const f = m.appareil === 'feminin';
  const on = (id) => ({ onClick: () => a.toucher(id), style: { cursor: 'pointer' }, stroke: m.organe === id ? '#e0a100' : m.trouves.includes(id) ? '#1c7a43' : '#7c2d2a', strokeWidth: m.organe === id ? 0.16 : 0.07 });
  const o = ORGANES.find((x) => x.id === m.organe);
  return (
    <>
      {f ? (
        <g>
          {[1, -1].map((s) => <g key={s} transform={`translate(5 0) scale(${s} 1)`}><path d="M0.9 2.2C2 1.3 3.6 1.4 3.7 2.6L3.2 3.2" fill="none" {...on('trompe')} strokeWidth={0.42} stroke={m.organe === 'trompe' ? '#e0a100' : '#e08d7c'} /><ellipse cx="2.6" cy="3.6" rx="0.75" ry="0.45" fill="#ecd9c2" {...on('ovaire')} /></g>)}
          <path d="M3.8 2.1Q5 1.4 6.2 2.1Q6.3 3.6 5.6 4.6V5.4H4.4V4.6Q3.7 3.6 3.8 2.1Z" fill="#dd8279" {...on('uterus')} /><path d="M4.2 2.4Q5 2.6 5.8 2.4L5.1 4.2V5.3H4.9V4.2Z" fill="#a3121b" pointerEvents="none" />
          <path d="M4.4 5.4H5.6V7.8H4.4Z" fill="#e8a79d" {...on('vagin')} />
        </g>
      ) : (
        <g>
          <ellipse cx="5" cy="2.3" rx="1.2" ry="0.9" fill="#eeb8a4" stroke="#7c2d2a" strokeWidth="0.05" /><T x={5} y={2.42} t={0.3}>vessie</T>
          {[1, -1].map((s) => <g key={s} transform={`translate(5 0) scale(${s} 1)`}><path d="M1.9 7C2.6 6 2.5 3.4 2.2 2.4C1.9 1.7 1.3 2.4 0.6 3.6" fill="none" {...on('deferent')} strokeWidth={0.2} stroke={m.organe === 'deferent' ? '#e0a100' : '#b9a98c'} /><ellipse cx="1.5" cy="7" rx="0.62" ry="0.85" fill="#f3d6b6" {...on('testicule')} /></g>)}
          <path d="M4.72 3.6V7.8H5.28V3.6Z" fill="#e5a49b" {...on('uretre')} /><ellipse cx="5" cy="3.75" rx="0.75" ry="0.55" fill="#d08a78" {...on('glandes')} />
        </g>
      )}
      <T x={0.6} y={8.7} a="start" t={0.4} g={800} c="#1553c1">{o ? o.nom : 'Touche un organe'}</T>
      <T x={0.6} y={9.3} a="start" t={0.3}>{o ? o.role : `${m.trouves.length} sur ${ORGANES.length} trouvés`}</T>
    </>
  );
}
function Ablation({ m }) {
  const b = BETES[m.bete];
  const H = (v) => (v / b.normal) * 3.6;
  return (
    <>
      <path d="M1.2 6.6H12" stroke="#16203a" strokeWidth="0.07" />
      {[['témoin', 'temoin', 3.4, '#2f9e5b'], [m.traitement === 'temoin' ? 'témoin' : 'opéré', m.traitement, 8.6, '#e0a100']].map(([n, t, x, c], i) => { const v = caractere(m.bete, t, m.semaine); return <g key={i}><rect x={x - 0.9} y={6.6 - H(v)} width="1.8" height={H(v)} fill={c} rx="0.1" /><T x={x} y={6.3 - H(v)} g={800}>{`${fr(v, 1)} ${b.unite}`}</T><T x={x} y={7.15}>{n}</T></g>; })}
      <T x={0.6} y={1.5} a="start" t={0.38} g={800} c="#1553c1">{b.mesure}</T>
      <T x={0.6} y={8.3} a="start" t={0.36}>{`${b.nom}, semaine ${fr(m.semaine, 0)}`}</T>
    </>
  );
}
function Cycle({ m, r }) {
  const X = (j) => 1.6 + (j / 40) * 11;
  const Y = (t) => 4 - ((t - 36.2) / 1.2) * 2.6;
  const jours = Array.from({ length: Math.floor(m.jour) }, (_, i) => i + 1);
  return (
    <>
      <path d="M1.6 1.2V4H12.8M1.6 4.6V7H12.8" fill="none" stroke="#16203a" strokeWidth="0.06" />
      <T x={1.8} y={1.15} a="start" t={0.3}>température (°C)</T><T x={1.8} y={4.75} a="start" t={0.3}>muqueuse (mm)</T>
      {[36.4, 37].map((t) => <T key={t} x={1.45} y={Y(t) + 0.1} t={0.3} a="end">{fr(t, 1)}</T>)}
      {[10, 20, 30, 40].map((j) => <T key={j} x={X(j)} y={7.45} t={0.3}>{j}</T>)}
      <path d={trace(Array.from({ length: jourFin(m.duree) * 2 - 1 }, (_, i) => 1 + i / 2).filter((j) => j <= m.jour).map((j) => [X(j), 7 - muqueuse(j, m.duree, m.enceinte) * 0.2])) + `L${X(m.jour)} 7L${X(1)} 7Z`} fill="#e2838a" />
      <path d={trace(jours.map((j) => [X(j), Y(temperature(j, m.duree, m.enceinte))]))} fill="none" stroke="#c77700" strokeWidth="0.09" />
      {jours.filter((j) => jourDuCycle(j, m.duree, m.enceinte) <= 5).map((j) => <rect key={j} x={X(j - 1)} y="7.05" width="0.26" height="0.16" fill="#d3201c" />)}
      {m.marque && <path d={`M${X(m.marque)} 1.2V7`} stroke={m.marque === r.ovulation ? '#1c7a43' : '#c2431d'} strokeWidth="0.08" strokeDasharray="0.2 0.15" />}
      <T x={0.6} y={8.3} a="start" t={0.38} g={800} c="#1553c1">{`jour ${Math.floor(m.jour)}, cycle de ${m.duree} jours`}</T>
    </>
  );
}
export default function Vue2D({ store, actions }) {
  const m = useStore(store, (s) => s.montage);
  useTic(m.marche, (dt) => actions.passer(dt));
  const r = useStore(store, (s) => s.resultat);
  const V = { croissance: Croissance, organes: Organes, ablation: Ablation, cycle: Cycle }[m.poste];
  return (
    <div className="fg2">
      <svg className="gf-feuille" viewBox="0 0 16 12" role="img" aria-label={{ croissance: `Tailles et changements ${QUI.deux}`, organes: 'Schéma des organes', ablation: 'Comparaison du témoin et de l’opéré', cycle: 'Température et muqueuse au cours du cycle' }[m.poste]}><V m={m} r={r} a={actions} /></svg>
    </div>
  );
}
