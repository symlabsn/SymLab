'use client';
// Vue 2D : caractères, arbre généalogique, transfert de noyau, caryotype, naissances.
import { useStore } from 'zustand';
import { fr } from '@/lab-engine/core/atelier';
import { A_RANGER, BACS, CARACTERES, CHROMOSOMES, DOSSIERS, ETAPES_NOYAU, FAMILLE, ROBES, compter, enfant, personne, sensible } from '@/lab-engine/models/heredite/modele';
import { useTic } from '../paillasse/horloge';

const T = ({ x, y, t = 0.38, a = 'middle', c = '#16203a', g = 600, children }) => <text x={x} y={y} fontSize={t} textAnchor={a} fill={c} fontWeight={g}>{children}</text>;
const [VERT, ORANGE] = ['#2fbf6b', '#f07b2a'];
function Caracteres({ m, actions }) {
  const c = CARACTERES[m.carte];
  return (
    <>
      {Object.keys(BACS).map((b, i) => <g key={b} onClick={() => actions.classer(b)} style={{ cursor: 'pointer' }}><rect x={0.7 + i * 4.5} y="1.2" width="4.2" height="5" rx="0.2" fill="#eef3fa" stroke="#8593a8" strokeWidth="0.05" /><T x={2.8 + i * 4.5} y={1.85} g={800} c="#1553c1">{['Toute l’espèce', 'Ma famille', 'Ma vie'][i]}</T>{CARACTERES.filter((q) => m.classement[q.id] === b).map((q, j) => <T key={q.id} x={2.8 + i * 4.5} y={2.6 + j * 0.6} t={0.34} c={q.bac === b ? '#1c7a43' : '#c2431d'}>{q.court}</T>)}</g>)}
      <rect x="0.7" y="6.6" width="7" height="0.95" rx="0.2" fill="#fff6d6" stroke="#c77700" strokeWidth="0.05" /><T x={4.2} y={7.22} g={800}>{c ? `Carte : ${c.court}` : 'cartes posées'}</T>
      <T x={0.6} y={8.6} a="start" g={800} c="#1553c1">{`${Object.keys(m.classement).length} sur ${CARACTERES.length}`}</T>
    </>
  );
}
function Famille({ m, actions }) {
  const [X, Y] = [(p) => 7 + p.x * 1.75, (g) => [0, 1.8, 4, 6.3][g]];
  const lien = (a, b, l) => { const [p, q] = [personne(a), personne(b)]; const mil = (X(p) + X(q)) / 2; const e = l.map(personne); const y = Y(e[0].gen) - 0.8; return <path key={a} d={`M${X(p)} ${Y(p.gen)}H${X(q)}M${mil} ${Y(p.gen)}V${y}M${Math.min(mil, ...e.map(X))} ${y}H${Math.max(mil, ...e.map(X))}${e.map((k) => `M${X(k)} ${y}V${Y(k.gen)}`).join('')}`} fill="none" stroke="#1553c1" strokeWidth="0.07" />; };
  return (
    <>
      {lien('ibra', 'coumba', ['aminata', 'sokhna', 'ousmane'])}{lien('malick', 'aminata', ['fatim', 'cheikh'])}{lien('ousmane', 'ndeye', ['baye', 'astou', 'pape'])}
      {FAMILLE.map((p) => { const f = m.testes.includes(p.id) ? (sensible(p.versions) ? VERT : ORANGE) : '#fff'; return <g key={p.id} onClick={() => actions.tester(p.id)} style={{ cursor: 'pointer' }} stroke={m.choisie === p.id ? '#e0a100' : '#16203a'} strokeWidth={m.choisie === p.id ? 0.13 : 0.06}>{p.sexe === 'f' ? <circle cx={X(p)} cy={Y(p.gen)} r="0.4" fill={f} /> : <rect x={X(p) - 0.38} y={Y(p.gen) - 0.38} width="0.76" height="0.76" fill={f} />}<g stroke="none"><T x={X(p)} y={Y(p.gen) + 0.82} t={0.32}>{p.nom}</T></g></g>; })}
      <T x={0.6} y={8.5} a="start" t={0.34} g={800} c="#1c7a43">vert : sent le PTC</T><T x={0.6} y={9.1} a="start" t={0.34} g={800} c="#c2541a">orange : ne sent rien</T>
    </>
  );
}
function Transfert({ m, r }) {
  const cyto = m.noyau === 'blanche' ? 'grise' : 'blanche';
  const C = { grise: ['#c3d0e2', '#42536e'], blanche: ['#fbe9d2', '#e07a3a'] };
  const k = Math.floor(m.avance + 0.001);
  const rec = k < 1 ? cyto : k >= 3 ? m.noyau : null;
  const Cel = ({ x, robe, n, t }) => <g><circle cx={x} cy="3.3" r="1.25" fill={C[robe][0]} stroke="#e39ab0" strokeWidth="0.12" />{n && <circle cx={x} cy="3.3" r="0.42" fill={C[n][1]} />}<T x={x} y={5.1} t={0.36}>{`souris ${robe}`}</T><T x={x} y={5.6} t={0.32} c="#5b6b82">{t}</T></g>;
  return (
    <>
      <Cel x={3} robe={cyto} n={rec} t="garde le cytoplasme" /><Cel x={7.4} robe={m.noyau} n={k < 2 ? m.noyau : null} t="donne le noyau" />
      {k < 3 && <path d="M5.9 3.3H4.5M4.8 3L4.5 3.3L4.8 3.6" fill="none" stroke="#1553c1" strokeWidth="0.1" />}
      <g transform="translate(11.8 3.2)"><circle r="1.4" fill="#f4ead0" stroke="#8a6b2c" strokeWidth="0.06" />{r.petit ? <g fill={r.petit === 'blanche' ? '#fff' : '#7d8794'} stroke="#16203a" strokeWidth="0.05"><ellipse rx="0.75" ry="0.42" /><circle cx="0.75" cy="-0.1" r="0.32" /><circle cx="0.68" cy="-0.42" r="0.15" /><path d="M-0.75 0Q-1.2 0.3 -1.1 0.6" fill="none" /></g> : <T x={0} y={0.15} t={0.6}>?</T>}</g><T x={11.8} y={5.1} t={0.36}>{r.petit ? `petit ${ROBES[r.petit]}` : 'le petit'}</T>
      <T x={0.6} y={8} a="start" g={800} c="#1553c1">{`étape ${Math.min(4, k)} sur 4`}</T><T x={0.6} y={8.6} a="start" t={0.32}>{k < 4 ? ETAPES_NOYAU[k] : 'terminé'}</T>
    </>
  );
}
function Caryotype({ m, r, actions }) {
  const d = DOSSIERS[m.dossier];
  const l = [...Array.from({ length: 22 }, (_, i) => `${i + 1}`), 'XY'];
  const K = ({ id, x, y }) => { const h = 0.22 + (CHROMOSOMES[id][0] / 249) * 0.95; const c = h * CHROMOSOMES[id][1]; return <g transform={`translate(${x} ${y - h})`} stroke="#7a3f9a" strokeWidth="0.09" strokeLinecap="round" fill="none"><path d={`M-0.05 0Q0 ${c} -0.05 ${h}M0.05 0Q0 ${c} 0.05 ${h}`} /></g>; };
  return (
    <>
      {l.map((n, i) => {
        const [x, y] = [1.2 + (i % 8) * 1.62, 2.55 + Math.floor(i / 8) * 1.9];
        const ids = n === 'XY' ? [...d.sexe] : Array(n === d.tri ? 3 : 2).fill(n);
        const manque = A_RANGER.includes(n) && !m.ranges.includes(n);
        return <g key={n} onClick={() => manque && actions.poser(n)} style={{ cursor: manque ? 'pointer' : 'default' }}><rect x={x - 0.6} y={y - 1.35} width="1.3" height="1.45" fill={manque ? '#fff0c2' : 'transparent'} />{ids.map((id, k) => (manque && k ? null : <K key={k} id={id} x={x - 0.2 + k * 0.32} y={y} />))}<T x={x} y={y + 0.42} t={0.32}>{n === 'XY' ? 'X Y' : n}</T></g>;
      })}
      {A_RANGER.filter((n) => !m.ranges.includes(n)).map((n, i) => <g key={n} onClick={() => actions.prendre(n)} style={{ cursor: 'pointer' }}><rect x={0.7 + i * 0.95} y="7.5" width="0.85" height="1.5" rx="0.1" fill={m.pris === n ? '#ffd166' : '#eef3fa'} /><K id={n} x={1.12 + i * 0.95} y={8.85} /></g>)}
      <T x={0.6} y={9.6} a="start" t={0.34} g={800} c="#1553c1">{`${d.nom} : ${m.ranges.length < A_RANGER.length ? 'à compter' : `${r.nombre} chromosomes`}`}</T>
    </>
  );
}
function Loterie({ m, r }) {
  const n = m.naissances;
  const X = (k) => 8.2 + (k / 200) * 5.6;
  const Y = (v) => 6.4 - (v / 100) * 4.6;
  const courbe = (f) => Array.from({ length: Math.min(60, n) }, (_, i) => { const k = Math.max(1, Math.round(((i + 1) / Math.min(60, n)) * n)); return `${i ? 'L' : 'M'}${X(k)} ${Y((100 * f(compter(k))) / k)}`; }).join('');
  return (
    <>
      {Array.from({ length: n }, (_, i) => { const e = enfant(i); const c = e.mere === 'S' || e.pere === 'S' ? VERT : ORANGE; const [x, y] = [0.9 + (i % 20) * 0.32, 1.7 + Math.floor(i / 20) * 0.5]; return e.sexe === 'f' ? <circle key={i} cx={x} cy={y} r="0.13" fill={c} /> : <rect key={i} x={x - 0.12} y={y - 0.12} width="0.24" height="0.24" fill={c} />; })}
      <path d="M8.2 1.6V6.4H14" fill="none" stroke="#16203a" strokeWidth="0.06" />{[25, 50, 75].map((v) => <g key={v}><path d={`M8.2 ${Y(v)}H14`} stroke="#c5d0de" strokeWidth="0.03" /><T x={8.05} y={Y(v) + 0.1} t={0.3} a="end">{v}</T></g>)}{[100, 200].map((v) => <T key={v} x={X(v)} y={6.85} t={0.3}>{v}</T>)}<T x={8.3} y={1.4} a="start" t={0.32}>pour 100 naissances</T>
      {n > 0 && <><path d={courbe((c) => c.filles)} fill="none" stroke="#d6336c" strokeWidth="0.1" /><path d={courbe((c) => c.sans)} fill="none" stroke={ORANGE} strokeWidth="0.1" /></>}<T x={13.9} y={1.4} a="end" t={0.32} c="#d6336c">filles</T><T x={13.9} y={1.85} a="end" t={0.32} c="#c2541a">ne sentent pas</T>
      <T x={0.6} y={7.7} a="start" t={0.32}>rond : fille, carré : garçon</T><T x={0.6} y={8.3} a="start" g={800} c="#1553c1">{`${n} naissances`}</T><T x={0.6} y={8.9} a="start" t={0.32}>{n ? `${r.filles} filles, ${fr((100 * r.sans) / n, 0)} % sans goût` : 'lance la loterie'}</T>
    </>
  );
}
export default function Vue2D({ store, actions }) {
  const m = useStore(store, (s) => s.montage);
  const r = useStore(store, (s) => s.resultat);
  useTic(m.marche, (dt) => actions.passer(dt));
  const V = { caracteres: Caracteres, famille: Famille, noyau: Transfert, caryotype: Caryotype, loterie: Loterie }[m.poste];
  return (
    <div className="fg2">
      <svg className="gf-feuille" viewBox="0 0 16 12" role="img" aria-label={{ caracteres: 'Caractères à classer', famille: 'Arbre généalogique', noyau: 'Transfert de noyau', caryotype: 'Caryotype', loterie: 'Naissances et proportions' }[m.poste]}><V m={m} r={r} actions={actions} /></svg>
    </div>
  );
}
