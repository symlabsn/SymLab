'use client';
// Rein, vue 2D : appareil urinaire, néphron, tableau d'analyses, colonnes d'eau et courbe d'urée, avec les valeurs du modèle.
import { useStore } from 'zustand';
import { fr } from '@/lab-engine/core/atelier';
import { AVIS, FILTRE_JOUR, ORGANES, PATIENTS, PROFILS, SEANCES, UREE_JOUR, avisJuste, teinteUrine, ureeSang } from '@/lab-engine/models/rein/modele';
import { direV } from '@/lab-engine/models/rein/moteur';
import { T } from '../lentilles/Vue2D';
import { REFERENCES, TEINTES } from './Analyse';
import { couches } from './Equilibre';
import { COULEUR, NOM, couleurUrine, plusProche, pointTube, rayonTube } from './noms';

const ptr = { cursor: 'pointer' };
const chemin = (l) => `M${l.map(([x, y]) => `${x.toFixed(3)} ${y.toFixed(3)}`).join('L')}`;
const vert = (c, k) => { const a = parseInt(c.slice(1), 16); const m = (x, y) => Math.round(x + (y - x) * k); return `rgb(${m(a >> 16, 40)},${m((a >> 8) & 255, 200)},${m(a & 255, 90)})`; };
const HARICOT = 'M0 -1.15C0.75 -1.15 0.85 -0.45 0.85 0S0.75 1.15 0 1.15S-0.35 0.5 -0.15 0.15Q-0.05 0 -0.15 -0.15C-0.35 -0.5 -0.75 -1.15 0 -1.15Z';
function Appareil({ m, r, actions }) {
  const x = r.x; const on = (id) => (m.organe === id ? { stroke: '#1553c1', strokeWidth: 0.1 } : { stroke: '#5a1f1c', strokeWidth: 0.05 });
  const bas = m.calcul && x.uretere > 0.5; const u = (k) => vert('#eabb80', x.uretere * (k && m.calcul ? 0.15 : 0.9));
  const t = (id) => ({ onClick: () => actions.montrer(id), style: ptr });
  return (
    <>
      <path d="M1.5 1.3C1.1 3 1.6 4.4 1.9 5.4S1.5 8 1.4 9.6H7.8C7.7 8 7 6.4 7.3 5.4S8.1 3 7.7 1.3Z" fill="#eaf3fb" stroke="#9fb7cf" strokeWidth="0.06" />
      <T x={2.2} y={1.75} t={0.3} c="#56708f">droite</T><T x={7} y={1.75} t={0.3} c="#56708f">gauche</T>
      <g {...t('veine')}><path d="M4.35 1.3V6.2L3.6 9.6M4.35 6.2L5 9.6M4.35 3.7H5.6M4.35 3.95H3.4" fill="none" stroke={vert('#4a5fae', x.sang * 0.5)} strokeWidth={m.organe === 'veine' ? 0.4 : 0.28} /></g>
      <g {...t('artere')}><path d="M4.75 1.3V6L4.05 9.6M4.75 6L5.45 9.6M4.75 3.35H5.6M4.75 3.55H3.4" fill="none" stroke={vert('#d0281f', x.sang * 0.8)} strokeWidth={m.organe === 'artere' ? 0.34 : 0.22} /></g>
      {[[-1, 3.05, 3.7], [1, 6, 3.5]].map(([s, cx, cy]) => <g key={s} {...t('rein')}><path d={HARICOT} transform={`translate(${cx} ${cy}) scale(${s * 0.78 * (s > 0 && bas ? 1.12 : 1)} ${0.78 * (s > 0 && bas ? 1.12 : 1)})`} fill={vert('#a94c3c', Math.min(1, x.rein * 1.6))} {...on('rein')} /></g>)}
      <g {...t('uretere')} fill="none"><path d="M3.35 3.95C3.6 5 3.5 6 3.7 6.9L4.2 7.4" stroke={u(0)} strokeWidth={m.organe === 'uretere' ? 0.26 : 0.16} /><path d="M5.7 3.75C5.45 5 5.55 6 5.4 6.9L4.9 7.4" stroke={u(1)} strokeWidth={m.organe === 'uretere' ? 0.26 : 0.16} />{bas && <path d="M5.7 3.75C5.55 4.5 5.5 4.9 5.5 5.3" stroke="#28c85a" strokeWidth="0.26" />}</g>
      {m.calcul && <circle cx="5.5" cy="5.4" r="0.19" fill="#c8b184" stroke="#6b5426" strokeWidth="0.05" />}
      <g {...t('vessie')}><ellipse cx="4.55" cy="7.75" rx="0.78" ry="0.62" fill="#f3c9b8" {...on('vessie')} /><ellipse cx="4.55" cy={7.78 + 0.25 * (1 - x.vessie)} rx={0.68 * Math.cbrt(x.vessie)} ry={0.5 * Math.cbrt(x.vessie)} fill="#28c85a" /></g>
      <g {...t('uretre')}><path d="M4.55 8.37V9.2" stroke={m.organe === 'uretre' ? '#1553c1' : '#c9825c'} strokeWidth="0.2" /></g>
      <T x={9} y={1.8} t={0.36} a="start">{m.t < 0 ? 'Traceur : pas encore injecté' : `${fr(m.t, 0)} min après l’injection`}</T>
      {[['sang', x.sang], ['reins', x.rein], ['vessie', x.vessie]].map(([n, v], i) => <g key={n}><T x={9} y={2.6 + i * 0.62} t={0.3} a="start">{n}</T><rect x="10.6" y={2.32 + i * 0.62} width="4.4" height="0.36" rx="0.08" fill="#e3e8ef" /><rect x="10.6" y={2.32 + i * 0.62} width={4.4 * v} height="0.36" rx="0.08" fill="#28c85a" /></g>)}
      <T x={9} y={5} t={0.34} a="start">Range les organes dans l’ordre du trajet :</T>
      {['vessie', 'rein', 'uretre', 'uretere'].map((o, i) => { const n = m.trajet.indexOf(o) + 1; const c = !n ? '#fdfbf4' : m.trajetVu ? (r.juste ? '#d6f3dd' : '#fbdfd6') : '#dfeafc'; return <g key={o} onClick={() => actions.ajouter(o)} style={ptr}><rect x={9 + (i % 2) * 3.1} y={5.35 + Math.floor(i / 2) * 1.05} width="2.9" height="0.85" rx="0.12" fill={c} stroke="#1553c1" strokeWidth="0.04" /><circle cx={9.45 + (i % 2) * 3.1} cy={5.78 + Math.floor(i / 2) * 1.05} r="0.27" fill={n ? '#1553c1' : '#c6cedb'} /><T x={9.45 + (i % 2) * 3.1} y={5.9 + Math.floor(i / 2) * 1.05} t={0.33} c="#fff">{`${n || '?'}`}</T><T x={9.85 + (i % 2) * 3.1} y={5.9 + Math.floor(i / 2) * 1.05} t={0.33} a="start">{ORGANES[o].nom}</T></g>; })}
    </>
  );
}
const [SX, SY] = [2.02, 1.95]; const X = (x) => 5.35 + x * SX; const Y = (y) => 4.3 - y * SY;
const TUBE = Array.from({ length: 201 }, (_, i) => { const p = pointTube(i / 200); return [X(p.x), Y(p.y)]; });
function Nephron({ m, r, actions }) {
  const c = r.tube; const p = pointTube(m.s);
  const V = PROFILS[m.profil].V; const l = [['eau', c.V, FILTRE_JOUR, direV(c.V)], ['sels', c.sels, 1260, `${fr(c.sels, 0)} g`], ['glucose', c.glucose, FILTRE_JOUR * PROFILS[m.profil].glucose, `${fr(c.glucose, 0)} g`], ['uree', c.uree, 54, `${fr(c.uree, 0)} g`], ['proteines', c.proteines, 6, `${fr(c.proteines, 0)} g`]];
  const sonder = (e) => { const s = e.currentTarget.ownerSVGElement; const q = s.createSVGPoint(); q.x = e.clientX; q.y = e.clientY; const z = q.matrixTransform(s.getScreenCTM().inverse()); const v = pointTube(0).clone(); v.set((z.x - 5.35) / SX, (4.3 - z.y) / SY, 0); actions.sonder(plusProche(v)); };
  return (
    <>
      <rect x="0.3" y="1.1" width="10.1" height="3" fill="#fbeee6" /><rect x="0.3" y="4.1" width="10.1" height="5.5" fill="#efcfc6" /><T x={10.3} y={3.95} t={0.26} a="end" c="#8a4a40">cortex</T><T x={10.3} y={4.42} t={0.26} a="end" c="#8a4a40">pyramide</T>
      <path d={`M0.5 1.2Q1.3 1.2 ${X(-1.62)} ${Y(1.28)}`} fill="none" stroke="#d0281f" strokeWidth="0.3" /><T x={0.6} y={1.8} t={0.27} a="start" c="#b3211b">sang</T>
      <circle cx={X(-1.62)} cy={Y(1.28)} r="0.78" fill="#fff6ef" stroke="#c9825c" strokeWidth="0.08" /><path d={chemin(Array.from({ length: 90 }, (_, i) => { const t = (i / 89) * 6.283; return [X(-1.62) + 0.5 * Math.cos(3 * t) * Math.cos(t), Y(1.28) + 0.5 * Math.cos(3 * t) * Math.sin(t)]; }))} fill="none" stroke="#d0281f" strokeWidth="0.15" />
      {[[0, 200]].map(([a, b]) => <g key={a} onClick={sonder} style={ptr}><path d={chemin(TUBE.slice(a, b + 1))} fill="none" stroke="#c9825c" strokeWidth="0.42" strokeLinejoin="round" /><path d={chemin(TUBE.slice(a, b + 1))} fill="none" stroke="#fdf0c4" strokeWidth="0.3" strokeLinejoin="round" /></g>)}
      {l.map(([k, v], j) => { const n = Math.round(Math.min(5, v ? 1 + (4 * v) / l[j][2] : 0)); return Array.from({ length: n }, (_, i) => <circle key={`${k}${i}`} cx={X(p.x) + ((i * 7 + j * 3) % 9 - 4) * 0.055} cy={Y(p.y) + ((i * 5 + j * 4) % 9 - 4) * 0.05} r="0.07" fill={COULEUR[k]} />); })}
      <circle cx={X(p.x)} cy={Y(p.y)} r={rayonTube(m.s) * 2 + 0.2} fill="none" stroke="#e0671c" strokeWidth="0.1" />
      {[['capsule', X(-1.62), Y(0.72)], ['premier tube', X(-0.6), Y(0.6)], ['anse en U', X(0.19), Y(-1.72)], ['deuxième tube', X(1.05), Y(0.62)], ['canal collecteur', X(1.0), Y(-0.7)]].map(([t, x, y]) => <T key={t} x={x} y={y} t={0.29}>{t}</T>)}
      <rect x={X(1.74) - 0.55} y="7.6" width="1.1" height="1.5" rx="0.08" fill="#fff" stroke="#16203a" strokeWidth="0.05" /><rect x={X(1.74) - 0.52} y={9.07 - (V / 4) * 1.45} width="1.04" height={(V / 4) * 1.45} fill={couleurUrine(teinteUrine(UREE_JOUR / V))} /><T x={X(1.74) - 0.7} y={8.7} t={0.3} a="end">{`urine : ${fr(V, 1)} L par jour`}</T>
      <T x={10.8} y={1.75} t={0.34} a="start">{`Dans ${r.lieu}, par jour :`}</T>
      {l.map(([k, v, max, t], i) => <g key={k}><circle cx="10.95" cy={2.6 + i * 0.95} r="0.14" fill={COULEUR[k]} /><T x={11.2} y={2.7 + i * 0.95} t={0.3} a="start">{`${NOM[k]} : ${t}`}</T><rect x="10.85" y={2.85 + i * 0.95} width="4.7" height="0.24" rx="0.06" fill="#e3e8ef" /><rect x="10.85" y={2.85 + i * 0.95} width={4.7 * Math.min(1, v / max)} height="0.24" rx="0.06" fill={COULEUR[k]} /></g>)}
      <T x={10.8} y={7.9} t={0.29} a="start">{`Glucose : ${fr(c.cGlucose, 1)} g/L`}</T><T x={10.8} y={8.35} t={0.29} a="start">{`Urée : ${fr(c.cUree, 1)} g/L`}</T><T x={10.8} y={8.8} t={0.29} a="start">{`Protéines : ${fr(c.cProteines, 1)} g/L`}</T>
    </>
  );
}
function Analyse({ m, actions }) {
  const p = PATIENTS[m.patient]; const f = m.dosages.includes(m.patient); const lue = m.bandelettes.includes(m.patient); const dit = m.avis[m.patient];
  return (
    <>
      {Object.entries(PATIENTS).map(([k, q], i) => <g key={k} onClick={() => actions.patient(k)} style={ptr}><rect x={0.5 + i * 3.05} y="1.2" width="2.85" height="0.8" rx="0.12" fill={m.patient === k ? '#1553c1' : avisJuste(m, k) ? '#d6f3dd' : m.avis[k] ? '#fbdfd6' : '#fdfbf4'} stroke="#1553c1" strokeWidth="0.04" /><T x={1.92 + i * 3.05} y={1.73} t={0.35} c={m.patient === k ? '#fff' : '#16203a'}>{`${q.nom}${avisJuste(m, k) ? ' ✓' : ''}`}</T></g>)}
      <T x={0.5} y={2.75} t={0.32} a="start">{`${p.nom} : ${p.dit}`}</T>
      <path d="M1 3.4V7.8Q1 8.4 1.5 8.4T2 7.8V3.4" fill="#fbfdff" stroke="#16203a" strokeWidth="0.06" /><rect x="1.03" y="4.2" width="0.94" height="2.1" fill="#f1c95a" /><path d="M1.03 6.35H1.97V7.8Q1.97 8.36 1.5 8.36T1.03 7.8Z" fill="#8e1512" /><T x={1.5} y={8.95} t={0.3}>plasma</T>
      <rect x="2.9" y="5.6" width="2" height="2.8" rx="0.1" fill="#fbfdff" stroke="#16203a" strokeWidth="0.06" /><rect x="2.94" y="6.3" width="1.92" height="2.06" fill={couleurUrine(teinteUrine(UREE_JOUR / p.V))} />{p.urine[1] > 0.5 && Array.from({ length: 12 }, (_, i) => <circle key={i} cx={3.05 + i * 0.155} cy={6.22 - (i % 3) * 0.08} r="0.1" fill="#fffdf2" stroke="#c9b98a" strokeWidth="0.02" />)}<T x={3.9} y={8.95} t={0.3}>{`urine : ${fr(p.V, 1)} L/jour`}</T>
      <g onClick={actions.tremper} style={ptr}><rect x="5.7" y="3.6" width="0.6" height="3.6" rx="0.06" fill="#fff" stroke="#1553c1" strokeWidth="0.05" />{['glucose', 'proteines'].map((q, i) => <g key={q}><rect x="5.75" y={5.2 + i * 0.95} width="0.5" height="0.7" fill={TEINTES[q][lue && p.urine[i] > 0.2 * (i + 1) - 0.05 * i && p.urine[i] > 0.3 * i ? 1 : 0]} /><T x={6.5} y={5.65 + i * 0.95} t={0.28} a="start">{lue ? `${NOM[q]} : ${p.urine[i] > (i ? 0.3 : 0.2) ? 'oui' : 'non'}` : NOM[q]}</T></g>)}<T x={6} y={7.7} t={0.28} c="#1553c1">{lue ? 'lue' : 'tremper'}</T></g>
      <g onClick={actions.doser} style={ptr}>
        <rect x="8.7" y="3.1" width="6.9" height="5" rx="0.16" fill="#fff" stroke="#1553c1" strokeWidth="0.05" /><T x={12} y={3.7} t={0.32}>plasma (g/L)</T><T x={14.4} y={3.7} t={0.32}>urine (g/L)</T>
        {REFERENCES.map(([n, a, b], i) => <g key={n}><path d={`M8.9 ${4.02 + i * 1.35}H15.4`} stroke="#cfd8e3" strokeWidth="0.03" /><T x={8.95} y={4.75 + i * 1.35} t={0.31} a="start">{n}</T>{[[p.plasma[i], 12, a], [p.urine[i], 14.4, b]].map(([v, x, z]) => <g key={x}><T x={x} y={4.68 + i * 1.35} t={0.42} c={f ? '#16203a' : '#9fb0c5'}>{f ? fr(v, v >= 10 || !v ? 0 : 1) : '—'}</T><T x={x} y={5.12 + i * 1.35} t={0.22} c="#5b6b80">{`référence : ${z}`}</T></g>)}</g>)}
      </g>
      <T x={12.15} y={8.7} t={0.3} c={dit ? (avisJuste(m, m.patient) ? '#1f8f45' : '#c23a12') : '#1553c1'}>{dit ? AVIS[dit].nom : f ? 'Choisis ta conclusion.' : 'Touche le tableau pour lancer les dosages.'}</T>
    </>
  );
}
function Equilibre({ m, r }) {
  const c = couches(m, r); const E = 0.78; const [x0, x1, y0, y1] = [9.6, 15.4, 2.3, 7.9]; const JX = (j) => x0 + (j / 7) * (x1 - x0); const UY = (u) => y1 - (u / 6) * (y1 - y0);
  return (
    <>
      {[['eau reçue', c.recue, 1.4], ['eau perdue', c.perdue, 5.6]].map(([t, l, x]) => { let y = 8.3; return (
        <g key={t}><rect x={x} y={8.3 - 8 * E} width="1.2" height={8 * E} fill="#fbfdff" stroke="#16203a" strokeWidth="0.06" />{Array.from({ length: 9 }, (_, i) => <g key={i}><path d={`M${x} ${8.3 - i * E}h0.2`} stroke="#16203a" strokeWidth="0.03" />{i % 2 === 0 && <T x={x - 0.1} y={8.4 - i * E} t={0.24} a="end">{`${i} L`}</T>}</g>)}
          {l.map(([n, v, k], i) => { y -= v * E; return v > 0.02 && <g key={n}><rect x={x + 0.03} y={y} width="1.14" height={v * E} fill={k} opacity="0.92" stroke="#16203a" strokeWidth="0.02" /><T x={x + 1.35} y={Math.min(8.25 - i * 0.42, y + (v * E) / 2 + 0.1)} t={0.27} a="start">{`${n} ${fr(v, 1)} L`}</T></g>; })}
          <T x={x + 0.6} y={8.8} t={0.31}>{t}</T><T x={x + 0.6} y={9.22} t={0.29}>{`${fr(l.reduce((a, [, v]) => a + v, 0), 1)} L`}</T></g>
      ); })}
      <T x={x0 - 0.3} y={1.75} t={0.34} a="start">Urée dans le sang (g/L)</T><rect x={x0} y={UY(0.45)} width={x1 - x0} height={UY(0.15) - UY(0.45)} fill="#cfeed8" />
      {[0, 2, 4, 6].map((q) => <g key={q}><path d={`M${x0} ${UY(q)}H${x1}`} stroke="#cfd8e3" strokeWidth="0.03" /><T x={x0 - 0.12} y={UY(q) + 0.1} t={0.27} a="end">{`${q}`}</T></g>)}{Array.from({ length: 8 }, (_, j) => <T key={j} x={JX(j)} y={8.3} t={0.27}>{`${j}`}</T>)}<T x={(x0 + x1) / 2} y={8.75} t={0.28}>jours</T>
      {m.reins === 'dialyse' && SEANCES.map((s) => <g key={s}><path d={`M${JX(s)} ${y0}V${y1}`} stroke="#6f9bdc" strokeWidth="0.04" strokeDasharray="0.15 0.12" /><T x={JX(s)} y={y0 - 0.1} t={0.24} c="#1553c1">séance</T></g>)}
      <path d={chemin(Array.from({ length: 141 }, (_, i) => (i / 140) * m.jours).map((j) => [JX(j), UY(ureeSang(m.reins, j))]))} fill="none" stroke={{ sains: '#1f8f45', panne: '#d2452b', dialyse: '#1553c1' }[m.reins]} strokeWidth="0.1" /><circle cx={JX(m.jours)} cy={UY(r.b.uree)} r="0.15" fill={{ sains: '#1f8f45', panne: '#d2452b', dialyse: '#1553c1' }[m.reins]} />
      <T x={x0 - 0.3} y={9.4} t={0.31} a="start">{`Eau du corps : ${fr(r.b.eau, 1)} L. Urée : ${fr(r.b.uree, 1)} g/L.`}</T>
    </>
  );
}
const VUES = { appareil: Appareil, nephron: Nephron, analyse: Analyse, equilibre: Equilibre };
const TITRE = { appareil: 'Le trajet de l’urine', nephron: 'Dans un néphron', analyse: 'Plasma et urine', equilibre: 'L’équilibre de l’eau' };
export default function Vue2D({ store, actions }) {
  const m = useStore(store, (s) => s.montage);
  const r = useStore(store, (s) => s.resultat);
  const V = VUES[m.poste];
  return (
    <div className="fg2">
      <svg className="gf-feuille" viewBox="0 0 16 10" role="img" aria-label={TITRE[m.poste]}>
        <rect width="16" height="10" fill="#fffdf6" />
        <V m={m} r={r} actions={actions} />
        <T x={0.4} y={0.75} t={0.46} a="start">{TITRE[m.poste]}</T>
      </svg>
    </div>
  );
}
