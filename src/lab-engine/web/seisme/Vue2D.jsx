'use client';
// Vue 2D : faille, sismogramme, ondes, intensités, coupe du globe, carte.
import { useStore } from 'zustand';
import { fr } from '@/lab-engine/core/atelier';
import { CLASSES, CONSTRUCTIONS, DUREE_SISMO, DUREE_VILLE, LIEUX, STATIONS, T_RUPTURE, aTrouver, arrivees, charge, degats, distanceStation, ecartSP, intensiteVille, lieu, signal, traverse, ville } from '@/lab-engine/models/seisme/modele';
import { COUCHES, RT, VITESSES, coucheA, jusqua, rayons } from '@/lab-engine/models/seisme/ondes';
import { useTic } from '../paillasse/horloge';
import { Continents, LX, LY, Plaques } from '../volcan/Vue2D';

const T = ({ x, y, t = 0.38, a = 'middle', c = '#16203a', g = 600, children }) => <text x={x} y={y} fontSize={t} textAnchor={a} fill={c} fontWeight={g}>{children}</text>;
const cap = (t) => t[0].toUpperCase() + t.slice(1);
const Bas = ({ l }) => l.map((t, i) => t && <T key={i} x={0.6} y={8 + i * 0.58} a="start" t={i ? 0.32 : 0.38} g={i ? 600 : 800} c={i ? '#16203a' : '#1553c1'}>{t}</T>);
const TEINTE = { P: '#d9541e', S: '#1f6fd0', L: '#2f8f4e' };
function Faille({ m }) {
  const casse = m.secondes >= T_RUPTURE;
  const A = 0.25 + 0.12 * (m.magnitude - 4);
  const y0 = 2.9;
  const H = 4.2;
  const yf = y0 + (m.profondeur / 70) * H;
  const X = (y) => 7.4 - (y - y0 - H / 2) * 0.5;
  const d = (x) => (casse ? 1 : (Math.abs(x) / 6) * charge(m.secondes)) * A * (x < 0 ? 1 : -1);
  const bord = (s) => Array.from({ length: 13 }, (_, i) => { const x = s * (i / 12) * 6; return [X(y0) * (1 - i / 12) + ((s < 0 ? 1.4 : 13.6) * i) / 12, y0 + d(x || s * 1e-6)]; });
  const pts = (l) => l.map(([x, y]) => `${x.toFixed(2)} ${y.toFixed(2)}`).join('L');
  const tau = m.secondes - T_RUPTURE;
  return (
    <>
      <clipPath id="sf"><rect x="1.4" y={y0} width="12.2" height={H} /></clipPath>
      {[-1, 1].map((s) => <path key={s} d={`M${pts(bord(s))}L${s < 0 ? 1.4 : 13.6} ${y0 + H}L${X(y0 + H)} ${y0 + H}Z`} fill={s < 0 ? '#b59370' : '#a5825f'} stroke="#5f4a3a" strokeWidth="0.05" />)}
      {[1.3, 2.4, 3.3].map((k) => [-1, 1].map((s) => <path key={`${k}${s}`} d={`M${pts(bord(s).map(([x, y], i) => [x + (X(y0 + k) - X(y0)) * (1 - i / 12), y + k]))}`} fill="none" stroke="#7d6552" strokeWidth="0.08" />))}
      <path d={`M${X(y0)} ${y0}L${X(y0 + H)} ${y0 + H}`} stroke="#2a120a" strokeWidth={casse ? 0.12 : 0.05} />
      {casse && tau < 6 && <g clipPath="url(#sf)">{[0, 0.8, 1.6].map((k) => tau > k && <g key={k}><circle cx={X(yf)} cy={yf} r={(tau - k) * 1.9} fill="none" stroke="#ff8a3c" strokeWidth="0.09" /><circle cx={X(yf)} cy={yf} r={(tau - k) * 1.1} fill="none" stroke="#3fa7ff" strokeWidth="0.09" /></g>)}</g>}
      {[-4.5, -2.6, 2.4, 4.4].map((x) => { const px = 7.4 + x; const y = y0 + d(x); return <g key={x}><rect x={px - 0.3} y={y - 0.45} width="0.6" height="0.45" fill="#e6d2a8" stroke="#6b5744" strokeWidth="0.03" /><path d={`M${px - 0.4} ${y - 0.42}L${px} ${y - 0.72}L${px + 0.4} ${y - 0.42}Z`} fill="#8b9aa8" /></g>; })}
      <path d={`M${X(yf)} ${yf}V${y0 - 1}`} stroke="#16203a" strokeWidth="0.06" strokeDasharray="0.16 0.12" /><circle cx={X(yf)} cy={yf} r="0.18" fill="#e2332b" /><T x={X(yf) + 0.35} y={yf + 0.12} a="start" t={0.34} c="#fff" g={800}>foyer</T><T x={X(yf)} y={y0 - 1.15} t={0.34} g={800}>épicentre</T>
      <Bas l={[casse ? 'Rupture' : `tension : ${fr(100 * charge(m.secondes), 0)} %`, `magnitude ${fr(m.magnitude, 1)}`, `foyer à ${m.profondeur} km`]} />
    </>
  );
}
function Sismo({ m, r, actions }) {
  const d = distanceStation(m.station);
  const X = (t) => 0.9 + (t / DUREE_SISMO) * 8.2;
  const a = arrivees(d);
  let p = ''; for (let t = 0; t <= m.temps; t += 0.25) p += `${p ? 'L' : 'M'}${X(t).toFixed(2)} ${(4.2 + 1.7 * signal(t, d)).toFixed(2)}`;
  const k = 0.0072;
  const [cx, cy] = [11.3, 4.4];
  return (
    <>
      <rect x="0.8" y="1.9" width="8.4" height="4.6" fill="#fdfaf0" stroke="#9db0c6" strokeWidth="0.05" /><path d={p} fill="none" stroke="#16203a" strokeWidth="0.05" />
      {['P', 'S', 'L'].map((g, i) => m.temps >= a[g] && <g key={g} onClick={() => actions.groupe(g)} style={{ cursor: 'pointer' }}><path d={`M${X(a[g])} 2.1V6.3`} stroke={m.noms[g] ? TEINTE[g] : '#64748b'} strokeWidth={m.groupe === g ? 0.1 : 0.05} strokeDasharray="0.2 0.12" /><T x={X(a[g]) + 0.1} y={2.4} a="start" t={0.36} g={800} c={m.noms[g] ? TEINTE[g] : '#475569'}>{m.noms[g] ?? i + 1}</T></g>)}
      {[0, 40, 80, 120].map((t) => <T key={t} x={X(t)} y={6.95} t={0.3}>{t}</T>)}<T x={9.2} y={7.4} a="end" t={0.3}>secondes</T>
      <clipPath id="ss"><rect x="9.6" y="1.9" width="4.6" height="4.6" /></clipPath><rect x="9.6" y="1.9" width="4.6" height="4.6" fill="#e9e2c8" /><g clipPath="url(#ss)">{STATIONS.map((s) => <g key={s.id} onClick={() => actions.station(s.id)} style={{ cursor: 'pointer' }}>{m.cercles.includes(s.id) && <circle cx={cx + s.x * k} cy={cy - s.y * k} r={Math.hypot(s.x, s.y) * k} fill="none" stroke="#1f6fd0" strokeWidth="0.06" />}<circle cx={cx + s.x * k} cy={cy - s.y * k} r="0.13" fill={m.station === s.id ? '#d9541e' : '#16203a'} /><T x={cx + s.x * k + 0.2} y={cy - s.y * k + 0.1} a="start" t={0.28}>{s.nom.replace('station ', '')}</T></g>)}{m.cercles.length === 3 && <><circle cx={cx} cy={cy} r="0.14" fill="#e2332b" /><T x={cx + 0.2} y={cy - 0.2} a="start" t={0.3} g={800}>épicentre</T></>}</g>
      <Bas l={[STATIONS.find((s) => s.id === m.station).nom, m.temps >= DUREE_SISMO ? `S − P = ${fr(ecartSP(d), 1)} s` : `${fr(m.temps, 0)} s`, m.temps >= DUREE_SISMO && `épicentre à ${fr(r.distance, 0)} km`]} />
    </>
  );
}
function onde(x, t, o, mi) { const s = (o === 'P' ? 3.4 : 2.1) * t - x; if (s < 0) return 0; const q = (s % 5.6) - 1.3; return Math.sin(q * 4) * Math.exp(-(q ** 2) / 0.5) * (traverse(o, mi) ? 1 : Math.exp(-x * 2)); }
function Ondes({ m }) {
  return (
    <>
      <path d={Array.from({ length: 90 }, (_, i) => { const x = i * 0.142; const d = onde(x, m.phase, m.onde, 'solide'); const [X, Y] = [1 + x + (m.onde === 'P' ? 0.32 * d : 0), 2.6 - (m.onde === 'S' ? 0.7 * d : 0)]; return `M${X.toFixed(2)} ${(Y - 0.45).toFixed(2)}l0.09 0.9`; }).join('')} stroke={TEINTE[m.onde]} strokeWidth="0.05" /><T x={1} y={1.6} a="start" t={0.36} g={800}>{m.onde === 'P' ? 'onde P : pousse et tire' : 'onde S : secoue de côté'}</T>
      <rect x="0.8" y="4.3" width="13.2" height="2.9" fill="#132238" />
      {Array.from({ length: 46 * 6 }, (_, i) => { const [a, b] = [i % 46, Math.floor(i / 46)]; const L = m.milieu === 'liquide'; const x = a * 0.282; const d = onde(x, m.phase, m.onde, m.milieu); return <circle key={i} cx={1.05 + x + (L ? 0.1 * Math.sin(i * 7.3) : 0) + (m.onde === 'P' ? 0.24 * d : 0)} cy={4.65 + b * 0.44 + (L ? 0.1 * Math.cos(i * 5.1) : 0) - (m.onde === 'S' ? 0.3 * d : 0)} r="0.1" fill={L ? '#6fc0ea' : '#d9b285'} />; })}
      <Bas l={[`grains d’un ${m.milieu}`, traverse(m.onde, m.milieu) ? 'l’onde passe' : 'l’onde s’arrête']} />
    </>
  );
}
const deux = (t) => { if (t.length < 40) return [t]; const k = t.lastIndexOf(' ', 40); return [t.slice(0, k), t.slice(k + 1)]; };
function Villes({ m }) {
  const I = intensiteVille(m.ville);
  const k = Math.min(1, m.tVille / 5);
  return (
    <>
      {Object.entries(CONSTRUCTIONS).map(([c, nom], i) => { const u = degats(c, I) * k; const f = Math.max(0, (u - 0.5) * 2); const h = (c === 'banco' ? 1.7 : 3) * (1 - 0.75 * f); const x = 1.1 + i * 3; const s = m.marche ? 0.06 * Math.sin(m.tVille * 26) * (I / 9) : 0; return <g key={c} transform={`translate(${s} 0) rotate(${5 * f * (i ? -1 : 1)} ${x + 1.2} 5.6)`}><rect x={x} y={5.6 - h} width="2.3" height={h} fill={['#c99b68', '#d8c7a4', '#c8d6de'][i]} stroke="#475569" strokeWidth="0.06" />{c === 'parasismique' && <path d={`M${x} 5.6L${x + 2.3} ${5.6 - h}M${x + 2.3} 5.6L${x} ${5.6 - h}`} stroke="#d9541e" strokeWidth="0.1" />}{u > 0.05 && <path d={`M${x + 0.5} ${5.6 - h}l0.3 ${h * 0.3}l-0.2 ${h * 0.25}l0.4 ${h * 0.4}M${x + 1.7} ${5.6 - h * 0.9}l-0.3 ${h * 0.4}l0.25 ${h * 0.4}`} stroke="#1d1511" strokeWidth={0.04 + 0.08 * u} fill="none" />}<T x={x + 1.15} y={6.1} t={0.24}>{nom.replace('construction ', '').replace('murs de briques sans attaches', 'briques sans attaches')}</T></g>; })}
      <path d="M0.8 5.62H9.9" stroke="#8b6a4c" strokeWidth="0.08" />
      {CLASSES.map((c, i) => <g key={c.id}><rect x="10.2" y={1.9 + i * 0.95} width="4" height="0.85" rx="0.1" fill={['#e7f4e4', '#fff6cf', '#ffe2b0', '#ffc09a', '#f79a92'][i]} stroke={m.degres[m.ville] === c.id ? '#1553c1' : '#cbd5e1'} strokeWidth={m.degres[m.ville] === c.id ? 0.1 : 0.03} /><T x={10.35} y={2.21 + i * 0.95} a="start" t={0.28} g={800}>{c.nom}</T>{deux(c.effets).map((t, j) => <T key={j} x={10.35} y={2.47 + j * 0.2 + i * 0.95} a="start" t={0.19}>{t}</T>)}</g>)}
      <Bas l={[cap(ville(m.ville).nom), `à ${ville(m.ville).d} km`, m.tVille >= DUREE_VILLE ? 'secousse terminée' : null]} />
    </>
  );
}
function Globe({ m, actions }) {
  const [cx, cy, R] = [4.4, 4.3, 3.1];
  const X = (z) => 9.3 + (z / 6400) * 4.6;
  const Y = (v) => 6.6 - (v / 14) * 4.4;
  const seg = (k) => VITESSES.map((v, i) => `${i ? 'L' : 'M'}${X(v[0])} ${Y(v[k])}`).join('');
  const c = aTrouver(m);
  return (
    <>
      {COUCHES.map((q) => <circle key={q.id} cx={cx} cy={cy} r={R * (1 - q.de / RT)} fill={q.couleur} stroke="#5b2a12" strokeWidth="0.02" onClick={() => actions.toucherCouche((q.de + Math.min(q.a, RT)) / 2)} style={{ cursor: 'pointer' }} />)}
      {m.minutes > 0 && <g transform={`translate(${cx} ${cy}) scale(${R} ${-R})`} fill="none" pointerEvents="none">{rayons().map((r, i) => <polyline key={i} points={jusqua(r, m.minutes).map((v) => v.toFixed(3)).join(' ')} stroke={r.onde === 'P' ? '#fff' : '#1557c0'} strokeWidth="0.014" />)}</g>}
      {m.limites.map((z) => <circle key={z} cx={cx} cy={cy} r={R * (1 - z / RT)} fill="none" stroke="#fff" strokeWidth="0.06" strokeDasharray="0.2 0.12" />)}
      <path d={`M${cx + R} ${cy}H${cx + R * (1 - m.sonde / RT)}`} stroke="#ffe600" strokeWidth="0.09" /><circle cx={cx} cy={cy - R} r="0.12" fill="#e2332b" />
      <path d="M9.3 2.2V6.6H13.9" fill="none" stroke="#16203a" strokeWidth="0.06" /><path d={seg(1)} fill="none" stroke={TEINTE.P} strokeWidth="0.08" /><path d={seg(2)} fill="none" stroke={TEINTE.S} strokeWidth="0.08" /><path d={`M${X(m.sonde)} 2.2V6.6`} stroke="#c9a400" strokeWidth="0.06" />
      {[0, 5, 10].map((v) => <T key={v} x={9.2} y={Y(v) + 0.1} a="end" t={0.28}>{v}</T>)}{[0, 2000, 4000, 6000].map((v) => <T key={v} x={X(v)} y={6.98} t={0.28}>{fr(v, 0)}</T>)}<T x={13.9} y={7.4} a="end" t={0.28}>profondeur (km)</T><T x={9.3} y={1.9} a="start" t={0.3} c={TEINTE.P}>P (km/s)</T><T x={11.3} y={1.9} a="start" t={0.3} c={TEINTE.S}>S (km/s)</T>
      <Bas l={[c ? `Touche : ${c.nom}` : 'Cinq couches trouvées', `sonde : ${coucheA(m.sonde).nom}`, `${m.couches.length} sur 5`]} />
    </>
  );
}
function Monde({ m, r, actions }) {
  const x = lieu(m.lieu);
  const g = m.risques[x.id];
  return (
    <>
      <Continents />{m.plaques && <Plaques />}
      {LIEUX.map((q) => { const v = m.risques[q.id]; return <circle key={q.id} cx={LX(q.lon)} cy={LY(q.lat)} r={m.lieu === q.id ? 0.24 : 0.17} fill={v === undefined ? '#ffd23c' : v === q.souvent ? (v ? '#ff7a1a' : '#2fae6b') : '#8a8f98'} stroke="#16203a" strokeWidth={m.lieu === q.id ? 0.08 : 0.03} onClick={() => actions.lieu(q.id)} style={{ cursor: 'pointer' }} />; })}
      <Bas l={[cap(x.nom), g === undefined ? 'fréquents ou rares ?' : g === x.souvent ? (g ? 'séismes fréquents' : 'séismes rares') : 'à revoir', `${r.lieuxJustes} sur ${LIEUX.length} classés`]} />
    </>
  );
}
export default function Vue2D({ store, actions }) {
  const m = useStore(store, (s) => s.montage);
  const r = useStore(store, (s) => s.resultat);
  useTic(m.marche, (dt) => actions.passer(dt));
  const V = { faille: Faille, sismographe: Sismo, ondes: Ondes, villes: Villes, globe: Globe, monde: Monde }[m.poste];
  return (
    <div className="fg2">
      <svg className="gf-feuille" viewBox="0 0 16 12" role="img" aria-label={{ faille: 'Faille en coupe', sismographe: 'Sismogramme et stations', ondes: 'Ondes P et S', villes: 'Dégâts et échelle MSK', globe: 'Coupe du globe et vitesses', monde: 'Carte des séismes' }[m.poste]}><V m={m} r={r} actions={actions} /></svg>
    </div>
  );
}
