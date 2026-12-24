'use client';
// Énergie et effort (SVT 3e, L4) : énergie libérée en une journée ; retour au calme du cœur après l'effort.
import { useState } from 'react';
import { effort } from '@/lab-engine/models/effort/modele';
import { Cadre, Glissiere, Puces, Txt, f } from '@/components/pc/labo3e/cadre';

/** Énergie libérée par minute (kJ), élève de 60 kg : sommeil à 77 % du repos assis, le reste vient du modèle de l'atelier. */
const REPOS = effort(0, 0).energie;
const PAR_MINUTE = { sommeil: REPOS * 0.77, calme: REPOS, marche: effort(5, 0).energie, sport: effort(10, 0).energie };
const TEINTES = { sommeil: '#5b6fc0', calme: '#8fb8d8', marche: '#4aa56b', sport: '#e0702f' };
const NOMS = { sommeil: 'sommeil', calme: 'assis ou debout', marche: 'marche', sport: 'course' };
/** Énergie de 100 g de riz cuit, en kJ (repère arrondi). */
const RIZ = 540;
export const journee = (sommeil, marche, sport) => Object.entries({ sommeil, calme: 24 - sommeil - marche - sport, marche, sport }).map(([k, h]) => ({ k, h, kJ: h * 60 * PAR_MINUTE[k] }));
const part = (a, b, R, r) => { const p = (t, d) => `${(86 + d * Math.sin((t * Math.PI) / 12)).toFixed(1)} ${(104 - d * Math.cos((t * Math.PI) / 12)).toFixed(1)}`; const g = b - a > 12 ? 1 : 0; return `M${p(a, R)}A${R} ${R} 0 ${g} 1 ${p(b, R)}L${p(b, r)}A${r} ${r} 0 ${g} 0 ${p(a, r)}Z`; };
export function JourneeEnergie() {
  const [s, setS] = useState(9); const [m, setM] = useState(1); const [c, setC] = useState(0.5);
  const l = journee(s, m, c); const total = l.reduce((t, x) => t + x.kJ, 0); const debut = l.map((_, i) => l.slice(0, i).reduce((t, x) => t + x.h, 0));
  const [actif, dormi] = [l[2].kJ + l[3].kJ, l[0].kJ]; const L = (kJ) => (kJ / 7000) * 136;
  return (
    <Cadre
      vb="0 0 340 214"
      titre={`Énergie libérée en 24 heures : ${f(Math.round(total / 100) * 100, 0)} kJ`}
      ok={s >= 8 && m + c >= 1 ? 'oui' : 'non'}
      bilan={`En 24 heures, ton corps libère environ ${f(Math.round(total / 100) * 100, 0)} kJ, soit l’énergie de ${f((total / RIZ) * 0.1, 1)} kg de riz cuit. Même en dormant, il en libère ${f(Math.round(dormi / 100) * 100, 0)} kJ.${s < 8 ? ' Mais à ton âge, il faut dormir au moins huit heures.' : m + c < 1 ? ' Une heure de marche ou de sport par jour ferait du bien à ton cœur.' : actif > total / 3 ? ' Plus du tiers vient de la marche et de la course.' : ''}`}
      note="Valeurs arrondies pour un élève de 60 kg. Elles changent avec l’âge, la taille et la température."
      dessin={
        <>
          <rect width="340" height="214" fill="#fbfdff" />
          {l.map((x, i) => x.h > 0 && <path key={x.k} d={part(debut[i], debut[i] + Math.min(x.h, 23.99), 74, 44)} fill={TEINTES[x.k]} stroke="#fff" strokeWidth="1.6" />)}
          <Txt x={86} y={101}>24 heures</Txt><Txt x={86} y={117} p>{f(total / 1000, 1)} MJ</Txt>
          <Txt x={196} y={16} a="start" p>énergie libérée, en kJ</Txt>
          {l.map((x, i) => <g key={x.k}><Txt x={196} y={42 + i * 44} a="start" p>{NOMS[x.k]} ({f(x.h, 1)} h)</Txt><Txt x={332} y={42 + i * 44} a="end" p c="#10233f">{f(Math.round(x.kJ / 10) * 10, 0)}</Txt><rect x={196} y={48 + i * 44} width={Math.max(1.5, Math.min(136, L(x.kJ)))} height={16} rx={3} fill={TEINTES[x.k]} /></g>)}
        </>
      }
    >
      <Glissiere nom="Sommeil" texte={`${f(s, 1)} h`} v={s} min={5} max={11} pas={0.5} onChange={setS} />
      <Glissiere nom="Marche" texte={`${f(m, 1)} h`} v={m} min={0} max={4} pas={0.5} onChange={setM} />
      <Glissiere nom="Course à 10 km/h" texte={`${f(c, 1)} h`} v={c} min={0} max={2} pas={0.5} onChange={setC} />
    </Cadre>
  );
}

const EFFORTS = { marche: 'Marche rapide', course: 'Course', sprint: 'Course très rapide' };
const ELEVES = { entraine: { nom: 'élève entraîné', repos: 60, tau: 1.3, c: '#1f62d6', pic: { marche: 95, course: 145, sprint: 185 } }, non: { nom: 'élève non entraîné', repos: 78, tau: 2.8, c: '#c2341d', pic: { marche: 120, course: 178, sprint: 200 } } };
/** Rythme du cœur `t` minutes après l'arrêt : il se rapproche du repos, vite au début puis plus lentement. */
export const coeurApres = (qui, quoi, t) => { const e = ELEVES[qui]; return e.repos + (e.pic[quoi] - e.repos) * Math.exp(-t / e.tau); };
const [X, Y] = [(t) => 44 + t * 28, (b) => 180 - (b - 40) * 0.92];
const courbe = (qui, quoi) => Array.from({ length: 51 }, (_, i) => `${i ? 'L' : 'M'}${X(i * 0.2).toFixed(1)} ${Y(coeurApres(qui, quoi, i * 0.2)).toFixed(1)}`).join('');
export function RetourCalme() {
  const [q, setQ] = useState('course'); const [t, setT] = useState(2); const [a, b] = ['entraine', 'non'].map((k) => Math.round(coeurApres(k, q, t)));
  return (
    <Cadre
      vb="0 0 340 218"
      titre={`${EFFORTS[q]}, ${f(t, 1)} min après l’arrêt`}
      bilan={t === 0 ? `Juste à l’arrêt, le cœur de l’élève entraîné bat ${a} fois par minute, celui de l’élève non entraîné ${b} fois.` : `${f(t, 1)} min après l’arrêt : ${a} battements par minute pour l’élève entraîné, ${b} pour l’autre. ${a - 60 < 10 ? 'L’élève entraîné a presque retrouvé son calme.' : 'Les deux cœurs ralentissent, vite au début.'}`}
      note="Courbes moyennes et arrondies. Le cœur entraîné envoie plus de sang à chaque battement : il bat moins vite pour le même effort."
      dessin={
        <>
          <rect width="340" height="218" fill="#fbfdff" />
          {[50, 100, 150, 200].map((y) => <g key={y}><path d={`M${X(0)} ${Y(y)}H${X(10)}`} stroke="#d7e0ea" /><Txt x={38} y={Y(y) + 4} a="end" p>{y}</Txt></g>)}{[0, 2, 4, 6, 8, 10].map((x) => <Txt key={x} x={X(x)} y={194} p>{x}</Txt>)}<Txt x={X(10)} y={210} a="end" p>minutes après l’arrêt</Txt><Txt x={6} y={14} a="start" p>battements par minute</Txt>
          <path d={`M${X(0)} ${Y(40)}H${X(10)}`} stroke="#33445e" strokeWidth="1.3" /><path d={`M${X(t)} ${Y(205)}V${Y(40)}`} stroke="#10233f" strokeWidth="1.6" strokeDasharray="4 4" />
          {Object.entries(ELEVES).map(([k, e], i) => <g key={k}><path d={courbe(k, q)} fill="none" stroke={e.c} strokeWidth="3" /><path d={`M${X(0)} ${Y(e.repos)}H${X(10)}`} stroke={e.c} strokeDasharray="2 4" /><circle cx={X(t)} cy={Y(coeurApres(k, q, t))} r="5" fill={e.c} stroke="#fff" strokeWidth="1.5" /><path d={`M196 ${26 + i * 16}h16`} stroke={e.c} strokeWidth="3" /><Txt x={218} y={30 + i * 16} a="start" p c={e.c}>{e.nom}</Txt></g>)}
        </>
      }
    >
      <Puces nom="Effort" options={Object.entries(EFFORTS)} v={q} onChange={setQ} />
      <Glissiere nom="Temps après l’arrêt" texte={`${f(t, 1)} min`} v={t} min={0} max={10} pas={0.5} onChange={setT} />
    </Cadre>
  );
}
