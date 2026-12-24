'use client';
// Vue 2D : schémas de l'électrisation, des interactions, des électroscopes et du circuit.
import { useStore } from 'zustand';
import { BAGUETTES, BARREAUX, CHIFFONS, SIGNES, SOLUTIONS, ecart } from '@/lab-engine/models/electrisation/modele';
import { fr } from '@/lab-engine/core/atelier';
import { V } from '../forces/Vue2D';
import { T } from '../lentilles/Vue2D';

const TEINTE = { ebonite: '#17171a', pvc: '#aeb4bb', verre: '#bfe6dc', acier: '#c3cad2', mystere: '#7b3fb0', cuivre: '#c9793f', bois: '#c99a5b' };
const Signe = ({ x, y, s, r = 0.2 }) => (
  <g>
    <circle cx={x} cy={y} r={r} fill={s > 0 ? '#d2281e' : s < 0 ? '#1f6fe0' : '#7b3fb0'} />
    {s === 0 ? <T x={x} y={y + 0.13} c="#ffffff" t={0.34}>?</T> : <path d={`M${x - r * 0.55} ${y}h${r * 1.1}${s > 0 ? `M${x} ${y - r * 0.55}v${r * 1.1}` : ''}`} stroke="#ffffff" strokeWidth="0.07" />}
  </g>
);
const ligne = (n, x, y, dx, s, k = 8) => Array.from({ length: n }, (_, i) => <Signe key={`${s}${i}${x}${y}`} x={x + (i % k) * dx} y={y + Math.floor(i / k) * 0.46} s={s} />);
function Frotter({ m, r, loupe }) {
  const e = Math.round((Math.abs(r.Q) / 50) * 6 + (r.Q ? 0.49 : 0));
  const s = Math.sign(r.Q);
  return (
    <>
      <T x={0.6} y={1} a="start">{BAGUETTES[m.baguette].nom}</T>
      <rect x="1" y="2.5" width="8.6" height="0.55" rx="0.27" fill={TEINTE[m.baguette]} stroke="#5b6b86" strokeWidth="0.05" />
      {loupe && ligne(8, 5.2, 2.05, 0.55, 1)}
      {loupe && ligne(8 - s * e, 5.2, 3.5, 0.55, -1)}
      <T x={11.2} y={1} a="start">{CHIFFONS[m.chiffon]}</T>
      <path d="M11 1.6q1.9-.5 3.8 0q.4 1.4 0 2.8q-1.9.5-3.8 0q-.4-1.4 0-2.8z" fill={m.chiffon === 'laine' ? '#8f2f3b' : '#efe3c8'} stroke="#5b6b86" strokeWidth="0.05" />
      {loupe && ligne(6, 11.5, 2.1, 0.55, 1, 6)}
      {loupe && ligne(6 + s * e, 11.5, 3.0, 0.55, -1, 6)}
      {e > 0 && <V a={s < 0 ? [10.9, 4.9] : [8.2, 4.9]} b={s < 0 ? [8.2, 4.9] : [10.9, 4.9]} c="#1f6fe0" nom="" />}
      {e > 0 && <T x={9.55} y={5.5} c="#1f6fe0" t={0.38}>{`${fr(r.milliards)} milliards d’électrons`}</T>}
      <T x={5.3} y={5.4} c={s > 0 ? '#c2281e' : s < 0 ? '#1f5fc0' : '#475569'}>{`${r.Q > 0 ? '+' : ''}${fr(r.Q, 1)} nC`}</T>
      <T x={12.9} y={6.2} c={s < 0 ? '#c2281e' : s > 0 ? '#1f5fc0' : '#475569'}>{`${r.Q < 0 ? '+' : ''}${fr(-r.Q || 0, 1)} nC`}</T>
      <rect x="1" y="8.4" width="7" height="0.16" fill="#26486f" />
      {Array.from({ length: 40 }, (_, i) => {
        const colle = i < r.colles;
        return <rect key={i} x={colle ? 5 + ((i * 0.37) % 4.4) : 1.3 + ((i * 0.61) % 6.3)} y={colle ? 3.08 + (i % 3) * 0.12 : 8.2 - (i % 2) * 0.1} width="0.26" height="0.12" fill={['#e8a21c', '#d2422f', '#1f6fe0', '#159447'][i % 4]} />;
      })}
      <T x={1} y={9.2} a="start" t={0.38} g={500}>{m.pres ? `${r.colles} confettis collés` : 'confettis sur la table'}</T>
    </>
  );
}
function Interaction({ m, r }) {
  const att = r.inter.effet === 'attraction';
  const d = 1.1 + m.distance * 0.17;
  const l = Math.min(1.6, 0.4 + r.inter.F * 0.16);
  const y = 3.4;
  const sa = m.suspendue === 'mystere' && m.reponse !== '+' ? 0 : SIGNES[m.suspendue];
  return (
    <>
      <T x={0.6} y={1} a="start">Vue de dessus</T>
      <circle cx="4" cy={y} r="0.13" fill="#5b6b86" />
      <g transform={`rotate(${(att ? 1 : -1) * Math.min(18, r.inter.F * 3)} 4 ${y})`}>
        <rect x="1.4" y={y - 0.22} width="5.2" height="0.44" rx="0.22" fill={TEINTE[m.suspendue]} stroke="#5b6b86" strokeWidth="0.05" />
        {ligne(4, 4.9, y, 0.45, sa)}
        <V a={[6.5, y]} b={[6.5, y + (att ? l : -l)]} c="#e8590c" />
      </g>
      <rect x="5.2" y={y + d - 0.22} width="5.4" height="0.44" rx="0.22" fill={TEINTE[m.approchee]} stroke="#5b6b86" strokeWidth="0.05" />
      {ligne(4, 5.5, y + d, 0.45, SIGNES[m.approchee])}
      <V a={[7.4, y + d]} b={[7.4, y + d + (att ? -l : l)]} c="#1f6fe0" />
      <path d={`M8.4 ${y}V${y + d}`} stroke="#16203a" strokeWidth="0.04" strokeDasharray="0.16 0.12" />
      <T x={8.7} y={y + d / 2} a="start" t={0.42}>{`${m.distance} cm`}</T>
      <T x={0.6} y={8.9} a="start" t={0.52} c={att ? '#15803d' : '#c2410c'}>{att ? 'attraction' : 'répulsion'}</T>
      <T x={11} y={1.2} a="start" t={0.44}>{`F = ${fr(r.inter.F, 2)} mN`}</T>
    </>
  );
}
function Electroscope({ m, r, loupe }) {
  return (
    <g transform="translate(1.1 -0.2) scale(0.84)">
      {[[4.2, r.electro[0]], [10.8, r.electro[1]]].map(([x, q]) => {
        const a = (ecart(q) * Math.PI) / 180;
        const n = q === 0 ? 0 : Math.abs(q) === 1 ? 4 : 2;
        return (
          <g key={x}>
            <circle cx={x} cy="6" r="2.2" fill="#eef5fa" stroke="#7b8794" strokeWidth="0.14" />
            <path d={`M${x} 2.5V5.2M${x - 1.1} 2.5h2.2M${x} 8.2v.7M${x - 1.2} 8.9h2.4`} stroke="#5b6b86" strokeWidth="0.16" />
            {[-1, 1].map((s) => <path key={s} d={`M${x} 5.2l${s * Math.sin(a) * 1.9} ${Math.cos(a) * 1.9}`} stroke="#d49a1c" strokeWidth="0.12" />)}
            {loupe && ligne(n, x - (n - 1) * 0.25, 2.1, 0.5, Math.sign(q))}
            {loupe && n > 0 && [-1, 1].map((s) => <Signe key={s} x={x + s * (Math.sin(a) * 1.5 + 0.1)} y={5.2 + Math.cos(a) * 1.5} s={Math.sign(q)} />)}
          </g>
        );
      })}
      {m.barreau !== 'aucun' && <rect x="3.6" y="2.55" width="7.8" height="0.3" rx="0.1" fill={TEINTE[m.barreau]} stroke="#5b6b86" strokeWidth="0.04" />}
      {m.barreau !== 'aucun' && <T x={7.5} y={3.5} t={0.42}>{`${BARREAUX[m.barreau].nom}${m.apport ? (BARREAUX[m.barreau].conducteur ? ' : conducteur' : ' : isolant') : ''}`}</T>}
      {m.apport !== 0 && BARREAUX[m.barreau].conducteur && <V a={m.apport < 0 ? [6.1, 1.6] : [8.9, 1.6]} b={m.apport < 0 ? [8.9, 1.6] : [6.1, 1.6]} c="#1f6fe0" />}
      {m.apport !== 0 && BARREAUX[m.barreau].conducteur && <T x={7.5} y={1.2} t={0.36} c="#1f6fe0">électrons</T>}
    </g>
  );
}
function Circuit({ m, r, loupe }) {
  const s = SOLUTIONS[m.solution];
  const on = r.circuit.I > 0;
  const f = (x, y, a) => <path key={`${x}${y}`} d="M0.2 0L-0.16 -0.16V0.16Z" transform={`translate(${x} ${y}) rotate(${a})`} fill="#e8590c" />;
  return (
    <>
      <path d="M6.6 1.4H2V8M2 8H5M8.6 8H13V1.4H7.4" stroke="#16203a" strokeWidth="0.08" fill="none" />
      <path d="M6.6 0.7v1.4" stroke="#16203a" strokeWidth="0.08" />
      <path d="M7.4 1v0.8" stroke="#16203a" strokeWidth="0.2" />
      <T x={6.2} y={0.9} t={0.42} c="#c2281e">+</T>
      <T x={7.9} y={0.9} t={0.42} c="#1f5fc0">−</T>
      <circle cx="2" cy="3.2" r="0.62" fill="#fdfcf6" stroke="#16203a" strokeWidth="0.08" />
      <T x={2} y={3.4} t={0.56}>A</T>
      <T x={2.9} y={3.3} a="start" t={0.42} c="#c2410c">{`${fr(r.circuit.I * 1000)} mA`}</T>
      <circle cx="2" cy="5.8" r="0.62" fill={on ? '#ffb3ad' : '#fdfcf6'} stroke="#16203a" strokeWidth="0.08" />
      <path d="M1.65 5.5h0.7L2 6.1zM1.65 6.1h0.7" stroke="#16203a" strokeWidth="0.07" fill={on ? '#d2281e' : '#ffffff'} />
      <T x={2.9} y={4.9} a="start" t={0.38} g={500}>{on ? 'DEL allumée' : 'DEL éteinte'}</T>
      <path d={m.ferme ? 'M13 4.1V5.5' : 'M13 5.5L13.7 4.3'} stroke="#16203a" strokeWidth="0.1" />
      <path d="M13 4.1V5.5" stroke="#fdfcf6" strokeWidth={m.ferme ? 0 : 0.16} />
      <circle cx="13" cy="4.1" r="0.1" /><circle cx="13" cy="5.5" r="0.1" />
      {!m.ferme && <path d="M13 5.5L13.7 4.3" stroke="#16203a" strokeWidth="0.1" />}
      <path d="M4.4 5.2V9.2H9.2V5.2" stroke="#7b8794" strokeWidth="0.1" fill="none" />
      <rect x="4.45" y="6" width="4.7" height="3.15" fill={{ huile: '#e7b92f', citron: '#e9e48f' }[m.solution] ?? '#d4ecf5'} opacity="0.7" />
      <path d="M5 5V8.6M8.6 5V8.6" stroke="#2f3237" strokeWidth="0.26" />
      {loupe && s.plus && [0, 1, 2].map((i) => <g key={i}><Signe x={5.7 + i * 0.95} y={6.6} s={1} /><Signe x={5.7 + i * 0.95} y={7.9} s={-1} /></g>)}
      {loupe && s.plus && on && <><V a={[5.6, 7.2]} b={[8, 7.2]} c="#d2281e" /><V a={[8, 8.5]} b={[5.6, 8.5]} c="#1f6fe0" /></>}
      {on && [f(2, 2.2, 90), f(2, 7.2, 90), f(10.9, 8, 0), f(10.5, 1.4, 180)]}
      <T x={6.8} y={5.6} t={0.4}>{s.nom}</T>
      {on && <T x={9.6} y={3.2} a="middle" t={0.36} c="#c2410c">flèches orange : sens du courant</T>}
    </>
  );
}
const LABEL = { frotter: 'Transfert d’électrons entre la baguette et le chiffon', interaction: 'Forces entre deux baguettes chargées', electroscope: 'Deux électroscopes et leur barreau', solutions: 'Schéma du circuit qui traverse la solution' };
export default function Vue2D({ store }) {
  const m = useStore(store, (s) => s.montage);
  const r = useStore(store, (s) => s.resultat);
  const loupe = useStore(store, (s) => s.extra.loupe !== false);
  const Dessin = { frotter: Frotter, interaction: Interaction, electroscope: Electroscope, solutions: Circuit }[m.poste];
  return (
    <div className="fg2">
      <svg viewBox="0 0 16 10" className="gf-feuille" role="img" aria-label={LABEL[m.poste]}>
        <rect width="16" height="10" fill="#fdfcf6" />
        <Dessin m={m} r={r} loupe={loupe} />
      </svg>
    </div>
  );
}
