'use client';
// Vaccin, sérum ou antibiotique, vue 2D : courbes, carnet, préparation du sérum, boîte de culture, pilulier et thermomètre.
import { useEffect, useRef, useState } from 'react';
import { useStore } from 'zustand';
import { ETAPES_SERUM, INCUBATION, LISTE_DISQUES, LISTE_SOINS, LISTE_SOUCHES, PAPIER, SEUIL, SOINS, SOUCHES, choixJuste, pousse, protege, temperature, zone } from '@/lab-engine/models/aide/modele';
import { foule } from '@/lab-engine/models/aide/moteur';
import { fr } from '@/lab-engine/core/atelier';
import { T } from '../lentilles/Vue2D';
import { alea } from '../svt3d/bruit';
import { PLACE, TEINTE, dessines } from './noms';
import { dessinerCure } from './Traitement';
import { dessinerSerum } from './Serum';
import { dessinerVaccin } from './Vaccin';

const ptr = { cursor: 'pointer' };
/** Écran de courbes dessiné par la même fonction que dans la scène 3D, puis montré comme une image. */
export function Ecran({ x, y, l, h, dessiner, cle }) {
  const [url, setUrl] = useState(null); const f = useRef(); f.current = dessiner; const toile = useRef(null);
  useEffect(() => { const c = (toile.current ??= Object.assign(document.createElement('canvas'), { width: 1000, height: Math.round((1000 * h) / l) })); f.current(c.getContext('2d'), c.width, c.height); setUrl(c.toDataURL('image/jpeg', 0.9)); }, [cle, h, l]);
  return <g><rect x={x} y={y} width={l} height={h} rx="0.15" fill="#0d1b2e" />{url && <image href={url} x={x} y={y} width={l} height={h} />}</g>;
}
export const Bouton = ({ x, y, l, h, t, on, c = '#1553c1', f, taille = 0.32 }) => <g onClick={f} style={f ? ptr : undefined}><rect x={x} y={y} width={l} height={h} rx={h * 0.28} fill={on ? c : '#e8edf4'} stroke={c} strokeWidth="0.05" /><T x={x + l / 2} y={y + h / 2 + taille * 0.36} t={taille} c={on ? '#fff' : '#33445e'}>{t}</T></g>;
export const Anticorps = ({ x, y, s, a, c }) => <path transform={`translate(${x} ${y}) rotate(${a})`} d={`M0 ${s}V0L${-s * 0.75} ${-s * 0.8}M0 0L${s * 0.75} ${-s * 0.8}`} fill="none" stroke={c} strokeWidth={s * 0.32} strokeLinecap="round" />;
/** Places réparties dans un disque, les mêmes à chaque dessin. */
export const places = (n, R, graine) => { const r = alea(graine); return Array.from({ length: n }, (_, i) => { const a = i * 2.39996 + r(); const d = R * Math.sqrt((i + 0.6) / n) * 0.88; return [Math.cos(a) * d, Math.sin(a) * d, r() * 360, r()]; }).sort((a, b) => a[3] - b[3]); };
function Loupe({ x, y, R, couches }) {
  return <g><circle cx={x} cy={y} r={R} fill="#f7e8c0" stroke="#7a6a4a" strokeWidth={R * 0.035} />{places(8, R, 5).map(([a, b], i) => <g key={i}><circle cx={x + a} cy={y + b} r={R * 0.13} fill="#d0332b" /><circle cx={x + a} cy={y + b} r={R * 0.06} fill="#e2675e" /></g>)}{couches.map(([forme, n, max, c], k) => places(max, R, 11 + k * 7).slice(0, n).map(([a, b, o], i) => { const [X, Y] = [x + a, y + b]; if (forme === 'anticorps') return <Anticorps key={`${k}${i}`} x={X} y={Y} s={R * 0.075} a={o} c={c} />; if (forme === 'chaine') return <g key={`${k}${i}`} transform={`translate(${X} ${Y}) rotate(${o})`}>{[-1.5, -0.5, 0.5, 1.5].map((u) => <circle key={u} cx={u * R * 0.05} r={R * 0.03} fill={c} />)}</g>; if (forme === 'virus') return <circle key={`${k}${i}`} cx={X} cy={Y} r={R * 0.045} fill={c} stroke="#7a2140" strokeWidth={R * 0.022} strokeDasharray={`${R * 0.02} ${R * 0.02}`} />; if (forme === 'lymphocyte') return <g key={`${k}${i}`}><circle cx={X} cy={Y} r={R * 0.12} fill="#dfe3ff" /><circle cx={X} cy={Y} r={R * 0.09} fill="#6a37a8" /></g>; return <path key={`${k}${i}`} d={`M${X} ${Y - R * 0.05}l${R * 0.045} ${R * 0.05}l${-R * 0.045} ${R * 0.05}l${-R * 0.045} ${-R * 0.05}z`} fill={c} />; }))}</g>;
}
function Vaccin({ m, r, actions }) {
  const microbes = m.contact === null ? 0 : Math.max(0, Math.round(14 * (1 - Math.min(1, (m.t - m.contact) / (0.15 + r.jours * 0.12))) * (r.jours ? 1 : 0.4)));
  return (
    <>
      <Ecran x={0.4} y={1.0} l={9.6} h={5.9} dessiner={(g, w, h) => dessinerVaccin(g, w, h, m)} cle={JSON.stringify([m.doses, m.contact, Math.round(m.t * 5)])} />
      <Loupe x={12.95} y={3.65} R={2.45} couches={[['lymphocyte', 2 + 2 * r.memoires, 8, ''], ['anticorps', Math.round(34 * Math.min(1, r.taux / 130) ** 0.7), 34, '#2f7fd8'], ['virus', microbes, 14, '#c2560c']]} /><T x={12.95} y={6.75} t={0.4} c={r.taux >= SEUIL ? '#177a3d' : '#b3261e'}>{`${fr(r.taux, 0)} UA ${r.taux >= SEUIL ? ': protégé' : ': sous le seuil'}`}</T>
      <rect x="0.4" y="7.15" width="9.6" height="2.55" rx="0.2" fill="#fffdf4" stroke="#2f8f5a" strokeWidth="0.07" /><T x={0.75} y={7.65} t={0.34} a="start" c="#1f6b42">Carnet de vaccination</T>
      {[0, 1, 2].map((i) => { const d = m.doses[i]; const ici = m.doses.length === i && m.contact === null; return <g key={i} onClick={ici ? actions.vacciner : undefined} style={ici ? ptr : undefined}><rect x={0.7 + i * 3.1} y="7.95" width="2.85" height="1.45" rx="0.2" fill={d !== undefined ? '#dff3e5' : ici ? '#fff3cf' : '#f1f0e8'} stroke={ici ? '#e0a100' : '#c9d3c4'} strokeWidth="0.07" /><T x={2.12 + i * 3.1} y={8.5} t={0.36}>{['1re dose', '2e dose', 'rappel'][i]}</T><T x={2.12 + i * 3.1} y={9.05} t={0.34} c="#44546e">{d !== undefined ? `mois ${fr(d, 1)}` : ici ? 'à faire' : '…'}</T></g>; })}
      <Bouton x={10.4} y={7.15} l={5.1} h={0.75} t={m.marche ? 'Pause' : 'Laisser passer le temps'} on f={actions.temps} /><Bouton x={10.4} y={8.05} l={5.1} h={0.75} t="Le microbe arrive" on c="#c2560c" f={actions.rencontrer} /><Bouton x={10.4} y={8.95} l={5.1} h={0.75} t="Nouveau suivi" c="#53627a" f={actions.nouveau} />
    </>
  );
}
function Serum({ m, r, actions }) {
  const pret = r.serumPret;
  return (
    <>
      <Ecran x={0.4} y={1.0} l={8.9} h={5.2} dessiner={(g, w, h) => dessinerSerum(g, w, h, m)} cle={JSON.stringify([m.soin, Math.round(m.j * 2)])} />
      <Loupe x={12.6} y={3.45} R={2.35} couches={[['toxine', Math.round(16 * r.toxine), 16, TEINTE.toxine], ['anticorps', Math.round(26 * Math.min(1, r.passif / 100) ** 0.7), 26, '#c98a00'], ['anticorps', Math.round(24 * Math.min(1, r.actif / 90) ** 0.7), 24, '#2f7fd8']]} /><T x={12.6} y={6.35} t={0.36} c={r.toxine > 0.25 ? '#b3261e' : '#10233f'}>{r.toxine > 0.25 ? 'toxine active : danger' : `jour ${fr(m.j, 0)} : ${fr(r.somme, 0)} UA`}</T>
      <T x={0.5} y={6.75} t={0.32} a="start">{pret ? 'Le sérum est prêt' : 'Préparer le sérum'}</T>
      {ETAPES_SERUM.map((t, i) => { const fait = m.prep > i; const ici = m.prep === i; return <g key={t} onClick={ici ? actions.preparer : undefined} style={ici ? ptr : undefined}><rect x="0.4" y={6.95 + i * 0.72} width="6.1" height="0.62" rx="0.18" fill={fait ? '#dff3e5' : ici ? '#fff3cf' : '#f1f4f8'} stroke={ici ? '#e0a100' : '#c9d3e0'} strokeWidth="0.05" /><T x={0.65} y={7.37 + i * 0.72} t={0.3} a="start">{`${i + 1}. ${t}`}</T></g>; })}
      {LISTE_SOINS.map((s, i) => { const vu = m.soins.includes(s); return <g key={s} onClick={() => actions.soin(s)} style={ptr}><rect x="6.8" y={6.95 + i * 0.72} width="5.95" height="0.62" rx="0.18" fill={m.soin === s ? '#d9e7fb' : '#f1f4f8'} stroke={m.soin === s ? '#1553c1' : '#c9d3e0'} strokeWidth="0.05" /><T x={7.0} y={7.37 + i * 0.72} t={0.3} a="start">{SOINS[s]}</T>{[1, 2].map((b, k) => <T key={b} x={10.3 + k * 1.65} y={7.37 + i * 0.72} t={0.28} c={!vu ? '#53627a' : protege(s, b) ? '#177a3d' : '#b3261e'}>{!vu ? '?' : protege(s, b) ? 'protégé' : 'malade'}</T>)}</g>; })}<T x={10.3} y={6.78} t={0.26}>blessure 1</T><T x={11.95} y={6.78} t={0.26}>blessure 2</T>
      <Bouton x={13.0} y={6.95} l={2.65} h={1.3} t={m.marche ? 'Pause' : 'Suivre 60 j'} on f={actions.suivre} taille={0.34} />
    </>
  );
}
function Antibio({ m, r, actions }) {
  const [cx, cy, k] = [4.3, 5.05, 0.087]; const p = pousse(m.h); const lire = m.h >= INCUBATION; const [dx, dy] = PLACE[m.disque]; const X = cx + dx * k; const Y = cy - dy * k; const e = (m.pied / 2) * k; const zones = m.poses.filter((d) => zone(m.souche, d) > PAPIER);
  return (
    <>
      <circle cx={cx} cy={cy} r={45 * k + 0.12} fill="#e6f0f5" stroke="#9fb3c4" strokeWidth="0.08" /><circle cx={cx} cy={cy} r={45 * k} fill="#efd6a4" /><circle cx={cx} cy={cy} r={45 * k} fill={{ awa: '#d9a62a', omar: '#a3b398', bineta: '#c9bb9a' }[m.souche]} opacity={0.85 * p} />{p > 0 && zones.map((d) => <circle key={d} cx={cx + PLACE[d][0] * k} cy={cy - PLACE[d][1] * k} r={(zone(m.souche, d) / 2) * k} fill="#efd6a4" opacity={p} />)}
      {LISTE_DISQUES.map((d) => { const mis = m.poses.includes(d); const [x, y] = [cx + PLACE[d][0] * k, cy - PLACE[d][1] * k]; return <g key={d} onClick={() => (lire ? actions.viser(d) : actions.poser(d))} style={ptr}><circle cx={x} cy={y} r="0.5" fill="transparent" /><circle cx={x} cy={y} r={3 * k} fill={mis ? '#fff' : 'none'} stroke={mis ? '#53627a' : TEINTE.disque[d]} strokeWidth="0.04" strokeDasharray={mis ? undefined : '0.1 0.08'} /><T x={x} y={y + 0.12} t={0.34} c={TEINTE.disque[d]}>{d}</T></g>; })}
      {lire && <g stroke="#c2560c" strokeWidth="0.07"><path d={`M${X - e} ${Y - 0.75}V${Y + 0.75}M${X + e} ${Y - 0.75}V${Y + 0.75}M${X - e} ${Y + 0.62}H${X + e}`} /></g>}{lire && <g><rect x={X - 0.72} y={Y + 0.72} width="1.44" height="0.52" rx="0.12" fill="#c2560c" /><T x={X} y={Y + 1.09} t={0.34} c="#fff">{`${m.pied} mm`}</T></g>}
      <Bouton x={0.4} y={9.2} l={2.6} h={0.62} t="Poser les disques" on={!m.poses.length} f={actions.poserTous} taille={0.27} /><Bouton x={3.1} y={9.2} l={2.5} h={0.62} t={m.marche ? `${fr(m.h, 0)} h…` : lire ? '24 h : prêt' : 'Incuber 24 h'} on={m.poses.length === 6 && !lire} f={actions.incuber} taille={0.27} /><Bouton x={5.7} y={9.2} l={2.5} h={0.62} t={r.mesure ? 'Mesuré' : 'Mesurer'} on={lire && !r.mesure} f={actions.mesurer} taille={0.27} />
      <T x={12.4} y={1.45} t={0.34}>Diamètres mesurés (mm)</T>{LISTE_SOUCHES.map((s, i) => <Bouton key={s} x={10.15 + i * 1.88} y={1.7} l={1.75} h={0.72} t={SOUCHES[s].nom} on={m.souche === s} f={() => actions.souche(s)} taille={0.34} />)}
      {LISTE_DISQUES.map((d, j) => { const y = 3.05 + j * 1.02; return <g key={d}><rect x="8.75" y={y - 0.44} width="7" height="0.9" rx="0.12" fill={j % 2 ? '#f1f5f9' : '#e7edf4'} /><circle cx="9.35" cy={y} r="0.33" fill={TEINTE.disque[d]} /><T x={9.35} y={y + 0.13} t={0.36} c="#fff">{d}</T>{LISTE_SOUCHES.map((s, i) => { const vu = m.mesures[s].includes(d); const c = m.choix[s] === d; const x = 11.02 + i * 1.88; return <g key={s} onClick={() => (s !== m.souche ? actions.souche(s) : vu && d !== 'T' ? actions.prescrire(d) : actions.viser(d))} style={ptr}><rect x={x - 0.8} y={y - 0.38} width="1.6" height="0.78" rx="0.14" fill={c ? (choixJuste(m, s) ? '#1f9a4d' : '#c2341d') : 'transparent'} /><T x={x} y={y + 0.15} t={0.42} c={c ? '#fff' : vu ? '#10233f' : '#7b899c'}>{vu ? `${zone(s, d)}` : '?'}</T></g>; })}</g>; })}
      <T x={12.25} y={9.4} t={0.28}>{lire ? 'Touche un nombre mesuré pour choisir l’antibiotique.' : 'T : disque témoin, sans antibiotique'}</T>
    </>
  );
}
function Traitement({ m, r, actions }) {
  const v = m.germe === 'virus'; const T0 = temperature(r.n); const h = ((T0 - 36) / 4.5) * 3.4;
  return (
    <>
      <Loupe x={2.95} y={3.75} R={2.45} couches={v ? [['virus', dessines(r.e.V, 34), 34, TEINTE.virus]] : [['chaine', dessines(r.e.S), 40, TEINTE.S], ['chaine', dessines(r.e.R), 40, TEINTE.R]]} /><T x={2.95} y={6.75} t={0.36}>{r.n === 0 ? 'aucun microbe' : `${foule(r.n)} par mL`}</T>
      <rect x="5.95" y="1.6" width="0.62" height="4.1" rx="0.31" fill="#fff" stroke="#53627a" strokeWidth="0.06" /><rect x="6.1" y={5.45 - h} width="0.32" height={h + 0.1} fill={r.T >= 37.8 ? '#d62f1f' : '#1f9a4d'} /><circle cx="6.26" cy="5.75" r="0.42" fill={r.T >= 37.8 ? '#d62f1f' : '#1f9a4d'} stroke="#53627a" strokeWidth="0.06" /><T x={6.26} y={6.75} t={0.36} c={r.T >= 37.8 ? '#b3261e' : '#177a3d'}>{`${fr(r.T, 1)} °C`}</T>
      <Ecran x={7.3} y={1.0} l={8.3} h={5.9} dessiner={(g, w, H) => dessinerCure(g, w, H, m)} cle={JSON.stringify([m.germe, m.prises, Math.round(m.d * 5)])} />
      <T x={0.5} y={7.45} t={0.32} a="start">Pilulier : touche une case pour ajouter ou retirer une prise</T>{m.prises.map((p, i) => <g key={i} onClick={() => actions.prise(i)} style={ptr}><rect x={0.4 + i * 1.45} y="7.65" width="1.35" height="1.15" rx="0.16" fill={Math.floor(m.d) === i && m.d > 0 ? '#ffe9a8' : '#eaf2fb'} stroke="#2f76c8" strokeWidth="0.07" />{p && <g opacity={m.d > i ? 0.3 : 1}><rect x={0.72 + i * 1.45} y="7.85" width="0.7" height="0.34" rx="0.17" fill="#d6392b" /><rect x={1.07 + i * 1.45} y="7.85" width="0.35" height="0.34" rx="0.17" fill="#f3dccb" /></g>}<T x={1.07 + i * 1.45} y={8.65} t={0.32}>{`J${i + 1}`}</T></g>)}
      <Bouton x={0.4} y={9.05} l={3.2} h={0.7} t="Angine (bactérie)" on={!v} f={() => actions.germe('bacterie')} taille={0.3} /><Bouton x={3.75} y={9.05} l={3.2} h={0.7} t="Rhume (virus)" on={v} f={() => actions.germe('virus')} taille={0.3} /><Bouton x={11.0} y={7.65} l={4.6} h={1.15} t={m.marche ? 'Pause' : 'Suivre 14 jours'} on f={actions.suivre} taille={0.38} /><T x={13.3} y={9.5} t={0.36}>{`jour ${fr(m.d, 0)} : ${r.n === 0 ? 'guéri' : r.T >= 37.8 ? 'fièvre' : 'plus de fièvre'}`}</T>
    </>
  );
}
const FEUILLES = { vaccin: Vaccin, serum: Serum, antibiogramme: Antibio, traitement: Traitement };
const TITRE = { vaccin: 'Le calendrier de vaccins', serum: 'Sérum ou vaccin ?', antibiogramme: 'L’antibiogramme', traitement: 'Le traitement antibiotique' };
export default function Vue2D({ store, actions }) {
  const m = useStore(store, (s) => s.montage); const r = useStore(store, (s) => s.resultat); const F = FEUILLES[m.poste];
  return <div className="fg2"><svg className="gf-feuille" viewBox="0 0 16 10" role="img" aria-label={`${TITRE[m.poste]}. ${r.message}`}><rect width="16" height="10" fill="#f7f9fc" /><T x={8} y={0.62} t={0.46}>{TITRE[m.poste]}</T><F m={m} r={r} actions={actions} /></svg></div>;
}
