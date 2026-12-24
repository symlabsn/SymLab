'use client';
// Cycle des roches, vue 2D : coupe légère du paysage, cire, schéma fléché.
import { useStore } from 'zustand';
import { fr } from '@/lab-engine/core/atelier';
import { CARTES, FAMILLES, FLECHES, FORMES, MATIERES, MOLLE, PROCESSUS, familleDe, transformer } from '@/lab-engine/models/cycle/modele';
import { T } from '../lentilles/Vue2D';
import { alea } from '../svt3d/bruit';
import { CARTE_COULEUR, FAMILLE_COULEUR, MATIERE_COULEUR, PALETTE_CIRE } from './noms';

const ICI = { chambre: [2.1, 7.6], pluton: [4.3, 5.7], volcan: [3.1, 2.75], sommet: [6, 2.35], mer: [10, 4.25], couches: [10, 5.7], racine: [6.4, 7.2] };
const VERS = ['refroidir', 'jaillir', 'soulever', 'eroder', 'enfouir', 'serrer', 'fondre'];
const LIEU_DE = { refroidir: 'pluton', jaillir: 'volcan', soulever: 'sommet', eroder: 'mer', enfouir: 'couches', serrer: 'racine', fondre: 'chambre' };
function Fleche({ a, b, c = '#d5401e', l = 0.07, tirets, m0 = 0.42 }) {
  const [dx, dy] = [b[0] - a[0], b[1] - a[1]]; const d = Math.hypot(dx, dy); if (d < 2 * m0) return null;
  const [ux, uy] = [dx / d, dy / d]; const [x0, y0, x1, y1] = [a[0] + ux * m0, a[1] + uy * m0, b[0] - ux * m0, b[1] - uy * m0];
  return <g><path d={`M${x0} ${y0}L${x1 - ux * 0.2} ${y1 - uy * 0.2}`} stroke={c} strokeWidth={l} strokeDasharray={tirets} fill="none" /><path d={`M${x1} ${y1}L${x1 - ux * 0.3 - uy * 0.16} ${y1 - uy * 0.3 + ux * 0.16}L${x1 - ux * 0.3 + uy * 0.16} ${y1 - uy * 0.3 - ux * 0.16}Z`} fill={c} /></g>;
}
function Voyage({ m, r, actions }) {
  const ici = ICI[m.lieu];
  const p = m.trajet.at(-1);
  const possibles = VERS.map((q) => [q, transformer(m.matiere, m.lieu, q)]).filter(([, s]) => s.ok);
  return (
    <>
      <path d="M0.6 3.9L1.7 3.1L2.5 1.7L2.9 1.7L3.7 3.1L4.5 3.7L5.2 2.9L5.7 2.1L6.1 2.4L6.6 1.9L7.3 3.3L8.2 3.8L9 4.5L11.4 4.7V8.9H0.6Z" fill="#8a9a63" />
      <path d="M0.6 4.3L4.4 4.2L7.4 4L9 4.75L11.4 4.95V6.4L9 5.9L7.2 5.1L5 5.2L0.6 4.7Z" fill="#cf9a5b" /><path d="M0.6 4.7L5 5.2L7.2 5.1L9 5.9L11.4 6.4V7L8.4 7.3L6.4 8.2L4.8 6.6L0.6 5.3Z" fill="#9f8f86" />
      <path d="M0.6 5.3L4.8 6.6L6.4 8.2L8.4 7.3L11.4 7V8.9H0.6Z" fill="#6b746c" />
      <path d="M8.35 3.95H11.4V4.7L9 4.5Z" fill="#4aa3dc" /><path d="M6.9 3Q7.4 3.3 7.6 3.6T8.5 4" stroke="#4aa3dc" strokeWidth="0.09" fill="none" />
      <ellipse cx="2.1" cy="7.6" rx="1.15" ry="0.75" fill="#f0622a" /><path d="M2.5 7L2.7 1.75" stroke="#f0622a" strokeWidth="0.14" /><ellipse cx="4.3" cy="5.7" rx="0.62" ry="0.42" fill={MATIERE_COULEUR.granite} />
      <rect x="0.6" y="1.2" width="10.8" height="7.7" fill="none" stroke="#16203a" strokeWidth="0.05" rx="0.15" />
      {possibles.map(([q, s]) => <g key={q} onClick={() => actions.agir(q)} style={{ cursor: 'pointer' }}><Fleche a={ici} b={ICI[LIEU_DE[q]]} tirets="0.16 0.1" c="#16203a" /><circle cx={ICI[s.lieu][0]} cy={ICI[s.lieu][1]} r="0.24" fill="#fff" opacity="0.85" stroke="#16203a" strokeWidth="0.05" /></g>)}
      <circle cx={ici[0]} cy={ici[1]} r="0.36" fill={MATIERE_COULEUR[m.matiere]} stroke="#ffd23c" strokeWidth="0.1" />
      <T x={11.7} y={1.7} t={0.34} a="start" p>La matière est</T><T x={11.7} y={2.25} t={0.44} a="start">{r.fiche.nom}</T><T x={11.7} y={2.7} t={0.29} a="start">{FAMILLES[r.famille]}</T>
      <T x={11.7} y={3.5} t={0.3} a="start">Elle peut subir :</T>
      {possibles.map(([q], i) => <g key={q} onClick={() => actions.agir(q)} style={{ cursor: 'pointer' }}><rect x="11.7" y={3.7 + i * 0.62} width="3.95" height="0.52" rx="0.12" fill="#e6eefb" stroke="#1553c1" strokeWidth="0.03" /><T x={11.85} y={4.05 + i * 0.62} t={0.25} a="start">{PROCESSUS[q].court}</T></g>)}
      <T x={11.7} y={7.5} t={0.42} a="start">{`${fr(m.ma, 0)} millions d’années`}</T>
      {['magma', 'magmatique', 'sediment', 'sedimentaire', 'metamorphique'].map((f, i) => <circle key={f} cx={11.95 + i * 0.6} cy="8.1" r="0.22" fill={r.familles.includes(f) ? FAMILLE_COULEUR[f] : '#e4e8ee'} stroke={familleDe(m.matiere) === f ? '#16203a' : '#9aa6b6'} strokeWidth="0.06" />)}
      <T x={0.65} y={9.45} t={0.3} a="start">{p ? `Dernière étape : ${PROCESSUS[p.p].court}${p.de === p.vers ? '. La matière n’a pas changé.' : `, de « ${MATIERES[p.de].nom.toLowerCase()} » à « ${MATIERES[p.vers].nom.toLowerCase()} »`}` : 'Touche une flèche en pointillés, ou un bouton, pour faire voyager la matière.'}</T>
    </>
  );
}
function Cire({ m }) {
  const h = alea(5); const f = FORMES[m.forme];
  const [x, y] = [5.6, 6.6];
  const forme = {
    crayons: PALETTE_CIRE.map((c, i) => <g key={c}><rect x={x - 1.6} y={y - 0.45 - i * 0.42} width="2.8" height="0.34" rx="0.08" fill={c} /><path d={`M${x + 1.2} ${y - 0.45 - i * 0.42}l0.4 0.17l-0.4 0.17z`} fill={c} /></g>),
    copeaux: Array.from({ length: 90 }, (_, i) => { const a = (h() - 0.5) * 2; return <path key={i} d="M-0.14 0a0.14 0.14 0 0 1 0.28 0" transform={`translate(${x + a * 1.9} ${y - 0.08 - h() * 1.2 * (1 - a * a)}) rotate(${h() * 360})`} stroke={PALETTE_CIRE[i % 5]} strokeWidth="0.09" fill="none" />; }),
    presse: Array.from({ length: 77 }, (_, i) => <path key={i} d={`M${x - 1.75 + (i % 11) * 0.32} ${y - 1.3 + Math.floor(i / 11) * 0.19}l0.3 ${0.05 * (h() - 0.5)}l0.02 0.17l-0.32 0.02z`} fill={PALETTE_CIRE[Math.floor(h() * 5)]} stroke="#16203a" strokeWidth="0.015" />),
    feuillets: Array.from({ length: 16 }, (_, i) => <path key={i} d={`M${x - 2.5} ${y - 0.75 + i * 0.047}q1.25 -0.16 2.5 0t2.5 0`} stroke={PALETTE_CIRE[(i * 3) % 5]} strokeWidth="0.06" fill="none" />),
  }[m.forme] ?? <><rect x={x - 1.75} y={y - 1.3} width="3.5" height="1.3" rx={m.forme === 'fondue' ? 0.5 : 0.12} fill="#8a4a2e" />{Array.from({ length: 6 }, (_, i) => <path key={i} d={`M${x - 1.5} ${y - 1.1 + i * 0.18}q0.7 ${0.4 * (h() - 0.5)} 1.5 0t1.5 0`} stroke={PALETTE_CIRE[i % 5]} strokeOpacity="0.55" strokeWidth="0.09" fill="none" />)}</>;
  return (
    <>
      <rect x="2.4" y={y} width="6.4" height="0.24" rx="0.1" fill="#b9c2cc" />{forme}
      <T x={5.6} y={7.6} t={0.46}>{f.nom}</T><T x={5.6} y={8.2} t={0.36}>{`joue le rôle de : ${f.roche}`}</T>
      <rect x="11.2" y="1.6" width="0.5" height="6" rx="0.25" fill="#fff" stroke="#16203a" strokeWidth="0.05" /><rect x="11.28" y={7.52 - ((m.Tc - 20) / 62) * 5.8} width="0.34" height={((m.Tc - 20) / 62) * 5.8} rx="0.15" fill={m.Tc >= 60 ? '#e0471f' : m.Tc >= MOLLE ? '#f0a020' : '#3c78d8'} />
      {[[25, 'dure'], [40, 'molle'], [60, 'liquide']].map(([t, n]) => <g key={t}><path d={`M11.75 ${7.52 - ((t - 20) / 62) * 5.8}h0.3`} stroke="#16203a" strokeWidth="0.04" /><T x={12.15} y={7.62 - ((t - 20) / 62) * 5.8} t={0.3} a="start">{`${t} °C : ${n}`}</T></g>)}
      <T x={11.45} y={8.2} t={0.42}>{`${fr(m.Tc, 0)} °C`}</T>
      {m.formes.slice(-7).map((k, i, l) => <g key={i}><rect x={0.6 + i * 1.62} y="9" width="1.42" height="0.52" rx="0.12" fill={FORMES[k].famille ? FAMILLE_COULEUR[FORMES[k].famille] : '#e4e8ee'} stroke="#16203a" strokeWidth={i === l.length - 1 ? 0.07 : 0.02} /><T x={1.31 + i * 1.62} y={9.34} t={0.2}>{FORMES[k].nom}</T></g>)}
    </>
  );
}
const P = { magma: [2.2, 5.3], magmatique: [3.7, 2.1], sediment: [9.2, 2.1], sedimentaire: [10.7, 5.3], metamorphique: [6.45, 7.9] };
const LARGE = { magma: 1.7, magmatique: 3, sediment: 1.9, sedimentaire: 3.1, metamorphique: 3.4 };
const BORD = { a: [[2.5, 4.9], [3.4, 2.5]], b: [[5.2, 2.05], [8.2, 2.05]], c: [[9.75, 2.5], [10.95, 4.9]], d: [[10.4, 5.7], [8.1, 7.6]], e: [[4.85, 7.7], [2.4, 5.7]], f: [[4.3, 2.5], [6.1, 7.5]], g: [[6.7, 7.5], [8.8, 2.5]], h: [[10.1, 4.9], [9.2, 2.5]] };
const POSE = { a: [2.1, 3.6], b: [6.7, 1.5], c: [11.2, 3.5], d: [10.4, 6.9], e: [2.5, 6.95], f: [4.65, 4.4], g: [7.35, 5.35], h: [8.5, 3.75] };
function Schema({ m, actions }) {
  return (
    <>
      {FLECHES.map(([id, , , ok]) => { const c = m.pose[id]; const on = m.fleche === id; const k = !c ? (on ? '#e08a00' : '#9fb0c4') : !m.verifie ? CARTE_COULEUR[c] : c === ok ? '#1f9d57' : '#d8322b'; const [x, y] = POSE[id]; const l = c ? Math.max(1.7, CARTES[c].length * 0.142 + 0.3) : 0.8; return (
        <g key={id} onClick={() => actions.fleche(id)} style={{ cursor: 'pointer' }}><Fleche a={BORD[id][0]} b={BORD[id][1]} c={k} l={on ? 0.13 : 0.08} m0={0.05} /><rect x={x - l / 2} y={y - 0.26} width={l} height="0.5" rx="0.13" fill={c ? k : '#fff'} stroke={on ? '#e08a00' : k} strokeWidth={on ? 0.09 : 0.04} /><T x={x} y={y + 0.09} t={0.27} c={c ? '#fff' : '#16203a'}>{c ? CARTES[c] : `${id} ?`}</T></g>
      ); })}
      {Object.entries(P).map(([f, [x, y]]) => <g key={f}><rect x={x - LARGE[f] / 2} y={y - 0.4} width={LARGE[f]} height="0.8" rx="0.2" fill={FAMILLE_COULEUR[f]} stroke="#16203a" strokeWidth="0.05" /><T x={x} y={y + 0.12} t={0.31}>{FAMILLES[f]}</T></g>)}
      <T x={14.27} y={1.5} t={0.34}>Cartes</T>
      {Object.entries(CARTES).map(([c, n], i) => <g key={c} onClick={() => actions.carte(c)} style={{ cursor: 'pointer' }}><rect x="12.75" y={1.75 + i * 0.82} width="3.05" height="0.66" rx="0.14" fill={CARTE_COULEUR[c]} /><T x={14.27} y={2.17 + i * 0.82} t={0.255} c="#fff">{n}</T></g>)}
      <T x={0.5} y={9.4} t={0.3} a="start">Touche une flèche, puis une carte. Une carte sert plusieurs fois.</T>
    </>
  );
}
const TITRES = { voyage: 'Le voyage d’une matière', cire: 'Le cycle avec de la cire', schema: 'Le schéma du cycle des roches' };
const VUES = { voyage: Voyage, cire: Cire, schema: Schema };
export default function Vue2D({ store, actions }) {
  const m = useStore(store, (s) => s.montage);
  const r = useStore(store, (s) => s.resultat);
  const V = VUES[m.poste];
  return (
    <div className="fg2">
      <svg className="gf-feuille" viewBox="0 0 16 10" role="img" aria-label={r.message}>
        <rect width="16" height="10" fill="#fdfcf6" />
        <T x={0.4} y={0.72} t={0.48} a="start">{TITRES[m.poste]}</T>
        <V m={m} r={r} actions={actions} />
      </svg>
    </div>
  );
}
