'use client';
// Échelle de pH, couleurs du BBT et du papier pH ; neutralisation ion par ion (PC 3e, C2).
import { useState } from 'react';
import { Cadre, Glissiere, Puces, Reglages, Txt, f } from './cadre';

const PAPIER = ['#d7263d', '#e2432d', '#ee6a24', '#f58f20', '#f8b31f', '#f3d42b', '#a9c938', '#5cae4a', '#2f9a72', '#25839b', '#2767b4', '#3a4fae', '#4b3a9c', '#5a2b85'];
const REPERES = [[2.3, 'citron'], [5.6, 'pluie'], [7, 'eau'], [9.8, 'savon'], [12.4, 'eau de chaux']];
const Ion = ({ x, y, H, o = 1 }) => (
  <g opacity={o}>
    <circle cx={x} cy={y} r="8" fill={H ? '#d2281e' : '#1b55c8'} />
    <text x={x} y={y + 3} fontSize="8" fontWeight="800" textAnchor="middle" fill="#fff">{H ? 'H⁺' : 'OH⁻'}</text>
  </g>
);
export function EchellePH() {
  const [pH, setPH] = useState(2.3);
  const bbt = pH < 6 ? ['jaune', '#f4c81a'] : pH <= 7.6 ? ['vert', '#2f9e44'] : ['bleu', '#1b55c8'];
  const nature = pH < 6.95 ? 'acide' : pH > 7.05 ? 'basique' : 'neutre';
  const X = (p) => 20 + ((p - 1) / 13) * 300;
  const n = Math.min(12, Math.round(Math.abs(pH - 7) * 2));
  const proche = REPERES.find(([p]) => Math.abs(p - pH) < 0.25);
  return (
    <Cadre
      titre={`Solution de pH ${f(pH, 1)} : ${nature}, BBT ${bbt[0]}`}
      bilan={`pH = ${f(pH, 1)} : solution ${nature}${proche ? `, comme ${proche[1] === 'pluie' ? 'la pluie propre' : proche[1] === 'citron' ? 'le jus de citron' : proche[1] === 'savon' ? 'l’eau savonneuse' : proche[1] === 'eau' ? 'l’eau pure' : 'l’eau de chaux'}` : ''}. BBT ${bbt[0]}.`}
      note={nature === 'neutre' ? 'Ions H⁺ et OH⁻ en quantités égales, très petites.' : pH < 7 ? 'Les ions H⁺ sont en excès. Une unité de pH en moins : dix fois plus d’ions H⁺ par litre.' : 'Les ions OH⁻ sont en excès. Une unité de pH en plus : dix fois plus d’ions OH⁻ par litre.'}
      dessin={
        <>
          <rect width="340" height="210" fill="#fdfcf6" />
          {PAPIER.map((c, i) => <rect key={c} x={X(i + 1) - 11.5} y="34" width="23.1" height="22" fill={c} />)}
          {[1, 7, 14].map((p) => <Txt key={p} x={X(p)} y={70} p>{p}</Txt>)}
          {REPERES.map(([p, t]) => (
            <g key={t}>
              <path d={`M${X(p)} 24v8`} stroke="#16203a" strokeWidth="1.4" />
              <Txt x={X(p)} y={20} p>{t}</Txt>
            </g>
          ))}
          <path d={`M${X(pH)} 58l-7 12h14z`} fill="#16203a" />
          <path d="M40 92V168Q40 186 58 186T76 168V92" fill={bbt[1]} opacity="0.85" />
          <path d="M40 80V168Q40 186 58 186T76 168V80" fill="none" stroke="#5b7ea6" strokeWidth="3" />
          <Txt x={58} y={203} p>BBT</Txt>
          <rect x="112" y="86" width="22" height="98" fill="#e8c65a" />
          <rect x="112" y="150" width="22" height="34" fill={PAPIER[Math.min(14, Math.max(1, Math.round(pH))) - 1]} />
          <Txt x={123} y={203} p>papier pH</Txt>
          <rect x="172" y="86" width="150" height="98" rx="10" fill="#eef5fb" stroke="#8a96ab" />
          {nature === 'neutre' ? <><Ion x={225} y={135} H /><Ion x={268} y={135} /></> : Array.from({ length: n + 1 }, (_, i) => <Ion key={i} x={190 + (i % 5) * 28} y={104 + Math.floor(i / 5) * 30} H={pH < 7} />)}
          <Txt x={247} y={203} p>ions en excès</Txt>
        </>
      }
    >
      <Reglages>
        <Glissiere nom="pH de la solution" texte={f(pH, 1)} v={pH} min={1} max={14} pas={0.1} onChange={(v) => setPH(Math.round(v * 10) / 10)} />
      </Reglages>
    </Cadre>
  );
}

export function Neutralisation() {
  const [va, setVa] = useState(20);
  const [vb, setVb] = useState(10);
  const [ca, setCa] = useState(0.1);
  const [cb, setCb] = useState(0.1);
  // Un jeton pour 0,5 mmol.
  const [nH, nO] = [Math.round(ca * va * 100) / 100, Math.round(cb * vb * 100) / 100];
  const [jH, jO] = [Math.round(nH * 2), Math.round(nO * 2)];
  const paires = Math.min(jH, jO);
  const etat = nH > nO ? 'acide' : nH < nO ? 'basique' : 'neutre';
  const c = { acide: '#f4c81a', neutre: '#2f9e44', basique: '#1b55c8' }[etat];
  return (
    <Cadre
      titre={`${va} mL d’acide à ${f(ca, 2)} mol/L et ${vb} mL de soude à ${f(cb, 2)} mol/L : mélange ${etat}`}
      ok={etat === 'neutre' ? 'oui' : 'non'}
      bilan={etat === 'neutre' ? `H⁺ : ${f(nH, 2)} mmol ; OH⁻ : ${f(nO, 2)} mmol. Mélange neutre : tout a réagi.` : `H⁺ : ${f(nH, 2)} mmol ; OH⁻ : ${f(nO, 2)} mmol. Il reste ${f(Math.abs(nH - nO), 2)} mmol de ${nH > nO ? 'H⁺' : 'OH⁻'} : mélange ${etat}.`}
      note="Chaque paire H⁺ + OH⁻ donne une molécule d’eau. On compare les quantités de matière, pas les volumes."
      dessin={
        <>
          <rect width="340" height="210" fill="#fdfcf6" />
          <Txt x={12} y={22} a="start">Acide : H⁺</Txt>
          <Txt x={12} y={136} a="start">Soude : OH⁻</Txt>
          {Array.from({ length: jH }, (_, i) => <Ion key={`h${i}`} x={22 + i * 24} y={42} H o={i < paires ? 0.45 : 1} />)}
          {Array.from({ length: jO }, (_, i) => <Ion key={`o${i}`} x={22 + i * 24} y={112} o={i < paires ? 0.45 : 1} />)}
          {Array.from({ length: paires }, (_, i) => (
            <g key={`p${i}`}>
              <path d={`M${22 + i * 24} 52V102`} stroke="#0e7490" strokeWidth="2" strokeDasharray="4 3" />
              <circle cx={22 + i * 24} cy="77" r="9.5" fill="#d6eef7" stroke="#0e7490" />
              <text x={22 + i * 24} y="80" fontSize="7.4" fontWeight="800" textAnchor="middle" fill="#0e7490">H₂O</text>
            </g>
          ))}
          <rect x="22" y={196 - (va + vb) * 0.78} width="76" height={(va + vb) * 0.78} fill={c} opacity="0.85" />
          <path d="M19 146V198H101V146" fill="none" stroke="#5b7ea6" strokeWidth="3" />
          <Txt x={118} y={160} a="start">{`Mélange ${etat}`}</Txt>
          <Txt x={118} y={180} a="start" p>{`BBT ${{ acide: 'jaune', neutre: 'vert', basique: 'bleu' }[etat]}, volume ${va + vb} mL`}</Txt>
          <Txt x={118} y={196} a="start" p>1 jeton : 0,5 mmol d’ions</Txt>
        </>
      }
    >
      <Puces nom="Concentration de l’acide" options={[[0.05, '0,05 mol/L'], [0.1, '0,1 mol/L'], [0.2, '0,2 mol/L']]} v={ca} onChange={setCa} />
      <Puces nom="Concentration de la soude" options={[[0.05, '0,05 mol/L'], [0.1, '0,1 mol/L'], [0.2, '0,2 mol/L']]} v={cb} onChange={setCb} />
      <Reglages>
        <Glissiere nom="Volume d’acide" texte={`${va} mL`} v={va} min={10} max={30} pas={10} onChange={setVa} />
        <Glissiere nom="Volume de soude" texte={`${vb} mL`} v={vb} min={10} max={30} pas={10} onChange={setVb} />
      </Reglages>
    </Cadre>
  );
}
