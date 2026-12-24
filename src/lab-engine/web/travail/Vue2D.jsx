'use client';
// Vue 2D : schéma des forces et du déplacement, et graphique distance-durée de l'essai.
import { useStore } from 'zustand';
import { ANGLES, CHARRETTE, WAGONNET, position } from '@/lab-engine/models/travail/modele';
import { PISTES, joules } from '@/lab-engine/models/travail/moteur';
import { fr } from '@/lab-engine/core/atelier';
import { V } from '../forces/Vue2D';
import { TEINTES } from '../forces/Vecteurs';
import { T } from '../lentilles/Vue2D';

const Depl = ({ a, b, t }) => (
  <g>
    <V a={a} b={b} c="#0e7490" w={0.08} />
    <T x={(a[0] + b[0]) / 2} y={a[0] === b[0] ? (a[1] + b[1]) / 2 : a[1] + 0.55} a="middle" c="#0e7490" t={0.36}>{t}</T>
  </g>
);
function Wagonnet({ m, r }) {
  const a = (ANGLES[m.sens] * Math.PI) / 180;
  const l = m.force / 30;
  // Vue de dessus : la force est dans le plan horizontal.
  const A = { avant: [2.9, 4], arriere: [5.1, 4], cote: [4, 3.4], oblique: [3.4, 3.4] }[m.sens];
  return (
    <>
      <T x={0.5} y={0.9} a="start" t={0.4}>Wagonnet vu de dessus</T>
      <path d="M0.4 3.7H7.8M0.4 4.3H7.8" stroke="#5b6b86" strokeWidth="0.08" />
      {Array.from({ length: 11 }, (_, i) => <path key={i} d={`M${0.7 + i * 0.68} 3.4v1.2`} stroke="#8a6238" strokeWidth="0.14" />)}
      <rect x="2.9" y="3.4" width="2.2" height="1.2" rx="0.1" fill="#b8562c" />
      <rect x="3.05" y="3.55" width="1.9" height="0.9" rx="0.3" fill="#f6f2ee" />
      <V a={A} b={[A[0] + Math.cos(a) * l, A[1] + Math.sin(a) * l]} c={TEINTES.F} />
      <T x={0.5} y={2} a="start" c={TEINTES.F} t={0.44}>{`F = ${fr(m.force)} N, angle ${ANGLES[m.sens]}°`}</T>
      <Depl a={[1.6, 5.4]} b={[6.6, 5.4]} t={`déplacement : ${m.lance ? fr(r.l, 1) : m.longueur} m`} />
      <T x={0.5} y={7.2} a="start" t={0.38} g={500}>{`Masse ${WAGONNET.masse} kg, vitesse au départ 2 m/s`}</T>
    </>
  );
}
function Charrette({ m, r }) {
  const k = 1 / 330;
  const y = 5.6;
  return (
    <>
      <T x={0.5} y={0.9} a="start" t={0.4}>{`${PISTES[m.piste]}, ${CHARRETTE + m.charge} kg en tout`}</T>
      <rect x="0.4" y={y} width="7.4" height="0.3" fill={{ goudron: '#4a4d52', laterite: '#c0703f', sable: '#dcc08a' }[m.piste]} />
      <rect x="1.4" y={y - 1.35} width="2.9" height="0.24" fill="#9a6b3a" />
      {Array.from({ length: Math.round(m.charge / 50) }, (_, i) => <rect key={i} x={1.5 + (i % 5) * 0.54} y={y - 1.72 - Math.floor(i / 5) * 0.38} width="0.5" height="0.34" rx="0.12" fill="#d3bd92" stroke="#7a5f33" strokeWidth="0.03" />)}
      <circle cx="2.85" cy={y - 0.6} r="0.6" fill="#1f2023" />
      <circle cx="2.85" cy={y - 0.6} r="0.26" fill="#d9dbd6" />
      <path d={`M4.3 ${y - 1.2}H6.6`} stroke="#9a6b3a" strokeWidth="0.1" />
      <path d={`M5.2 ${y}l.1-1.2c-.1-.7.2-1 .8-1h.7l.5-.9c.2-.3.5-.3.7-.1l.3.6-.2.2-.5-.1-.4.9-.1 1.6h-.2l-.2-1.1h-1l-.2 1.1z`} fill="#7a4526" />
      <V a={[4.3, y - 1.25]} b={[4.3 + r.F * k, y - 1.25]} c={TEINTES.F} />
      <T x={0.5} y={2} a="start" c={TEINTES.F} t={0.44}>{`F = ${fr(r.F)} N`}</T>
      {!r.limite && <V a={[2.6, y + 0.1]} b={[2.6 - r.F * k, y + 0.1]} c={TEINTES.f} />}
      {!r.limite && <T x={4.4} y={2} a="start" c={TEINTES.f} t={0.44}>{`f = ${fr(r.F)} N`}</T>}
      <Depl a={[1.6, y + 0.85]} b={[6.6, y + 0.85]} t={`déplacement : ${m.distance} m`} />
    </>
  );
}
function Puits({ m, r }) {
  const h = 0.6 + (m.profondeur / 30) * 4.1;
  const k = 1 / 260;
  const y0 = 2.6;
  const u = m.lance && !r.limite ? 0.5 : 1;
  const yb = m.mouvement === 'monter' ? y0 + h * u - 0.2 : y0 + h * (1 - u) + 0.6;
  return (
    <>
      <rect x="0.4" y={y0} width="2.9" height={h + 0.9} fill="#d9b98a" />
      <rect x="4.7" y={y0} width="3.1" height={h + 0.9} fill="#d9b98a" />
      <rect x="3.3" y={y0 + h} width="1.4" height="0.9" fill="#4aa3cc" />
      <path d={`M3.3 ${y0 - 0.7}V${y0 + h + 0.9}M4.7 ${y0 - 0.7}V${y0 + h + 0.9}`} stroke="#7a6f5c" strokeWidth="0.14" />
      {m.moyen === 'pompe' ? (
        <path d={`M4 ${y0 + h + 0.4}V${y0 - 1.1}H6.4v0.5`} stroke="#5aa9d6" strokeWidth="0.26" fill="none" />
      ) : (
        <>
          <circle cx="4" cy="0.75" r="0.3" fill="#e6ebf2" stroke="#2f5fa8" strokeWidth="0.09" />
          <path d={`M4 ${yb - 0.35}V1`} stroke="#8d7a4c" strokeWidth="0.06" />
        </>
      )}
      <path d={`M3.6 ${yb - 0.35}h.8l-.1.7h-.6z`} fill="#2f6fb0" />
      <V a={[4, yb]} b={[4, yb + r.F * k]} c={TEINTES.P} />
      <V a={[4, yb - 0.35]} b={[4, yb - 0.35 - r.F * k]} c={TEINTES.F} />
      <T x={0.5} y={0.9} a="start" c={TEINTES.P} t={0.42}>{`P = ${fr(r.F)} N`}</T>
      <T x={0.5} y={1.6} a="start" c={TEINTES.F} t={0.42}>{`F = ${fr(r.F)} N`}</T>
      <Depl a={m.mouvement === 'monter' ? [5.6, y0 + h] : [5.6, y0]} b={m.mouvement === 'monter' ? [5.6, y0] : [5.6, y0 + h]} t="" />
      <T x={5.9} y={y0 + h / 2 + 0.1} a="start" c="#0e7490" t={0.4}>{`${m.profondeur} m`}</T>
    </>
  );
}
/** Graduation ronde : 1, 2 ou 5 × 10ⁿ, quatre à sept traits. */
const pasRond = (max) => {
  const p = 10 ** Math.floor(Math.log10(max / 4));
  return [1, 2, 5, 10].map((k) => k * p).find((x) => max / x <= 6);
};
function Graphe({ m, r }) {
  const b = r.limite ? null : r;
  const dMax = { wagonnet: 10, charrette: m.distance, puits: m.profondeur }[m.poste];
  const tMax = b ? Math.max(m.poste === 'wagonnet' ? 5 : 0, r.t) * 1.08 : 100;
  const [x0, y0, L, H] = [9.6, 5.9, 5.7, 4.2];
  const X = (t) => x0 + (t / tMax) * L;
  const Y = (d) => y0 - (d / (dMax * 1.08)) * H;
  const [pt, pd] = [pasRond(tMax), pasRond(dMax)];
  const gr = (max, p) => Array.from({ length: Math.floor(max / p + 1e-6) + 1 }, (_, i) => +(i * p).toFixed(3));
  return (
    <>
      <rect x="8.3" y="0.4" width="7.4" height="6.6" rx="0.15" fill="#ffffff" stroke="#c9d6e6" strokeWidth="0.05" />
      <T x={8.6} y={1.05} a="start" t={0.36}>distance (m)</T>
      <T x={15.4} y={6.8} a="end" t={0.36}>durée (s)</T>
      {gr(tMax, pt).map((t) => <g key={t}><path d={`M${X(t)} ${y0}V${y0 - H}`} stroke="#dbe5f1" strokeWidth="0.03" /><T x={X(t)} y={y0 + 0.45} t={0.32} g={500}>{fr(t, 1)}</T></g>)}
      {gr(dMax * 1.08, pd).map((d) => <g key={d}><path d={`M${x0} ${Y(d)}H${x0 + L}`} stroke="#dbe5f1" strokeWidth="0.03" /><T x={x0 - 0.15} y={Y(d) + 0.11} a="end" t={0.32} g={500}>{fr(d, 1)}</T></g>)}
      <path d={`M${x0} ${y0 - H}V${y0}H${x0 + L}`} stroke="#16203a" strokeWidth="0.06" fill="none" />
      {m.poste === 'wagonnet' && <path d={`M${X(0)} ${Y(0)}L${X(m.longueur / 2)} ${Y(m.longueur)}`} stroke="#94a3b8" strokeWidth="0.05" strokeDasharray="0.18 0.12" />}
      {b && m.lance && <path d={`M${Array.from({ length: 41 }, (_, i) => `${X((r.t * i) / 40).toFixed(3)} ${Y(position(r, (r.t * i) / 40)).toFixed(3)}`).join('L')}`} stroke="#1f6fe0" strokeWidth="0.1" fill="none" />}
      {!m.lance && <T x={x0 + L / 2} y={y0 - H / 2} t={0.4} c="#475569">lance l’essai pour tracer</T>}
      {m.lance && r.limite && <T x={x0 + L / 2} y={y0 - H / 2} t={0.4} c="#c2410c">essai impossible</T>}
    </>
  );
}
export default function Vue2D({ store }) {
  const m = useStore(store, (s) => s.montage);
  const r = useStore(store, (s) => s.resultat);
  const Dessin = { wagonnet: Wagonnet, charrette: Charrette, puits: Puits }[m.poste];
  return (
    <div className="fg2">
      <svg viewBox="0 0 16 10" className="gf-feuille" role="img" aria-label="Schéma des forces et graphique de la distance en fonction de la durée">
        <rect width="16" height="10" fill="#fdfcf6" />
        <Dessin m={m} r={r} />
        <Graphe m={m} r={r} />
        {m.lance && !r.limite && <T x={0.5} y={9.4} a="start" t={0.44} c="#15803d">{`W = ${joules(r.W)} (${r.nature}), P = ${fr(r.P)} W`}</T>}
      </svg>
    </div>
  );
}
