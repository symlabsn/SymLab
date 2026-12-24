'use client';
// Vue 2D : manomètre et artère, artère et veine, artère bouchée selon l'âge, dossiers.
import { useStore } from 'zustand';
import { useTic } from '../paillasse/horloge';
import { fr } from '@/lab-engine/core/atelier';
import { DOSSIERS, HABS, MALADIES, SEUIL_CAILLOT, retrecissement, vraie } from '@/lab-engine/models/tension/modele';

const T = ({ x, y, t = 0.38, a = 'middle', c = '#16203a', g = 600, children }) => <text x={x} y={y} fontSize={t} textAnchor={a} fill={c} fontWeight={g}>{children}</text>;
const COURT = { sel: 'sel', graisses: 'fritures', tabac: 'tabac', sedentaire: 'sans sport', surpoids: 'surpoids' };
function Mesure({ m, r }) {
  const A = (p) => (-225 + (p / 30) * 270) * (Math.PI / 180);
  const v = vraie(m.personne, m.situation);
  const q = m.pression > v.max ? 0.04 : m.pression >= v.min ? 0.35 : 0.8;
  return (
    <>
      <circle cx="3.6" cy="4.4" r="2.7" fill="#fff" stroke="#23272d" strokeWidth="0.18" />
      {Array.from({ length: 7 }, (_, i) => { const a = A(i * 5); return <g key={i}><path d={`M${3.6 + Math.cos(a) * 2.5} ${4.4 + Math.sin(a) * 2.5}L${3.6 + Math.cos(a) * 2.15} ${4.4 + Math.sin(a) * 2.15}`} stroke="#16203a" strokeWidth="0.08" /><T x={3.6 + Math.cos(a) * 1.75} y={4.53 + Math.sin(a) * 1.75} t={0.36} g={800}>{i * 5}</T></g>; })}
      <path d={`M3.6 4.4L${3.6 + Math.cos(A(m.pression)) * 2.1} ${4.4 + Math.sin(A(m.pression)) * 2.1}`} stroke="#d3201c" strokeWidth="0.12" /><circle cx="3.6" cy="4.4" r="0.15" fill="#23272d" />
      <T x={3.6} y={6.4} t={0.34} c="#1553c1" g={800}>cmHg</T>
      <rect x="8" y="1.9" width="3.2" height={2.05 - q} rx="0.4" fill="#2a5f9e" /><rect x="8" y={4.75 + q} width="3.2" height={2.05 - q} rx="0.4" fill="#2a5f9e" />
      <path d={`M7 3.6H7.8Q8.6 3.6 8.8 ${4.35 - q}H10.4Q10.6 3.6 11.4 3.6H12.2V5.1H11.4Q10.6 5.1 10.4 ${4.35 + q}H8.8Q8.6 5.1 7.8 5.1H7Z`} fill="#e2574c" stroke="#8a231f" strokeWidth="0.06" />
      <T x={9.6} y={7.5} t={0.36} g={800} c={r.son === 'bat' ? '#1553c1' : '#64748b'}>{r.son === 'bat' ? 'toum… toum…' : 'silence'}</T>
      <T x={0.6} y={8.4} a="start" t={0.38} g={800}>{`Maximale : ${m.noteMax === null ? '?' : fr(m.noteMax, 1)}`}</T>
      <T x={0.6} y={9} a="start" t={0.38} g={800}>{`Minimale : ${m.noteMin === null ? '?' : fr(m.noteMin, 1)}`}</T>
    </>
  );
}
function Vaisseaux({ m }) {
  const o = m.muscle;
  return (
    <>
      <path d="M0.8 1.6H12.4M0.8 4H12.4" stroke="#c4443b" strokeWidth="0.55" /><rect x="0.8" y="1.9" width="11.6" height="1.8" fill="#f3b0a2" /><T x={6.6} y={3} g={800}>artère : paroi épaisse</T><path d="M10.4 2.8H11.8M11.4 2.5L11.8 2.8L11.4 3.1" stroke="#8a231f" strokeWidth="0.12" fill="none" />
      <path d="M0.8 5.2H12.4M0.8 7.6H12.4" stroke="#8d5a78" strokeWidth="0.16" /><rect x="0.8" y="5.3" width="11.6" height="2.2" fill="#d8a0a8" />
      {[3.6, 8.9].map((x) => <path key={x} d={o ? `M${x} 5.3l-1 .5M${x} 7.5l-1 -.5` : m.valvules ? `M${x} 5.3l-.8 1.1M${x} 7.5l-.8 -1.1` : `M${x} 5.3l-.8 .5M${x} 7.5l-.8 -.5`} stroke="#fff3df" strokeWidth="0.16" strokeLinecap="round" />)}
      <T x={6.4} y={6.5} g={800}>veine : paroi mince</T><path d="M2.4 6.9H1M1.4 6.6L1 6.9L1.4 7.2" stroke="#5a2340" strokeWidth="0.12" fill="none" />
      <T x={0.6} y={8.6} a="start" t={0.36}>{`muscle ${o ? 'au travail' : 'relâché'}, valvules ${m.valvules ? 'en bon état' : 'abîmées'}`}</T>
    </>
  );
}
function Habitudes({ m, r }) {
  const X = (a) => 1.6 + ((a - 20) / 60) * 10.6;
  const Y = (s) => 6.9 - s * 0.055;
  const L = (h, f) => Array.from({ length: f - 19 }, (_, i) => `${i ? 'L' : 'M'}${X(20 + i)} ${Y(retrecissement(20 + i, h))}`).join('');
  return (
    <>
      <path d={`M1.6 1.4V6.9H12.4`} fill="none" stroke="#16203a" strokeWidth="0.07" />
      {[0, 50, 100].map((s) => <T key={s} x={1.45} y={Y(s) + 0.12} t={0.32} a="end">{s}</T>)}
      {[20, 40, 60, 80].map((a) => <T key={a} x={X(a)} y={7.35} t={0.32}>{a}</T>)}
      <T x={1.8} y={1.35} a="start" t={0.32}>artère bouchée (%)</T>
      <path d={`M1.6 ${Y(SEUIL_CAILLOT)}H12.4`} stroke="#d9480f" strokeWidth="0.06" strokeDasharray="0.2 0.15" />
      <path d={L([], 75)} fill="none" stroke="#2f9e5b" strokeWidth="0.07" /><path d={L(m.habitudes, m.age)} fill="none" stroke="#e0a100" strokeWidth="0.16" />
      <circle cx={X(m.age)} cy={Y(Math.min(96, m.caillot ? retrecissement(m.age, m.habitudes) : r.serre))} r="0.2" fill="#e0a100" />
      <T x={0.6} y={8.2} a="start" t={0.36} g={800} c="#1553c1">{`${m.age} ans, bouchée à ${fr(r.serre, 0)} %`}</T>
      <T x={0.6} y={8.8} a="start" t={0.32}>{m.habitudes.length ? HABS.filter((h) => m.habitudes.includes(h)).map((h) => COURT[h]).join(', ') : 'bonnes habitudes'}</T>
    </>
  );
}
function Dossiers({ m }) {
  const d = DOSSIERS[m.dossier];
  const rep = m.reponses[d.id];
  return (
    <>
      <rect x="0.5" y="1.2" width="12" height="6.4" rx="0.3" fill="#fff" stroke="#8fb0cc" strokeWidth="0.06" />
      <T x={0.9} y={2} a="start" t={0.46} g={800} c="#1553c1">{d.qui}</T>
      <T x={0.9} y={3} a="start">{`Tension : ${fr(d.max, 1)} / ${fr(d.min, 1)} cmHg`}</T>
      <T x={0.9} y={3.9} a="start" t={0.34}>{`Signes : ${d.signes}`}</T>
      <T x={0.9} y={4.8} a="start" t={0.34}>{`Loupe : ${d.loupe}`}</T>
      <T x={0.9} y={6.4} a="start" t={0.42} g={800} c={rep ? (rep === d.maladie ? '#1c7a43' : '#c2431d') : '#64748b'}>{`Ta réponse : ${rep ? MALADIES[rep].nom : '?'}`}</T>
    </>
  );
}
export default function Vue2D({ store, actions }) {
  const m = useStore(store, (s) => s.montage);
  useTic(m.marche, (dt) => actions.passer(dt));
  const r = useStore(store, (s) => s.resultat);
  const V = { mesure: Mesure, vaisseaux: Vaisseaux, habitudes: Habitudes, dossiers: Dossiers }[m.poste];
  return (
    <div className="fg2">
      <svg className="gf-feuille" viewBox="0 0 16 12" role="img" aria-label={{ mesure: 'Manomètre et artère', vaisseaux: 'Artère et veine', habitudes: 'Artère bouchée selon l’âge', dossiers: 'Dossier du patient' }[m.poste]}><V m={m} r={r} /></svg>
    </div>
  );
}
