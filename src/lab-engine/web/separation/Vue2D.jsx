'use client';
// Vue 2D : schémas en coupe des cinq montages, avec les mêmes valeurs que la scène.
import { useStore } from 'zustand';
import { fr } from '@/lab-engine/core/atelier';
import { ECHANTILLONS, GAZ, RYTHMES, TUBE, V_BOUE } from '@/lab-engine/models/separation/modele';
import { useTic } from '../paillasse/horloge';

const T = ({ x, y, t = 0.42, a = 'middle', c = '#16203a', g = 600, children }) => (
  <text x={x} y={y} fontSize={t} textAnchor={a} fill={c} fontWeight={g}>
    {children}
  </text>
);
const V = { fill: 'none', stroke: '#16203a', strokeWidth: 0.08, strokeLinejoin: 'round' };
function Filtre({ m }) {
  const v = m.verse ? (m.colmate ? 0 : V_BOUE - 180) : V_BOUE;
  const h = v / 60;
  const boue = 0.12 + 0.22 * m.repos;
  return (
    <>
      <rect x="1.6" y={8.6 - h} width="3" height={h} fill={m.repos >= 0.9 ? '#d9cfae' : '#a87b4d'} />
      <rect x="1.6" y={8.6 - Math.min(h, boue)} width="3" height={Math.min(h, boue)} fill="#7a4d2a" />
      <path d="M1.6 4.6V8.6H4.6V4.6" {...V} />
      <T x={3.1} y={9.3} g={800}>eau, terre et sel</T>
      <T x={3.1} y={9.85} t={0.38}>{m.verse ? 'bécher vidé' : m.repos >= 0.9 ? 'eau décantée' : 'eau trouble'}</T>
      <path d="M8 2L10 4.6H10.3L12.3 2Z" fill="#f4efdf" stroke="#b9ad8c" strokeWidth="0.05" />
      {m.aFiltrer > 0 && <path d={`M${10.15 - m.aFiltrer / 120} ${4.5 - m.aFiltrer / 90}L10 4.5H10.3L${10.15 + m.aFiltrer / 120} ${4.5 - m.aFiltrer / 90}Z`} fill={m.colmate ? '#a87b4d' : '#cfe0e6'} />}
      <path d="M7.9 1.9L9.95 4.65V6.2M12.4 1.9L10.35 4.65V6.2" {...V} />
      <rect x="8.7" y={8.6 - m.filtrat / 90} width="2.9" height={m.filtrat / 90} fill="#bfe0f2" />
      <path d="M8.7 5.9V8.6H11.6V5.9" {...V} />
      {m.aFiltrer > 0 && [6.4, 6.75].map((y) => <circle key={y} cx="10.15" cy={y} r="0.08" fill="#5fa8d6" />)}
      <T x={12.7} y={2.9} a="start" t={0.38}>papier filtre</T>
      <T x={10.15} y={9.3} g={800}>{`filtrat ${fr(m.filtrat, 0)} mL`}</T>
    </>
  );
}
function Ampoule({ m }) {
  const e = m.bas / 26;
  const h = m.haut / 26;
  const q = m.recuEau / 26;
  const p = m.recuHuile / 26;
  return (
    <>
      <clipPath id="sep-amp"><path d="M6.7 1.2H8.1V1.9Q10 2.4 9.6 3.8Q9.2 5.3 7.55 6.1H7.25Q5.6 5.3 5.2 3.8Q4.8 2.4 6.7 1.9Z" /></clipPath>
      <g clipPath="url(#sep-amp)">
        {m.agite > 0.1 ? <rect x="4" y={6.1 - e - h} width="7" height={e + h} fill="#a9b06a" /> : (
          <>
            <rect x="4" y={6.1 - e} width="7" height={e} fill="#4c94dc" />
            <rect x="4" y={6.1 - e - h} width="7" height={h} fill="#e8c545" />
          </>
        )}
      </g>
      <path d="M6.7 1.2V1.9Q4.8 2.4 5.2 3.8Q5.6 5.3 7.25 6.1V7.4M8.1 1.2V1.9Q10 2.4 9.6 3.8Q9.2 5.3 7.55 6.1V7.4" {...V} />
      <rect x="6.95" y="6.4" width="0.9" height="0.32" fill="#1f5fae" transform={`rotate(${m.robinet ? (m.robinet === 2 ? 90 : 45) : 0} 7.4 6.56)`} />
      <rect x="5.9" y={9.9 - q} width="3" height={q} fill="#4c94dc" />
      <rect x="5.9" y={9.9 - q - p} width="3" height={p} fill="#e8c545" />
      <path d="M5.9 7.7V9.9H8.9V7.7" {...V} />
      {m.agite <= 0.1 && m.haut > 3 && <T x={10.1} y={3.4} a="start">huile</T>}
      {m.agite <= 0.1 && m.bas > 3 && <T x={10.1} y={5} a="start">eau colorée</T>}
      {m.agite > 0.1 && <T x={10.1} y={3.8} a="start">mélange trouble</T>}
      <T x={0.5} y={11.4} a="start" g={700}>{`reçu : ${fr(m.recuEau, 1)} mL d’eau, ${fr(m.recuHuile, 1)} mL d’huile`}</T>
    </>
  );
}
function Distillation({ m, r }) {
  const X = (t) => 1.6 + (Math.min(t, 1200) / 1200) * 8.4;
  const Y = (T) => 11 - ((T - 20) / 90) * 3.6;
  return (
    <>
      <circle cx="2.6" cy="4.6" r="1.25" fill="#eef5fa" {...{ stroke: '#16203a', strokeWidth: 0.08 }} />
      <clipPath id="sep-bal"><circle cx="2.6" cy="4.6" r="1.2" /></clipPath>
      <rect x="1" y={5.85 - m.ballon / 65} width="3.2" height="2" fill="#a9d3ec" clipPath="url(#sep-bal)" />
      <path d="M2.35 3.4V1.2M2.85 3.4V1.9L9.6 4.2M2.85 1.2V1.5L9.75 3.85" {...V} />
      <path d="M4.3 1.75L8.4 3.15L8.1 4.05L4 2.65Z" fill={m.froid ? '#8fd0f0' : 'none'} fillOpacity="0.6" stroke="#16203a" strokeWidth="0.06" />
      <rect x="1.4" y="5.95" width="2.4" height="0.5" fill={m.chauffe ? '#e8532a' : '#9aa3ae'} />
      <path d="M9.35 4.6V6.7H10.25V4.6" {...V} />
      <rect x="9.35" y={6.7 - m.distillat / 45} width="0.9" height={m.distillat / 45} fill="#7fc0e6" />
      <T x={4.35} y={5.5} a="start" t={0.38}>{m.contenu === 'pure' ? 'eau pure' : 'filtrat salé'}</T>
      <T x={6.6} y={1.8} a="start" t={0.38}>{m.froid ? 'eau froide' : 'eau froide coupée'}</T>
      <T x={10.5} y={5.8} a="start" t={0.38}>{`${fr(m.distillat, 0)} mL`}</T>
      {r.bout && [2, 2.5, 3.1].map((x, i) => <circle key={x} cx={x} cy={5 - i * 0.18} r="0.1" fill="#fff" />)}
      <path d={`M1.6 7.2V11H10.2`} {...V} />
      {[20, 50, 100].map((v) => <T key={v} x={1.45} y={Y(v) + 0.12} a="end" t={0.32}>{v}</T>)}
      <path d={`M1.6 ${Y(100)}H10`} stroke="#c0392b" strokeWidth="0.03" strokeDasharray="0.15 0.12" />
      <path d={m.courbe.map(([t, v], i) => `${i ? 'L' : 'M'}${X(t).toFixed(2)} ${Y(v).toFixed(2)}`).join('')} fill="none" stroke="#1553c1" strokeWidth="0.09" />
      <T x={1.8} y={7.25} a="start" t={0.34}>température du liquide (°C)</T>
      <T x={1.6} y={11.6} a="start" t={0.36} g={800}>{`${fr(m.T, 1)} °C`}</T>
    </>
  );
}
function Tests({ m }) {
  const de = (e, t) => m.essais.find((x) => x.ech === e && x.test === t)?.resultat;
  return (
    <>
      <T x={8} y={1.3} g={800}>sulfate de cuivre</T>
      <T x={12.4} y={1.3} g={800}>après évaporation</T>
      {ECHANTILLONS.map((e, i) => {
        const y = 2 + i * 2.05;
        const [s, c] = [de(e.id, 'sulfate'), de(e.id, 'coupelle')];
        return (
          <g key={e.id}>
            <rect x="0.5" y={y} width="14.8" height="1.85" rx="0.2" fill={m.echantillon === e.id ? '#e3eefc' : '#f6f8fb'} stroke={m.pur === e.id ? '#1a8a4a' : '#c5d2e2'} strokeWidth={m.pur === e.id ? 0.1 : 0.04} />
            <T x={0.9} y={y + 1.05} a="start" g={800}>{e.nom}</T>
            <path d={`M7.1 ${y + 1}Q8 ${y + 0.2} 8.9 ${y + 1}Z`} fill={s === 'devient bleu' ? '#1f6fd6' : '#fbfbf7'} stroke="#7d8a9a" strokeWidth="0.05" />
            <T x={8} y={y + 1.55} t={0.36}>{s ?? 'à tester'}</T>
            <path d={`M11.2 ${y + 0.6}Q12.4 ${y + 1.3} 13.6 ${y + 0.6}`} {...V} />
            {c && c !== 'rien ne reste' && <ellipse cx="12.4" cy={y + 0.86} rx="0.6" ry="0.1" fill={{ depart: '#8a5a34', filtrat: '#ffffff', huile: '#e8c545' }[e.id]} stroke="#8a93a0" strokeWidth="0.03" />}
            <T x={12.4} y={y + 1.55} t={0.34}>{c ? c.split(',')[0] : 'à évaporer'}</T>
          </g>
        );
      })}
    </>
  );
}
function Electrolyse({ m, r }) {
  return (
    <>
      <rect x="4.2" y="6" width="7.6" height="3" fill="#cfe8f5" />
      <path d="M4.2 4.8V9H11.8V4.8" {...V} />
      {[['h2', 6, '#23272d'], ['o2', 10, '#c0392b']].map(([g, x, c]) => {
        const v = (m[g] / TUBE) * 5.6;
        return (
          <g key={g}>
            <path d={`M${x - 0.6} 7.8V2a0.6 0.6 0 0 1 1.2 0V7.8Z`} fill="#a9d3ec" />
            <path d={`M${x - 0.6} ${2 + v}V2a0.6 0.6 0 0 1 1.2 0V${2 + v}Z`} fill={v > 0.02 ? '#fbfdff' : 'none'} />
            <path d={`M${x - 0.6} 7.8V2a0.6 0.6 0 0 1 1.2 0V7.8`} {...V} />
            <path d={`M${x} 6.9V9.6H${g === 'h2' ? 3.5 : 12.5}V7.8`} fill="none" stroke={c} strokeWidth="0.12" />
            {m.courant && [5, 5.8, 6.5].map((y, i) => (g === 'h2' || i % 2 === 0) && <circle key={y} cx={x + (i - 1) * 0.18} cy={y} r="0.1" fill="#fff" stroke="#5fa8d6" strokeWidth="0.03" />)}
            <T x={x} y={0.95} g={800}>{`${fr(m[g], 1)} mL`}</T>
            <T x={g === 'h2' ? 3.5 : 12.5} y={7.4} t={0.6} g={800} c={c}>{GAZ[g].borne}</T>
            {r.gaz.includes(g) && <T x={x + (g === 'h2' ? -0.85 : 0.85)} y={3.4} a={g === 'h2' ? 'end' : 'start'} t={0.38}>{GAZ[g].nom}</T>}
          </g>
        );
      })}
      <T x={8} y={8.55} t={0.36}>eau et soude</T>
      <T x={0.5} y={11.4} a="start" g={700}>{m.essaisGaz.length ? m.essaisGaz.at(-1).resultat : 'gaz à reconnaître par un test'}</T>
    </>
  );
}
export default function Vue2D({ store, actions }) {
  const m = useStore(store, (s) => s.montage);
  const r = useStore(store, (s) => s.resultat);
  useTic(r.marche, (dt) => actions.passer(dt * RYTHMES[m.poste]));
  const Vue = { filtre: Filtre, ampoule: Ampoule, distillation: Distillation, tests: Tests, electrolyse: Electrolyse }[m.poste];
  return (
    <div className="fg2">
      <svg className="gf-feuille" viewBox="0 0 16 12" role="img" aria-label={{ filtre: 'Filtration d’une eau boueuse', ampoule: 'Ampoule à décanter', distillation: 'Distillation et courbe de température', tests: 'Tableau des tests', electrolyse: 'Électrolyse de l’eau' }[m.poste]}>
        <Vue m={m} r={r} />
      </svg>
    </div>
  );
}
