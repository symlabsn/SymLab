'use client';
// Vue 2D : tableau des tests, dosage avec sa courbe, acide sur le calcaire.
import { useStore } from 'zustand';
import { ACIDES, COULEURS_BBT, PAPIER, SOLUTIONS, bbt, papier } from '@/lab-engine/models/acides/modele';
import { fr } from '@/lab-engine/core/atelier';
import { T } from '../lentilles/Vue2D';
import { NOM_ION, TEINTE_ION } from './Verrerie';
import { COULEUR_NATURE, ORDRE, pastilles } from './noms';

function Classer({ m, actions }) {
  return (
    <>
      <T x={0.5} y={0.8} a="start" t={0.42}>Solution</T>
      {[['BBT', 6], ['papier pH', 8.6], ['pH-mètre', 11.2], ['classée', 14]].map(([t, x]) => <T key={t} x={x} y={0.8} t={0.36} g={500}>{t}</T>)}
      {ORDRE.map((id, i) => {
        const s = SOLUTIONS[id];
        const f = m.tests[id] ?? [];
        const y = 1.15 + i * 0.94;
        return (
          <g key={id} onClick={() => actions.solution(id)} style={{ cursor: 'pointer' }}>
            <rect x="0.3" y={y} width="15.4" height="0.86" rx="0.16" fill={m.solution === id ? '#fff1c2' : i % 2 ? '#f6f3e6' : '#fdfcf6'} stroke={m.solution === id ? '#ffb000' : 'none'} strokeWidth="0.05" />
            <circle cx="0.8" cy={y + 0.43} r="0.24" fill={s.couleur} stroke="#8a96ab" strokeWidth="0.04" />
            <T x={1.25} y={y + 0.57} a="start" t={0.4}>{s.nom}</T>
            {f.includes('bbt') && <circle cx="6" cy={y + 0.43} r="0.3" fill={s.masque ? '#7a1230' : COULEURS_BBT[bbt(s.pH)]} />}
            {f.includes('papier') && (
              <>
                <rect x="8" y={y + 0.2} width="0.7" height="0.46" fill={PAPIER[papier(s.pH) - 1]} />
                <T x={9.1} y={y + 0.57} t={0.4}>{papier(s.pH)}</T>
              </>
            )}
            {f.includes('phmetre') && <T x={11.2} y={y + 0.57} t={0.42}>{fr(s.pH, 1)}</T>}
            {m.classement[id] && (
              <>
                <circle cx="13" cy={y + 0.43} r="0.2" fill={COULEUR_NATURE[m.classement[id]]} />
                <T x={13.35} y={y + 0.56} a="start" t={0.36}>{m.classement[id]}</T>
              </>
            )}
          </g>
        );
      })}
    </>
  );
}
function Doser({ m, r }) {
  const d = r.dosage;
  const X = (v) => 8.4 + (v / 25) * 7;
  const Y = (p) => 7.9 - (p / 14) * 5.6;
  const h = 0.4 + d.total * 0.045;
  const ions = Object.entries(pastilles(d)).flatMap(([k, n]) => Array.from({ length: n }, () => k));
  return (
    <>
      <T x={0.4} y={0.7} a="start" t={0.4}>{m.becher === 'acide' ? 'Soude dans l’acide chlorhydrique' : 'Acide chlorhydrique dans la soude'}</T>
      <rect x="1.75" y={1.1 + (m.v / 25) * 3.6} width="0.5" height={3.6 * (1 - m.v / 25)} fill="#cfe6f2" />
      <path d="M1.75 1V4.8L1.95 5.1V5.6H2.05V5.1L2.25 4.8V1" fill="none" stroke="#5b7ea6" strokeWidth="0.06" />
      {[0, 5, 10, 15, 20, 25].map((v) => (
        <g key={v}>
          <path d={`M1.75 ${1.1 + (v / 25) * 3.6}h.25`} stroke="#0b2f7a" strokeWidth="0.05" />
          <T x={1.6} y={1.2 + (v / 25) * 3.6} a="end" t={0.28} g={500}>{v}</T>
        </g>
      ))}
      <rect x="1.55" y="5.2" width="0.9" height="0.16" fill="#d8452b" />
      <rect x="0.75" y={8.6 - h} width="2.5" height={h} fill={COULEURS_BBT[d.teinte]} opacity="0.8" />
      <path d="M0.7 5.9V8.65H3.3V5.9" fill="none" stroke="#5b7ea6" strokeWidth="0.08" />
      <T x={2} y={9.3} t={0.36}>{`pH ${fr(d.pH, 1)}`}</T>
      <circle cx="5.4" cy="5.6" r="1.75" fill={{ jaune: '#fdf3c4', vert: '#d3efd8', bleu: '#d5e2fb' }[d.teinte]} stroke="#23272d" strokeWidth="0.12" />
      {ions.map((k, i) => {
        const j = (i * 17) % ions.length;
        const q = 1.45 * Math.sqrt((j + 0.5) / Math.max(12, ions.length));
        const [x, y] = [5.4 + q * Math.cos(j * 2.4), 5.6 + q * Math.sin(j * 2.4)];
        return (
          <g key={i}>
            <circle cx={x} cy={y} r="0.19" fill={TEINTE_ION[k]} />
            <text x={x} y={y + 0.06} fontSize="0.17" fontWeight="800" textAnchor="middle" fill="#fff">{NOM_ION[k]}</text>
          </g>
        );
      })}
      <T x={5.4} y={8} t={0.32} g={500}>ions du bécher</T>
      <path d="M8.4 2.1V7.9H15.6" stroke="#16203a" strokeWidth="0.06" fill="none" />
      <rect x="8.4" y={Y(7.6)} width="7" height={Y(6) - Y(7.6)} fill="#2f9e44" opacity="0.18" />
      {[0, 7, 14].map((p) => <T key={p} x={8.2} y={Y(p) + 0.12} a="end" t={0.32} g={500}>{p}</T>)}
      {[0, 5, 10, 15, 20, 25].map((v) => <T key={v} x={X(v)} y={8.35} t={0.32} g={500}>{v}</T>)}
      <T x={8.4} y={1.75} a="start" t={0.36}>pH</T>
      <T x={15.4} y={8.95} a="end" t={0.34}>volume versé (mL)</T>
      <polyline points={m.courbe.map(([v, p]) => `${X(v)},${Y(p)}`).join(' ')} fill="none" stroke="#c2410c" strokeWidth="0.1" />
      <circle cx={X(m.v)} cy={Y(d.pH)} r="0.17" fill="#c2410c" />
    </>
  );
}
function Calcaire({ m, r }) {
  const a = r.attaque;
  const s = ACIDES[m.acide];
  const h = 0.9 + m.Va / 110;
  const k = Math.cbrt(Math.max(0, a.reste) / 10);
  const n = m.plonge && a.bulles > 0.004 ? Math.round(4 + 22 * a.bulles) : 0;
  return (
    <>
      <T x={0.5} y={0.8} a="start" t={0.42}>{`${m.Va} mL : ${m.acide === 'chlorhydrique' ? `acide chlorhydrique à ${fr(m.Ca, 1)} mol/L` : s.nom.toLowerCase()}`}</T>
      <clipPath id="erl"><path d="M3.4 2.4V4L1 8.1Q0.9 8.7 1.5 8.7H6.5Q7.1 8.7 7 8.1L4.6 4V2.4Z" /></clipPath>
      <rect x="0.8" y={8.7 - h} width="6.4" height={h} fill={s.couleur} clipPath="url(#erl)" />
      <path d="M3.4 2.4V4L1 8.1Q0.9 8.7 1.5 8.7H6.5Q7.1 8.7 7 8.1L4.6 4V2.4" fill="none" stroke="#5b7ea6" strokeWidth="0.08" />
      {a.reste > 0.02 && (
        <g transform={m.plonge ? `translate(4 8.6) scale(${k})` : 'translate(8.1 8.6)'}>
          <path d="M-0.8 0L-0.95 -0.5L-0.4 -1L0.35 -0.95L0.9 -0.45L0.75 0Z" fill="#eadfc4" stroke="#a08c5c" strokeWidth="0.06" />
        </g>
      )}
      {Array.from({ length: n }, (_, i) => <circle key={i} cx={3.3 + ((i * 0.37) % 1.4)} cy={8.3 - ((i * 0.53) % Math.max(0.4, h - 0.6))} r={0.06 + (i % 3) * 0.02} fill="#fff" stroke="#7f9bb5" strokeWidth="0.02" />)}
      {m.plonge && (
        <>
          <rect x="3.35" y="2.05" width="1.3" height="0.5" fill="#c9723a" />
          <path d="M4 2.6V1.5H10.6V7.6" fill="none" stroke="#9db4c4" strokeWidth="0.16" />
        </>
      )}
      <path d="M9.9 3.6V8Q9.9 8.7 10.6 8.7T11.3 8V3.6" fill={`color-mix(in srgb, #ffffff ${Math.round(100 * a.trouble)}%, #dcebf0)`} stroke="#5b7ea6" strokeWidth="0.08" />
      <T x={10.6} y={9.3} t={0.34}>{a.trouble > 0.4 ? 'eau de chaux trouble' : 'eau de chaux'}</T>
      {[['durée', `${m.t} min`], ['gaz dégagé', `${fr(a.co2, 2)} L`], ['calcaire dissous', `${fr(a.dissous, 2)} g`], ['calcaire restant', `${fr(a.reste, 2)} g`]].map(([x, v], i) => (
        <g key={x}>
          <T x={12} y={3 + i * 1.35} a="start" t={0.32} g={500}>{x}</T>
          <T x={12} y={3.55 + i * 1.35} a="start" t={0.46} c="#0e7490">{v}</T>
        </g>
      ))}
    </>
  );
}
const VUES = { classer: Classer, doser: Doser, calcaire: Calcaire };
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
