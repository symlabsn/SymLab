'use client';
// Vue 2D du système nerveux : silhouette de profil, grenouille vue de dessus, face gauche du cerveau.
import { useStore } from 'zustand';
import { ACTIVITES, AIRES, ELEMENTS, NOMS_ESSAI, trajet } from '@/lab-engine/models/nerveux/modele';
import { T } from '../lentilles/Vue2D';
import { MOTEUR, SENSITIF } from './noms';

const COURT = { 'moteur-pied': 'bouger : pied', 'moteur-main': 'bouger : main', 'moteur-visage': 'bouger : visage', 'sensible-pied': 'sentir : pied', 'sensible-main': 'sentir : main', 'sensible-visage': 'sentir : visage', vue: 'voir', ouie: 'entendre', parole: 'parler', comprehension: 'comprendre' };
const PTS = { peau: [6.35, 8.75], 'nerf-sensitif': [5.4, 7.3], muscle: [5.35, 5.9], 'nerf-moteur': [4.55, 5.35], moelle: [4.35, 3.9], cerveau: [4.75, 1.3], oeil: [5.3, 1.5], 'nerf-optique': [5.02, 1.75] };
function Trajet({ m, r, actions }) {
  const epine = m.situation === 'epine';
  const { etapes } = trajet(m.situation);
  const t = m.t ?? -1;
  const passe = (id) => etapes.some((e) => e.id === id && t >= e.de);
  const jambe = r.bouge ? (epine ? 'M4.5 5.1Q5.9 4.9 6.4 5.4T6 7.3L6.7 7.5' : 'M4.5 5.1Q6 5.4 7.2 5.9T8.6 6.6L8.9 6.1') : 'M4.5 5.1Q5.3 6 5.4 7T5.8 8.6L6.5 8.7';
  return (
    <>
      <rect x="0.4" y="9" width="9.4" height="0.5" fill="#e3c78f" />
      <path d="M4.4 5.1Q4.1 6.8 4.1 8.8H4.7" stroke="#c7d7e6" strokeWidth="0.9" strokeLinecap="round" fill="none" />
      <path d={jambe} stroke="#d6e4f0" strokeWidth="0.95" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      <path d="M4.5 2.5L4.5 5" stroke="#d6e4f0" strokeWidth="1.5" strokeLinecap="round" />
      <ellipse cx="4.75" cy="1.4" rx="0.85" ry="0.95" fill="#d6e4f0" />
      <path d="M4.6 3Q5.2 3.9 5.9 4.2" stroke="#c7d7e6" strokeWidth="0.5" strokeLinecap="round" fill="none" />
      <ellipse cx="4.65" cy="1.15" rx="0.62" ry="0.48" fill={passe('cerveau') || r.conscient ? '#ffc02e' : '#e6ab9b'} stroke="#9a5a4c" strokeWidth="0.04" />
      <path d="M4.45 1.6Q4.2 2.6 4.3 4.6" stroke={passe('moelle') ? '#ffc02e' : '#f0cf86'} strokeWidth="0.17" fill="none" />
      <path d={jambe.replace('M4.5 5.1', 'M4.3 4.6L4.5 5.1')} stroke={passe('nerf-sensitif') ? SENSITIF : '#a9c6e6'} strokeWidth="0.09" fill="none" />
      <path d="M4.36 4.6L4.6 5.1Q4.95 5.4 5.2 5.75" stroke={passe('nerf-moteur') ? MOTEUR : '#ecb3a6'} strokeWidth="0.09" fill="none" />
      <circle cx="5.3" cy="1.5" r="0.12" fill="#fff" stroke="#23405e" strokeWidth="0.05" />
      <path d="M5.2 1.55L4.9 1.45" stroke={passe('nerf-optique') ? SENSITIF : '#a9c6e6'} strokeWidth="0.07" />
      {epine ? <path d="M6.05 9.02L6.35 8.72L6.45 9.02ZM5.6 9H7" fill="#6d5034" stroke="#6d5034" strokeWidth="0.09" /> : <circle cx={r.bouge ? 9.3 : 7.2} cy={r.bouge ? 5.6 : 8.66} r="0.34" fill="#fff" stroke="#16203a" strokeWidth="0.07" />}
      {Object.entries(PTS).map(([id, [x, y]]) => {
        const k = m.suite.indexOf(id) + 1;
        return (
          <g key={id} onClick={() => actions.tracer(id)} style={{ cursor: 'pointer' }}>
            <circle cx={x} cy={y} r={0.26} fill={k ? '#0e7490' : '#ffffff'} fillOpacity={k ? 1 : 0.55} stroke="#0e7490" strokeWidth="0.05"><title>{ELEMENTS[id].nom}</title></circle>
            {k > 0 && <T x={x} y={y + 0.13} t={0.36} c="#fff">{k}</T>}
          </g>
        );
      })}
      <T x={0.5} y={0.7} a="start" t={0.44}>{m.t === null ? 'Avant le stimulus' : `${m.t} ms`}</T>
      {epine && r.conscient && <T x={6.9} y={1.3} t={0.46} c="#b3201a">« Aïe ! »</T>}
      <T x={13} y={0.95} t={0.42}>Frise du trajet</T>
      {etapes.map((e, i) => {
        const fait = t >= e.a;
        const la = t >= e.de && !fait;
        return (
          <g key={e.id} transform={`translate(10.1 ${1.3 + i * 1.12})`}>
            <rect width="5.7" height="0.98" rx="0.14" fill={fait ? '#dff3ea' : la ? '#fff1cc' : '#eef2f7'} stroke={la ? '#e0a100' : '#b9c7d8'} strokeWidth="0.05" />
            <T x={0.25} y={0.42} a="start" t={0.33}>{t >= e.de || m.suite.includes(e.id) ? ELEMENTS[e.id].nom : '?'}</T>
            <T x={0.25} y={0.8} a="start" t={0.29} g={500}>{t >= e.de ? `${ELEMENTS[e.id].role}, ${e.de} à ${e.a} ms` : 'message pas encore passé'}</T>
          </g>
        );
      })}
      <T x={12.95} y={8.45} t={0.27} g={600} c="#7a1f14">{epine ? `mouvement fini : ${r.trajet.fin} ms ; douleur sentie : ${r.trajet.conscience} ms` : `décision : ${r.trajet.conscience} ms ; mouvement fini : ${r.trajet.fin} ms`}</T>
    </>
  );
}
const patte = (s, plie) => (plie ? `M6.6 ${5 + 0.55 * s}Q7.6 ${5 + 1.9 * s} 6 ${5 + 1.8 * s}T7.1 ${5 + 2.5 * s}` : `M6.6 ${5 + 0.55 * s}Q5.2 ${5 + 1.3 * s} 4.1 ${5 + 1.35 * s}T2.2 ${5 + 2 * s}`);
function Grenouille({ m, r, actions }) {
  const p = r.patte;
  return (
    <>
      <rect x="0.6" y="1.2" width="11.4" height="7.6" rx="0.2" fill="#d2a56c" stroke="#8a5f30" strokeWidth="0.08" />
      {[1, -1].map((s) => {
        const plie = p && (s > 0 ? p.gauche : p.droite);
        return (
          <g key={s} onClick={() => actions.tester(s > 0 ? 'pince-g' : 'pince-d')} style={{ cursor: 'pointer' }}>
            <path d={patte(s, plie)} stroke="#7c9a45" strokeWidth="0.78" strokeLinecap="round" fill="none" />
            <path d={`M9.2 ${5 + 0.8 * s}L9.9 ${5 + 1.7 * s}L10.6 ${5 + 1.6 * s}`} stroke="#7c9a45" strokeWidth="0.42" strokeLinecap="round" fill="none" />
            <path d={patte(s, plie)} stroke="#ffe27a" strokeWidth="0.1" fill="none" strokeDasharray={s > 0 && m.coupe ? '1.1 0.5 20' : undefined} />
            {s > 0 && m.ether && <circle cx={plie ? 7.1 : 2.3} cy={5 + (plie ? 2.5 : 2)} r="0.5" fill="#fff" stroke="#b9c7d8" strokeWidth="0.05" />}
          </g>
        );
      })}
      <ellipse cx="8.2" cy="5" rx="2.2" ry="1.15" fill="#86a64c" stroke="#5c7630" strokeWidth="0.07" />
      <ellipse cx="10.2" cy="5" rx="1" ry="0.85" fill="#86a64c" stroke="#5c7630" strokeWidth="0.07" />
      {[1, -1].map((s) => <circle key={s} cx="10.3" cy={5 + 0.55 * s} r="0.22" fill="#e0be5a" stroke="#3a3a1a" strokeWidth="0.08" />)}
      <path d="M9.8 5H6.9" stroke={m.detruite ? '#8d8a84' : '#ffe27a'} strokeWidth="0.2" strokeDasharray={m.detruite ? '0.2 0.2' : undefined} />
      {[1, -1].map((s) => <path key={s} d={`M6.9 5L6.6 ${5 + 0.55 * s}`} stroke="#ffe27a" strokeWidth="0.1" />)}
      <T x={0.6} y={0.8} a="start" t={0.42}>{m.essai ? NOMS_ESSAI[m.essai].replace(/^./, (c) => c.toUpperCase()) : 'Touche une patte pour la pincer'}</T>
      {[['Patte gauche', p ? (p.gauche ? 'se plie' : 'immobile') : '?', p?.gauche], ['Patte droite', p ? (p.droite ? 'se plie' : 'immobile') : '?', p?.droite], ['Peau, pied gauche', m.ether ? 'endormie' : 'sensible', !m.ether], ['Nerf gauche', m.coupe ? 'coupé' : 'entier', !m.coupe], ['Moelle épinière', m.detruite ? 'détruite' : 'intacte', !m.detruite]].map(([a, b, ok], i) => (
        <g key={a} transform={`translate(12.3 ${1.4 + i * 1.45})`}>
          <rect width="3.4" height="1.25" rx="0.14" fill={ok ? '#dff3ea' : '#f6e5e1'} />
          <T x={1.7} y={0.48} t={0.32} g={600}>{a}</T>
          <T x={1.7} y={0.98} t={0.42} c={ok ? '#12693f' : '#a3281c'}>{b}</T>
        </g>
      ))}
    </>
  );
}
const TACHES = { 'moteur-pied': 'M7.5 1.35L8.2 1.3L8.45 2.3L7.75 2.45Z', 'moteur-main': 'M7.75 2.5L8.45 2.35L8.9 3.7L8.2 3.9Z', 'moteur-visage': 'M8.2 3.95L8.9 3.75L9.2 5L8.55 5.15Z', 'sensible-pied': 'M6.7 1.4L7.4 1.35L7.65 2.45L6.9 2.6Z', 'sensible-main': 'M6.9 2.65L7.65 2.5L8.1 3.9L7.35 4.1Z', 'sensible-visage': 'M7.35 4.15L8.1 3.95L8.45 5.15L7.75 5.3Z', vue: 'M2.5 4.2Q2.6 2.9 3.6 2.5L3.8 5.7Q2.7 5.6 2.5 4.2Z', ouie: 'M6.4 6.1Q7.7 5.6 9 5.75L8.9 6.4Q7.6 6.3 6.5 6.7Z', parole: 'M9.7 4Q10.7 3.6 11 4.5T10 5.2Q9.4 4.8 9.7 4Z', comprehension: 'M4.8 4.9Q5.9 4.4 6.3 5.2T5.4 6.2Q4.6 5.9 4.8 4.9Z' };
const TEINTE = { motrice: MOTEUR, sensitive: SENSITIF, langage: '#9a3df0' };
const CENTRE = { 'moteur-pied': [8, 1.95], 'moteur-main': [8.35, 3.15], 'moteur-visage': [8.75, 4.5], 'sensible-pied': [7.15, 2], 'sensible-main': [7.5, 3.3], 'sensible-visage': [7.9, 4.7], vue: [3.2, 4.1], ouie: [7.7, 6.2], parole: [10.2, 4.5], comprehension: [5.5, 5.4] };
function Cerveau({ m, r, actions }) {
  return (
    <>
      <path d="M2.4 4.4C2.3 2.4 4.5 1 7.2 1C10 1 12.4 2.4 12.3 4.6C12.2 5.6 11.4 5.8 10.6 5.8C10.4 7.2 8.6 7.5 7 7.1C5.8 6.9 5.2 6.5 4.6 6.3C3.2 6.5 2.5 5.7 2.4 4.4Z" fill="#ecc0b0" stroke="#8f4c45" strokeWidth="0.09" />
      <path d="M4.4 6.5Q3 6.7 3.2 7.6T5 8.3Q6 8 5.9 7Z" fill="#dc9f8e" stroke="#8f4c45" strokeWidth="0.07" />
      <path d="M5.9 7L6.2 9.2H6.9L6.7 7.1Z" fill="#e6c2ac" stroke="#8f4c45" strokeWidth="0.06" />
      <path d="M10.4 5.6Q8.8 5.3 7 5.5T5 4.4M7.5 1.2Q7.9 3.4 8.5 5.2M9.8 1.7Q10.4 2.6 10 3.4M4 2.4Q5 3.2 4.6 4.1M11.2 2.6Q10.9 3.2 11.6 3.8M6 1.4Q6 2.6 6.4 3.6" stroke="#8f4c45" strokeWidth="0.06" fill="none" />
      {Object.entries(TACHES).map(([id, d]) => {
        const vif = r.aires.includes(id);
        const vu = m.reperees.includes(id);
        const mort = m.outil === 'lesion' && m.aire === id;
        return <path key={id} d={d} onClick={() => actions.zone(id)} style={{ cursor: 'pointer' }} fill={mort ? '#2a1416' : TEINTE[AIRES[id].type]} fillOpacity={mort ? 0.9 : vif ? 0.85 : vu ? 0.38 : 0.1} stroke={vif || vu ? '#23162a' : '#8f4c45'} strokeWidth={vif ? 0.09 : 0.04} strokeDasharray={vif || vu ? undefined : '0.15 0.12'}><title>{vu ? AIRES[id].nom : 'Zone à explorer'}</title></path>;
      })}
      {[...new Set([...m.reperees, ...r.aires])].map((id) => { const [x, y] = CENTRE[id]; const droite = id.startsWith('moteur') || id === 'parole'; const X = id === 'vue' ? 1.7 : droite ? 14.2 : 1.7; const Y = { 'moteur-pied': 1.6, 'moteur-main': 2.6, 'moteur-visage': 6.9, parole: 4.4, 'sensible-pied': 1.1, 'sensible-main': 2.1, 'sensible-visage': 3.1, vue: 4.4, comprehension: 7.1, ouie: 8.1 }[id]; return <g key={id}><path d={`M${x} ${y}L${droite ? 13 : 2.9} ${Y - 0.12}`} stroke="#46546b" strokeWidth="0.035" /><T x={X} y={Y} t={0.34}>{COURT[id]}</T></g>; })}
      <T x={8} y={9.65} t={0.38} c="#7a1f14">{m.outil === 'imagerie' ? ACTIVITES[m.activite].nom : m.aire ? AIRES[m.aire].nom : 'Touche une zone du cerveau (hémisphère gauche, avant à droite)'}</T>
    </>
  );
}
const VUES = { trajet: Trajet, grenouille: Grenouille, cerveau: Cerveau };
export default function Vue2D({ store, actions }) {
  const m = useStore(store, (s) => s.montage);
  const r = useStore(store, (s) => s.resultat);
  const Vue = VUES[m.poste];
  return (
    <div className="fg2">
      <svg className="gf-feuille" viewBox="0 0 16 10" role="img" aria-label={r.message}>
        <rect width="16" height="10" fill="#fdfcf6" />
        <Vue m={m} r={r} actions={actions} />
      </svg>
    </div>
  );
}
