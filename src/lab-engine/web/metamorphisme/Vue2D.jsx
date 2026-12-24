'use client';
// Métamorphisme, vue 2D : fiche d'une roche, diagramme température-pression, colonne de croûte.
import { useStore } from 'zustand';
import { fr } from '@/lab-engine/core/atelier';
import { COFFRET, ROCHES, ZONES, temperatureContact, transformer } from '@/lab-engine/models/metamorphisme/modele';
import { FEUILLETS } from '@/lab-engine/models/metamorphisme/moteur';
import { T } from '../lentilles/Vue2D';
import { alea } from '../svt3d/bruit';
import { COULEURS } from './noms';

/** Dessin simplifié d'une roche dans un rectangle : cristaux mélangés, alignés, lits, pâte fine. */
function Motif({ id, x, y, l, h }) {
  const f = ROCHES[id];
  const r = alea(id.length * 13 + 5);
  const aligne = f.feuillets === 'schistosite' || f.feuillets === 'foliation' || id === 'quartzite';
  const n = f.cristaux === 'invisibles' ? 26 : 46;
  const sombre = { gneiss: '#2b2622', 'gneiss-oeille': '#2b2622', micaschiste: '#5d646c', granite: '#2b2622', marbre: '#cfd2d6', gres: '#a8743e', quartzite: '#cbbfa8', migmatite: '#2b2622' }[id] ?? '#00000055';
  const cid = `mt-${id}-${Math.round(x * 10)}-${Math.round(y * 10)}`;
  return (
    <g>
      <clipPath id={cid}><rect x={x} y={y} width={l} height={h} rx="0.18" /></clipPath>
      <g clipPath={`url(#${cid})`}>
        <rect x={x} y={y} width={l} height={h} fill={COULEURS[id]} />
        {f.feuillets === 'foliation' && Array.from({ length: 6 }, (_, i) => <path key={i} d={`M${x} ${y + (h * (i + 0.5)) / 6}q${l / 4} ${-h * 0.08} ${l / 2} 0t${l / 2} 0`} stroke={sombre} strokeWidth={h * 0.055} fill="none" opacity="0.85" />)}
        {(f.feuillets === 'schistosite' || f.feuillets === 'lits') && Array.from({ length: 9 }, (_, i) => <path key={i} d={`M${x} ${y + (h * (i + 0.6)) / 9}h${l}`} stroke="#16203a" strokeWidth={0.02} opacity={f.feuillets === 'lits' ? 0.25 : 0.7} />)}
        {f.cristaux !== 'invisibles' && Array.from({ length: n }, (_, i) => { const [a, b, c] = [x + r() * l, y + r() * h, r()]; const g = f.cristaux === 'fins' ? 0.05 : 0.12; return <ellipse key={i} cx={a} cy={b} rx={aligne ? g * 1.7 : g} ry={aligne ? g * 0.5 : g * 0.8} transform={aligne ? undefined : `rotate(${Math.round(r() * 180)} ${a} ${b})`} fill={c < 0.35 ? sombre : c < 0.7 ? '#f6efe3' : '#c9c4bb'} opacity="0.85" />; })}
        {id === 'schiste-tachete' && Array.from({ length: 9 }, (_, i) => <circle key={i} cx={x + r() * l} cy={y + r() * h} r="0.13" fill="#2c2926" />)}
      </g>
      <rect x={x} y={y} width={l} height={h} rx="0.18" fill="none" stroke="#16203a" strokeWidth="0.05" />
    </g>
  );
}
function Fiche({ m, r, actions }) {
  const f = r.fiche; const on = (e) => r.faits.includes(e);
  const nom = m.roche === 'mystere' ? 'Roche mystère' : f.nom;
  const l = [['Feuillets', on('marteau') ? FEUILLETS[f.feuillets] : 'essaie le marteau'], ['Cristaux', on('lame') ? f.cristaux : 'regarde au microscope'], ['Acide', on('acide') ? (f.acide ? 'mousse' : 'rien') : 'à tester'], ['Raye le verre', on('verre') ? (f.raye ? 'oui' : 'non') : 'à tester']];
  return (
    <>
      {COFFRET.map((id, i) => <g key={id} onClick={() => actions.roche(id)} style={{ cursor: 'pointer' }}><Motif id={id} x={0.6 + (i % 3) * 1.75} y={1.4 + Math.floor(i / 3) * 1.75} l={1.55} h={1.15} />{m.roche === id && <rect x={0.52 + (i % 3) * 1.75} y={1.32 + Math.floor(i / 3) * 1.75} width="1.71" height="1.31" rx="0.2" fill="none" stroke="#f0a400" strokeWidth="0.12" />}<T x={1.37 + (i % 3) * 1.75} y={2.88 + Math.floor(i / 3) * 1.75} t={0.27}>{ROCHES[id].nom.replace(' compacte', '')}</T></g>)}
      <Motif id={r.vraie} x={6.6} y={1.5} l={4} h={3.6} />
      <T x={8.6} y={5.8} t={0.46}>{nom}</T>
      {l.map(([a, b], i) => <g key={a}><T x={11} y={2 + i * 1.05} t={0.34} a="start">{a}</T><T x={11} y={2.45 + i * 1.05} t={0.34} a="start" p>{b}</T></g>)}
      <T x={0.7} y={7.6} t={0.36} a="start">{m.roche === 'mystere' ? 'Fais les essais, puis donne ton avis.' : `Minéraux : ${f.mineraux}.`}</T>
    </>
  );
}
function Diagramme({ m, r }) {
  const [X, Y] = [(t) => 1.7 + (t / 800) * 8.6, (p) => 1.6 + (p / 700) * 6];
  const cases = [];
  for (let j = 0; j < 14; j++) { let i = 0; while (i < 80) { const k = transformer(m.depart, i * 10 + 5, j * 50 + 25); let e = i; while (e < 80 && transformer(m.depart, e * 10 + 5, j * 50 + 25) === k) e++; cases.push([i, e, j, k]); i = e; } }
  const vus = [...new Set(cases.map((c) => c[3]))];
  return (
    <>
      {cases.map(([a, b, j, k], i) => <rect key={i} x={X(a * 10)} y={Y(j * 50)} width={X(b * 10) - X(a * 10) + 0.01} height={Y(50) - Y(0) + 0.01} fill={COULEURS[k]} />)}
      <rect x={X(0)} y={Y(0)} width={X(800) - X(0)} height={Y(700) - Y(0)} fill="none" stroke="#16203a" strokeWidth="0.05" />
      {[0, 200, 400, 600, 800].map((t) => <T key={t} x={X(t)} y={8.05} t={0.3} p>{`${t}`}</T>)}
      <T x={6} y={8.55} t={0.32}>température (°C)</T>
      {[0, 200, 400, 600].map((p) => <T key={p} x={1.55} y={Y(p) + 0.12} t={0.3} a="end" p>{`${p}`}</T>)}
      <T x={0.6} y={1.35} t={0.32} a="start">pression (MPa)</T>
      <path d={`M${X(m.tMax)} ${Y(m.pMax)}L${X(m.T)} ${Y(m.P)}`} stroke="#16203a" strokeWidth="0.06" strokeDasharray="0.18 0.12" />
      <circle cx={X(m.T)} cy={Y(m.P)} r="0.2" fill="none" stroke="#d5121e" strokeWidth="0.08" /><circle cx={X(m.tMax)} cy={Y(m.pMax)} r="0.17" fill="#d5121e" stroke="#fff" strokeWidth="0.05" />
      {vus.map((k, i) => <g key={k}><rect x="10.7" y={1.6 + i * 0.52} width="0.42" height="0.34" fill={COULEURS[k]} stroke="#16203a" strokeWidth="0.03" /><T x={11.25} y={1.9 + i * 0.52} t={0.29} a="start" p>{ROCHES[k].nom}</T></g>)}
      <Motif id={r.sortie} x={11.2} y={5.6} l={3.4} h={1.9} />
      <T x={12.9} y={8.05} t={0.36}>{ROCHES[r.sortie].nom}</T>
    </>
  );
}
function Terrain({ m, r }) {
  const c = r.carotte;
  const [x0, y0, W] = [1.9, 1.7, 7.4];
  if (m.terrain === 'montagne') {
    const Y = (z) => y0 + 0.7 + z * 0.215;
    const lim = [[0, 'argile'], [6.17, 'ardoise'], [12.83, 'micaschiste'], [19.5, 'gneiss'], [24.5, 'migmatite'], [52, '']].map(([z, k]) => [Math.max(0, Math.min(27, z - m.erosion)), k]);
    const h = 0.7 * Math.max(0, 1 - m.erosion / 20);
    return (
      <>
        {lim.slice(0, -1).map(([z, k], i) => lim[i + 1][0] > z && <g key={k}><rect x={x0} y={Y(z)} width={W} height={Y(lim[i + 1][0]) - Y(z)} fill={COULEURS[k]} stroke="#16203a" strokeWidth="0.03" />{lim[i + 1][0] - z > 2 && <T x={x0 + 0.3} y={(Y(z) + Y(lim[i + 1][0])) / 2 + 0.12} t={0.33} a="start">{ROCHES[k].nom}</T>}</g>)}
        <path d={`M${x0} ${Y(0)}L${x0 + 1.6} ${Y(0) - h * 0.5}L${x0 + 2.3} ${Y(0) - h * 0.3}L${x0 + 3.4} ${Y(0) - h}L${x0 + 4.4} ${Y(0) - h * 0.45}L${x0 + 5.3} ${Y(0) - h * 0.75}L${x0 + W} ${Y(0)}Z`} fill="#8a9a63" stroke="#16203a" strokeWidth="0.03" />
        {[200, 400, 600, 750].map((t) => { const y = Y((t - 15) / 30); return <g key={t}><path d={`M${x0} ${y}h${W}`} stroke="#d5401e" strokeWidth="0.045" strokeDasharray="0.2 0.14" /><T x={x0 - 0.12} y={y + 0.11} t={0.28} a="end" p>{`${t} °C`}</T></g>; })}
        <path d={`M${x0 + 5.6} ${Y(0) - 0.7}V${Y(m.profondeur)}`} stroke="#33415c" strokeWidth="0.1" /><circle cx={x0 + 5.6} cy={Y(m.profondeur)} r="0.17" fill="#ffd23c" stroke="#16203a" strokeWidth="0.05" />
        <Resultat c={c} dit={c.zone === 'aucune' ? '' : ZONES[c.zone]} />
        <T x={x0} y={9.2} t={0.34} a="start">{`Carotte à ${fr(m.profondeur, 0)} km${m.erosion ? `, formée à ${fr(c.z, 0)} km` : ''}`}</T>
      </>
    );
  }
  const X = (d) => x0 + 1.9 + d * 1.75;
  const pts = Array.from({ length: 30 }, (_, i) => i / 10);
  return (
    <>
      <rect x={x0} y="2" width="1.9" height="5.4" fill={COULEURS.granite} /><T x={x0 + 0.95} y={4.8} t={0.36}>Granite</T>
      {pts.map((d) => <rect key={d} x={X(d)} y="2" width="0.18" height="5.4" fill={COULEURS[transformer(m.encaissante, temperatureContact(d + 0.05), 135)]} />)}
      <rect x={x0} y="2" width={X(3) - x0} height="5.4" fill="none" stroke="#16203a" strokeWidth="0.05" />
      <path d={pts.map((d, i) => `${i ? 'L' : 'M'}${X(d)} ${7.4 - (temperatureContact(d) / 800) * 5.4}`).join('')} stroke="#d5401e" strokeWidth="0.09" fill="none" />
      <T x={X(0.75)} y={3.4} t={0.3} a="start" p>température</T>
      <circle cx={X(m.distance)} cy={7.4 - (c.T / 800) * 5.4} r="0.18" fill="#ffd23c" stroke="#16203a" strokeWidth="0.05" />
      {[0, 1, 2, 3].map((d) => <T key={d} x={X(d)} y={7.85} t={0.3} p>{`${d}`}</T>)}
      <T x={X(1.5)} y={8.35} t={0.32}>distance au granite (km)</T>
      <Resultat c={c} dit="métamorphisme de contact" />
    </>
  );
}
function Resultat({ c, dit }) {
  return <><Motif id={c.roche} x={10.6} y={2} l={4.2} h={3.2} /><T x={12.7} y={5.9} t={0.44}>{ROCHES[c.roche].nom}</T><T x={12.7} y={6.55} t={0.34} p>{`${fr(c.T, 0)} °C, ${fr(c.P, 0)} MPa`}</T>{ROCHES[c.roche].famille !== 'sedimentaire' && dit && <T x={12.7} y={7.1} t={0.34} p>{dit}</T>}</>;
}
const TITRES = { echantillons: 'Coffret de roches', presse: 'Presse : température et pression', terrain: 'Coupe du terrain' };
const VUES = { echantillons: Fiche, presse: Diagramme, terrain: Terrain };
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
