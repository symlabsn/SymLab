'use client';
// Aide à l'immunité (SVT 3e, L10) : vaccination de cent enfants ; anticorps du bébé, de la naissance à douze mois.
import { useMemo, useState } from 'react';
import { alea } from '@/lab-engine/web/svt3d/bruit';
import { Cadre, Glissiere, Puces, Txt, f } from '@/components/pc/labo3e/cadre';

const COTE = 10; const N = COTE * COTE;
/** Ordre de vaccination tiré au hasard, toujours le même pour un village donné ; le premier malade n'est jamais vacciné. */
function ordre(village) {
  const r = alea(village * 17 + 5); const l = Array.from({ length: N }, (_, i) => i).filter((i) => i !== 44);
  for (let i = l.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [l[i], l[j]] = [l[j], l[i]]; }
  return l;
}
/** Le microbe passe d'un enfant à ses voisins de gauche, de droite, du dessus et du dessous, sauf s'ils sont vaccinés. */
export function epidemie(vaccines, depart = 44) {
  const vus = new Set([depart]); const file = [depart];
  while (file.length) { const i = file.shift(); const [x, y] = [i % COTE, Math.floor(i / COTE)]; for (const [a, b] of [[x - 1, y], [x + 1, y], [x, y - 1], [x, y + 1]]) { const j = b * COTE + a; if (a < 0 || b < 0 || a >= COTE || b >= COTE || vus.has(j) || vaccines.has(j)) continue; vus.add(j); file.push(j); } }
  return vus;
}
export function VillageVaccine() {
  const [n, setN] = useState(20); const [v, setV] = useState('1'); const l = useMemo(() => ordre(+v), [v]);
  const vaccines = useMemo(() => new Set(l.slice(0, n)), [l, n]); const malades = useMemo(() => epidemie(vaccines), [vaccines]); const epargnes = N - n - malades.size;
  return (
    <Cadre
      vb="0 0 340 226"
      titre={`Village ${v} : ${n} enfants vaccinés sur 100, ${malades.size} malades`}
      ok={malades.size <= 10 ? 'oui' : 'non'}
      bilan={epargnes > 0 ? `${malades.size} malade${malades.size > 1 ? 's' : ''}. ${epargnes} enfant${epargnes > 1 ? 's' : ''} non vacciné${epargnes > 1 ? 's sont épargnés' : ' est épargné'} : les vaccinés autour d’eux arrêtent le microbe.` : `${malades.size} malade${malades.size > 1 ? 's' : ''} : ${n === 0 ? 'rien n’arrête le microbe' : 'tous les enfants non vaccinés sont touchés'}.`}
      note="Modèle simplifié : un enfant contamine toujours ses quatre voisins, et le vaccin protège à chaque fois. Le premier malade est entouré en noir."
      dessin={
        <>
          <rect width="340" height="226" fill="#f4f8fd" />
          {Array.from({ length: N }, (_, i) => { const x = 22 + (i % COTE) * 21; const y = 20 + Math.floor(i / COTE) * 20.6; const c = vaccines.has(i) ? '#1f62d6' : malades.has(i) ? '#c8341c' : '#f0b429'; return <g key={i}><circle cx={x} cy={y - 3.4} r="3.9" fill={c} /><path d={`M${x - 6.4} ${y + 8.4}a6.4 7.4 0 0 1 12.8 0z`} fill={c} />{i === 44 && <circle cx={x} cy={y + 1} r="10.6" fill="none" stroke="#10233f" strokeWidth="1.8" />}</g>; })}
          {[['#1f62d6', n, 'vaccinés'], ['#c8341c', malades.size, 'malades'], ['#f0b429', epargnes, 'épargnés']].map(([c, k, t], i) => <g key={t}><rect x="238" y={24 + i * 62} width="94" height="50" rx="8" fill="#fff" stroke={c} strokeWidth="2" /><text x="285" y={48 + i * 62} fontSize="20" fontWeight="800" textAnchor="middle" fill="#10233f">{k}</text><Txt x={285} y={65 + i * 62} p>{t}</Txt></g>)}
        </>
      }
    >
      <Glissiere nom="Enfants vaccinés" texte={`${n} sur 100`} v={n} min={0} max={95} pas={5} onChange={setN} />
      <Puces visible nom="Village" options={[['1', '1'], ['2', '2'], ['3', '3']]} v={v} onChange={setV} />
    </Cadre>
  );
}
/** Anticorps en g/L : ceux de la mère diminuent de moitié chaque mois, ceux du bébé augmentent peu à peu. */
export const mere = (t) => 10 * 0.5 ** t;
export const bebe = (t) => 7 * (1 - Math.exp(-t / 6));
const REPERE = 4.5;
export function AnticorpsBebe() {
  const [t, setT] = useState(0); const [a, b] = [mere(t), bebe(t)]; const X = (x) => 42 + x * 23.5; const Y = (y) => 178 - y * 15; const trait = (g) => Array.from({ length: 61 }, (_, i) => `${i ? 'L' : 'M'}${X(i / 5).toFixed(1)} ${Y(g(i / 5)).toFixed(1)}`).join('');
  const seul = b >= REPERE; const fragile = a + b < REPERE;
  return (
    <Cadre
      vb="0 0 340 214"
      titre={`À ${f(t, 1)} mois : ${f(a, 1)} g/L reçus de la mère et ${f(b, 1)} g/L fabriqués par le bébé`}
      ok={fragile ? 'non' : 'oui'}
      bilan={seul ? 'Le bébé fabrique maintenant assez d’anticorps tout seul : son immunité est active.' : fragile ? 'Période fragile : les anticorps de la mère disparaissent, et le bébé n’en fabrique pas encore assez.' : t < 1 ? 'Le bébé est protégé par les anticorps de sa mère : c’est une immunité passive.' : 'Les anticorps de la mère diminuent, ceux du bébé augmentent.'}
      note={`Courbes simplifiées. Repère choisi pour l’exercice : ${f(REPERE, 1)} g/L. C’est une des raisons pour lesquelles les premiers vaccins se font dès les premières semaines.`}
      dessin={
        <>
          <rect width="340" height="214" fill="#fbfdff" /><path d={`M${X(2)} ${Y(10)}H${X(4.9)}V${Y(0)}H${X(2)}Z`} fill="#fde6dd" />
          {[0, 2, 4, 6, 8, 10].map((y) => <g key={y}><path d={`M${X(0)} ${Y(y)}H${X(12)}`} stroke="#d7e0ea" strokeWidth="1" /><Txt x={35} y={Y(y) + 4} a="end" p>{y}</Txt></g>)}{[0, 2, 4, 6, 8, 10, 12].map((x) => <Txt key={x} x={X(x)} y={193} p>{x}</Txt>)}<Txt x={X(12)} y={208} a="end" p>âge (mois)</Txt><Txt x={10} y={14} a="start" p>anticorps (g/L)</Txt>
          <path d={`M${X(0)} ${Y(REPERE)}H${X(12)}`} stroke="#b57d00" strokeWidth="1.8" strokeDasharray="6 4" /><path d={trait((x) => mere(x) + bebe(x))} fill="none" stroke="#1f8f52" strokeWidth="3" /><path d={trait(mere)} fill="none" stroke="#b0308a" strokeWidth="2.6" /><path d={trait(bebe)} fill="none" stroke="#1f62d6" strokeWidth="2.6" />
          <path d={`M${X(t)} ${Y(10.2)}V${Y(0)}`} stroke="#10233f" strokeWidth="1.6" />{[[a, '#b0308a'], [b, '#1f62d6'], [a + b, '#1f8f52']].map(([y, c]) => <circle key={c} cx={X(t)} cy={Y(y)} r="5" fill={c} stroke="#fff" strokeWidth="1.4" />)}
          {[['total', '#1f8f52'], ['reçus de la mère', '#b0308a'], ['fabriqués par le bébé', '#1f62d6']].map(([n, c], i) => <g key={n}><rect x="196" y={26 + i * 15} width="12" height="5" rx="2.5" fill={c} /><Txt x={213} y={32 + i * 15} a="start" p>{n}</Txt></g>)}
        </>
      }
    >
      <Glissiere nom="Âge du bébé" texte={`${f(t, 1)} mois`} v={t} min={0} max={12} pas={0.5} onChange={setT} />
    </Cadre>
  );
}
