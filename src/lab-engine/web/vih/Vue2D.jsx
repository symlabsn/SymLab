'use client';
// Le VIH et nos défenses, vue 2D : cycle du virus en coupe, courbes sur douze ans, cassette de test, tri des situations.
import { useStore } from 'zustand';
import { BARRIERES, CELLULES, ETAPES, INDETECTABLE, LECTURES, LISTE_BARRIERES, LISTE_CELLULES, LISTE_PERSONNES, LISTE_SITUATIONS, LISTE_VOIES, MINUTES, PERSONNES, PHASES, SITUATIONS, VOIES, recepteur, statut } from '@/lab-engine/models/vih/modele';
import { quand } from '@/lab-engine/models/vih/moteur';
import { fr } from '@/lab-engine/core/atelier';
import { Anticorps, Bouton, Ecran, places } from '../aide/Vue2D';
import { T } from '../lentilles/Vue2D';
import { dessinerSuivi, log } from './Evolution';
import { TEINTE } from './noms';

const ptr = { cursor: 'pointer' }; const lisse = (a, b, x) => { const u = Math.max(0, Math.min(1, (x - a) / (b - a))); return u * u * (3 - 2 * u); };
/** Virus en coupe : enveloppe à boutons, capsule, brins. `env` et `cap` : présence de l'enveloppe et de la capsule. */
function Virus({ x, y, s, env = 1, cap = 1, simple }) {
  const n = simple ? 10 : 16;
  return <g transform={`translate(${x} ${y})`}>{env > 0 && <g opacity={env}>{Array.from({ length: n }, (_, i) => { const a = (i / n) * Math.PI * 2; const [c, d] = [Math.cos(a), Math.sin(a)]; return <g key={i}><line x1={c * s} y1={d * s} x2={c * s * 1.22} y2={d * s * 1.22} stroke="#a8281f" strokeWidth={s * 0.09} /><circle cx={c * s * 1.27} cy={d * s * 1.27} r={s * 0.12} fill="#a8281f" /></g>; })}<circle r={s} fill="#f9d3c8" stroke="#e58373" strokeWidth={s * 0.16} /></g>}{cap > 0 && !simple && <g opacity={cap} transform="rotate(20)"><path d={`M${-s * 0.2} ${s * 0.6}L${-s * 0.42} ${-s * 0.4}Q0 ${-s * 0.75} ${s * 0.42} ${-s * 0.4}L${s * 0.2} ${s * 0.6}Q0 ${s * 0.72} ${-s * 0.2} ${s * 0.6}Z`} fill="#cdb8e8" stroke="#7a4bb0" strokeWidth={s * 0.08} /></g>}{!simple && <g fill="none" stroke="#d99a00" strokeWidth={s * 0.08} transform="rotate(20)">{[-1, 1].map((k) => <path key={k} d={`M${k * s * 0.08} ${s * 0.45}q${s * 0.16} ${-s * 0.14} 0 ${-s * 0.28}t0 ${-s * 0.28}t0 ${-s * 0.28}`} />)}</g>}</g>;
}
function Recepteur({ type, x, y, a }) {
  if (type === 'B') return <Anticorps x={x} y={y} s={0.17} a={a + 90} c="#2f7fd8" />;
  return <g transform={`translate(${x} ${y}) rotate(${a + 90})`}>{type === 'T4' ? <path d="M0 0.14V-0.04M-0.15 -0.22A0.15 0.15 0 0 0 0.15 -0.22" fill="none" stroke="#1f9d5c" strokeWidth="0.075" strokeLinecap="round" /> : type === 'peau' ? <path d="M0 0.14V-0.04M-0.13 -0.2V-0.04H0.13V-0.2" fill="none" stroke="#b5712f" strokeWidth="0.075" /> : <path d="M-0.1 0.1L0 -0.16L0.1 0.1Z" fill="#ff9b8f" />}</g>;
}
function Cellule({ m, r, actions }) {
  const [cx, cy, R] = [4.5, 5.3, 2.55]; const fixe = recepteur(m.cellule); const x = m.x; const mort = fixe ? lisse(4.1, 5, x) : 0; const u = lisse(0, 1, x); const A = -0.42; const D = [Math.cos(A), Math.sin(A)];
  const dist = fixe ? R + 0.72 + 2.3 * (1 - u) - lisse(1.2, 2, x) * 1.85 : R + 0.85 + 2.3 * (1 - lisse(0, 0.55, x)); const f = fixe ? 0 : lisse(0.55, 1, x); const V = [cx + D[0] * dist + f * 0.9, cy + D[1] * dist - f * 1.6 - (1 - u) * 0.6]; const rec = Array.from({ length: 18 }, (_, i) => A + (i / 18) * Math.PI * 2);
  return (
    <>
      <circle cx={cx} cy={cy} r={R * (1 - 0.12 * mort)} fill={{ rouge: '#d0332b', peau: '#f0c9a4', B: '#dbe3fb', T4: mort > 0.4 ? '#d5d7e0' : '#cfdcfb' }[m.cellule]} stroke={{ rouge: '#9c1f19', peau: '#b5814f', B: '#7f8fd0', T4: '#5b7fd0' }[m.cellule]} strokeWidth="0.09" strokeDasharray={mort > 0.4 ? '0.5 0.35' : undefined} />{m.cellule === 'rouge' && <circle cx={cx} cy={cy} r={R * 0.48} fill="#e2675e" />}
      {rec.map((a, i) => <Recepteur key={i} type={m.cellule} x={cx + Math.cos(a) * (R + 0.12)} y={cy + Math.sin(a) * (R + 0.12)} a={(a * 180) / Math.PI} />)}
      {m.cellule !== 'rouge' && <circle cx={cx - 0.55} cy={cy + 0.25} r={(m.cellule === 'peau' ? 0.8 : 1.45) * (1 - 0.35 * mort)} fill={m.cellule === 'peau' ? '#8a4a3a' : mort > 0.4 ? '#4a475c' : m.cellule === 'B' ? '#7a37a8' : '#5b4bb5'} />}
      {fixe && x > 2.4 && <path d={`M${cx - 1.5} ${cy - 0.3}q0.5 -0.9 1.3 -0.8t0.9 0.9`} fill="none" stroke="#ffc83d" strokeWidth="0.13" opacity={(1 - mort) * lisse(2.4, 2.8, x)} />}
      {fixe && x > 3 && Array.from({ length: 12 }, (_, i) => { const a = A + 0.42 + i * 0.5; const d = R * (0.84 + 0.36 * lisse(3.4, 3.9, x) + 0.16 * lisse(4, 5, x)); return <g key={i} opacity={lisse(3, 3.4, x)}><Virus simple x={cx + Math.cos(a) * d} y={cy + Math.sin(a) * d} s={0.2} /></g>; })}
      {(!fixe || x < 2.35) && <g onClick={actions.avancer} style={ptr}><Virus x={V[0]} y={V[1]} s={0.55} env={fixe ? 1 - lisse(1.1, 1.7, x) : 1} cap={fixe ? 1 - lisse(2, 2.3, x) : 1} /></g>}
      {[[1.1, 1.9, 20], [7.3, 8.5, 200], [0.9, 8.7, 120], [2.6, 1.5, 70]].map(([a, b, c], i) => <Anticorps key={i} x={a} y={b} s={0.24} a={c} c="#1f8f52" />)}<T x={0.5} y={9.6} t={0.27} a="start" c="#177a3d">Y vert : anticorps, ils restent hors de la cellule</T>
      {LISTE_CELLULES.map((c, i) => <Bouton key={c} x={9.4 + (i % 2) * 3.15} y={1.15 + Math.floor(i / 2) * 0.85} l={3.0} h={0.72} t={`${m.essais.includes(c) ? '✓ ' : ''}${CELLULES[c]}`} on={m.cellule === c} f={() => actions.cellule(c)} taille={0.31} />)}
      {ETAPES.map((e, i) => { const permis = fixe || i === 0; const fait = permis && r.etape > i; const ici = permis && r.etape === i; return <g key={e}><rect x="9.4" y={3.15 + i * 0.84} width="6.15" height="0.72" rx="0.18" fill={ici ? '#fff0c2' : fait ? '#dff3e5' : '#f1f4f8'} stroke={ici ? '#e0a100' : '#c9d3e0'} strokeWidth="0.05" /><circle cx="9.85" cy={3.51 + i * 0.84} r="0.24" fill={fait ? '#1f8f52' : ici ? '#c27d00' : '#8a97a8'} /><T x={9.85} y={3.62 + i * 0.84} t={0.3} c="#fff">{fait ? '✓' : `${i + 1}`}</T><T x={10.3} y={3.63 + i * 0.84} t={0.34} a="start" c={permis ? '#10233f' : '#7b899c'}>{e}</T></g>; })}
      <Bouton x={9.4} y={8.45} l={3.0} h={0.85} t="Étape suivante" on f={actions.avancer} taille={0.33} /><Bouton x={12.55} y={8.45} l={3.0} h={0.85} t="Tout le cycle" on c="#7a4bb0" f={actions.cycle} taille={0.33} />
    </>
  );
}
function Evolution({ m, r, actions }) {
  const [x0, y0, R] = [13.25, 3.75, 2.2]; const nT = Math.round((11 * r.T) / 1000); const nV = r.V < INDETECTABLE ? 0 : Math.round(5 + 28 * Math.max(0, Math.min(1, (log(r.V) - 2) / 4.2)));
  return (
    <>
      <Ecran x={0.4} y={1.0} l={10.1} h={6.5} dessiner={(g, w, h) => dessinerSuivi(g, w, h, m)} cle={JSON.stringify([m.debut, m.arret, Math.round(m.t * 12)])} />
      <circle cx={x0} cy={y0} r={R} fill="#f7e8c0" stroke="#7a6a4a" strokeWidth="0.08" />{places(11, R, 12).slice(0, nT).map(([a, b], i) => <g key={i}><circle cx={x0 + a} cy={y0 + b} r="0.3" fill="#dfe8ff" /><circle cx={x0 + a} cy={y0 + b} r="0.22" fill="#4d6fd6" /></g>)}{places(16, R, 21).slice(0, Math.round((16 * r.A) / 100)).map(([a, b, o], i) => <Anticorps key={i} x={x0 + a} y={y0 + b} s={0.16} a={o} c="#1f8f52" />)}{places(33, R, 31).slice(0, nV).map(([a, b], i) => <circle key={i} cx={x0 + a} cy={y0 + b} r="0.1" fill="#e58373" stroke="#a8281f" strokeWidth="0.05" strokeDasharray="0.05 0.05" />)}
      <T x={x0} y={1.25} t={0.34}>{m.t ? `${quand(m.t)[0].toUpperCase()}${quand(m.t).slice(1)}` : 'Début'}</T><T x={x0} y={6.5} t={0.34} c={r.phase === 'sida' ? '#b3261e' : '#10233f'}>{r.traite ? (r.V < INDETECTABLE ? 'virus indétectable' : 'traitement commencé') : m.t ? PHASES[r.phase] : 'contamination'}</T><T x={x0} y={7.0} t={0.3} c="#44546e">{`${fr(r.T, 0)} T4 par mm³`}</T>
      <Bouton x={0.4} y={8.0} l={3.6} h={1.0} t={m.marche ? 'Pause' : 'Laisser passer le temps'} on f={actions.suivre} taille={0.29} /><Bouton x={4.2} y={8.0} l={3.9} h={1.0} t="Commencer le traitement" on={m.debut === null} c="#1f8f52" f={actions.commencer} taille={0.29} /><Bouton x={8.3} y={8.0} l={3.4} h={1.0} t="Arrêter le traitement" on={m.debut !== null && m.arret === null} c="#c2560c" f={actions.arreter} taille={0.29} /><Bouton x={11.9} y={8.0} l={3.6} h={1.0} t="Nouveau suivi" c="#53627a" f={actions.nouveau} taille={0.31} />
    </>
  );
}
function Depistage({ m, r, actions }) {
  const k = m.mn / MINUTES; const v = Math.max(0, Math.min(1, (k - 0.55) / 0.45)); const bon = m.tampon && !r.abimee;
  return (
    <>
      {LISTE_PERSONNES.map((p, i) => { const s = statut(m, p); const f = m.fiches.filter((x) => x.p === p && x.juste).at(-1); const on = m.personne === p; return <g key={p} onClick={() => actions.personne(p)} style={ptr}><rect x={0.4 + i * 3.85} y="1.0" width="3.65" height="2.3" rx="0.22" fill={on ? '#e2ebfb' : '#fff'} stroke={on ? '#1553c1' : '#c9d3e0'} strokeWidth="0.07" /><circle cx={1.05 + i * 3.85} cy="1.62" r="0.3" fill="#8a5a3d" /><path d={`M${0.6 + i * 3.85} 2.75q0 -0.75 0.45 -0.75t0.45 0.75z`} fill={['#6f8fb0', '#1f6f8b', '#7b5a7a', '#2f7d5b'][i]} /><T x={2.75 + i * 3.85} y={1.55} t={0.33}>{PERSONNES[p].nom}</T><T x={2.75 + i * 3.85} y={2.2} t={0.33} c={s === 'positif' ? '#7a4bb0' : s ? '#177a3d' : f ? '#a35f00' : '#53627a'}>{s ? LECTURES[s] : f ? (f.lu === 'nul' ? 'à refaire' : 'trop tôt') : 'à tester'}</T><T x={2.22 + i * 3.85} y={3.05} t={0.22} c="#44546e">{PERSONNES[p].dit}</T></g>; })}
      <rect x="1.0" y="3.75" width="10.2" height="3.5" rx="0.6" fill="#f6f8fb" stroke="#8fa3b8" strokeWidth="0.09" /><circle cx="2.9" cy="5.6" r="0.72" fill="#dfe5ec" stroke="#b4c1d0" strokeWidth="0.12" />{m.sang && <circle cx="2.9" cy="5.6" r={m.tampon ? 0.62 : 0.48} fill={m.tampon ? '#d98a86' : '#a8161b'} />}<T x={2.9} y={4.55} t={0.36}>S</T>
      <rect x="4.6" y="4.95" width="5.6" height="1.35" rx="0.14" fill="#fff" stroke="#b4c1d0" strokeWidth="0.08" />{m.tampon && <rect x="4.64" y="4.99" width={5.52 * Math.min(1, k * 2.2)} height="1.27" fill={`rgba(200,40,60,${0.1 + 0.32 * Math.max(0, 1 - k * 1.3)})`} />}{bon && r.anticorps && <rect x="6.42" y="5.02" width="0.32" height="1.2" fill="#b01452" opacity={0.9 * v} />}{bon && <rect x="8.55" y="5.02" width="0.32" height="1.2" fill="#b01452" opacity={0.95 * v} />}<T x={6.58} y={4.7} t={0.4}>T</T><T x={8.71} y={4.7} t={0.4}>C</T><T x={7.4} y={6.85} t={0.27} c="#53627a">{`${PERSONNES[m.personne].nom}, ${m.rdv ? 'trois mois plus tard' : 'aujourd’hui'}`}</T>
      <circle cx="13.5" cy="5.3" r="1.5" fill="#fff" stroke="#e06a1a" strokeWidth="0.2" /><T x={13.5} y={5.45} t={0.75}>{fr(m.mn, 0)}</T><T x={13.5} y={6.0} t={0.34} c="#44546e">min sur 15</T>
      <Bouton x={0.4} y={7.65} l={3.0} h={0.85} t="Goutte de sang" on={!m.sang} c="#a8161b" f={actions.sang} taille={0.31} /><Bouton x={3.55} y={7.65} l={3.0} h={0.85} t="Liquide" on={m.sang && !m.tampon} f={actions.tampon} taille={0.31} /><Bouton x={6.9} y={7.65} l={4.3} h={0.85} t="Rendez-vous : aujourd’hui" on={!m.rdv} c="#1f8f52" f={() => actions.rdv(0)} taille={0.29} /><Bouton x={11.35} y={7.65} l={4.2} h={0.85} t="3 mois plus tard" on={!!m.rdv} c="#7a4bb0" f={() => actions.rdv(1)} taille={0.31} />
      {[['positif', 'Séropositif : bandes C et T'], ['negatif', 'Séronégatif : bande C seule'], ['nul', 'Non valable : pas de bande C']].map(([l, t], i) => <Bouton key={l} x={0.4 + i * 5.1} y={8.8} l={4.95} h={0.85} t={t} on={r.lisible} c="#33445e" f={() => actions.lire(l)} taille={0.29} />)}
    </>
  );
}
/** Dessins simples des neuf situations, dans un carré de côté 2 centré en (0, 0). */
const DESSINS = {
  aiguille: <g transform="rotate(35)" stroke="#33445e" strokeWidth="0.07"><rect x="-0.7" y="-0.2" width="0.95" height="0.4" fill="#eaf4fa" /><rect x="-0.05" y="-0.17" width="0.28" height="0.34" fill="#a8161b" stroke="none" /><path d="M0.25 0H0.9M-0.7 0H-0.95M-0.95 -0.2V0.2" fill="none" /></g>,
  main: <g strokeLinecap="round" fill="none" strokeWidth="0.32"><path d="M-0.95 0.25L-0.1 0" stroke="#8a5a3d" /><path d="M0.95 0.25L0.1 0" stroke="#754a31" /><path d="M-0.12 -0.1L0.18 0.1M-0.18 0.06L0.1 0.2" stroke="#8a5a3d" strokeWidth="0.13" /></g>,
  don: <g><path d="M-0.5 -0.7H0.5V0.45Q0 0.8 -0.5 0.45Z" fill="#8f1015" stroke="#5f0a0e" strokeWidth="0.06" /><rect x="-0.32" y="-0.35" width="0.64" height="0.45" fill="#fff" /><path d="M0 0.62V0.95" stroke="#8f1015" strokeWidth="0.1" /></g>,
  repas: <g><ellipse cx="0" cy="0.15" rx="0.95" ry="0.5" fill="#cfd6dd" /><ellipse cx="0" cy="0.05" rx="0.72" ry="0.36" fill="#e39a4c" /><circle cx="-0.25" cy="0" r="0.13" fill="#d8431f" /><circle cx="0.2" cy="-0.08" r="0.12" fill="#5b2a6b" /><path d="M0.9 -0.7L0.35 0.05M-0.9 -0.7L-0.4 0.05" stroke="#7d8a99" strokeWidth="0.09" /></g>,
  rapport: <g>{[[-0.38, '#4d6b57', '#754a31'], [0.38, '#5c6fb1', '#8a5a3d']].map(([x, c, p]) => <g key={x}><circle cx={x} cy="-0.55" r="0.24" fill={p} /><path d={`M${x - 0.36} 0.85V0.05Q${x} -0.35 ${x + 0.36} 0.05V0.85Z`} fill={c} /></g>)}</g>,
  moustique: <g stroke="#3b2f25" strokeWidth="0.06" fill="none"><ellipse cx="0.1" cy="0" rx="0.42" ry="0.13" fill="#6b4a33" /><circle cx="-0.42" cy="0.02" r="0.13" fill="#4a3526" /><path d="M-0.54 0.08L-0.9 0.5M0 0.1L-0.25 0.7M0.15 0.1L0.2 0.75M0.3 0.08L0.65 0.7" /><path d="M0 -0.08Q0.5 -0.75 0.85 -0.45Q0.6 -0.1 0 -0.08" fill="rgba(160,190,220,.6)" /></g>,
  lame: <g><rect x="-0.08" y="-0.2" width="0.16" height="1.05" rx="0.08" fill="#8f9aa6" /><rect x="-0.55" y="-0.5" width="1.1" height="0.3" rx="0.08" fill="#b9c3cd" stroke="#6b7785" strokeWidth="0.05" /><path d="M-0.55 -0.52H0.55" stroke="#eef3f7" strokeWidth="0.08" /><circle cx="0.3" cy="-0.55" r="0.08" fill="#a8161b" /></g>,
  mere: <g><circle cx="0" cy="-0.6" r="0.26" fill="#8a5a3d" /><path d="M-0.5 0.9Q-0.5 -0.3 0 -0.3T0.5 0.9Z" fill="#8c2f5a" /><ellipse cx="0.12" cy="0.18" rx="0.38" ry="0.18" fill="#f2d37a" transform="rotate(-14)" /><circle cx="-0.26" cy="0.12" r="0.15" fill="#754a31" /></g>,
  habits: <path d="M-0.3 -0.7Q0 -0.5 0.3 -0.7L0.9 -0.3L0.65 0L0.45 -0.12V0.75H-0.45V-0.12L-0.65 0L-0.9 -0.3Z" fill="#e0a322" stroke="#a87410" strokeWidth="0.05" />,
};
function Situations({ m, r, actions }) {
  const v = m.classes[m.vue];
  return (
    <>
      <rect x="0.4" y="1.0" width="4.7" height="4.1" rx="0.25" fill="#fff" stroke="#1553c1" strokeWidth="0.07" /><g transform="translate(2.75 2.85) scale(1.45)">{DESSINS[m.vue]}</g><T x={2.75} y={4.8} t={SITUATIONS[m.vue].nom.length > 30 ? 0.2 : 0.29}>{SITUATIONS[m.vue].nom}</T>
      {LISTE_VOIES.map((x, i) => <Bouton key={x} x={5.4} y={1.0 + i * 1.04} l={3.9} h={0.94} t={VOIES[x]} on={v === x} c={TEINTE.voie[x]} f={() => actions.classer(x)} taille={0.33} />)}
      {LISTE_SITUATIONS.map((s, i) => { const [x, y] = [9.65 + (i % 3) * 2.05, 1.0 + Math.floor(i / 3) * 2.05]; const c = m.classes[s]; return <g key={s} onClick={() => actions.regarder(s)} style={ptr}><rect x={x} y={y} width="1.93" height="1.93" rx="0.18" fill={m.vue === s ? '#e2ebfb' : '#fff'} stroke={c ? TEINTE.voie[c] : m.vue === s ? '#1553c1' : '#c9d3e0'} strokeWidth={c ? 0.12 : 0.06} /><g transform={`translate(${x + 0.96} ${y + 0.8}) scale(0.58)`}>{DESSINS[s]}</g><T x={x + 0.96} y={y + 1.75} t={0.24}>{`${c ? '✓ ' : ''}${SITUATIONS[s].court}`}</T></g>; })}
      <T x={0.4} y={5.75} t={0.3} a="start">Quelle protection convient ?</T>{LISTE_BARRIERES.map((b, i) => <Bouton key={b} x={0.4} y={6.0 + i * 0.93} l={8.9} h={0.82} t={BARRIERES[b]} on={m.barrieres[m.vue] === b} c={{ neuf: '#1f62d6', controle: '#c2341d', protege: '#7a4bb0', suivi: '#c2560c' }[b]} f={() => actions.proteger(b)} taille={0.32} />)}
      <T x={12.65} y={7.75} t={0.34}>{`${r.classes} classée${r.classes > 1 ? 's' : ''} sur ${LISTE_SITUATIONS.length}, ${r.barrieres} protection${r.barrieres > 1 ? 's' : ''} sur 5`}</T><T x={12.65} y={8.3} t={0.32} c={m.rates ? '#b3261e' : '#177a3d'}>{`${m.rates} erreur${m.rates > 1 ? 's' : ''}`}</T><Bouton x={9.65} y={8.7} l={3.0} h={0.9} t="Suivante" on f={actions.suivante} taille={0.33} /><Bouton x={12.8} y={8.7} l={2.95} h={0.9} t="Recommencer" c="#53627a" f={actions.nouveauTri} taille={0.31} />
    </>
  );
}
const FEUILLES = { cellule: Cellule, evolution: Evolution, depistage: Depistage, situations: Situations };
const TITRE = { cellule: 'Le virus et ses cellules', evolution: 'Douze ans avec le virus', depistage: 'Le test de dépistage', situations: 'Risque ou idée fausse ?' };
export default function Vue2D({ store, actions }) {
  const m = useStore(store, (s) => s.montage); const r = useStore(store, (s) => s.resultat); const F = FEUILLES[m.poste];
  return <div className="fg2"><svg className="gf-feuille" viewBox="0 0 16 10" role="img" aria-label={`${TITRE[m.poste]}. ${r.message}`}><rect width="16" height="10" fill="#f7f9fc" /><T x={8} y={0.62} t={0.46}>{TITRE[m.poste]}</T><F m={m} r={r} actions={actions} /></svg></div>;
}
