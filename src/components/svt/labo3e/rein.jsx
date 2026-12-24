'use client';
// Rein (SVT 3e, L6) : glucose filtré, repris ou rejeté selon la glycémie ; volume et couleur de l'urine selon la boisson et la sueur.
import { useState } from 'react';
import { Cadre, Glissiere, Txt, f } from '@/components/pc/labo3e/cadre';
import { AUTRES_PERTES, EAU_ALIMENTS, FILTRE_JOUR, REPRISE_MAX, UREE_JOUR, bilanEau, teinteUrine } from '@/lab-engine/models/rein/modele';

const mel = (a, b, k) => { const p = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16)); const [x, y] = [p(a), p(b)]; return `rgb(${x.map((v, i) => Math.round(v + (y[i] - v) * k)).join(',')})`; };
const urine = (k) => (k < 0.5 ? mel('#f8ec9c', '#f2c21e', k * 2) : mel('#f2c21e', '#b5600a', k * 2 - 1));
export function SeuilGlucose() {
  const [g, setG] = useState(1);
  const filtre = FILTRE_JOUR * g; const repris = Math.min(REPRISE_MAX, filtre); const reste = filtre - repris;
  const X = (v) => 46 + (v / 4) * 200; const Y = (v) => 168 - (v / 720) * 140;
  return (
    <Cadre
      vb="0 0 340 200"
      titre="Quand le glucose passe dans l’urine"
      ok={reste > 0.5 ? 'non' : 'oui'}
      bilan={reste > 0.5 ? `${f(g, 1)} g/L : ${f(filtre, 0)} g filtrés, ${f(repris, 0)} g repris. Il reste ${f(reste, 0)} g de glucose dans l’urine.` : `${f(g, 1)} g/L : ${f(filtre, 0)} g filtrés, ${f(repris, 0)} g repris. Pas de glucose dans l’urine.`}
      note="En un jour. Les tubes ne peuvent pas reprendre plus de 324 g : c’est atteint pour 1,8 g/L dans le plasma."
      dessin={
        <>
          <rect width="340" height="200" fill="#fdf6ee" />
          <path d={`M${X(1.8)} ${Y(324)}L${X(4)} ${Y(720)}V${Y(324)}Z`} fill="#f6cfa8" />
          {[0, 200, 400, 600].map((v) => <g key={v}><path d={`M46 ${Y(v)}H246`} stroke="#d8cdbf" strokeWidth=".7" /><text x="42" y={Y(v) + 3} fontSize="9" textAnchor="end" fill="#16203a">{v}</text></g>)}
          {[0, 1, 2, 3, 4].map((v) => <text key={v} x={X(v)} y="180" fontSize="9" textAnchor="middle" fill="#16203a">{v}</text>)}
          <Txt x={146} y={193} p>glucose du plasma (g/L)</Txt><text x="46" y="16" fontSize="9.5" fontWeight="700" fill="#16203a">g par jour</text>
          <path d={`M${X(0)} ${Y(0)}L${X(4)} ${Y(720)}`} stroke="#d2622f" strokeWidth="2.4" /><path d={`M${X(0)} ${Y(0)}L${X(1.8)} ${Y(324)}H${X(4)}`} stroke="#1f8f45" strokeWidth="2.4" fill="none" />
          <text x={X(2.55)} y={Y(560)} fontSize="9.5" fontWeight="800" fill="#b04a1b" textAnchor="end">filtré</text><text x={X(3.95)} y={Y(324) + 12} fontSize="9.5" fontWeight="800" fill="#1f8f45" textAnchor="end">repris</text>
          <path d={`M${X(g)} ${Y(0)}V${Y(filtre)}`} stroke="#16203a" strokeDasharray="4 3" /><circle cx={X(g)} cy={Y(filtre)} r="4" fill="#d2622f" /><circle cx={X(g)} cy={Y(repris)} r="4" fill="#1f8f45" />
          <path d="M272 66V160Q272 168 280 168H312Q320 168 320 160V66" fill="#fff" stroke="#16203a" strokeWidth="1.6" /><path d="M273.5 100H318.5V160Q318.5 166.5 312 166.5H280Q273.5 166.5 273.5 160Z" fill="#f5d75c" />
          {Array.from({ length: Math.round(reste / 12) }, (_, i) => <circle key={i} cx={279 + ((i * 11) % 36)} cy={106 + ((i * 17) % 56)} r="2.6" fill="#2f6fd0" />)}<Txt x={296} y={182} p>urine</Txt><text x="296" y="58" fontSize="10" fontWeight="800" textAnchor="middle" fill={reste > 0.5 ? '#c23a12' : '#1f8f45'}>{`${f(reste, 0)} g`}</text>
        </>
      }
    >
      <Glissiere nom="Glucose du plasma" texte={`${f(g, 1)} g/L`} v={g} min={0.6} max={4} pas={0.1} onChange={setG} />
    </Cadre>
  );
}
export function BoireSuer() {
  const [boisson, setB] = useState(1.5);
  const [sueur, setS] = useState(0.4);
  const b = bilanEau({ boisson, sueur, reins: 'sains', jours: 0 }); const manque = b.urine - b.reste; const k = teinteUrine(UREE_JOUR / b.urine); const H = (v) => v * 17;
  const pile = (l, x) => { let y = 162; return l.map(([n, v, c]) => { y -= H(v); return <g key={n}><rect x={x} y={y} width="40" height={H(v)} fill={c} stroke="#16203a" strokeWidth=".7" /><text x={x < 100 ? x - 4 : x + 44} y={y + H(v) / 2 + 3} fontSize="9" fontWeight="700" fill="#16203a" textAnchor={x < 100 ? 'end' : 'start'}>{`${n} ${f(v, 1)}`}</text></g>; }); };
  return (
    <Cadre
      vb="0 0 340 200"
      titre="Boire, transpirer, uriner"
      ok={manque > 0.01 ? 'non' : 'oui'}
      bilan={manque > 0.01 ? `Il manque ${f(manque, 1)} L d’eau par jour : les reins ne peuvent pas rejeter moins de ${f(b.urine, 1)} L. Il faut boire davantage.` : `Urine : ${f(b.urine, 1)} L, ${k < 0.2 ? 'claire' : k < 0.55 ? 'jaune' : 'foncée'}. L’eau du corps ne change pas.`}
      note="Volumes d’un jour, en litres, pour un adulte. Les reins rejettent juste ce qui est en trop."
      dessin={
        <>
          <rect width="340" height="200" fill="#eef6fc" />
          <path d="M20 162H238" stroke="#16203a" strokeWidth="1.4" />
          {pile([['boisson', boisson, '#4aa8e8'], ['aliments', EAU_ALIMENTS, '#6cc08a']], 76)}{pile([['souffle, selles', AUTRES_PERTES, '#b9c6d6'], ['sueur', sueur, '#7fd6e6'], ['urine', b.urine, urine(k)]], 124)}
          <Txt x={96} y={176} p>eau reçue</Txt><Txt x={146} y={190} p>eau perdue</Txt>
          <path d="M262 74V158Q262 168 272 168H312Q322 168 322 158V74" fill="#fff" stroke="#16203a" strokeWidth="1.8" /><path d={`M263.5 ${165 - Math.min(88, b.urine * 17)}H320.5V158Q320.5 166.5 312 166.5H272Q263.5 166.5 263.5 158Z`} fill={urine(k)} />
          <Txt x={292} y={182} p>urine d’un jour</Txt>
          <circle cx="292" cy="34" r="15" fill="#ffc531" opacity={0.25 + sueur * 0.18} /><circle cx="292" cy="34" r="11" fill="#ffb01a" opacity={0.25 + sueur * 0.18} />
        </>
      }
    >
      <Glissiere nom="Boisson" texte={`${f(boisson, 1)} L`} v={boisson} min={0.5} max={5} pas={0.5} onChange={setB} />
      <Glissiere nom="Sueur" texte={`${f(sueur, 1)} L`} v={sueur} min={0.2} max={3.6} pas={0.2} onChange={setS} />
    </Cadre>
  );
}
