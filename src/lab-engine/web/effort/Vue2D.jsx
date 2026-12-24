'use client';
// L'énergie pendant l'effort, vue 2D : épreuve sur tapis, sang d'un muscle, molécules dans une fibre, flacons de graines.
import { useStore } from 'zustand';
import { ACTIVITES, ALTITUDES, CONTENUS, KJ_PAR_GRAMME, LISTE_ACTIVITES, LISTE_ALTITUDES, LISTE_CONTENUS, O2_PAR_GLUCOSE, sang } from '@/lab-engine/models/effort/modele';
import { fr } from '@/lab-engine/core/atelier';
import { Bouton, Ecran, places } from '../aide/Vue2D';
import { T } from '../lentilles/Vue2D';
import { dessinerEpreuve } from './Effort';
import { COULEUR_FLACON, dessinerChauffe } from './Graines';
import { dessinerAnalyse } from './Muscle';
import { TEINTE } from './noms';

const ptr = { cursor: 'pointer' };
const Jauge = ({ x, y, l, v, max, c, nom, texte }) => <g><T x={x} y={y} t={0.31} a="start">{nom}</T><T x={x + l} y={y} t={0.33} a="end" c={c} g={800}>{texte}</T><rect x={x} y={y + 0.14} width={l} height="0.26" rx="0.13" fill="#e3e9f1" /><rect x={x} y={y + 0.14} width={Math.max(0.05, Math.min(1, v / max) * l)} height="0.26" rx="0.13" fill={c} /></g>;
/** Coureur stylisé : penché et jambes écartées selon la vitesse. */
function Coureur({ x, y, v }) {
  const k = Math.min(1, v / 10); const s = 0.92;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} fill="none" strokeLinecap="round" strokeLinejoin="round">
      <path d={`M0 -1.5L${-0.55 * k - 0.08} -0.75L${-1.0 * k - 0.1} ${-0.05 - 0.45 * k}`} stroke="#6a4329" strokeWidth="0.24" /><path d={`M0 -1.5L${0.62 * k + 0.1} ${-0.85 - 0.25 * k}L${0.42 * k + 0.12} 0`} stroke="#754a31" strokeWidth="0.24" />
      <path d={`M${-0.42 * k - 0.05} -0.93L0 -1.5L${0.48 * k + 0.08} ${-1.0 - 0.19 * k}`} stroke="#27497c" strokeWidth="0.36" /><path d={`M0 -1.5L${0.24 * k} -2.75`} stroke="#1d8a4e" strokeWidth="0.44" /><path d={`M${0.22 * k} -2.62L${-0.45 * k - 0.12} ${-2.0 + 0.1 * k}L${-0.05 * k - 0.12} ${-1.5 - 0.2 * k}`} stroke="#754a31" strokeWidth="0.17" /><path d={`M${0.22 * k} -2.62L${0.42 * k + 0.12} -2L${0.85 * k + 0.12} ${-1.45 - 0.75 * k}`} stroke="#754a31" strokeWidth="0.17" />
      <circle cx={0.28 * k + 0.04} cy="-3.22" r="0.34" fill="#754a31" /><path d={`M${0.28 * k + 0.14} -3.24h0.32l-0.05 0.28h-0.22z`} fill="#9fd8e4" stroke="#2b7f93" strokeWidth="0.04" />
    </g>
  );
}
function Effort({ m, r, actions }) {
  return (
    <>
      <rect x="0.5" y="1" width="5.6" height="4.55" rx="0.3" fill={m.alt ? '#f6eccf' : '#e3effb'} /><Coureur x={3.0} y={5.0} v={r.possible ? m.v : 6} /><rect x="0.9" y="5.05" width="4.9" height="0.28" rx="0.14" fill="#30363e" /><path d="M5.5 5.05V3.4H5.05" fill="none" stroke="#7f8b98" strokeWidth="0.12" />
      <T x={3.3} y={1.45} t={0.34}>{m.v ? `${m.v} km/h` : 'au repos'}, {ALTITUDES[m.alt].nom}</T>
      <Jauge x={0.5} y={6.05} l={5.6} v={r.O2} max={3} c="#1f6fd0" nom="dioxygène" texte={`${fr(r.O2, 1)} L/min`} /><Jauge x={0.5} y={6.85} l={5.6} v={r.coeur} max={200} c="#c2341d" nom="cœur" texte={`${r.coeur} battements/min`} /><Jauge x={0.5} y={7.65} l={5.6} v={r.ventilation} max={110} c="#177a3d" nom="air respiré" texte={`${fr(r.ventilation, 0)} L/min`} />
      <Bouton x={0.5} y={8.4} l={1.2} h={0.75} t="− 2" f={actions.ralentir} /><Bouton x={1.85} y={8.4} l={1.2} h={0.75} t="+ 2" f={actions.accelerer} /><Bouton x={3.2} y={8.4} l={2.9} h={0.75} t="Noter" on c="#177a3d" f={actions.noter} />
      <Ecran x={6.5} y={1} l={9} h={7.1} dessiner={(g, w, h) => dessinerEpreuve(g, w, h, m, r)} cle={JSON.stringify([m.releves, m.v, m.alt])} />
      {LISTE_ALTITUDES.map((a, i) => <Bouton key={a} x={6.5 + i * 3.05} y={8.4} l={2.9} h={0.75} t={ALTITUDES[a].nom} on={m.alt === a} f={() => actions.altitude(a)} taille={0.3} />)}
    </>
  );
}
const Goutte = ({ x, y, R, s, veine }) => (
  <g><circle cx={x} cy={y} r={R} fill="#f7e2b8" stroke="#7a6a4a" strokeWidth="0.06" />{places(7, R, 5).map(([a, b], i) => <circle key={i} cx={x + a} cy={y + b} r={R * 0.15} fill={veine ? '#a8656c' : '#e39a8e'} />)}{places(20, R, 12).slice(0, s.O2).map(([a, b], i) => <g key={`o${i}`} fill="#ff4a38" stroke="#fff" strokeWidth="0.025"><circle cx={x + a - 0.05} cy={y + b} r="0.075" /><circle cx={x + a + 0.05} cy={y + b} r="0.075" /></g>)}{places(16, R, 21).slice(0, Math.round((s.CO2 - 40) / 1.5)).map(([a, b], i) => <rect key={`c${i}`} x={x + a - 0.09} y={y + b - 0.045} width="0.18" height="0.09" fill="#3c4653" />)}</g>
);
function Muscle({ m, r, actions }) {
  const k = { repos: 0, leger: 0.5, intense: 1 }[m.activite]; const a = 0.5 + 1.2 * k; const main = [1.75 + Math.sin(a) * 2.1, 4.1 + Math.cos(a) * 2.1];
  return (
    <>
      <path d={`M1.75 1.5V4.1L${main[0]} ${main[1]}`} fill="none" stroke="#e9dcbd" strokeWidth="0.34" strokeLinecap="round" strokeLinejoin="round" /><ellipse cx={2.15 + 0.08 * k} cy={2.75} rx={0.38 + 0.16 * k} ry={1.15 - 0.2 * k} fill="#b5352e" stroke="#7c1f1b" strokeWidth="0.05" /><circle cx={main[0]} cy={main[1]} r="0.5" fill="#30363e" /><circle cx={main[0]} cy={main[1]} r="0.17" fill="#aeb9c4" /><T x={2.95} y={2.0} t={0.3} a="start" c="#8a231f">biceps</T>
      {['artere', 'veine'].map((v, i) => <g key={v} onClick={() => actions.prelever(v)} style={ptr}><Goutte x={5.45 + i * 0} y={2.2 + i * 2.6} R={1.02} s={sang(m.activite, v)} veine={i} /><T x={5.45} y={3.55 + i * 2.6} t={0.29} c={i ? '#3a4f9e' : '#b5231d'}>{i ? 'veine : sang qui sort' : 'artère : sang qui entre'}</T></g>)}
      <Ecran x={7.5} y={1} l={8.1} h={4.9} dessiner={(g, w, h) => dessinerAnalyse(g, w, h, m, r)} cle={JSON.stringify([m.activite, m.dosages])} />
      {LISTE_ACTIVITES.map((x, i) => <Bouton key={x} x={0.5 + i * 2.35} y={7.0} l={2.2} h={0.8} t={ACTIVITES[x].nom.replace('effort ', '')} on={m.activite === x} f={() => actions.activite(x)} taille={0.31} />)}
      <Bouton x={7.7} y={7.0} l={3.85} h={0.8} t="Prélever dans l’artère" on={m.dosages.includes(`${m.activite}-artere`)} c="#b5231d" f={() => actions.prelever('artere')} taille={0.31} /><Bouton x={11.7} y={7.0} l={3.85} h={0.8} t="Prélever dans la veine" on={m.dosages.includes(`${m.activite}-veine`)} c="#3a4f9e" f={() => actions.prelever('veine')} taille={0.31} />
      <T x={8} y={8.7} t={0.29} g={600}>Paires rouges : dioxygène. Barres grises : dioxyde de carbone. Le sang reçu passe de 10 à 300 mL par minute pendant l’effort.</T>
    </>
  );
}
function Fibre({ m, r, actions }) {
  const u = m.marche ? m.u : 0; const raccourci = u > 0.35 && u < 0.85 ? 1 : 0; const entre = Math.max(0, Math.min(1, u / 0.35)); const sort = Math.max(0, (u - 0.6) / 0.4);
  return (
    <>
      <rect x="0.4" y="1.05" width="10.4" height="1.15" fill="#f6b9ae" stroke="#c4574c" strokeWidth="0.06" />{[1.2, 3.1, 5.2, 7.4, 9.6].map((x, i) => <ellipse key={x} cx={x} cy={1.62 + 0.12 * (i % 2)} rx="0.38" ry="0.26" fill="#cf2f27" />)}<T x={10.6} y={2.55} t={0.28} a="end" c="#8a231f">petit vaisseau</T>
      <g transform={`translate(5.6 5.2) scale(${1 - 0.1 * raccourci} ${1 + 0.05 * raccourci}) translate(-5.6 -5.2)`}><rect x="0.4" y="2.85" width="10.4" height="4.9" rx="0.8" fill="#f9d9d2" stroke="#a5362f" strokeWidth="0.14" />{Array.from({ length: 34 }, (_, i) => <rect key={i} x={0.75 + i * 0.29} y="6.55" width="0.14" height="0.9" fill="#b5352e" />)}</g><T x={0.95} y={6.4} t={0.27} a="start" c="#8a231f">fibrilles</T>
      <ellipse cx="8.3" cy="4.7" rx="1.75" ry="1.02" fill={u > 0.35 && u < 0.8 ? '#ffd257' : '#f0a653'} stroke="#8c4a10" strokeWidth="0.09" /><path d="M6.9 4.7l0.35 -0.55l0.4 1.1l0.4 -1.3l0.4 1.4l0.4 -1.3l0.4 1.1l0.35 -0.5" fill="none" stroke="#8c4a10" strokeWidth="0.09" /><T x={8.3} y={6.1} t={0.27} c="#8c4a10">mitochondrie</T>
      {Array.from({ length: m.g }, (_, i) => { const p = i < m.lot && m.marche ? entre : 0; return <g key={i} opacity={p >= 1 ? 0 : 1} transform={`translate(${1.15 + p * 7} ${3.45 + i * 0.72 + p * (4.7 - 3.45 - i * 0.72)})`}><path d="M0.27 0L0.135 0.234H-0.135L-0.27 0L-0.135 -0.234H0.135Z" fill="#f2c14a" stroke="#9a6b00" strokeWidth="0.05" /></g>; })}
      {Array.from({ length: m.o }, (_, i) => { const p = i < m.lot * O2_PAR_GLUCOSE && m.marche ? entre : 0; const [x, y] = [1.8 + (i % 6) * 0.56, 3.45 + Math.floor(i / 6) * 0.72]; return <g key={i} opacity={p >= 1 ? 0 : 1} transform={`translate(${x + p * (8.3 - x)} ${y + p * (4.7 - y)})`} fill="#d0332b"><circle cx="-0.09" r="0.13" /><circle cx="0.1" r="0.13" /></g>; })}
      {sort > 0 && Array.from({ length: 6 }, (_, i) => <g key={i} opacity={1 - Math.max(0, sort - 0.85) * 6} transform={`translate(${7.2 + i * 0.44} ${4.2 - sort * 2.5})`}><rect x="-0.16" y="-0.08" width="0.32" height="0.16" fill="#3c4653" /><circle cx="0" cy="0.32" r="0.09" fill="#3aa6cf" /></g>)}
      <rect x="11.2" y="1.05" width="4.4" height="6.7" rx="0.25" fill="#fff" stroke="#1f4e8c" strokeWidth="0.06" /><T x={13.4} y={1.65} t={0.36} c="#1f4e8c">Bilan de la fibre</T>
      {[['glucose utilisé', m.brulees, '#9a6b00'], ['dioxygène utilisé', m.brulees * 6, '#c2341d'], ['dioxyde de carbone rejeté', r.CO2f, '#3c4653'], ['eau rejetée', r.eau, '#1b7fa6']].map(([n, v, c], i) => <g key={n}><T x={11.4} y={2.5 + i * 0.62} t={0.28} a="start" g={600}>{n}</T><T x={15.4} y={2.5 + i * 0.62} t={0.34} a="end" c={c} g={800}>{v}</T></g>)}
      <T x={13.4} y={5.3} t={0.33} c="#c2450c">{fr(r.kJ, 0)} kJ libérés</T><rect x="11.45" y="5.6" width="3.9" height="0.5" fill="#e6edf5" />{r.kJ > 0 && <><rect x="11.45" y="5.6" width="0.975" height="0.5" fill={TEINTE.mouvement} /><rect x="12.425" y="5.6" width="2.925" height="0.5" fill={TEINTE.chaleur} /></>}<T x={11.45} y={6.6} t={0.26} a="start" c="#1d7a44">mouvement : {fr(r.mouvementF, 0)} kJ</T><T x={11.45} y={7.1} t={0.26} a="start" c="#c2450c">chaleur : {fr(r.chaleurF, 0)} kJ</T><T x={13.4} y={7.55} t={0.24} g={600}>{KJ_PAR_GRAMME} kJ par gramme de glucose</T>
      <Bouton x={0.4} y={8.2} l={3.6} h={0.85} t="+ 1 glucose" on c="#9a6b00" f={actions.glucose} taille={0.32} /><Bouton x={4.2} y={8.2} l={3.6} h={0.85} t="+ 3 dioxygènes" on c="#c2341d" f={actions.dioxygene} taille={0.32} /><Bouton x={8} y={8.2} l={3.6} h={0.85} t="Lancer l’oxydation" on c="#177a3d" f={actions.oxyder} taille={0.32} /><Bouton x={11.8} y={8.2} l={3.8} h={0.85} t="Vider la fibre" f={actions.vider} taille={0.32} />
    </>
  );
}
const COULEUR_GRAINE = { germees: '#e6d29b', bouillies: '#a5793f', seches: '#d9bd7e' };
function Graines({ m, r, actions }) {
  return (
    <>
      {['A', 'B'].map((k, j) => {
        const x = 0.6 + j * 3.4; const t = r[`T${k}`]; const h = ((t - 20) / 20) * 2.6;
        return (
          <g key={k}><rect x={x} y="2.1" width="2.2" height="4.3" rx="0.3" fill="#3c74ad" /><rect x={x + 0.22} y="2.3" width="1.76" height="3.9" rx="0.2" fill="#eef3f7" /><rect x={x + 0.3} y="1.8" width="1.6" height="0.55" rx="0.12" fill="#d9d2bf" />
            {m[k] && Array.from({ length: 30 }, (_, i) => <g key={i} transform={`translate(${x + 0.45 + (i % 6) * 0.26 + (Math.floor(i / 6) % 2) * 0.1} ${6 - Math.floor(i / 6) * 0.3})`}><ellipse rx="0.14" ry="0.11" fill={COULEUR_GRAINE[m[k]]} stroke="#6d5522" strokeWidth="0.02" /><circle r="0.04" fill="#2a1c14" />{m[k] === 'germees' && <path d="M0.08 -0.06q0.14 -0.12 0.16 0.06" fill="none" stroke="#fff" strokeWidth="0.05" />}</g>)}
            <rect x={x + 1.02} y="1.1" width="0.16" height="3.8" rx="0.08" fill="#fff" stroke="#7f8b98" strokeWidth="0.03" /><rect x={x + 1.06} y={4.8 - h} width="0.08" height={h} fill="#c8261c" /><circle cx={x + 1.1} cy="4.9" r="0.14" fill="#c8261c" />
            <T x={x + 1.1} y={6.95} t={0.34} c={k === 'A' ? '#b5470c' : '#1f5fae'}>{`${k} : ${fr(t, 1)} °C`}</T><T x={x + 1.1} y={7.4} t={0.26} g={600}>{m[k] ? CONTENUS[m[k]].nom : 'vide'}</T>
            <path d={`M${x + 1.7} 1.8V1.35H${x + 2.65}V4.6`} fill="none" stroke="#aeb9c4" strokeWidth="0.07" /><rect x={x + 2.45} y="4.1" width="0.4" height="2.1" rx="0.18" fill={r.trouble[k] ? '#f4f1e6' : '#d4ebf6'} stroke="#7f8b98" strokeWidth="0.04" />
            {LISTE_CONTENUS.map((c, i) => <Bouton key={c} x={x - 0.1 + i * 1.08} y={7.7} l={1.02} h={0.62} t={CONTENUS[c].nom.replace('graines ', '')} on={m[k] === c} c={COULEUR_FLACON[k] === '#ff9a5c' ? '#b5470c' : '#1f5fae'} f={() => actions.remplir(k, c)} taille={0.22} />)}
          </g>
        );
      })}
      <Ecran x={7.6} y={1.0} l={8} h={6.4} dessiner={(g, w, h) => dessinerChauffe(g, w, h, m)} cle={JSON.stringify([m.A, m.B, Math.round(m.h)])} />
      <Bouton x={0.5} y={8.65} l={4.7} h={0.8} t={m.marche ? 'Pause' : 'Laisser passer le temps'} on f={actions.attendre} taille={0.32} /><Bouton x={5.4} y={8.65} l={4.9} h={0.8} t="Tester l’air à l’eau de chaux" on c="#1b7fa6" f={actions.testerAir} taille={0.32} /><Bouton x={10.5} y={8.65} l={5.1} h={0.8} t="Nouveaux flacons" f={actions.nouveaux} taille={0.32} />
      <T x={11.6} y={7.95} t={0.32}>{`Durée : ${fr(m.h, 0)} h${m.chaux ? r.trouble.A || r.trouble.B ? '. Eau de chaux blanche : dioxyde de carbone' : '. Eau de chaux limpide' : ''}`}</T>
    </>
  );
}
const TITRES = { effort: 'L’épreuve d’effort', muscle: 'Le sang avant et après le muscle', fibre: 'Dans la fibre musculaire', graines: 'La chaleur des graines' };
const PANNEAUX = { effort: Effort, muscle: Muscle, fibre: Fibre, graines: Graines };
export default function Vue2D({ store, actions }) {
  const m = useStore(store, (s) => s.montage);
  const r = useStore(store, (s) => s.resultat);
  const P = PANNEAUX[m.poste];
  return (
    <div className="fg2">
      <svg className="gf-feuille" viewBox="0 0 16 10" role="img" aria-label={`Vue en deux dimensions : ${TITRES[m.poste]}. ${r.message}`}>
        <rect width="16" height="10" fill="#f7fafd" />
        <T x={8} y={0.62} t={0.44}>{TITRES[m.poste]}</T>
        <P m={m} r={r} actions={actions} />
      </svg>
    </div>
  );
}
