'use client';
// Réponse immunitaire, vue 2D : coupe de peau, film de la phagocytose, plaque de sérums, courbe d'anticorps.
import { useStore } from 'zustand';
import * as THREE from 'three';
import { fr } from '@/lab-engine/core/atelier';
import { DUREE_COURBE, ETAPES, LISTE_SERUMS, MICROBES, NOM_ETAPE, NOM_PHASE, SERUMS, agglutine, anticorps, melange } from '@/lab-engine/models/immunite/modele';
import { T } from '../lentilles/Vue2D';
import { ANGLE_BRAS, contourAntigene, contours, pointe } from '../svt3d/anticorps';
import { alea, lisse } from '../svt3d/bruit';
import { COQUES, SORTIE, placeMicrobe, rayonCellule } from '../svt3d/phagocytose';
import { ANTICORPS, COULEUR, COURT_SERUM, N_GLOBULES, ORDRE_AFFICHE, ORDRE_PHASES, TEINTE_SERUM, echelleCourbe, passages } from './noms';

const ptr = { cursor: 'pointer' };
const chemin = (l, fin = '') => `M${l.map(([x, y]) => `${x.toFixed(3)} ${y.toFixed(3)}`).join('L')}${fin}`;
const lignes = (t, n) => { const l = ['']; for (const x of t.split(' ')) { if (`${l.at(-1)} ${x}`.length > n) l.push(x); else l[l.length - 1] = l.at(-1) ? `${l.at(-1)} ${x}` : x; } return l; };
const PLACES = (() => { const r = alea(17); return Array.from({ length: 360 }, (_, i) => { const R = 0.2 + 2.3 * Math.sqrt(i / 360); const a = i * 2.39996 + r() * 0.5; return [4.1 + Math.cos(a) * R * 1.25, Math.max(3.2, 5 + Math.sin(a) * R * 0.75)]; }); })();
function Plaie({ m, r, actions }) {
  const p = r.p; const g = p.gonflement; const haut = (x) => 2.2 - 0.75 * g * Math.exp(-(((x - 4.4) / 2.1) ** 2)); const X = Array.from({ length: 41 }, (_, i) => 0.3 + i * 0.225); const R = 0.42 * (1 + 0.6 * p.rougeur); const q = passages(m.defenses, m.lave);
  const rouge = (a, b, k) => { const u = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16)); const [c, d] = [u(a), u(b)]; return `rgb(${c.map((v, i) => Math.round(v + (d[i] - v) * k)).join()})`; };
  return (
    <>
      <path d={chemin([...X.map((x) => [x, haut(x) + 0.9]), [9.3, 8.6], [0.3, 8.6]], 'Z')} fill={rouge('#efb8a9', '#e8705c', p.rougeur)} /><rect x="0.3" y="8.3" width="9" height="0.9" fill="#f3cf72" />
      <path d={chemin([...X.map((x) => [x, haut(x)]), ...X.slice().reverse().map((x) => [x, haut(x) + 0.95 + 0.12 * Math.sin(x * 4)])], 'Z')} fill={rouge('#8a5a3d', '#a8442f', p.rougeur * 0.8)} />
      <path d={`M4.75 ${haut(4.75) - 0.02}L4.05 5.1L4.2 5.15L5.15 ${haut(5.1)}Z`} fill="#6d1712" /><path d={`M4.1 5.1L5.4 0.9L5.85 1.05Z`} fill="#d9ae72" stroke="#7a5324" strokeWidth="0.05" />
      <g onClick={() => actions.voir('peau-coupee')} style={ptr}><rect x="0.3" y={7.1 - R} width="9" height={2 * R} fill="#d9544a" /><path d={`M0.3 ${7.1 - R}H9.3M0.3 ${7.1 + R}H9.3`} stroke="#8f2a24" strokeWidth="0.1" />{Array.from({ length: 24 }, (_, i) => <ellipse key={i} cx={0.6 + i * 0.37} cy={7.1 + R * 0.6 * Math.sin(i * 2.3)} rx="0.15" ry="0.1" fill="#f28a7c" />)}</g>
      {PLACES.slice(0, Math.round(p.microbes)).map(([x, y], i) => <circle key={i} cx={x} cy={y - g * 0.3} r="0.065" fill={COULEUR.microbe} stroke="#8a5a00" strokeWidth="0.015" />)}
      {Array.from({ length: Math.round(p.rougeur * 18) }, (_, i) => <circle key={i} cx={1 + ((i * 1.9) % 8)} cy={6.45 - ((i * 0.73) % 1.1)} r="0.09" fill={COULEUR.plasma} stroke="#c79a35" strokeWidth="0.02" />)}
      {q.map((t, i) => { if (!t || m.t < t[0] - 3 || m.t > t[1] + 3) return null; const w = lisse(t[0] - 3, t[0] + 0.6, m.t); const a = i * 2.39996 + 0.9; const D = 0.5 + 1.6 * Math.sqrt(i / N_GLOBULES); const [cx, cy] = [4.1 + Math.cos(a) * D * 1.2, 5 + Math.sin(a) * D * 0.6 - g * 0.3]; const [x, y] = [cx, 6.9 + (cy - 6.9) * w]; return <g key={i}><circle cx={x} cy={y} r="0.36" fill="#e6e3fb" stroke="#7c6bc0" strokeWidth="0.05" opacity="0.95" />{[[-0.13, -0.05], [0.02, -0.15], [0.14, 0.02], [0.02, 0.15]].map(([u, v]) => <circle key={`${u}${v}`} cx={x + u} cy={y + v} r="0.1" fill={COULEUR.globule} />)}</g>; })}
      <T x={0.5} y={2.7} t={0.28} a="start" c="#fff">épiderme</T><T x={0.5} y={3.7} t={0.28} a="start" c="#7c2f22">derme</T><T x={0.5} y={7.95} t={0.28} a="start" c="#7c2f22">petit vaisseau</T><T x={0.5} y={8.85} t={0.28} a="start" c="#6e5108">graisse</T>
      <T x={9.7} y={1.75} t={0.34} a="start">{`${fr(m.t, 0)} h : ${fr(p.microbes, p.microbes < 10 ? 1 : 0)} milliers de microbes`}</T>
      {[['rougeur', p.rougeur, `${fr(p.rougeur * 100, 0)} %`, '#e5533f'], ['chaleur', (r.temperature - 33) / 4, `${fr(r.temperature, 1)} °C`, '#ee9a1c'], ['gonflement', g, `${fr(g * 100, 0)} %`, '#d9b13b'], ['douleur', r.douleur, `${fr(r.douleur * 100, 0)} %`, '#9a5fd0']].map(([n, v, t, c], i) => <g key={n}><T x={9.7} y={2.4 + i * 0.5} t={0.28} a="start">{n}</T><rect x="11.4" y={2.17 + i * 0.5} width="2.8" height="0.28" rx="0.06" fill="#e3e8ef" /><rect x="11.4" y={2.17 + i * 0.5} width={2.8 * Math.min(1, v)} height="0.28" rx="0.06" fill={c} /><T x={14.35} y={2.4 + i * 0.5} t={0.27} a="start">{t}</T></g>)}
      <T x={9.7} y={4.65} t={0.32} a="start">Range les étapes dans l’ordre :</T>
      {ORDRE_AFFICHE.map((e, i) => { const n = m.ordre.indexOf(e) + 1; const bon = ETAPES[n - 1] === e; const c = !n ? '#fdfbf4' : m.ordreVu ? (bon ? '#d6f3dd' : '#fbdfd6') : '#dfeafc'; const l = lignes(NOM_ETAPE[e], 34); return <g key={e} onClick={() => actions.ranger(e)} style={ptr}><rect x="9.65" y={4.9 + i * 0.86} width="6.05" height="0.76" rx="0.1" fill={c} stroke="#1553c1" strokeWidth="0.03" /><circle cx="10.08" cy={5.28 + i * 0.86} r="0.26" fill={n ? '#1553c1' : '#c6cedb'} /><T x={10.08} y={5.38 + i * 0.86} t={0.3} c="#fff">{n || '?'}</T>{l.map((x, k) => <T key={x} x={10.5} y={5.38 + i * 0.86 + (k - (l.length - 1) / 2) * 0.32} t={0.27} a="start">{x}</T>)}</g>; })}
    </>
  );
}
const N2 = Array.from({ length: 141 }, (_, i) => { const a = (i / 140) * 2 * Math.PI; return new THREE.Vector3(Math.cos(a), Math.sin(a), 0); });
function Phago({ m, r, actions }) {
  const s = m.s; const [E, CX, CY] = [2.45, 3.9, 5.6]; const P = (x, y) => [CX + x * E, CY - y * E]; const c = placeMicrobe(s); const [mx, my] = P(c.x, c.y); const poche = 0.42 * lisse(0.48, 0.58, s) * (1 - 0.75 * lisse(0.89, 0.95, s)); const reste = 1 - lisse(0.7, 0.8, s); const debris = lisse(0.68, 0.76, s); const dehors = lisse(0.9, 1, s); const sac = lisse(0.6, 0.72, s); const k = lisse(0.4, 0.56, s);
  const nx = -0.3 - 0.2 * k;
  return (
    <>
      <rect x="0.3" y="1.1" width="9.9" height="8.5" fill="#f7d5cb" />{Array.from({ length: 9 }, (_, i) => <path key={i} d={`M0.3 ${1.6 + i * 0.95}C3 ${1.2 + i * 0.95} 6 ${2.3 + i * 0.95} 10.2 ${1.5 + i * 0.95}`} fill="none" stroke="#efb9ab" strokeWidth="0.14" />)}
      <g onClick={() => actions.voir('polynucleaire-geant')} style={ptr}><path d={chemin(N2.map((n) => { const q = rayonCellule(n, s, 0); return P(n.x * q, n.y * q); }), 'Z')} fill="#dfe0fb" stroke="#7c6bc0" strokeWidth="0.09" /></g>
      <path d={chemin([[nx - 0.3, 0.1], [nx, 0.3], [nx + 0.28, 0], [nx + 0.05, -0.32]].map(([x, y]) => P(x, y)))} fill="none" stroke={COULEUR.globule} strokeWidth="0.3" strokeLinejoin="round" />{[[nx - 0.3, 0.1], [nx, 0.3], [nx + 0.28, 0], [nx + 0.05, -0.32]].map(([x, y]) => <circle key={x} cx={P(x, y)[0]} cy={P(x, y)[1]} r="0.5" fill={COULEUR.globule} />)}
      {poche > 0.01 && <circle cx={mx} cy={my} r={poche * E} fill="#ffe9c8" stroke="#d9963a" strokeWidth="0.07" />}
      {Array.from({ length: 10 }, (_, i) => { const a = i * 0.63 + 0.5; const [x, y] = P(Math.cos(a) * 0.74, Math.sin(a) * 0.74); const u = lisse(i * 0.05, 0.5 + i * 0.05, sac); const d = Math.atan2(y - my, x - mx); const [bx, by] = [mx + Math.cos(d) * poche * E, my + Math.sin(d) * poche * E]; return u < 1 && <circle key={i} cx={x + (bx - x) * u} cy={y + (by - y) * u} r="0.17" fill="#ff6f3c" stroke="#a3300a" strokeWidth="0.03" />; })}
      {reste > 0.01 && <g onClick={() => actions.voir('staphylocoque-geant')} style={ptr}>{COQUES.map(([x, y], i) => <circle key={i} cx={mx + x * E} cy={my - y * E} r={0.155 * E * reste} fill={COULEUR.microbe} stroke="#8a5a00" strokeWidth="0.04" />)}</g>}
      {debris > 0 && Array.from({ length: 16 }, (_, i) => { const a = i * 2.4; const d = 0.2 * Math.sqrt(i / 4) * 0.8; const [x, y] = [mx + (Math.cos(a) * d * (1 + dehors) + SORTIE.x * 0.6 * dehors) * E, my - (Math.sin(a) * d * (1 + dehors) + SORTIE.y * 0.35 * dehors) * E]; return <rect key={i} x={x} y={y} width="0.16" height="0.1" fill="#a8895a" opacity={debris} transform={`rotate(${i * 40} ${x} ${y})`} />; })}
      <T x={0.6} y={9.3} t={0.27} a="start" c="#7c2f22">globule blanc : violet = noyau, orange = sacs d’enzymes</T>
      <T x={10.7} y={2} t={0.36} a="start">Nomme cette étape :</T>
      {ORDRE_PHASES.map((p, i) => { const ok = m.noms[p] === p; const faux = r.phase !== 'approche' && m.noms[r.phase] === p && r.phase !== p; return <g key={p} onClick={() => actions.nommer(p)} style={ptr}><rect x="10.7" y={2.4 + i * 1.02} width="4.9" height="0.85" rx="0.12" fill={ok ? '#d6f3dd' : faux ? '#fbdfd6' : '#fdfbf4'} stroke="#1553c1" strokeWidth="0.04" /><T x={11} y={2.95 + i * 1.02} t={0.34} a="start">{`${NOM_PHASE[p].nom}${ok ? ' ✓' : ''}`}</T></g>; })}
      <T x={10.7} y={7.1} t={0.34} a="start">{`Étapes trouvées : ${r.noms} sur 4`}</T><rect x="10.7" y="7.5" width="4.9" height="0.3" rx="0.1" fill="#e3e8ef" /><rect x="10.7" y="7.5" width={4.9 * s} height="0.3" rx="0.1" fill="#1553c1" /><T x={10.7} y={8.3} t={0.28} a="start">film de la phagocytose</T>
    </>
  );
}
const tourner = ([x, y], s) => (s ? [x * Math.cos(ANGLE_BRAS) + s * y * Math.sin(ANGLE_BRAS) + s * 0.1, y * Math.cos(ANGLE_BRAS) - s * x * Math.sin(ANGLE_BRAS) + 0.02] : [x, y]);
function Serums({ m, r, actions }) {
  const [type, lourde, legere] = ANTICORPS[m.serum]; const [CX, CY, E] = [12.7, 6.3, 1.75]; const P = ([x, y]) => [CX + x * E, CY - y * E]; const d = r.amas === null ? 0.42 : r.amas ? 0 : 0.28;
  return (
    <>
      <rect x="0.4" y="1.4" width="9.2" height="5.6" rx="0.2" fill="#fbfcfd" stroke="#9fb7cf" strokeWidth="0.06" />
      {LISTE_SERUMS.map((s, i) => <g key={s} onClick={() => actions.serum(s)} style={ptr}><rect x={1.45 + i * 2.03} y="1.6" width="1.85" height="0.6" rx="0.1" fill={m.serum === s ? '#dfeafc' : '#ffffff'} stroke={TEINTE_SERUM[s]} strokeWidth="0.05" /><T x={2.37 + i * 2.03} y={2.01} t={0.32} c={TEINTE_SERUM[s]}>{COURT_SERUM[s]}</T></g>)}
      {MICROBES.map((x, j) => <g key={x} onClick={() => actions.microbe(x)} style={ptr}><T x={0.92} y={3.62 + j * 2.2} t={0.6} c={COULEUR[x]}>{x}</T></g>)}
      {LISTE_SERUMS.flatMap((s, i) => MICROBES.map((x, j) => { const [cx, cy] = [2.37 + i * 2.03, 3.42 + j * 2.2]; const fait = melange(m, s, x); const h = alea(i * 2 + j + 5); const on = m.serum === s && m.microbe === x; return <g key={`${s}${x}`} onClick={() => actions.puits(s, x)} style={ptr}><circle cx={cx} cy={cy} r="0.88" fill={fait ? '#f8eec6' : '#eef3f7'} stroke={on ? '#1553c1' : '#c6d3e0'} strokeWidth={on ? 0.12 : 0.05} />{fait && (agglutine(s, x) ? Array.from({ length: 9 }, (_, k) => { const [R, a] = [Math.sqrt(h()) * 0.62, h() * 6.28]; return Array.from({ length: 6 }, (__, q) => <circle key={`${k}${q}`} cx={cx + Math.cos(a) * R + (h() - 0.5) * 0.22} cy={cy + Math.sin(a) * R + (h() - 0.5) * 0.22} r="0.06" fill={COULEUR[x]} />); }) : Array.from({ length: 60 }, (_, k) => { const [R, a] = [Math.sqrt(h()) * 0.75, h() * 6.28]; return <circle key={k} cx={cx + Math.cos(a) * R} cy={cy + Math.sin(a) * R} r="0.028" fill={COULEUR[x]} />; }))}</g>; }))}
      <T x={0.6} y={7.75} t={0.32} a="start">{`${SERUMS[m.serum].nom} + microbe ${m.microbe}`}</T><T x={0.6} y={8.35} t={0.32} a="start" c={r.amas ? '#1f8f45' : '#56708f'}>{r.amas === null ? 'pas encore mélangés' : r.amas ? 'amas : c’est l’agglutination' : 'pas d’amas'}</T><T x={0.6} y={9.05} t={0.27} a="start" c="#56708f">Touche un puits pour choisir un mélange.</T>
      {contours(type).map((c, i) => <path key={i} d={chemin(c.pts.map((p) => P(tourner(p, c.s))), 'Z')} fill={c.legere ? legere : lourde} stroke="#ffffff" strokeWidth="0.03" />)}
      {[-1, 1].map((s) => { const [x, y] = pointe(s, d); const q = ([a, b]) => P([x + a * Math.cos(ANGLE_BRAS) + s * b * Math.sin(ANGLE_BRAS), y + b * Math.cos(ANGLE_BRAS) - s * a * Math.sin(ANGLE_BRAS)]); const o = q([0, 0.8]); return <g key={s}><circle cx={o[0]} cy={o[1]} r={0.31 * E} fill={m.microbe === 'X' ? '#c9d6e6' : '#efd9c6'} stroke="#8a97a5" strokeWidth="0.03" /><path d={chemin(contourAntigene(m.microbe).map(q), 'Z')} fill={COULEUR[m.microbe]} /></g>; })}
      <T x={12.7} y={8.65} t={0.32}>{r.amas === null ? 'anticorps et antigènes' : r.amas ? 'les formes s’emboîtent' : 'les formes ne vont pas'}</T>
    </>
  );
}
function Courbe({ m, r, actions }) {
  const { max, pas } = echelleCourbe(m); const X = (j) => 1.4 + (j / DUREE_COURBE) * 13.8; const Y = (v) => 8.1 - (v / max) * 5.9; const l = []; if (m.injecte) { for (let j = 0; j < m.j; j += 0.5) l.push(j); l.push(m.j); } const a = (j) => anticorps(j, m.jour2, m.rappel); const y = m.jour2 !== null && m.rappel !== 'X';
  return (
    <>
      <rect x="1.4" y="2.2" width="13.8" height="5.9" fill="#fff" />
      {Array.from({ length: 10 }, (_, i) => <g key={i}><path d={`M${X(i * 10)} 2.2V8.1`} stroke="#dbe5ef" strokeWidth="0.03" /><T x={X(i * 10)} y={8.5} t={0.27}>{i * 10}</T></g>)}{Array.from({ length: max / pas + 1 }, (_, i) => <g key={i}><path d={`M1.4 ${Y(i * pas)}H15.2`} stroke="#dbe5ef" strokeWidth="0.03" /><T x={1.25} y={Y(i * pas) + 0.09} t={0.27} a="end">{i * pas}</T></g>)}
      <T x={0.5} y={1.85} t={0.3} a="start">anticorps (UA)</T><T x={15.2} y={8.95} t={0.3} a="end">jours</T>
      {m.injecte && <path d={`M${X(0)} 2.2V8.1`} stroke="#c98a10" strokeWidth="0.06" />}{m.injecte && <T x={X(0) + 0.12} y={2.6} t={0.3} a="start" c="#8a5a00">X</T>}{m.jour2 !== null && <><path d={`M${X(m.jour2)} 2.2V8.1`} stroke="#c98a10" strokeWidth="0.05" strokeDasharray="0.16 0.12" /><T x={X(m.jour2) + 0.12} y={2.6} t={0.3} a="start" c="#8a5a00">{{ X: 'X', Y: 'Y', XY: 'X + Y' }[m.rappel]}</T></>}
      {l.length > 1 && <path d={chemin(l.map((j) => [X(j), Y(a(j).x)]))} fill="none" stroke={COULEUR.X} strokeWidth="0.1" />}{y && l.length > 1 && <path d={chemin(l.filter((j) => j >= m.jour2).map((j) => [X(j), Y(a(j).y)]))} fill="none" stroke={COULEUR.Y} strokeWidth="0.1" />}
      {m.releves.map((j) => <g key={j}><circle cx={X(j)} cy={Y(a(j).x)} r="0.13" fill={COULEUR.X} stroke="#fff" strokeWidth="0.03" />{y && j >= m.jour2 && <circle cx={X(j)} cy={Y(a(j).y)} r="0.13" fill={COULEUR.Y} stroke="#fff" strokeWidth="0.03" />}</g>)}
      <T x={6.4} y={1.85} t={0.32} a="start" c={COULEUR.X}>{`anti-X : ${fr(r.ac.x, 1)}`}</T><T x={10} y={1.85} t={0.32} a="start" c={COULEUR.Y}>{`anti-Y : ${fr(r.ac.y, 1)}`}</T><T x={15.2} y={1.85} t={0.32} a="end">{m.injecte ? `jour ${Math.round(m.j)}` : 'pas d’injection'}</T>
      <g onClick={() => actions.voir('souris-immunisee')} style={ptr} transform="translate(1.3 8.55) scale(0.045)"><path d="M4 26Q4 10 20 9Q28 9 32 13Q40 14 45 22Q42 27 34 27H10Q4 27 4 26Z" fill="#fff" stroke="#7b7468" strokeWidth="1.6" /><circle cx="31" cy="9" r="5.5" fill="#f3c3bd" stroke="#7b7468" strokeWidth="1.4" /><circle cx="38" cy="18" r="1.6" fill="#2a1a1a" /></g><T x={3.6} y={9.55} t={0.28} a="start" c="#56708f">{m.releves.length ? `sang prélevé : ${m.releves.map((j) => `jour ${j}`).slice(-6).join(', ')}` : 'aucun prélèvement'}</T>
    </>
  );
}
const TITRES = { plaie: 'Sous la peau, autour d’une écharde', phago: 'Un globule blanc et des microbes', serums: 'Quatre sérums, deux microbes', courbe: 'Les anticorps d’une souris après deux injections' };
export default function Vue2D({ store, actions }) {
  const m = useStore(store, (s) => s.montage);
  const r = useStore(store, (s) => s.resultat);
  const Vue = { plaie: Plaie, phago: Phago, serums: Serums, courbe: Courbe }[m.poste];
  return (
    <div className="fg2">
      <svg className="gf-feuille" viewBox="0 0 16 10" role="img" aria-label={TITRES[m.poste]}>
        <rect width="16" height="10" fill="#fffdf6" />
        <Vue m={m} r={r} actions={actions} />
        <T x={0.4} y={0.75} t={0.46} a="start">{TITRES[m.poste]}</T>
      </svg>
    </div>
  );
}
