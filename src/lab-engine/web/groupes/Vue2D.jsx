'use client';
// Le bon sang pour le bon malade, vue 2D : plaque de 1901, globule à construire, carte de test, perfusion et tableau des essais.
import { useStore } from 'zustand';
import { GROUPES, LISTE_GROUPES, LISTE_MALADES, LISTE_TESTS, MALADES, NUMEROS, POCHES, TESTS, carteJuste, croise, dejaVu, estFait, groupeDe, lirePoche, reaction, verdict } from '@/lab-engine/models/groupes/modele';
import { direMalade, direPoche, signe } from '@/lab-engine/models/groupes/moteur';
import { T } from '../lentilles/Vue2D';
import { alea } from '../svt3d/bruit';
import { COULEUR, FLACON, suivant } from './noms';

const ptr = { cursor: 'pointer' }; const TAU = Math.PI * 2; const CA = { A: '#1f62d6', B: '#e0741c', D: '#1f9a58' };
/** Goutte vue de dessus : uniforme, ou en amas (k de 0 à 1). */
function Goutte({ x, y, R, k, graine }) {
  const r = alea(graine); const m = (a, b) => Math.round(a + (b - a) * k);
  return <g><circle cx={x} cy={y} r={R} fill={`rgb(${m(192, 243)},${m(30, 204)},${m(32, 184)})`} stroke={`rgb(${m(125, 205)},${m(14, 130)},${m(18, 112)})`} strokeWidth={R * 0.07} />{k > 0.05 && Array.from({ length: 13 }, (_, i) => { const d = Math.sqrt(r()) * R * 0.74; const a = r() * TAU; return <circle key={i} cx={x + Math.cos(a) * d} cy={y + Math.sin(a) * d} r={R * (0.08 + 0.12 * r()) * (0.5 + 0.5 * k)} fill="#a8161b" opacity={Math.min(1, k * 1.5)} />; })}</g>;
}
const CONTOUR = { A: (s) => `M0 ${-s}L${s * 0.62} ${s * 0.2}H${-s * 0.62}Z`, B: (s) => `M${-s * 0.5} ${-s * 0.4}a${s * 0.5} ${s * 0.5} 0 1 1 ${s} 0a${s * 0.5} ${s * 0.5} 0 1 1 ${-s} 0Z`, D: (s) => `M${-s * 0.42} ${-s * 0.9}h${s * 0.84}v${s}h${-s * 0.84}Z` };
function Globule({ x, y, R, ags, rh, n = 8 }) {
  return <g transform={`translate(${x} ${y})`}>{Array.from({ length: n }, (_, i) => { const t = i % 4 === 3 ? (rh ? 'D' : null) : ags.length ? ags[i % ags.length] : null; if (!t) return null; return <g key={i} transform={`rotate(${(i * 360) / n}) translate(0 ${-R * 1.1})`}><path d={CONTOUR[t](R * 0.34)} fill={CA[t]} /></g>; })}<circle r={R} fill="#d0332b" stroke="#8d1a16" strokeWidth={R * 0.07} /><circle r={R * 0.5} fill="#e2675e" /></g>;
}
/** Anticorps en Y : les deux pointes ont la couleur de l'antigène reconnu. */
const Anticorps = ({ x, y, s, a = 0, t }) => <g transform={`translate(${x} ${y}) rotate(${a})`}><path d={`M0 ${s}V0L${-s * 0.75} ${-s * 0.8}M0 0L${s * 0.75} ${-s * 0.8}`} fill="none" stroke={CA[t]} strokeWidth={s * 0.3} strokeLinecap="round" /><circle cx={-s * 0.75} cy={-s * 0.8} r={s * 0.26} fill="#fff" stroke={CA[t]} strokeWidth={s * 0.14} /><circle cx={s * 0.75} cy={-s * 0.8} r={s * 0.26} fill="#fff" stroke={CA[t]} strokeWidth={s * 0.14} /></g>;
const HEXA = [[0, 0], ...Array.from({ length: 6 }, (_, i) => [Math.cos((i / 6) * TAU), Math.sin((i / 6) * TAU)])];
/** Loupe : sept globules dispersés ou agglutinés, et les anticorps du plasma. */
function Loupe({ x, y, R, ags, rh = false, anti, lie, plein = true, fond = '#f6e6b8' }) {
  const g = 0.17 * R; const pas = lie ? 0.44 * R : 0.6 * R; const r = alea(4);
  return (
    <g><circle cx={x} cy={y} r={R} fill={fond} stroke="#7a6a4a" strokeWidth={R * 0.035} />
      {plein && HEXA.map(([a, b], i) => <Globule key={i} x={x + a * pas + (lie ? 0 : (r() - 0.5) * 0.1 * R)} y={y + b * pas + (lie ? 0 : (r() - 0.5) * 0.1 * R)} R={g} ags={ags} rh={rh} />)}
      {anti.flatMap((t, k) => Array.from({ length: 6 }, (_, i) => { const a = ((i + 0.5 * k + (lie ? 0 : 0.25)) / 6) * TAU; const d = lie ? (0.28 + 0.24 * (i % 2)) * R : (0.34 + 0.46 * ((i + k) % 2)) * R; return <Anticorps key={`${t}${i}`} x={x + Math.cos(a) * d} y={y + Math.sin(a) * d} s={0.085 * R} a={i * 67 + k * 40} t={t} />; }))}
    </g>
  );
}
const Bouton = ({ x, y, l, h, t, on, c = '#1553c1', f, taille = 0.32 }) => <g onClick={f} style={f ? ptr : undefined}><rect x={x} y={y} width={l} height={h} rx={h * 0.28} fill={on ? c : '#e8edf4'} stroke={c} strokeWidth="0.05" /><T x={x + l / 2} y={y + h / 2 + taille * 0.36} t={taille} c={on ? '#fff' : '#33445e'}>{t}</T></g>;

function Landsteiner({ m, r, actions }) {
  const X = (h) => 2.15 + (h - 1) * 1.28; const Y = (s) => 2.75 + (s - 1) * 1.16; const [s, h] = [GROUPES[groupeDe(m.serum)], GROUPES[groupeDe(m.hematies)]];
  return (
    <>
      <rect x="0.35" y="1.0" width="7.9" height="8.75" rx="0.2" fill="#ffffff" stroke="#c9d3e0" strokeWidth="0.05" /><T x={4.7} y={1.5} t={0.32} c="#a3171b">globules rouges de…</T><T x={0.95} y={2.1} t={0.3} c="#9a6a00">sérum</T>
      {NUMEROS.map((n) => <g key={n}><T x={X(n)} y={2.05} t={0.42} c="#a3171b">{n}</T><g onClick={() => actions.ligne(n)} style={ptr}><circle cx="0.95" cy={Y(n)} r="0.36" fill={m.serum === n ? '#1553c1' : '#f6e6b8'} stroke="#c49a2a" strokeWidth="0.04" /><T x={0.95} y={Y(n) + 0.15} t={0.42} c={m.serum === n ? '#fff' : '#5a3d00'}>{n}</T></g></g>)}
      {NUMEROS.flatMap((a) => NUMEROS.map((b) => { const on = m.serum === a && m.hematies === b; return <g key={`${a}${b}`} onClick={() => actions.puits(a, b)} style={ptr}><circle cx={X(b)} cy={Y(a)} r="0.52" fill="#eceff2" stroke={on ? '#1553c1' : '#b7c2cd'} strokeWidth={on ? 0.1 : 0.04} />{estFait(m, a, b) && <Goutte x={X(b)} y={Y(a)} R={0.42} k={croise(a, b) ? 1 : 0} graine={a * 7 + b * 3} />}</g>; }))}
      <T x={0.95} y={9.12} t={0.27}>groupe</T>{NUMEROS.map((n) => { const x = m.noms[n]; return <g key={n} onClick={() => actions.nommer(n, suivant(x))} style={ptr}><rect x={X(n) - 0.52} y="8.62" width="1.04" height="0.78" rx="0.2" fill={x ? COULEUR[x] : '#dbe2ea'} stroke={m.nomsVus ? (x === groupeDe(n) ? '#1f9a4d' : '#d62f1f') : 'none'} strokeWidth="0.1" /><T x={X(n)} y={9.16} t={0.42} c={x ? '#fff' : '#53627a'}>{x ?? '?'}</T></g>; })}
      <T x={12.1} y={1.6} t={0.38}>{`Sérum ${m.serum} + globules ${m.hematies}`}</T><Loupe x={12.1} y={5.05} R={3.05} ags={h.antigenes} anti={r.fait ? s.anticorps : []} lie={!!r.amas} />
      <T x={12.1} y={8.75} t={0.4} c={r.amas ? '#b3261e' : '#10233f'}>{!r.fait ? 'pas encore mélangés' : r.amas ? 'des amas' : 'pas d’amas'}</T>
      <Bouton x={10.3} y={9.0} l={3.6} h={0.72} t="Mélanger" on={!r.fait} f={actions.melanger} />
    </>
  );
}
function Construire({ m, r, actions }) {
  const { c } = r; const l = [['antigène A', m.antigenes.A, CA.A, () => actions.antigene('A')], ['antigène B', m.antigenes.B, CA.B, () => actions.antigene('B')], ['antigène D', m.rhesus, CA.D, actions.rhesus]]; const p = [['anti-A', m.anticorps.A, CA.A, () => actions.anticorps('A')], ['anti-B', m.anticorps.B, CA.B, () => actions.anticorps('B')]];
  const libres = (t, k) => Array.from({ length: 7 }, (_, i) => { const a = ((i + 0.5 * k) / 7) * TAU; return c.ag.includes(t) ? [4.2 + Math.cos(a) * 2.55, 5.4 + Math.sin(a) * 2.55, (a * 180) / Math.PI - 90] : [4.2 + Math.cos(a) * 3.25, 5.4 + Math.sin(a) * 3.25, i * 53]; });
  return (
    <>
      <circle cx="4.2" cy="5.4" r="3.95" fill="#f9ebbf" stroke="#d9b13e" strokeWidth="0.08" /><Globule x={4.2} y={5.4} R={1.6} ags={c.ag} rh={m.rhesus} n={12} />{c.ac.flatMap((t, k) => libres(t, k).map(([x, y, a], i) => <Anticorps key={`${t}${i}`} x={x} y={y} s={0.36} a={a} t={t} />))}
      <T x={8.7} y={1.7} t={0.36} a="start" c="#7d1712">Sur le globule rouge</T>{l.map(([t, on, k, f], i) => <Bouton key={t} x={8.7 + i * 2.35} y={1.95} l={2.2} h={0.9} t={t} on={on} c={k} f={f} taille={0.33} />)}
      <T x={8.7} y={3.65} t={0.36} a="start" c="#8a6100">Dans le plasma</T>{p.map(([t, on, k, f], i) => <Bouton key={t} x={8.7 + i * 3.5} y={3.9} l={3.35} h={0.9} t={t} on={on} c={k} f={f} taille={0.36} />)}
      <Loupe x={10.25} y={6.75} R={1.5} ags={c.ag} rh={m.rhesus} anti={c.ac} lie={c.auto} /><T x={13.85} y={6.1} t={0.36} c={c.auto ? '#b3261e' : '#10233f'}>{c.auto ? 'Impossible !' : c.existe ? `Groupe ${c.groupe}` : 'Incomplet'}</T><T x={13.85} y={6.6} t={0.27}>{c.auto ? 'les globules se collent' : c.existe ? 'à valider' : 'il manque un anticorps'}</T><Bouton x={12.4} y={7.0} l={2.9} h={0.75} t="Valider" on f={actions.valider} />
      {LISTE_GROUPES.map((g, i) => { const on = m.trouves.includes(g); return <Bouton key={g} x={8.7 + i * 1.75} y={8.75} l={1.6} h={0.85} t={on ? g : '?'} on={on} c={COULEUR[g]} taille={0.46} />; })}
    </>
  );
}
function Test({ m, r, actions }) {
  const p = MALADES[m.malade]; const mis = m.verses.includes(m.vue); const lie = mis && reaction(m.malade, m.vue) && r.k > 0.25;
  return (
    <>
      {LISTE_MALADES.map((q, i) => { const c = m.cartes[q]; const on = q === m.malade; const y = 1.75 + i * 1.02; return <g key={q}><rect x="9.9" y={y} width="5.75" height="0.92" rx="0.15" fill={on ? '#dfeafb' : '#f3f6fa'} stroke={carteJuste(m, q) ? '#1f9a4d' : '#c9d3e0'} strokeWidth={carteJuste(m, q) ? 0.09 : 0.04} /><g onClick={() => actions.malade(q)} style={ptr}><rect x="9.9" y={y} width="2.6" height="0.92" fill="transparent" /><T x={10.15} y={y + 0.6} t={0.38} a="start">{MALADES[q].nom}</T></g><g opacity={on && r.lisible ? 1 : 0.65}><Bouton x={12.6} y={y + 0.12} l={1.6} h={0.68} t={c.g || '?'} on={!!c.g} c={c.g ? COULEUR[c.g] : '#8a97aa'} taille={0.42} f={on ? () => actions.noter({ g: suivant(c.g) }) : undefined} /><Bouton x={14.35} y={y + 0.12} l={1.15} h={0.68} t={c.rh ? signe(c.rh) : '?'} on={!!c.rh} c={c.rh ? '#1f9a58' : '#8a97aa'} taille={0.42} f={on ? () => actions.noter({ rh: c.rh === '+' ? '-' : '+' }) : undefined} /></g></g>; })}
      <T x={13.4} y={1.55} t={0.28}>groupe</T><T x={14.92} y={1.55} t={0.28}>rhésus</T>
      <rect x="0.4" y="1.15" width="9.1" height="4.55" rx="0.2" fill="#ffffff" stroke="#c9d3e0" strokeWidth="0.05" /><path d="M0.4 1.35a0.2 0.2 0 0 1 0.2-0.2h8.7a0.2 0.2 0 0 1 0.2 0.2v0.55H0.4Z" fill="#c8241c" /><T x={0.75} y={1.66} t={0.36} a="start" c="#fff">{`Carte de ${p.nom}`}</T>
      {LISTE_TESTS.map((t, i) => { const x = 1.62 + i * 2.2; const v = m.verses.includes(t); return <g key={t} onClick={() => (v || !m.sang ? actions.regarder(t) : actions.verser(t))} style={ptr}><circle cx={x} cy="3.55" r="0.95" fill="#eff2f5" stroke={m.vue === t ? '#1553c1' : '#aeb9c6'} strokeWidth={m.vue === t ? 0.1 : 0.04} />{m.sang && <Goutte x={x} y={3.55} R={v ? 0.82 : 0.5} k={v && reaction(m.malade, t) ? r.k : 0} graine={i * 5 + 2} />}<T x={x} y={5.2} t={0.38} c={t === 'A' ? CA.A : t === 'B' ? '#8a6100' : '#33445e'}>{TESTS[t].court}</T></g>; })}
      <Bouton x={0.4} y={5.95} l={4.4} h={0.78} t={m.sang ? 'Sang déposé' : 'Déposer le sang'} on={!m.sang} f={actions.deposer} taille={0.34} /><Bouton x={5.1} y={5.95} l={4.4} h={0.78} t={m.marche ? 'Pause' : 'Balancer la carte'} on={m.verses.length === 4 && !r.lisible} f={actions.balancer} taille={0.34} />
      {LISTE_TESTS.map((t, i) => <g key={t} onClick={() => actions.verser(t)} style={ptr}><path d={`M${0.85 + i * 2.2} 9.6V7.95L${1.25 + i * 2.2} 7.55V7.15H${1.99 + i * 2.2}V7.55L${2.39 + i * 2.2} 7.95V9.6Z`} fill={FLACON[t][0]} stroke={FLACON[t][1]} strokeWidth="0.06" /><rect x={0.85 + i * 2.2} y="8.25" width="1.54" height="0.75" fill="#fffdf6" /><T x={1.62 + i * 2.2} y={8.75} t={0.34}>{TESTS[t].court}</T></g>)}
      <Loupe x={11.55} y={7.85} R={1.75} ags={GROUPES[p.groupe].antigenes} rh={p.rh === '+'} anti={mis && m.vue !== 'T' ? [m.vue] : []} lie={!!lie} plein={m.sang} /><T x={14.5} y={7.5} t={0.34}>{TESTS[m.vue].court}</T><T x={14.5} y={8.05} t={0.3} c={lie ? '#b3261e' : '#33445e'}>{!m.sang ? 'vide' : !mis ? 'sang seul' : lie ? 'des amas' : r.lisible ? 'pas d’amas' : 'en attente'}</T>
    </>
  );
}
function Transfusion({ m, r, actions }) {
  const [d, q] = [lirePoche(m.poche), MALADES[m.receveur]]; const lie = r.v === 'amas' && m.u > 0.3; const coule = m.marche || m.u > 0; const X = (j) => 9.15 + j * 0.87; const Y = (i) => 6.4 + i * 0.84;
  return (
    <>
      <path d="M0.9 9.7V1.4H2.6" fill="none" stroke="#8c98a6" strokeWidth="0.1" /><g onClick={actions.ouvrir} style={ptr}><rect x="1.75" y="1.55" width="1.7" height="2.3" rx="0.35" fill="#8f1015" stroke="#5a0a0d" strokeWidth="0.05" /><rect x="1.95" y="2.15" width="1.3" height="0.95" rx="0.1" fill={COULEUR[d.groupe]} /><T x={2.6} y={2.83} t={0.56} c="#fff">{direPoche(m.poche)}</T></g>
      <path d="M2.6 3.85V5.2C2.6 6.6 3.4 7.3 4.6 7.55" fill="none" stroke={coule ? '#a8161b' : '#b9c6d0'} strokeWidth="0.09" /><rect x="0.6" y="8.35" width="7.2" height="0.55" rx="0.2" fill="#bcd8e2" /><path d="M1 8.9V9.7M7.4 8.9V9.7" stroke="#8c98a6" strokeWidth="0.12" /><ellipse cx="1.75" cy="7.85" rx="0.5" ry="0.45" fill="#c9987a" /><path d="M2.3 8.35V7.75C3 7.35 5 7.35 7.3 7.9V8.35Z" fill="#8fc3d6" stroke="#5c9ab0" strokeWidth="0.05" /><path d="M2.6 7.65L4.9 7.75" stroke="#c9987a" strokeWidth="0.32" strokeLinecap="round" /><T x={4.2} y={9.42} t={0.36}>{`${q.nom}, ${direMalade(m.receveur)}`}</T>
      <Loupe x={5.75} y={3.75} R={2.35} ags={GROUPES[d.groupe].antigenes} rh={d.rh === '+'} anti={GROUPES[q.groupe].anticorps} lie={lie} plein={coule} /><T x={5.75} y={6.62} t={0.34} c={lie || (m.u >= 0.3 && r.v === 'rhesus') ? '#b3261e' : '#10233f'}>{m.u < 0.3 ? 'Dans la veine' : lie ? 'amas : danger' : r.v === 'rhesus' ? 'interdit : rhésus' : 'pas d’amas'}</T>
      {POCHES.map((p, j) => <g key={p} onClick={() => actions.poche(p)} style={ptr}><rect x={8.6 + (j % 4) * 1.78} y={1.2 + Math.floor(j / 4) * 1.9} width="1.6" height="1.65" rx="0.3" fill="#8f1015" stroke={m.poche === p ? '#1553c1' : '#5a0a0d'} strokeWidth={m.poche === p ? 0.14 : 0.04} /><rect x={8.8 + (j % 4) * 1.78} y={1.6 + Math.floor(j / 4) * 1.9} width="1.2" height="0.8" rx="0.1" fill={COULEUR[lirePoche(p).groupe]} /><T x={9.4 + (j % 4) * 1.78} y={2.17 + Math.floor(j / 4) * 1.9} t={0.46} c="#fff">{direPoche(p)}</T></g>)}
      {POCHES.map((p, j) => <T key={p} x={X(j)} y={5.75} t={0.3} c={COULEUR[lirePoche(p).groupe]}>{direPoche(p)}</T>)}
      {LISTE_MALADES.map((x, i) => <g key={x}><rect x="7.95" y={Y(i) - 0.4} width="7.75" height="0.8" rx="0.1" fill={m.receveur === x ? '#dfeafb' : '#f2f5f9'} />{POCHES.map((p, j) => { const v = verdict(p, x); const vu = dejaVu(m, p, x); return <g key={p} onClick={() => { if (x !== m.receveur) actions.receveur(x); if (p !== m.poche) actions.poche(p); }} style={ptr}><rect x={X(j) - 0.4} y={Y(i) - 0.38} width="0.8" height="0.76" fill="transparent" stroke={m.receveur === x && m.poche === p ? '#1553c1' : 'none'} strokeWidth="0.07" />{vu ? <><circle cx={X(j)} cy={Y(i)} r="0.28" fill={v === 'ok' ? '#1f9a4d' : v === 'amas' ? '#d62f1f' : '#d08a00'} /><T x={X(j)} y={Y(i) + 0.14} t={0.36} c="#fff">{v === 'ok' ? '✓' : v === 'amas' ? '✗' : '!'}</T></> : <circle cx={X(j)} cy={Y(i)} r="0.06" fill="#b4c0ce" />}</g>; })}<g onClick={() => actions.receveur(x)} style={ptr}><rect x="7.95" y={Y(i) - 0.4} width="0.7" height="0.8" rx="0.1" fill={COULEUR[MALADES[x].groupe]} /><T x={8.3} y={Y(i) + 0.13} t={0.32} c="#fff">{MALADES[x].nom[0]}</T></g></g>)}
      <Bouton x={8.6} y={9.32} l={7.0} h={0.58} t={LISTE_MALADES.map((x) => `${MALADES[x].nom[0]} : ${MALADES[x].nom}`).join('   ')} on={false} c="#c9d3e0" taille={0.28} />
    </>
  );
}
const FEUILLES = { landsteiner: Landsteiner, globule: Construire, test: Test, transfusion: Transfusion };
const TITRE = { landsteiner: 'La plaque de 1901', globule: 'Construire un groupe sanguin', test: 'Le test de groupe', transfusion: 'La transfusion' };
export default function Vue2D({ store, actions }) {
  const m = useStore(store, (s) => s.montage); const r = useStore(store, (s) => s.resultat); const F = FEUILLES[m.poste];
  return <div className="fg2"><svg className="gf-feuille" viewBox="0 0 16 10" role="img" aria-label={`${TITRE[m.poste]}. ${r.message}`}><rect width="16" height="10" fill="#f7f9fc" /><T x={8} y={0.62} t={0.46}>{TITRE[m.poste]}</T><F m={m} r={r} actions={actions} /></svg></div>;
}
