'use client';
// Plaques, vue 2D : carte du monde (aujourd'hui ou reconstituée), coupes, cuve et boîte dessinées.
import { useMemo } from 'react';
import { useStore } from 'zustand';
import { fr } from '@/lab-engine/core/atelier';
import { BLOCS, LIMITES_TYPEES, REGIONS, SEISMES, VOLCANS, jadis } from '@/lab-engine/models/plaques/donnees';
import { INDICES, LIMITES, TRAJETS } from '@/lab-engine/models/plaques/modele';
import { T } from '../lentilles/Vue2D';
import { terresDeroulees } from '../optique/terres';
import { Continents, LX, LY } from '../volcan/Vue2D';
import { COULEURS_LIMITES } from './noms';

const TEINTES = { afrique: '#e0a030', eurasie: '#5f9f56', 'amerique-nord': '#4b74c4', 'amerique-sud': '#c8504a', inde: '#a855b8', australie: '#e07a3e', antarctique: '#93a0ad' };
const dans = (x, y, pts, n, get) => { let c = false; for (let i = 0, j = n - 1; i < n; j = i++) { const [xi, yi] = get(pts, i); const [xj, yj] = get(pts, j); if (yi > y !== yj > y && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi) c = !c; } return c; };
let points = null;
/** Points de terre tous les 2,5°, rangés par bloc continental. */
function terres() {
  if (points) return points;
  points = Object.fromEntries(BLOCS.map((b) => [b, []]));
  const T0 = terresDeroulees();
  for (let lat = -84; lat < 84; lat += 2.5) { const pas = 2.5 / Math.max(0.3, Math.cos((lat * Math.PI) / 180)); for (let lon = -180; lon < 180; lon += pas) if (T0.some((t) => dans(lon, lat, t, t.length / 2, (p, i) => [p[2 * i], p[2 * i + 1]]))) { const z = [...REGIONS].reverse().find((r) => dans(lon, lat, r.pts, r.pts.length, (p, i) => p[i])); points[z ? z.bloc : 'eurasie'].push([lon, lat]); } }
  return points;
}
function Jadis({ age }) {
  const l = useMemo(() => BLOCS.map((b) => [b, terres()[b].map(([x, y]) => { const [u, v] = jadis(b, x, y, age); return `M${LX(u).toFixed(2)} ${LY(v).toFixed(2)}h0`; }).join('')]), [age]);
  return <><rect x="0.8" y="1.1" width="13.2" height="6.6" fill="#cfe4f1" />{l.map(([b, d]) => <path key={b} d={d} stroke={TEINTES[b]} strokeWidth="0.13" strokeLinecap="round" fill="none" />)}</>;
}
function Carte({ m, r, actions }) {
  const on = (c) => m.calques.includes(c);
  const auj = m.age < 1;
  const t = TRAJETS[m.trajet];
  const [a, b] = [t.a, t.b].map((x) => { const [u, v] = jadis(x.bloc, x.lon, x.lat, m.age); return [LX(u), LY(v), x.nom]; });
  return (
    <>
      {auj ? <Continents /> : <Jadis age={Math.round(m.age)} />}
      {auj && on('plaques') && LIMITES_TYPEES.map(({ type, pts }, i) => <path key={i} d={pts.map(([x, y], k) => `${k ? 'L' : 'M'}${LX(x)} ${LY(y)}`).join('')} fill="none" stroke={COULEURS_LIMITES[type]} strokeWidth="0.06" />)}
      {auj && on('seismes') && <path d={SEISMES.map((s) => `M${LX(s.lon).toFixed(2)} ${LY(s.lat).toFixed(2)}h0`).join('')} stroke="#d9480f" strokeWidth="0.07" strokeLinecap="round" />}
      {auj && on('volcans') && VOLCANS.map((v) => <path key={v.nom} d={`M${LX(v.lon) - 0.1} ${LY(v.lat) + 0.08}h0.2l-0.1 -0.19z`} fill={v.chaud ? '#7a4bd0' : '#8a1c12'} />)}
      {on('fossiles') && Object.entries(INDICES).flatMap(([id, x]) => x.lieux.map((p, i) => { const [u, v] = jadis(p.bloc, p.lon, p.lat, m.age); return <circle key={`${id}${i}`} cx={LX(u)} cy={LY(v)} r="0.17" fill={{ mesosaurus: '#b8772a', glossopteris: '#4d8a2c', montagnes: '#7a5c44' }[id]} stroke={m.indice === id ? '#ffcf3a' : '#ffffff'} strokeWidth="0.06" onClick={() => actions.indice(id)} style={{ cursor: 'pointer' }} />; }))}
      <path d={`M${a[0]} ${a[1]}L${b[0]} ${b[1]}`} stroke="#16203a" strokeWidth="0.05" strokeDasharray="0.14 0.1" />
      {[a, b].map(([x, y, n], i) => <g key={n}><circle cx={x} cy={y} r="0.11" fill="#ffe14a" stroke="#16203a" strokeWidth="0.04" /><T x={x + (i ? 0.2 : -0.2)} y={y - 0.16} t={0.3} a={i ? 'start' : 'end'}>{n}</T></g>)}
      <T x={7.4} y={8.3} t={0.46}>{`${auj ? 'Aujourd’hui' : `Il y a ${fr(m.age, 0)} millions d’années`} : ${fr(r.ecart, 0)} km`}</T>
      {on('plaques') && auj && Object.entries({ ecartement: 'écartement', rapprochement: 'rapprochement', coulissage: 'coulissage' }).map(([k, n], i) => <g key={k}><path d={`M${3.2 + i * 3.4} 9.02h0.6`} stroke={COULEURS_LIMITES[k]} strokeWidth="0.12" /><T x={3.95 + i * 3.4} y={9.13} t={0.32} a="start">{n}</T></g>)}
    </>
  );
}
const Fl = ({ x, y, s }) => <path d={`M${x} ${y}h${s * 0.9}m${-s * 0.3} -0.2l${s * 0.3} 0.2l${-s * 0.3} 0.2`} fill="none" stroke="#16203a" strokeWidth="0.09" strokeLinecap="round" />;
function Coupe({ m, r }) {
  const z = r.zone;
  const [g, d, h, b] = [0.8, 15.2, 3.6, 8.2];
  const c = (g + d) / 2;
  const fond = <rect x={g} y={h} width={d - g} height={b - h} fill="#e58a4e" />;
  if (m.limite === 'ecartement') {
    const w = Math.min(6.2, z.largeur / 200);
    const e = Math.min(1, z.km / 60);
    return (
      <>
        {fond}
        {[-1, 1].map((s) => <g key={s}><path d={`M${c + s * 7.2} ${h}L${c + s * (w + 1.3)} ${h}L${c + s * (w + 0.8)} ${h + 0.35 * e}H${c + s * (w + 0.4)}L${c + s * w} ${h + 0.8 * e}V${h + 1}L${c + s * (w + 1.3)} ${h + 0.9}H${c + s * 7.2}Z`} fill="#cfae96" stroke="#7a5c44" strokeWidth="0.03" /><path d={`M${c + s * 7.2} ${h + 0.9}H${c + s * (w + 1.3)}L${c + s * w} ${h + 1}L${c} ${h + 1.05}V${h + 1.15}L${c + s * Math.max(1.4, w)} ${h + 2}H${c + s * 7.2}Z`} fill="#8b9a58" /></g>)}
        {w > 0.05 && <><rect x={c - w - 0.6} y={h + 0.12} width={2 * w + 1.2} height={0.68} fill="#4f9ac9" opacity="0.6" /><path d={`M${c - w} ${h + 0.8}L${c - 0.2} ${h + 0.66}L${c} ${h + 0.76}L${c + 0.2} ${h + 0.66}L${c + w} ${h + 0.8}V${h + 1.05}H${c - w}Z`} fill="#3d4147" /></>}
        <path d={`M${c - 0.08} ${h + 0.7}L${c - 0.6} ${h + 2}H${c + 0.6}L${c + 0.08} ${h + 0.7}Z`} fill="#ff5a1f" opacity={0.3 + 0.7 * e} />
        <Fl x={4.2} y={3} s={-1} /><Fl x={11.8} y={3} s={1} /><T x={c} y={9} t={0.42}>{z.largeur > 0 ? `Océan de ${fr(z.largeur, 0)} km` : 'Fossé d’effondrement (rift)'}</T>
      </>
    );
  }
  if (m.limite === 'subduction') {
    const p = Math.min(4.2, z.plonge / 200) * 0.707;
    const alt = (z.altitude / 4000) * 1.1;
    const f = 6.4;
    const w1 = f - z.largeur / 200;
    return (
      <>
        {fond}
        <path d={`M${f + 0.3} ${h + 0.2}L${f + 2} ${h - 0.1 - alt}L${f + 2.4} ${h - 0.2 - alt}L${f + 3.6} ${h - 0.1}H${d}V${h + 1.6}H${f + 2.1}Z`} fill="#cfae96" stroke="#7a5c44" strokeWidth="0.03" />
        <path d={`M${g} ${h + 0.5}H${f}L${f + 0.7 + p} ${h + 1.1 + p}L${f + 0.1 + p} ${h + 1.7 + p}L${f - 0.6} ${h + 1.4}H${g}Z`} fill="#8b9a58" /><path d={`M${g} ${h + 0.5}H${f}L${f + 0.7 + p} ${h + 1.1 + p}L${f + 0.55 + p} ${h + 1.25 + p}L${f - 0.1} ${h + 0.72}H${g}Z`} fill="#3d4147" />
        <rect x={g} y={h + 0.05} width={f - g + 0.5} height="0.45" fill="#4f9ac9" opacity="0.6" />
        {w1 > g && <path d={`M${g} ${h - 0.1}H${w1 - 0.4}L${w1} ${h + 0.5}V${h + 0.9}H${g}Z`} fill="#cfae96" stroke="#7a5c44" strokeWidth="0.03" />}
        {Array.from({ length: 9 }, (_, i) => (i / 9) * p).map((k, i) => m.temps > 0 && <circle key={i} cx={f + 0.62 + k} cy={h + 1.15 + k} r="0.08" fill="#d92d20" />)}
        {z.etat !== 'debut' && <><path d={`M${f + 2.2} ${h + 2.3}L${f + 2.2} ${h - alt}`} stroke="#ff5a1f" strokeWidth="0.16" strokeDasharray="0.3 0.18" /><path d={`M${f + 1.7} ${h - alt}L${f + 2.1} ${h - 0.75 - alt}h0.25L${f + 2.75} ${h - alt}Z`} fill="#5a3a2c" /></>}
        <Fl x={2.6} y={3} s={1} /><Fl x={14.4} y={3} s={-1} /><T x={c} y={9} t={0.42}>{`Foyers jusqu’à ${fr(z.foyer, 0)} km de profondeur`}</T>
      </>
    );
  }
  const k = z.km / 900;
  const E = (x) => Math.exp(-(((x - c) / 2.6) ** 2));
  const L = Array.from({ length: 73 }, (_, i) => g + (i * (d - g)) / 72);
  const y = (x, i) => h + 0.28 * i - E(x) * (1.5 * k * (1 - 0.12 * i) + 0.3 * k * Math.sin(x * 3.4));
  const bande = (i, j) => `${L.map((x, n) => `${n ? 'L' : 'M'}${x} ${y(x, i)}`).join('')}${[...L].reverse().map((x) => `L${x} ${j === null ? h + 1.5 + 1.5 * k * E(x) : y(x, j)}`).join('')}Z`;
  return (
    <>
      {fond}
      <path d={`${L.map((x, n) => `${n ? 'L' : 'M'}${x} ${h + 1.4 + 1.5 * k * E(x)}`).join('')}${[...L].reverse().map((x) => `L${x} ${h + 2.6 + 1.3 * k * E(x)}`).join('')}Z`} fill="#8b9a58" />
      {[['#cfae96', 3, null], ['#cf9a5b', 2, 3], ['#8f9a93', 1, 2], ['#e3d6b4', 0, 1]].map(([f, i, j]) => <path key={i} d={bande(i, j)} fill={f} stroke="#5c4632" strokeWidth="0.03" />)}
      {k > 0.08 && [-1.6, -0.6, 0.8, 1.9].map((x) => <path key={x} d={`M${c + x} ${y(c + x, 0)}l${x < 0 ? -0.8 : 0.8} 1.3`} stroke="#1d0f08" strokeWidth="0.05" />)}
      <Fl x={2.6} y={2.9} s={1} /><Fl x={13.4} y={2.9} s={-1} /><T x={c} y={9} t={0.42}>{`Altitude moyenne : ${fr(z.altitude, 0)} m`}</T>
    </>
  );
}
function Cuve({ m, r }) {
  const [g, d, h, b] = [2, 14, 2.6, 7];
  const c = 8;
  const e = r.plaquettes / 32;
  const s = m.chauffe === 'centre' ? 1 : -1;
  const f = Math.min(1, m.puissance / 4);
  return (
    <>
      <rect x={g} y={h} width={d - g} height={b - h} fill="#d9ebf7" stroke="#16203a" strokeWidth="0.07" />
      {[-1, 1].map((k) => <g key={k} opacity={f}><ellipse cx={c + k * 3} cy={(h + b) / 2} rx="2.3" ry="1.5" fill="none" stroke="#2f6fd8" strokeWidth="0.12" strokeDasharray="0.5 0.25" /><path d={`M${c + k * 0.75} ${(h + b) / 2 + s * 0.25}l-0.2 ${s * 0.4}h0.4z`} fill={s > 0 ? '#d92d20' : '#2f6fd8'} /><path d={`M${c + k * 5.3} ${(h + b) / 2 - s * 0.25}l-0.2 ${-s * 0.4}h0.4z`} fill={s > 0 ? '#2f6fd8' : '#d92d20'} /></g>)}
      {(m.chauffe === 'centre' ? [c] : [3.2, 12.8]).map((x) => <rect key={x} x={x - 0.8} y={b + 0.12} width="1.6" height="0.5" rx="0.1" fill="#ff5a1f" opacity={0.2 + 0.08 * m.puissance} />)}
      {[-1, 1].map((k) => <rect key={k} x={c + k * (e / 2 + 0.6) - 0.6} y={h - 0.28} width="1.2" height="0.36" rx="0.06" fill="#c99d6a" stroke="#6b4a2c" strokeWidth="0.04" />)}
      <T x={c} y={1.7} t={0.46}>{`Écart : ${r.plaquettes} mm`}</T><T x={c} y={8.5} t={0.42}>{`Chauffage ${m.chauffe === 'centre' ? 'au centre' : 'sur les bords'}, puissance ${fr(m.puissance, 0)}, ${fr(m.secondes, 0)} s`}</T>
    </>
  );
}
function Boite({ m, r }) {
  const [g, y0, E] = [2, 7.2, 2];
  const L = 9 + m.deplacement * 0.225;
  const c = g + L / 2;
  const K = m.matiere === 'pate' ? ['#d94a3d', '#f2c23e', '#3f7fc9'] : ['#c8793a', '#f0dfb2', '#5d7f86'];
  const s = Math.max(0, -m.deplacement) / 40;
  const pate = (j) => Array.from({ length: 61 }, (_, i) => { const u = i / 60; const A = Math.min(0.9, 1.2 * Math.sqrt(s)) * (0.25 + 0.75 * (1 - j / 3)); return [g + u * L, y0 - E * (1 - j / 3) * r.boite.epaisseur / 6 * (m.deplacement > 0 ? 1 : 1) - (j < 3 ? A * Math.sin(Math.PI * u) ** 0.6 * (1 - Math.cos(u * 6 * Math.PI)) : 0)]; });
  // Les failles suivent les blocs latéraux ; le coin central monte (poussée) ou s'enfonce (traction).
  const dip = m.deplacement < 0 ? 1.46 : 0.88;
  const dy = -(m.deplacement * 0.225) / 2 / dip;
  const w = (y) => Math.max(0.05, 0.9 + (y - dy) * dip);
  return (
    <>
      {m.matiere === 'pate'
        ? [0, 1, 2].map((i) => <path key={i} d={`${pate(i).map(([x, y], n) => `${n ? 'L' : 'M'}${x} ${y}`).join('')}${pate(i + 1).reverse().map(([x, y]) => `L${x} ${y}`).join('')}Z`} fill={K[i]} />)
        : [0, 1, 2].map((i) => { const [h, b] = [E * (1 - i / 3), E * (1 - (i + 1) / 3)]; const [q, z] = dy < 0 ? [h, b].map((y) => (y * (E + dy)) / E) : [h + dy, i === 2 ? 0 : b + dy]; return <g key={i} stroke="#1d0f08" strokeWidth="0.03"><path d={`M${g} ${y0 - h}H${c - w(h)}L${c - w(b)} ${y0 - b}H${g}Z`} fill={K[i]} /><path d={`M${g + L} ${y0 - h}H${c + w(h)}L${c + w(b)} ${y0 - b}H${g + L}Z`} fill={K[i]} /><path d={`M${c - w(q)} ${y0 - q}H${c + w(q)}L${c + w(z)} ${y0 - z}H${c - w(z)}Z`} fill={K[i]} /></g>; })}
      <path d={`M${g} ${y0}H14.4`} stroke="#16203a" strokeWidth="0.1" /><rect x={g - 0.25} y={y0 - 3.6} width="0.25" height="3.6" fill="#c89b62" /><rect x={g + L} y={y0 - 3.6} width="0.25" height="3.6" fill="#c89b62" />
      {m.deplacement !== 0 && <Fl x={g + L + (m.deplacement < 0 ? 1.5 : 0.5)} y={y0 - 1.6} s={Math.sign(m.deplacement)} />}
      <T x={8} y={8.5} t={0.42}>{`${m.matiere === 'pate' ? 'Pâte à modeler' : 'Sable tassé'}, longueur ${fr(r.boite.longueur, 0)} cm`}</T>
    </>
  );
}
const VUES = { globe: Carte, limite: Coupe, convection: Cuve, maquette: Boite };
const TITRES = { globe: 'Carte du monde', limite: '', convection: 'Cuve chauffée, vue de face', maquette: 'Boîte à couches, vue de face' };
export default function Vue2D({ store, actions }) {
  const m = useStore(store, (s) => s.montage);
  const r = useStore(store, (s) => s.resultat);
  const V = VUES[m.poste];
  return (
    <div className="fg2">
      <svg className="gf-feuille" viewBox="0 0 16 10" role="img" aria-label={r.message}>
        <rect width="16" height="10" fill="#fdfcf6" />
        <T x={0.4} y={0.7} t={0.46} a="start">{TITRES[m.poste] || `${LIMITES[m.limite].nom}, ${fr(m.temps, 1)} Ma à ${fr(m.vitesse)} cm/an`}</T>
        <V m={m} r={r} actions={actions} />
      </svg>
    </div>
  );
}
