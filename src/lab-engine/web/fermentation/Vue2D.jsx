'use client';
// Fermentation, vue 2D : flacon, tubes de pâte, pots de lait, rectangles de comptage, avec les mêmes valeurs qu'en 3D.
import { useStore } from 'zustand';
import { fr } from '@/lab-engine/core/atelier';
import { CULTURES, FIN, LEVURES, PATE_0, PH_CAILLE, dansRectangle, lait } from '@/lab-engine/models/fermentation/modele';
import { T } from '../lentilles/Vue2D';
import { BAIN_COULEUR, COULEUR, PLACES, RECT, TEINTE_TEST } from './noms';

const ptr = { cursor: 'pointer' };
const chemin = (l) => `M${l.map(([x, y]) => `${x.toFixed(3)} ${y.toFixed(3)}`).join('L')}`;
function Flacon({ m, r, actions }) {
  const vivant = m.levures === 'vivantes'; const actif = m.tf > 0 && !r.f.fini && r.f.vitesse > 0; const R = Math.max(0.16, 1.5 * Math.cbrt(r.f.co2 / 0.53));
  const c = { vivantes: '#ead8a6', tuees: '#e6dcc0', aucune: '#d9ecf5' }[m.levures];
  return (
    <>
      <rect x="1" y="8" width="3.4" height="0.6" rx="0.1" fill="#d6dce3" stroke="#16203a" strokeWidth="0.04" /><T x={2.7} y={8.43} t={0.36} c="#c23a12">{`${m.T} °C`}</T>
      <path d="M2.25 3.4V4.6L1.1 7.6Q1 8 1.4 8H4Q4.4 8 4.3 7.6L3.15 4.6V3.4Z" fill="#f4fafd" stroke="#16203a" strokeWidth="0.06" /><path d="M1.62 6.25L1.1 7.6Q1 8 1.4 8H4Q4.4 8 4.3 7.6L3.78 6.25Z" fill={c} />
      <rect x="2.2" y="3.05" width="1" height="0.5" rx="0.08" fill="#c9723a" />
      {(actif || m.air) && Array.from({ length: 16 }, (_, i) => <circle key={i} cx={1.7 + ((i * 7) % 16) * 0.13} cy={7.75 - ((i * 5) % 14) * 0.1} r="0.06" fill="#fff" stroke="#9a8850" strokeWidth="0.02" />)}
      <path d="M2.8 3.05V2.5Q2.8 2.2 3.2 2.2H5.2Q5.6 2.2 5.6 2.6V7.1" fill="none" stroke="#7d8794" strokeWidth="0.1" />
      {m.air && <><path d="M0.95 5.4V2.4H2.45V7.6" fill="none" stroke="#1f9aa8" strokeWidth="0.1" /><rect x="0.55" y="5.4" width="0.85" height="0.7" rx="0.1" fill="#2d8f63" /><T x={0.98} y={6.45} t={0.27}>pompe</T></>}
      <path d="M5.1 3.6V7.6Q5.1 8.1 5.65 8.1T6.2 7.6V3.6" fill="none" stroke="#16203a" strokeWidth="0.06" /><path d="M5.13 4.9H6.17V7.6Q6.17 8.07 5.65 8.07T5.13 7.6Z" fill={`rgb(${220 + 30 * r.f.trouble},${235 + 15 * r.f.trouble},${242 + 8 * r.f.trouble})`} stroke="#9fb4c0" strokeWidth="0.03" />
      <T x={5.65} y={8.6} t={0.29}>eau de chaux</T><T x={5.65} y={9} t={0.29} c={r.f.trouble > 0.5 ? '#c23a12' : '#16203a'}>{r.f.trouble > 0.5 ? 'trouble' : 'limpide'}</T>
      <path d="M5.9 3.9V3.3Q5.9 3 6.2 3H6.5Q6.7 3 6.7 3.3V5.4Q6.7 5.7 7 5.7H7.7Q8.05 5.7 8.05 5.4V5" fill="none" stroke="#7d8794" strokeWidth="0.1" />
      {!m.air && <><ellipse cx="8.05" cy={5 - R * 1.05} rx={R * 0.95} ry={R * 1.05} fill="#e2452f" stroke="#8f2415" strokeWidth="0.05" /><T x={8.05} y={6.4} t={0.36}>{`${fr(r.f.co2, 2)} L`}</T></>}
      {['glucose', 'alcool'].map((q, i) => { const t = m.tests[q]; return <g key={q} onClick={() => actions.tester(q)} style={ptr}><rect x={9.9 + i * 2.9} y="2" width="2.6" height="1.5" rx="0.14" fill="#fff" stroke="#1553c1" strokeWidth="0.04" /><rect x={10.05 + i * 2.9} y="2.2" width="0.55" height="1.1" rx="0.06" fill={TEINTE_TEST[q][t ? (t.plus ? '+' : '-') : '']} stroke="#16203a" strokeWidth="0.03" /><T x={10.8 + i * 2.9} y={2.62} t={0.32} a="start">{q}</T><T x={10.8 + i * 2.9} y={3.12} t={0.28} a="start" c={t ? '#16203a' : '#1553c1'}>{t ? (t.plus ? 'présent' : 'absent') : 'tester'}</T></g>; })}
      <T x={9.9} y={4.5} t={0.36} a="start" c={m.air ? COULEUR.air : COULEUR.sansAir}>{!vivant || !m.glucose ? 'Aucune transformation' : m.air ? 'Respiration' : 'Fermentation alcoolique'}</T>
      {vivant && m.glucose && <><T x={9.9} y={5.05} t={0.28} a="start">{m.air ? 'glucose + dioxygène → eau + gaz carbonique' : 'glucose → alcool + gaz carbonique'}</T></>}
      {[['glucose', r.f.reste, COULEUR.glucose], ['alcool', r.f.alcool, COULEUR.alcool]].map(([n, v, k], i) => <g key={n}><T x={9.9} y={6.15 + i * 0.95} t={0.3} a="start">{n}</T><rect x="11.4" y={5.85 + i * 0.95} width="3" height="0.42" rx="0.08" fill="#e3e8ef" /><rect x="11.4" y={5.85 + i * 0.95} width={(v / 2) * 3} height="0.42" rx="0.08" fill={k} /><T x={14.5} y={6.17 + i * 0.95} t={0.28} a="start">{`${fr(v, 2)} g`}</T></g>)}
      <T x={9.9} y={8.1} t={0.26} a="start">{`Contenu : eau${m.glucose ? ', glucose' : ''}, ${LEVURES[m.levures].dit}.`}</T>
    </>
  );
}
function Pate({ m, r }) {
  return r.pates.map(({ T: C, v }, i) => {
    const x = 1.6 + i * 2.8; const h = (v / 120) * 5; const k = (v / PATE_0 - 1) / 1.7;
    return (
      <g key={C}>
        <rect x={x - 0.75} y="6" width="2.5" height="1.5" rx="0.12" fill="#cfe6f0" stroke="#8fa3b4" strokeWidth="0.05" /><path d={`M${x} 1.9V7.1H${x + 1}V1.9`} fill="#fbfdff" stroke="#16203a" strokeWidth="0.06" />
        <path d={`M${x + 0.03} 7.07V${7.07 - h + 0.15}Q${x + 0.5} ${7.07 - h - 0.2} ${x + 0.97} ${7.07 - h + 0.15}V7.07Z`} fill="#ecd9ac" />
        {Array.from({ length: Math.round(5 + 14 * k) }, (_, j) => <circle key={j} cx={x + 0.15 + ((j * 7) % 11) * 0.07} cy={7 - (((j * 13) % 19) / 19) * h * 0.94} r={0.03 + 0.09 * k * (((j * 5) % 7) / 7)} fill="#b98f4e" />)}
        {[40, 80, 120].map((q) => <g key={q}><path d={`M${x} ${7.07 - (q / 120) * 5}h0.22`} stroke="#16203a" strokeWidth="0.04" /><T x={x - 0.1} y={7.17 - (q / 120) * 5} t={0.22} a="end">{`${q}`}</T></g>)}
        <rect x={x - 0.35} y="7.6" width="1.7" height="0.6" rx="0.1" fill={BAIN_COULEUR[i]} /><T x={x + 0.5} y={8.02} t={0.34} c="#fff">{`${C} °C`}</T><T x={x + 0.5} y={8.7} t={0.32}>{`${fr(v, 0)} mL`}</T>
        {m.cuit && <ellipse cx={x + 0.5} cy={9.4} rx="0.85" ry={0.16 + 0.26 * k} fill="#f3dfb0" stroke="#a45c1e" strokeWidth="0.09" />}
      </g>
    );
  });
}
function Lait({ m, r }) {
  const [x0, x1, y0, y1] = [9.4, 15.4, 2.1, 7.9]; const X = (h) => x0 + (h / FIN.lait) * (x1 - x0); const Y = (q) => y1 - ((q - 4) / 3) * (y1 - y0);
  return (
    <>
      <rect x="0.5" y="1.9" width="7.7" height="6.2" rx="0.25" fill="#fff3e2" stroke="#8fa3b4" strokeWidth="0.14" /><rect x="5.5" y="1.55" width="2" height="0.7" rx="0.1" fill="#10151c" /><T x={6.5} y={2.03} t={0.38} c="#ffb03a">{`${m.Tl} °C`}</T>
      {[['A', 2.1, m.seme ? 'lait + ferments' : 'lait', r.potA, '#d2622f'], ['B', 5.7, 'lait seul', r.potB, '#2f6fd0']].map(([n, x, t, p, c]) => { const a = m.penche ? 28 : 0; const k = p.pris ? 0 : Math.tan((a * Math.PI) / 180) * 1.05; return (
        <g key={n}><g transform={`rotate(${a} ${x + 1.05} 6.9)`}><path d={`M${x - 1.02} 6.87V${5.1 + k}L${x + 1.02} ${5.1 - k}V6.87Z`} fill={p.pris ? '#f3e3bd' : '#ffffff'} stroke="#cbbf9d" strokeWidth="0.03" /><path d={`M${x - 1.05} 4V6.9H${x + 1.05}V4`} fill="none" stroke="#16203a" strokeWidth="0.06" /><rect x={x - 0.35} y="5.8" width="0.7" height="0.7" rx="0.1" fill={c} /><T x={x} y={6.32} t={0.48} c="#fff">{n}</T></g>
          <T x={x} y={7.55} t={0.28}>{t}</T><T x={x} y={3.4} t={0.42} c={c}>{`pH ${fr(p.pH, 1)}`}</T></g>
      ); })}
      <T x={4.35} y={8.75} t={0.3}>{r.potA.pris ? 'Pot A : lait caillé, il ne coule plus.' : 'Le lait des deux pots est liquide.'}</T>
      {[4, 5, 6, 7].map((q) => <g key={q}><path d={`M${x0} ${Y(q)}H${x1}`} stroke="#cfd8e3" strokeWidth="0.03" /><T x={x0 - 0.12} y={Y(q) + 0.1} t={0.28} a="end">{`${q}`}</T></g>)}{[0, 2, 4, 6, 8].map((h) => <T key={h} x={X(h)} y={8.35} t={0.28}>{`${h}`}</T>)}<T x={(x0 + x1) / 2} y={8.85} t={0.28}>heures</T><T x={x0} y={1.75} t={0.34} a="start">pH du lait</T>
      <path d={`M${x0} ${Y(PH_CAILLE)}H${x1}`} stroke="#d99a1f" strokeWidth="0.05" strokeDasharray="0.2 0.14" /><T x={x0 + 0.1} y={Y(PH_CAILLE) + 0.4} t={0.26} a="start" c="#8a5c06">4,6 : le lait caille</T>
      {[[false, '#2f6fd0'], [m.seme, '#d2622f']].map(([s, c], i) => <path key={i} d={chemin(Array.from({ length: 81 }, (_, j) => (j / 80) * m.tl).map((h) => [X(h), Y(lait(m.Tl, h, s).pH) - i * 0.05]))} fill="none" stroke={c} strokeWidth="0.09" />)}
    </>
  );
}
function Comptage({ m, r, actions }) {
  const E = 2.75;
  return ['air', 'sansAir'].map((c, i) => {
    const [cx, cy] = [4 + i * 7.9, 5]; const [w, h] = [RECT.l * E, RECT.p * E]; const n = dansRectangle(c, m.tc);
    return (
      <g key={c}>
        <rect x={cx - w / 2} y={cy - h / 2} width={w} height={h} fill="#eef4f1" stroke="#16203a" strokeWidth="0.07" />
        {Array.from({ length: RECT.nx - 1 }, (_, j) => <path key={`v${j}`} d={`M${cx - w / 2 + ((j + 1) * w) / RECT.nx} ${cy - h / 2}v${h}`} stroke="#9db0bd" strokeWidth="0.03" />)}{Array.from({ length: RECT.nz - 1 }, (_, j) => <path key={`h${j}`} d={`M${cx - w / 2} ${cy - h / 2 + ((j + 1) * h) / RECT.nz}h${w}`} stroke="#9db0bd" strokeWidth="0.03" />)}
        {PLACES[c].slice(0, n).map(([x, z, s, a, b], j) => { const on = m.marques[c].includes(j); return <g key={j} transform={`translate(${cx + x * E} ${cy + z * E}) rotate(${(-a * 180) / Math.PI})`} onClick={() => actions.marquer(c, j)} style={ptr}><circle r="0.34" fill="transparent" />{b > 0.45 && <circle cx={0.3 * s} r={0.1 * s} fill={on ? '#ffd23a' : '#f2dca6'} stroke="#8a6a2a" strokeWidth="0.03" />}<ellipse rx={0.26 * s} ry={0.21 * s} fill={on ? '#ffd23a' : '#f2dca6'} stroke={on ? '#e0671c' : '#8a6a2a'} strokeWidth={on ? 0.07 : 0.035} /><circle cx="0.08" r="0.07" fill="#7d3f8c" /></g>; })}
        <rect x={cx - 1.6} y="1.55" width="3.2" height="0.6" rx="0.14" fill={COULEUR[c]} /><T x={cx} y={1.97} t={0.34} c="#fff">{CULTURES[c].nom}</T>
        <T x={cx} y={8.25} t={0.34}>{r[c].juste ? `${r[c].n} × 2 = ${2 * r[c].n} millions par mL` : `${m.propose[c]} levures comptées`}</T>
      </g>
    );
  });
}
const VUES = { flacon: Flacon, pate: Pate, lait: Lait, comptage: Comptage };
const TITRE = { flacon: 'Le flacon de levures', pate: 'La pâte à pain', lait: 'Du lait au yaourt', comptage: 'Compter les levures' };
export default function Vue2D({ store, actions }) {
  const m = useStore(store, (s) => s.montage);
  const r = useStore(store, (s) => s.resultat);
  const V = VUES[m.poste];
  return (
    <div className="fg2">
      <svg className="gf-feuille" viewBox="0 0 16 10" role="img" aria-label={TITRE[m.poste]}>
        <rect width="16" height="10" fill="#fffdf6" />
        <T x={0.4} y={0.75} t={0.46} a="start">{TITRE[m.poste]}</T>
        <V m={m} r={r} actions={actions} />
      </svg>
    </div>
  );
}
