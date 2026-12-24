'use client';
// Travail d'une force selon sa direction, puissance de deux machines qui font le même travail (PC 3e, P4).
import { useState } from 'react';
import { Cadre, Glissiere, Puces, Reglages, Txt, f } from './cadre';
import { Force } from './forces';

const MOTS = { 0: ['moteur', 'La force favorise le déplacement.'], 90: ['nul', 'La force est perpendiculaire au déplacement : elle ne travaille pas.'], 180: ['résistant', 'La force s’oppose au déplacement.'] };
export function TravailForce() {
  const [F, setF] = useState(40);
  const [l, setL] = useState(5);
  const [angle, setAngle] = useState('0');
  const s = { 0: 1, 90: 0, 180: -1 }[angle];
  const W = s * F * l;
  const x0 = 62;
  const x1 = x0 + l * 24;
  const barre = Math.abs(W) * 0.26;
  return (
    <Cadre
      titre="Une caisse se déplace vers la droite sous l’effet de plusieurs forces, dont F"
      ok={W > 0 ? 'oui' : W < 0 ? 'non' : undefined}
      bilan={`${s === 0 ? 'W = 0 J' : `W = ${s < 0 ? '−' : ''}${F} × ${l} = ${f(W)} J`} : travail ${MOTS[angle][0]}. ${MOTS[angle][1]}`}
      note="La caisse avance toujours vers la droite ; on ne calcule ici que le travail de la force F."
      dessin={
        <>
          <rect width="340" height="210" fill="#fdfcf6" />
          <path d="M0 128H340" stroke="#7a4d26" strokeWidth="3" />
          {Array.from({ length: 11 }, (_, i) => (
            <g key={i}>
              <path d={`M${x0 + i * 24} 128v6`} stroke="#475569" strokeWidth="1.2" />
              <Txt x={x0 + i * 24} y={146} p>{i}</Txt>
            </g>
          ))}
          <Txt x={326} y={146} a="end" p>m</Txt>
          <rect x={x0 - 22} y="88" width="44" height="40" fill="none" stroke="#94a3b8" strokeDasharray="4 3" />
          <rect x={x1 - 22} y="88" width="44" height="40" fill="#e2c08f" stroke="#7a4d26" strokeWidth="2" />
          <Force a={[x1 + (angle === '0' ? 22 : angle === '180' ? -22 : 0), angle === '90' ? 88 : 106]} l={F * 0.75} angle={Number(angle)} nom={`F = ${F} N`} />
          <path d={`M${x0} 158H${x1 - 6}`} stroke="#0e7490" strokeWidth="3" />
          <path d={`M${x1} 158l-10 -5v10z`} fill="#0e7490" />
          <Txt x={(x0 + x1) / 2} y={174} c="#0e7490">{`l = ${l} m`}</Txt>
          <path d="M170 190v14" stroke="#16203a" strokeWidth="1.5" />
          <rect x={W >= 0 ? 170 : 170 - barre} y="192" width={barre} height="10" fill={W >= 0 ? '#15a34a' : '#c9253a'} />
          <Txt x={20} y={202} a="start" c="#c9253a" p>résistant</Txt>
          <Txt x={320} y={202} a="end" c="#15803d" p>moteur</Txt>
        </>
      }
    >
      <Reglages>
        <Glissiere nom="Force F" texte={`${F} N`} v={F} min={10} max={60} pas={10} onChange={setF} />
        <Glissiere nom="Déplacement l" texte={`${l} m`} v={l} min={1} max={10} onChange={setL} />
        <Puces nom="Direction de la force" options={[['0', 'même sens'], ['90', 'perpendiculaire'], ['180', 'sens contraire']]} v={angle} onChange={setAngle} />
      </Reglages>
    </Cadre>
  );
}
/** Deux machines soulèvent la même charge : même travail, puissances différentes. */
export function Puissance() {
  const [m, setM] = useState(20);
  const [h, setH] = useState(10);
  const [tA, setA] = useState(40);
  const [tB, setB] = useState(10);
  const W = m * 10 * h;
  const [PA, PB] = [W / tA, W / tB];
  const maxP = Math.max(PA, PB);
  const [y0, k] = [186, 14.5];
  const col = (x, nom, t, P, c) => (
    <g>
      <rect x={x - 34} y={y0 - h * k - 14} width="68" height="7" fill="#7a4d26" />
      <path d={`M${x} ${y0 - h * k - 8}V${y0 - h * k + 4}`} stroke="#475569" strokeWidth="1.5" />
      <rect x={x - 15} y={y0 - h * k + 4} width="30" height="20" rx="3" fill={c} />
      <Txt x={x} y={y0 - h * k + 18} c="#ffffff" p>{`${m} kg`}</Txt>
      <path d={`M${x} ${y0 - 4}V${y0 - h * k + 34}`} stroke={c} strokeWidth="2" strokeDasharray="4 3" />
      <path d={`M${x} ${y0 - h * k + 26}l-5 9h10z`} fill={c} />
      <Txt x={x} y={y0 + 16} c={c}>{`${nom} : ${t} s`}</Txt>
      <rect x={x + 44} y={y0 - (P / maxP) * 110} width="22" height={(P / maxP) * 110} fill={c} opacity="0.85" />
      <Txt x={x + 55} y={y0 - (P / maxP) * 110 - 7} c={c}>{`${f(P)} W`}</Txt>
    </g>
  );
  return (
    <Cadre
      titre="Deux machines montent la même charge à la même hauteur"
      bilan={`Travail de chaque machine : ${m * 10} × ${h} = ${f(W)} J. ${PA === PB ? 'Même durée, même puissance.' : `La machine ${PA > PB ? 'A' : 'B'} est la plus puissante : elle fait le même travail en moins de temps.`}`}
      note="g = 10 N/kg. Chaque machine soulève la charge à vitesse constante."
      dessin={
        <>
          <rect width="340" height="210" fill="#fdfcf6" />
          <path d={`M0 ${y0}H340`} stroke="#7a4d26" strokeWidth="3" />
          {col(70, 'A', tA, PA, '#1f6fe0')}
          {col(220, 'B', tB, PB, '#e8590c')}
          <path d={`M14 ${y0}V${y0 - h * k + 24}`} stroke="#0e7490" strokeWidth="2" />
          <Txt x={18} y={y0 - (h * k) / 2 + 12} a="start" c="#0e7490" p>{`${h} m`}</Txt>
        </>
      }
    >
      <Reglages>
        <Glissiere nom="Masse soulevée" texte={`${m} kg`} v={m} min={10} max={60} pas={10} onChange={setM} />
        <Glissiere nom="Hauteur" texte={`${h} m`} v={h} min={2} max={11} onChange={setH} />
        <Glissiere nom="Durée de la machine A" texte={`${tA} s`} v={tA} min={5} max={60} pas={5} onChange={setA} />
        <Glissiere nom="Durée de la machine B" texte={`${tB} s`} v={tB} min={5} max={60} pas={5} onChange={setB} />
      </Reglages>
    </Cadre>
  );
}
