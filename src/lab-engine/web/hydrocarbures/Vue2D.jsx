'use client';
// Vue 2D des hydrocarbures : formule développée, flamme et tests, cuisine en coupe.
import { useStore } from 'zustand';
import { GAZ, INFLAMMABLE, equationCombustion } from '@/lab-engine/models/hydrocarbures/modele';
import { fr } from '@/lab-engine/core/atelier';
import { T } from '../lentilles/Vue2D';
import { developpee } from './noms';

function Molecule({ m, r, actions }) {
  const x = r.molecule;
  const { k, traits, lettres } = developpee(m, x.ramifie, 15.6, 5.6);
  return (
    <>
      <T x={0.5} y={0.8} a="start" t={0.44}>{x.complete ? `${x.nom}${x.usuel ? ` (${x.usuel})` : ''} : ${x.famille}` : 'Touche une place « ? » pour poser un hydrogène'}</T>
      <g transform="translate(0.2 1.2)">
        {traits.map((t, i) => <path key={i} d={`M${t.a.join(' ')}L${t.b.join(' ')}`} stroke={t.libre ? '#e08a1a' : '#23405e'} strokeWidth={Math.min(0.1, k * 0.05)} strokeDasharray={t.libre ? '0.16 0.12' : undefined} />)}
        {lettres.map((q, i) => (
          <g key={i} onClick={q.i < 0 ? undefined : () => (q.pose ? actions.oter(q.i) : actions.poser(1, q.i))} style={{ cursor: q.i < 0 ? 'default' : 'pointer' }}>
            <circle cx={q.p[0]} cy={q.p[1]} r={k * (q.t === 'C' ? 0.21 : 0.17)} fill={q.t === 'C' ? '#2f3338' : q.pose ? '#ffffff' : '#fff1d6'} stroke={q.pose ? '#5b6b80' : '#e08a1a'} strokeWidth="0.05" />
            <T x={q.p[0]} y={q.p[1] + k * 0.08} t={k * 0.23} c={q.t === 'C' ? '#ffffff' : q.pose ? '#16203a' : '#b86a00'}>{q.pose ? q.t : '?'}</T>
          </g>
        ))}
      </g>
      <T x={8} y={7.7} t={0.6} c="#7a1f14">{x.complete ? x.semi : `encore ${x.libres} liaison${x.libres > 1 ? 's' : ''} libre${x.libres > 1 ? 's' : ''}`}</T>
      {[['formule brute', x.formule], ['masse molaire', `${x.masse} g/mol`], ['densité', x.complete ? fr(x.densite) : '?'], ['à 25 °C', x.complete ? x.etat : '?']].map(([a, b], i) => (
        <g key={a}>
          <T x={2 + i * 4} y={8.7} t={0.32} g={500}>{a}</T>
          <T x={2 + i * 4} y={9.4} t={0.5} c="#0e7490">{b}</T>
        </g>
      ))}
    </>
  );
}
function Combustion({ m, r }) {
  const b = r.combustion;
  const g = GAZ[m.gaz];
  const feu = m.allume;
  const bleu = feu ? Math.min(1, b.eau / 9) : 0;
  const trouble = feu ? b.trouble : 0;
  return (
    <>
      <T x={0.5} y={0.75} a="start" t={0.42}>{`${g.nom} 0,24 L/min, air ${fr(m.air, 1)} L/min, ${m.tB} min`}</T>
      <path d="M2.4 8.8H4.2L3.9 8.4H3.5V6.2H3.1V8.4H2.7Z" fill="#8a94a1" stroke="#4a5a70" strokeWidth="0.05" />
      {feu && (b.complete ? (
        <g><path d="M3.3 3.9Q4 5.3 3.55 6.2H3.05Q2.6 5.3 3.3 3.9Z" fill="#3f7bff" opacity="0.85" /><path d="M3.3 5Q3.6 5.6 3.42 6.2H3.18Q3 5.6 3.3 5Z" fill="#c9f1ff" /></g>
      ) : (
        <g><path d="M3.3 3.2Q4.3 5 3.6 6.2H3Q2.3 5 3.3 3.2Z" fill="#ff9a1e" opacity="0.9" /><path d="M3.3 4.5Q3.7 5.4 3.45 6.2H3.15Q2.9 5.4 3.3 4.5Z" fill="#ffe9a8" />{b.parMole.suie > 0 && [0, 1, 2, 3, 4].map((i) => <circle key={i} cx={2.9 + ((i * 0.37) % 0.8)} cy={3.4 - i * 0.24} r="0.07" fill="#1b1715" />)}</g>
      ))}
      <path d="M1.9 4.3L3.05 2.9V1.7H3.55V2.9L4.7 4.3" fill={feu ? `rgba(15,12,10,${(b.noirci * 0.85).toFixed(2)})` : 'none'} stroke="#5b7ea6" strokeWidth="0.08" />
      <path d="M3.3 1.7V1.3H6.4V5.6" fill="none" stroke="#9db4c4" strokeWidth="0.14" />
      <path d="M6.4 4.2V6.6A0.8 0.8 0 0 0 8 6.6V4.2" fill="none" stroke="#5b7ea6" strokeWidth="0.72" />
      <path d="M6.4 4.2V6.6A0.8 0.8 0 0 0 8 6.6V4.2" fill="none" stroke="#f1f0ea" strokeWidth="0.58" />
      <path d="M6.4 4.2V6.6A0.8 0.8 0 0 0 8 6.6V4.2" fill="none" stroke="#1c66d8" strokeWidth="0.58" pathLength="1" strokeDasharray={`${bleu} 2`} opacity={bleu > 0.01 ? 1 : 0} />
      <path d="M8 4.2V2.6H10.2V7.4" fill="none" stroke="#9db4c4" strokeWidth="0.14" />
      <path d="M9.7 4.8H10.9V7.6Q10.9 8.2 10.3 8.2T9.7 7.6Z" fill={trouble > 0.02 ? `rgba(245,245,240,${(0.3 + 0.7 * trouble).toFixed(2)})` : '#d6eaf2'} />
      <path d="M9.7 3.4V7.6Q9.7 8.2 10.3 8.2T10.9 7.6V3.4" fill="none" stroke="#5b7ea6" strokeWidth="0.08" />
      {trouble > 0.3 && [0, 1, 2, 3, 4, 5].map((i) => <circle key={i} cx={9.9 + ((i * 0.31) % 0.9)} cy={7.8 - ((i * 0.53) % 2.4)} r="0.06" fill="#b9b8ae" />)}
      <T x={7.2} y={8.2} t={0.32} g={600}>sulfate anhydre</T>
      <T x={10.3} y={8.75} t={0.32} g={600}>eau de chaux</T>
      <rect x="11.8" y="1.6" width="3.6" height="1.5" rx="0.15" fill={feu && b.ppm > 30 ? '#a81e16' : '#15603a'} />
      <T x={13.6} y={2.15} t={0.32} c="#fff">{feu && b.ppm > 30 ? 'ALERTE CO' : 'détecteur de CO'}</T>
      <T x={13.6} y={2.85} t={0.52} c="#fff">{`${feu ? fr(b.ppm, 0) : 0} ppm`}</T>
      {[['CO₂', `${fr(b.co2)} L`], ['eau', `${fr(b.eau)} g`], ['CO', `${fr(b.co)} L`], ['suie', `${fr(b.suie)} g`]].map(([a, v], i) => (
        <g key={a}>
          <T x={11.9} y={4.2 + i * 1.05} a="start" t={0.34} g={500}>{a}</T>
          <T x={15.3} y={4.25 + i * 1.05} a="end" t={0.48} c="#0e7490">{v}</T>
        </g>
      ))}
      <T x={8} y={9.6} t={0.48} c="#7a1f14">{equationCombustion(g.n, g.h).texte}</T>
    </>
  );
}
function Cuisine({ m, r, actions }) {
  const c = r.cuisine;
  const g = INFLAMMABLE[m.gazK];
  const lourd = g.zone === 'sol';
  const op = Math.min(0.75, Math.sqrt(c.couche / 9) * 0.75);
  return (
    <>
      <rect x="1" y="1.2" width="14" height="7.6" fill="#f7ecd0" stroke="#8a6a4a" strokeWidth="0.14" />
      <g onClick={() => actions.ouvrir('fenetre')} style={{ cursor: 'pointer' }}>
        <rect x="2.2" y="2.4" width="2.4" height="2" fill={m.fenetre ? '#bfe3f7' : '#4f97b8'} stroke="#5b3d22" strokeWidth="0.1" />
        {!m.fenetre && <path d="M3.4 2.4v2" stroke="#2f6d92" strokeWidth="0.08" />}
        <T x={3.4} y={2.1} t={0.3} g={600}>{m.fenetre ? 'fenêtre ouverte' : 'fenêtre fermée'}</T>
      </g>
      <g onClick={() => actions.ouvrir('porte')} style={{ cursor: 'pointer' }}>
        <rect x="11.9" y="2.8" width="2.1" height="6" fill={m.porte ? '#e8d2a6' : '#2f7d6b'} stroke="#5b3d22" strokeWidth="0.1" />
        {m.porte && <path d="M11.9 2.8L11.2 3.3V8.8H11.9Z" fill="#2f7d6b" />}
        <T x={12.95} y={2.5} t={0.3} g={600}>{m.porte ? 'porte ouverte' : 'porte fermée'}</T>
      </g>
      <path d="M6 5.9H9.4V6.2H9.2V8.8H8.9V6.2H6.5V8.8H6.2V6.2H6Z" fill="#cfd9d9" stroke="#7d8a8a" strokeWidth="0.05" />
      <rect x="6.5" y="5.6" width="2.3" height="0.3" fill="#aab3bc" />
      <path d="M7.9 5.5Q7.6 4.8 8 4.6H9Q9.4 4.8 9.1 5.5Z" fill="#c9d0d7" stroke="#7d8790" strokeWidth="0.05" />
      <path d="M4.3 7.2Q4.3 6.8 4.8 6.8H5.2Q5.7 6.8 5.7 7.2V8.5Q5.7 8.8 5.4 8.8H4.6Q4.3 8.8 4.3 8.5Z" fill="#d9772b" stroke="#8a4a18" strokeWidth="0.06" />
      <g onClick={actions.robinet} style={{ cursor: 'pointer' }}><rect x="4.75" y="6.4" width="0.5" height="0.2" fill={m.robinet ? '#d8352b' : '#2f9e58'} /><rect x="4.93" y="6.6" width="0.14" height="0.2" fill="#c79a3c" /></g>
      <path d="M5.1 6.7Q5.9 6.7 5.95 7.2T6.3 6.4T6.6 5.8" fill="none" stroke={m.tuyau === 'use' ? '#7b5a41' : '#ff8a1f'} strokeWidth="0.13" />
      {m.savon && [0, 1, 2, 3].map((i) => <circle key={i} cx={5.85 + i * 0.12} cy={7.2 - (i % 2) * 0.14} r={c.fuite ? 0.13 : 0.05} fill="#fff" stroke="#6f8aa5" strokeWidth="0.025" />)}
      <g onClick={actions.interrupteur} style={{ cursor: 'pointer' }}><rect x="10.3" y="4.8" width="0.4" height="0.55" rx="0.05" fill="#fff" stroke="#7d8790" strokeWidth="0.05" /><rect x="10.42" y="4.92" width="0.16" height="0.3" fill="#c9d0d7" /></g>
      {op > 0.03 && <rect x="1.07" y={lourd ? 7.7 : 1.27} width="13.86" height="1.05" fill="#7c4be0" opacity={op} />}
      {c.fuite && <path d={lourd ? 'M6 7.3Q6.5 7.5 6.6 8.3' : 'M6 7.1Q6.9 5 6.2 2.4'} stroke="#7c4be0" strokeWidth="0.14" strokeDasharray="0.2 0.14" fill="none" />}
      {[['au plafond', c.plafond, 1.75], ['au sol', c.sol, 8.45]].map(([n, v, y]) => <T key={n} x={9.7} y={y} t={0.42} c={v >= g.bas && v <= g.haut ? '#b3201a' : '#2b1b52'}>{`${fr(v, 1)} % ${n}`}</T>)}
      {m.explose && <><rect x="1.07" y="1.27" width="13.86" height="7.46" fill="#ff8a1e" opacity="0.55" /><T x={8} y={5.2} t={0.8} c="#7a1206">Explosion : scène arrêtée</T></>}
      <T x={1} y={0.8} a="start" t={0.42}>{`${g.nom} (d = ${fr(g.d)}), ${m.tK} min`}</T>
      <T x={8} y={9.55} t={0.36} g={600} c="#7a1f14">{`Mélange explosif entre ${fr(g.bas, 1)} % et ${fr(g.haut, 1)} % de gaz dans l’air`}</T>
    </>
  );
}
const VUES = { molecule: Molecule, combustion: Combustion, cuisine: Cuisine };
export default function Vue2D({ store, actions }) {
  const m = useStore(store, (s) => s.montage);
  const r = useStore(store, (s) => s.resultat);
  const Vue = VUES[m.poste];
  return (
    <div className="fg2">
      <svg className="gf-feuille" viewBox="0 0 16 10" role="img" aria-label={r.message}>
        <rect width="16" height="10" fill="#fdfcf6" />
        <Vue m={m} r={r} actions={actions} />
      </svg>
    </div>
  );
}
