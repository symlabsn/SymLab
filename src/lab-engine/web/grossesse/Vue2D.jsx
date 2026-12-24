'use client';
// Vue 2D : boîtes, voyage de l'embryon, courbes, placenta, naissance.
import { useStore } from 'zustand';
import { useTic } from '../paillasse/horloge';
import { fr } from '@/lab-engine/core/atelier';
import { BOITES, ETAPES, ETATS, SENS, SUBSTANCES, avanceeTrompe, longueur, masse } from '@/lab-engine/models/grossesse/modele';
import { texteMasse } from '@/lab-engine/models/grossesse/moteur';

const T = ({ x, y, t = 0.38, a = 'middle', c = '#16203a', g = 600, children }) => <text x={x} y={y} fontSize={t} textAnchor={a} fill={c} fontWeight={g}>{children}</text>;
const Sperme = ({ x, y, r = 0 }) => <g transform={`translate(${x} ${y}) rotate(${r})`}><ellipse rx="0.13" ry="0.08" fill="#3a5fae" /><path d="M-0.12 0Q-0.25 0.12 -0.38 0T-0.62 0" fill="none" stroke="#3a5fae" strokeWidth="0.04" /></g>;
const Cellules = ({ n, x, y, r }) => <g transform={`translate(${x} ${y})`}><circle r={r * 1.15} fill="#ffe9f0" stroke="#e39ab0" strokeWidth="0.06" />{(n === 1 ? [[0, 0, 0.95]] : n === 2 ? [[-0.42, 0, 0.55], [0.42, 0, 0.55]] : n === 4 ? [[-0.4, -0.4, 0.45], [0.4, -0.4, 0.45], [-0.4, 0.4, 0.45], [0.4, 0.4, 0.45]] : Array.from({ length: 8 }, (_, i) => [0.6 * Math.cos(i * 0.785), 0.6 * Math.sin(i * 0.785), 0.32])).map(([a, b, q], i) => <g key={i}><circle cx={a * r} cy={b * r} r={q * r} fill="#f1b591" stroke="#b86f4b" strokeWidth="0.04" /><circle cx={a * r} cy={b * r} r={q * r * 0.32} fill="#7d3f8c" /></g>)}</g>;
function Rencontre({ m, r }) {
  return (
    <>
      <circle cx="6.4" cy="4.4" r="2.9" fill="#fbe0dc" stroke="#6b7684" strokeWidth="0.15" />
      {m.boite !== 'spermatozoides' && <Cellules n={Math.max(1, r.cellules)} x={6.9} y={4.4} r={1.1} />}
      {m.boite !== 'ovules' && r.cellules < 2 && [[4.3, 3.4, 10], [4.2, 4.6, -8], [4.8, 5.6, -25], [5, 2.8, 30], [4.6, 4.1, 0]].map(([x, y, a], i) => <Sperme key={i} x={x + (r.cellules ? 0.4 : 0)} y={y} r={a} />)}
      <T x={0.6} y={8.3} a="start" g={800} c="#1553c1">{`${BOITES[m.boite].contenu}`}</T><T x={0.6} y={8.9} a="start" t={0.36}>{`${fr(m.heure, 0)} h : ${r.cellules ? 'œuf formé' : 'pas d’œuf'}`}</T>
    </>
  );
}
function Voyage({ m, r }) {
  const E = ETATS[r.etat];
  const u = avanceeTrompe(m.jour);
  const P = m.jour < 4.3 ? [[8.6, 3.2], [8.7, 2.2], [7.6, 1.6], [6.6, 1.9], [5.6, 2.4]] : [[5.6, 2.4], [5.3, 3], [4.9, 2.3]];
  const v = (m.jour < 4.3 ? (u - 0.2) / 0.8 : (m.jour - 4.3) / 3.7) * (P.length - 1);
  const i = Math.min(P.length - 2, Math.max(0, Math.floor(v)));
  const [x, y] = [0, 1].map((k) => P[i][k] + (P[i + 1][k] - P[i][k]) * Math.min(1, v - i));
  return (
    <>
      {[1, -1].map((s) => <g key={s} transform={`translate(5 0) scale(${s} 1)`}><path d="M0.9 2.2C2 1.3 3.6 1.4 3.7 2.6L3.4 3.3" fill="none" stroke="#e08d7c" strokeWidth="0.55" /><ellipse cx="2.6" cy="3.7" rx="0.75" ry="0.45" fill="#ecd9c2" stroke="#7c2d2a" strokeWidth="0.06" /></g>)}
      <path d="M3.6 2.1Q5 1.3 6.4 2.1Q6.4 4 5.6 5V7.4H4.4V5Q3.6 4 3.6 2.1Z" fill="#dd8279" stroke="#7c2d2a" strokeWidth="0.07" /><path d="M4 2.3Q5 2.1 6 2.3L5.2 4.6V7.4H4.8V4.6Z" fill="#a3121b" />
      <circle cx={x} cy={y} r="0.2" fill="#ffd166" stroke="#7a5c00" strokeWidth="0.06" />
      {E.cellules < 100 ? <Cellules n={E.cellules} x={11.2} y={3.6} r={0.95} /> : <g transform="translate(11.2 3.6)"><circle r="1.05" fill="#fff" stroke="#f0b795" strokeWidth="0.32" strokeDasharray="0.36 0.05" /><circle cy="-0.5" r="0.42" fill="#d9785f" />{r.etat === 'nide' && <path d="M-1.4 -0.6Q-1.3 -1.6 0 -1.6T1.4 -0.6L1.6 -1.9H-1.6Z" fill="#b3303a" />}</g>}
      <T x={0.6} y={8.3} a="start" g={800} c="#1553c1">{`jour ${Math.floor(m.jour)}`}</T><T x={0.6} y={8.9} a="start" t={0.32}>{E.nom}</T>
    </>
  );
}
function Croissance({ m, r }) {
  const G = ({ x0, f, max, titre, c }) => { const X = (v) => x0 + (v / 9) * 4.4; const Y = (v) => 6.8 - (v / max) * 5; return <g><path d={`M${x0} 1.6V6.8H${x0 + 4.6}`} fill="none" stroke="#16203a" strokeWidth="0.06" /><T x={x0 + 0.1} y={1.4} a="start" t={0.32}>{titre}</T>{[0, 0.5, 1].map((k) => <T key={k} x={x0 - 0.1} y={Y(k * max) + 0.1} a="end" t={0.3}>{fr(k * max, 0)}</T>)}{[3, 6, 9].map((v) => <T key={v} x={X(v)} y={7.25} t={0.3}>{v}</T>)}<path d={Array.from({ length: Math.round(m.mois * 4) + 1 }, (_, i) => `${i ? 'L' : 'M'}${X(i / 4)} ${Y(f(i / 4))}`).join('')} fill="none" stroke={c} strokeWidth="0.13" /><circle cx={X(m.mois)} cy={Y(f(m.mois))} r="0.15" fill={c} /></g>; };
  return (
    <>
      {G({ x0: 1.4, f: longueur, max: 50, titre: 'longueur (cm)', c: '#2f9e5b' })}{G({ x0: 7.6, f: (v) => masse(v) / 1000, max: 4, titre: 'masse (kg)', c: '#c77700' })}
      <T x={0.6} y={8.3} a="start" g={800} c="#1553c1">{`${fr(m.mois, 0)} mois : ${r.stade}`}</T><T x={0.6} y={8.9} a="start" t={0.36}>{`${fr(r.longueur, 1)} cm, ${texteMasse(r.masse)}`}</T>
    </>
  );
}
function Echanges({ m }) {
  const s = SUBSTANCES.find((x) => x.id === m.substance);
  const rep = m.reponses[s.id];
  const mere = s.sens !== 'mere';
  return (
    <>
      <rect x="0.8" y="1.4" width="11.6" height="1.7" fill="#f6c0b6" /><T x={1.1} y={1.95} a="start" t={0.36} g={800}>sang de la mère</T>
      <path d={`M0.8 4.9V3.7${Array.from({ length: 12 }, (_, i) => `Q${1.28 + i * 0.967} ${i % 2 ? 3.9 : 3.1} ${1.767 + i * 0.967} 3.7`).join('')}V4.9Z`} fill="#c9506a" /><T x={6.6} y={4.6} t={0.36} c="#fff" g={800}>placenta</T>
      <rect x="0.8" y="5.3" width="11.6" height="1.7" fill="#e6c3dd" /><T x={1.1} y={6.75} a="start" t={0.36} g={800}>sang du bébé</T>
      {[4, 6.4, 8.8, 11].map((x) => <circle key={x} cx={x} cy={mere ? 2.6 : 5.75} r="0.18" fill={s.couleur} stroke="#16203a" strokeWidth="0.03" />)}
      {rep && [5.2, 7.6, 10].map((x) => <path key={x} d={s.sens === 'non' ? `M${x - 0.3} 2.6L${x} 3.2L${x + 0.3} 2.6` : mere ? `M${x} 2.5V5.9M${x - 0.2} 5.6L${x} 5.9L${x + 0.2} 5.6` : `M${x} 5.8V2.4M${x - 0.2} 2.7L${x} 2.4L${x + 0.2} 2.7`} fill="none" stroke="#16203a" strokeWidth="0.1" />)}
      <T x={0.6} y={8.3} a="start" g={800} c="#1553c1">{s.nom}</T><T x={0.6} y={8.9} a="start" t={0.34} c={rep ? (rep === s.sens ? '#1c7a43' : '#c2431d') : '#16203a'}>{rep ? SENS[rep] : 'passe ou ne passe pas ?'}</T>
    </>
  );
}
function Naissance({ m, r }) {
  const d = Math.min(4.6, Math.max(0, m.naissance - 0.9) * 2.3);
  const o = 0.12 + r.col * 0.085;
  return (
    <>
      <path d={`M6.4 ${4.2 - o}C5.6 1.6 1 1.4 1 4.2S5.6 6.8 6.4 ${4.2 + o}`} fill="#fbe0dc" stroke="#c8645b" strokeWidth="0.35" strokeLinecap="round" />
      <path d={`M6.4 ${4.2 - o}H7.8M6.4 ${4.2 + o}H7.8`} stroke="#e3a198" strokeWidth="0.25" />
      <g transform={`translate(${d} 0)`}><path d="M2.2 4.6Q1.8 3 3.6 3.1Q4.6 3.3 4.4 4.4Q3.6 5.6 2.2 4.6Z" fill="#a06a4b" /><circle cx="4.9" cy="4.1" r="0.72" fill="#a06a4b" /><path d="M4.4 3.6Q5 3.1 5.5 3.7" stroke="#241a17" strokeWidth="0.25" fill="none" /></g>
      {m.naissance < 3.2 && <ellipse cx="1.5" cy="3.5" rx="0.28" ry="0.85" fill="#8f1d2a" />}
      {ETAPES.map((e, i) => <T key={e.id} x={8.4} y={1.7 + i * 0.6} a="start" t={0.3} g={i < m.faites ? 800 : 500} c={i < m.faites ? '#1c7a43' : '#8593a8'}>{`${i + 1}. ${i < m.faites ? e.nom : '…'}`}</T>)}
      <T x={0.6} y={8.3} a="start" g={800} c="#1553c1">{`col ouvert : ${fr(r.col, 0)} cm`}</T>
    </>
  );
}
export default function Vue2D({ store, actions }) {
  const m = useStore(store, (s) => s.montage);
  useTic(m.marche, (dt) => actions.passer(dt));
  const r = useStore(store, (s) => s.resultat);
  const V = { rencontre: Rencontre, voyage: Voyage, croissance: Croissance, echanges: Echanges, naissance: Naissance }[m.poste];
  return (
    <div className="fg2">
      <svg className="gf-feuille" viewBox="0 0 16 12" role="img" aria-label={{ rencontre: 'Boîte et gamètes', voyage: 'Trajet de l’embryon', croissance: 'Courbes de croissance', echanges: 'Échanges dans le placenta', naissance: 'Étapes de la naissance' }[m.poste]}><V m={m} r={r} /></svg>
    </div>
  );
}
