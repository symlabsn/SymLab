'use client';
// Vue 2D : fiole et ménisque agrandi, dilution avec l'échelle de teintes, bécher et courbe de saturation.
import { useStore } from 'zustand';
import { ECHELLE, MERE, MYSTERE, SOLUTES, teinte } from '@/lab-engine/models/solutions/modele';
import { fr } from '@/lab-engine/core/atelier';
import { T } from '../lentilles/Vue2D';

const EAU = '#d6edf6';
/** Fiole vue de face ; `k` : remplissage, 1 au trait de jauge. */
function Fiole({ x, k, c, V, solide }) {
  const yT = 3.1;
  // Le ventre contient 95 % du volume ; le col monte vite.
  const y = k <= 0 ? 7.7 : k < 0.95 ? 7.7 - (k / 0.95) * 2.7 : 5 - ((k - 0.95) / 0.05) * (5 - yT);
  const id = `f${x}`;
  return (
    <g>
      <clipPath id={id}>
        <path d={`M${x - 0.2} 1.8V4.6C${x - 0.3} 5.2 ${x - 1.35} 5.7 ${x - 1.35} 7Q${x - 1.3} 7.7 ${x - 0.9} 7.7H${x + 0.9}Q${x + 1.3} 7.7 ${x + 1.35} 7C${x + 1.35} 5.7 ${x + 0.3} 5.2 ${x + 0.2} 4.6V1.8Z`} />
      </clipPath>
      <g clipPath={`url(#${id})`}>
        <rect x={x - 1.4} y={Math.max(1.8, y)} width="2.8" height="7" fill={c} />
        {solide > 0 && <path d={`M${x - 0.7} 7.7Q${x} ${7.7 - Math.min(1, 0.25 + solide * 0.05)} ${x + 0.7} 7.7Z`} fill={V && c === EAU ? "#ffffff" : "#1f6fe0"} stroke="#8a96ab" strokeWidth="0.03" />}
      </g>
      <path d={`M${x - 0.2} 1.8V4.6C${x - 0.3} 5.2 ${x - 1.35} 5.7 ${x - 1.35} 7Q${x - 1.3} 7.7 ${x - 0.9} 7.7H${x + 0.9}Q${x + 1.3} 7.7 ${x + 1.35} 7C${x + 1.35} 5.7 ${x + 0.3} 5.2 ${x + 0.2} 4.6V1.8`} fill="none" stroke="#5b7ea6" strokeWidth="0.07" />
      <path d={`M${x - 0.36} ${yT}h.72`} stroke="#d2281e" strokeWidth="0.06" />
      <T x={x + 0.5} y={yT + 0.12} a="start" t={0.32} c="#d2281e">trait de jauge</T>
      <T x={x} y={6.8} t={0.4}>{`${V} mL`}</T>
    </g>
  );
}
function Dissoudre({ m, r }) {
  const f = r.fiole;
  const s = SOLUTES[m.solute];
  return (
    <>
      <T x={0.5} y={0.9} a="start" t={0.44}>{`${s.nom.split(' (')[0]}, ${s.formule}, M = ${fr(s.M, 1)} g/mol`}</T>
      <rect x="0.7" y="6.1" width="3.6" height="1.6" rx="0.2" fill="#e8ecef" stroke="#8a96ab" strokeWidth="0.05" />
      <rect x="1.1" y="6.7" width="2.2" height="0.7" fill="#c6d8b0" />
      <T x={3.1} y={7.25} a="end" t={0.5}>{fr(f.affichee, 1)}</T>
      <T x={3.75} y={7.2} t={0.38}>g</T>
      <path d="M1.3 5.7Q2.5 6.3 3.7 5.7" stroke="#5b7ea6" strokeWidth="0.07" fill="none" />
      {m.coupelle > 0 && <path d={`M${2.5 - 0.3 - m.coupelle * 0.03} 5.95Q2.5 ${5.7 - m.coupelle * 0.06} ${2.5 + 0.3 + m.coupelle * 0.03} 5.95Z`} fill={m.solute === 'cuivre' ? s.couleur : '#ffffff'} stroke="#8a96ab" strokeWidth="0.03" />}
      <T x={2.5} y={8.2} t={0.34} g={500}>{m.tare ? 'tare faite' : 'sans tare : coupelle comprise'}</T>
      <Fiole x={6.8} k={m.eau / m.fiole} V={m.fiole} c={m.solute === 'cuivre' ? teinte(f.C) : EAU} solide={m.verse - f.dissous} />
      {[['dans la fiole', `${fr(m.verse, 1)} g`], ['volume', `${fr(m.eau, 1)} mL`], ['Cm', f.dissous ? `${fr(f.Cm, 1)} g/L` : '?'], ['C', f.dissous ? `${fr(f.C, 3)} mol/L` : '?']].map(([a, b], i) => (
        <g key={a}>
          <T x={10} y={2.6 + i * 1} a="start" t={0.36} g={500}>{a}</T>
          <T x={15.4} y={2.6 + i * 1} a="end" t={0.46} c={i > 1 ? '#0e7490' : '#16203a'}>{b}</T>
        </g>
      ))}
    </>
  );
}
function Diluer({ m, r }) {
  const d = r.dilution;
  return (
    <>
      <T x={0.5} y={0.9} a="start" t={0.44}>Dilution d’une solution de sulfate de cuivre</T>
      <path d="M0.9 4.6V7.7H3.7V4.6" fill="none" stroke="#5b7ea6" strokeWidth="0.07" />
      <rect x="0.95" y="5.3" width="2.7" height="2.36" fill={teinte(MERE)} />
      <T x={2.3} y={8.25} t={0.34}>{`mère : ${fr(MERE, 1)} mol/L`}</T>
      <path d="M4.6 1.9V4.2M4.6 6.2V7.7" stroke="#5b7ea6" strokeWidth="0.1" />
      <rect x="4.3" y="4.2" width="0.6" height="2" rx="0.28" fill={m.pleine ? teinte(MERE) : '#fff'} stroke="#5b7ea6" strokeWidth="0.07" />
      <circle cx="4.6" cy="1.6" r="0.4" fill="#b3281d" />
      <T x={4.6} y={8.25} t={0.34}>{`${m.pipette} mL`}</T>
      <Fiole x={7.2} k={m.niveau / m.fille} V={m.fille} c={teinte(d.C)} />
      <T x={10.3} y={2.4} a="start" t={0.4}>{`C = ${d.C ? fr(d.C, 4) : '?'} mol/L`}</T>
      <T x={10.3} y={3.05} a="start" t={0.36} g={500}>{d.facteur ? `diluée ${fr(d.facteur, 1)} fois` : 'pas encore diluée'}</T>
      {[...ECHELLE, ...(m.mystere ? [MYSTERE] : [])].map((c, i) => (
        <g key={i}>
          <rect x={10.3 + i * 0.86} y="3.9" width="0.6" height="2" rx="0.2" fill={teinte(c)} stroke="#5b7ea6" strokeWidth="0.05" />
          <T x={10.6 + i * 0.86} y={6.4} t={0.32} c={i === 5 ? '#b45309' : '#16203a'}>{i === 5 ? '?' : fr(c, 2)}</T>
        </g>
      ))}
    </>
  );
}
function Saturer({ m, r }) {
  const s = r.saturation;
  const x = SOLUTES[m.solute];
  const max = Math.max(1.6 * s.max, m.ajout * 1.1);
  const X = (g) => 7.2 + (g / max) * 7.6;
  const Y = (g) => 6.6 - (g / (s.max * 1.25)) * 4.6;
  const h = 0.7 + (m.becher / 200) * 2.8;
  return (
    <>
      <T x={0.5} y={0.9} a="start" t={0.44}>{`${x.nom.split(' (')[0]} dans ${m.becher} mL d’eau à 20 °C`}</T>
      <rect x="1.05" y={7.6 - h} width="3.5" height={h} fill={m.solute === 'cuivre' ? teinte(m.remue ? s.C : 0) : EAU} />
      <path d="M1 3.4V7.7H4.6V3.4" fill="none" stroke="#5b7ea6" strokeWidth="0.08" />
      {(m.remue ? s.depot : m.ajout) > 0 && <path d={`M1.1 7.65Q2.8 ${7.4 - Math.min(2, (m.remue ? s.depot : m.ajout) / 60)} 4.5 7.65Z`} fill={m.solute === 'cuivre' ? x.couleur : '#ffffff'} stroke="#8a96ab" strokeWidth="0.04" />}
      <T x={2.8} y={8.25} t={0.36}>{m.remue ? `dépôt : ${fr(s.depot, 1)} g` : 'pas encore agité'}</T>
      <path d="M7.2 1.8V6.6H15.2" stroke="#16203a" strokeWidth="0.06" fill="none" />
      <path d={`M${X(0)} ${Y(0)}L${X(s.max)} ${Y(s.max)}H15`} stroke="#0e7490" strokeWidth="0.1" fill="none" />
      <path d={`M7.2 ${Y(s.max)}H${X(s.max)}`} stroke="#8a96ab" strokeWidth="0.04" strokeDasharray="0.16 0.12" />
      <circle cx={X(m.ajout)} cy={Y(Math.min(m.ajout, s.max))} r="0.17" fill="#e8590c" />
      <T x={7.4} y={1.6} a="start" t={0.34}>masse dissoute</T>
      <T x={7.4} y={Y(s.max) - 0.15} a="start" t={0.34} c="#0e7490">{`${fr(s.max, 0)} g`}</T>
      <T x={15.1} y={7.1} a="end" t={0.34}>masse ajoutée</T>
    </>
  );
}
const VUES = { dissoudre: Dissoudre, diluer: Diluer, saturer: Saturer };
export default function Vue2D({ store }) {
  const m = useStore(store, (s) => s.montage);
  const r = useStore(store, (s) => s.resultat);
  const Vue = VUES[m.poste];
  return (
    <div className="fg2">
      <svg className="gf-feuille" viewBox="0 0 16 10" role="img" aria-label={r.message}>
        <rect width="16" height="10" fill="#fdfcf6" />
        <Vue m={m} r={r} />
      </svg>
    </div>
  );
}
