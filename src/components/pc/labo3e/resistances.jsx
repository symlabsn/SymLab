'use client';
// Résistance d'un fil selon sa longueur, sa section et sa matière ; associations de deux résistances (PC 3e, P6).
import { useState } from 'react';
import { Cadre, Glissiere, Puces, Reglages, Txt, f } from './cadre';

/** Résistance (Ω) d'un fil de 1 m et de 1 mm² de section, et couleur. */
const METAUX = { cuivre: ['Cuivre', 0.017, '#c46a35'], aluminium: ['Aluminium', 0.028, '#b9c0c8'], fer: ['Fer', 0.1, '#6b7078'], nichrome: ['Nichrome', 1.1, '#8a8f6a'] };
export function FilResistant() {
  const [metal, setMetal] = useState('nichrome');
  const [l, setL] = useState(4);
  const [s, setS] = useState(1);
  const [nom, ro, c] = METAUX[metal];
  const R = (ro * l) / s;
  const e = 5 + Math.sqrt(s) * 9;
  const x1 = 34 + l * 27;
  // Position de l'aiguille : échelle logarithmique de 0,01 à 100 Ω.
  const k = Math.min(1, Math.max(0, (Math.log10(R) + 2) / 4));
  return (
    <Cadre
      titre="Un fil métallique relié à un ohmmètre"
      bilan={`${nom}, ${l} m, ${f(s)} mm² : R = ${f(R, 3)} Ω.`}
      note="Doubler la longueur double la résistance ; doubler la section la divise par deux. Échelle de l’ohmmètre : chaque division est dix fois plus grande que la précédente."
      dessin={
        <>
          <rect width="340" height="210" fill="#fdfcf6" />
          <rect x="34" y={58 - e / 2} width={x1 - 34} height={e} fill={c} />
          <ellipse cx="34" cy="58" rx={e * 0.32} ry={e / 2} fill={c} />
          <ellipse cx={x1} cy="58" rx={e * 0.32} ry={e / 2} fill={c} stroke="#16203a" strokeWidth="1.2" />
          <path d={`M34 ${84}H${x1}`} stroke="#0e7490" strokeWidth="1.6" />
          <path d={`M34 79v10M${x1} 79v10`} stroke="#0e7490" strokeWidth="1.6" />
          <Txt x={(34 + x1) / 2} y={101} c="#0e7490">{`${l} m`}</Txt>
          <Txt x={x1} y={58 - e / 2 - 8} p>{`section ${f(s)} mm²`}</Txt>
          <path d={`M34 58C10 90 40 150 118 158M${x1} 58C340 100 300 150 222 158`} stroke="#23272d" strokeWidth="2" fill="none" />
          <rect x="108" y="116" width="124" height="86" rx="8" fill="#f1b92e" stroke="#16203a" strokeWidth="2" />
          <rect x="116" y="123" width="108" height="54" rx="4" fill="#fdfcf6" stroke="#16203a" />
          <path d="M128 168A46 40 0 0 1 212 168" stroke="#16203a" strokeWidth="1.4" fill="none" />
          {['0,01', '0,1', '1', '10', '100'].map((t, i) => {
            const a = Math.PI * (0.92 - (i / 4) * 0.84);
            return <g key={t}><path d={`M${170 + Math.cos(a) * 43} ${172 - Math.sin(a) * 38}l${Math.cos(a) * 5} ${-Math.sin(a) * 5}`} stroke="#16203a" strokeWidth="1.4" /></g>;
          })}
          <path d={`M170 174L${170 + Math.cos(Math.PI * (0.92 - k * 0.84)) * 42} ${174 - Math.sin(Math.PI * (0.92 - k * 0.84)) * 38}`} stroke="#d2281e" strokeWidth="2.4" />
          <Txt x={170} y={195}>{`${f(R, 3)} Ω`}</Txt>
        </>
      }
    >
      <Reglages>
        <Puces nom="Matière" options={Object.entries(METAUX).map(([k2, v]) => [k2, v[0]])} v={metal} onChange={setMetal} />
        <Glissiere nom="Longueur" texte={`${l} m`} v={l} min={1} max={10} onChange={setL} />
        <Glissiere nom="Section" texte={`${f(s)} mm²`} v={s} min={0.5} max={4} pas={0.5} onChange={setS} />
      </Reglages>
    </Cadre>
  );
}
const Resistor = ({ x, y, nom, v }) => (
  <g>
    <rect x={x - 26} y={y - 10} width="52" height="20" fill="#fdfcf6" stroke="#16203a" strokeWidth="2.5" />
    <Txt x={x} y={y - 16}>{`${nom} = ${v} Ω`}</Txt>
  </g>
);
const Fleche = ({ x, y, r = 0, i }) => <path d="M7 0L-5 -6V6Z" fill="#e8590c" transform={`translate(${x} ${y}) rotate(${r}) scale(${Math.min(1.5, 0.6 + i)})`} />;
/** « = » si l'arrondi à `d` décimales est exact, « ≈ » sinon. */
const sig = (x, d) => (Math.abs(x - Number(x.toFixed(d))) < 1e-9 ? '=' : '≈');
export function Association() {
  const [mode, setMode] = useState('derivation');
  const [R1, set1] = useState(60);
  const [R2, set2] = useState(30);
  const U = 12;
  const serie = mode === 'serie';
  const Re = serie ? R1 + R2 : (R1 * R2) / (R1 + R2);
  const I = U / Re;
  const barre = (y, v, c, t) => (
    <g>
      <rect x="92" y={y} width={v * 0.85} height="11" fill={c} />
      <Txt x={86} y={y + 10} a="end" p>{t}</Txt>
      <Txt x={98 + v * 0.85} y={y + 10} a="start" p>{`${f(v, 1)} Ω`}</Txt>
    </g>
  );
  return (
    <Cadre
      titre="Deux conducteurs ohmiques alimentés sous 12 volts"
      bilan={serie ? `En série : R = ${R1} + ${R2} = ${f(Re)} Ω, plus grande que chacune. I = ${U} ÷ ${f(Re)} ${sig(I, 3)} ${f(I, 3)} A.` : `En dérivation : R = (${R1} × ${R2}) ÷ (${R1} + ${R2}) ${sig(Re, 1)} ${f(Re, 1)} Ω, plus petite que chacune. I ${sig(I, 3)} ${f(U / R1, 3)} + ${f(U / R2, 3)} ${sig(I, 3)} ${f(I, 3)} A.`}
      note="Le générateur maintient 12 V. Une flèche plus grosse indique un courant plus intense."
      dessin={
        <>
          <rect width="340" height="210" fill="#fdfcf6" />
          {serie ? <path d="M40 74V32H300V126H40V82" stroke="#16203a" strokeWidth="2.5" fill="none" /> : <path d="M40 74V32H100V100M100 50H300M100 100H300M300 50V126H40V82" stroke="#16203a" strokeWidth="2.5" fill="none" />}
          <rect x="22" y="74" width="36" height="8" fill="#fdfcf6" />
          <path d="M22 74H58" stroke="#16203a" strokeWidth="2.5" />
          <path d="M31 82H49" stroke="#16203a" strokeWidth="6" />
          <Txt x={66} y={82} a="start" p>12 V</Txt>
          {serie ? (
            <>
              <Resistor x={130} y={32} nom="R₁" v={R1} />
              <Resistor x={230} y={32} nom="R₂" v={R2} />
              <Fleche x={180} y={32} i={I} />
              <Fleche x={170} y={126} r={180} i={I} />
            </>
          ) : (
            <>
              <Resistor x={200} y={50} nom="R₁" v={R1} />
              <Resistor x={200} y={100} nom="R₂" v={R2} />
              <Fleche x={136} y={50} i={U / R1} />
              <Fleche x={136} y={100} i={U / R2} />
              <Fleche x={170} y={126} r={180} i={I} />
            </>
          )}
          {barre(144, R1, '#1f6fe0', 'R₁')}
          {barre(162, R2, '#7b3fb0', 'R₂')}
          {barre(182, Re, '#e8590c', 'équivalente')}
        </>
      }
    >
      <Reglages>
        <Puces nom="Association" options={[['serie', 'en série'], ['derivation', 'en dérivation']]} v={mode} onChange={setMode} />
        <Glissiere nom="R₁" texte={`${R1} Ω`} v={R1} min={10} max={120} pas={10} onChange={set1} />
        <Glissiere nom="R₂" texte={`${R2} Ω`} v={R2} min={10} max={120} pas={10} onChange={set2} />
      </Reglages>
    </Cadre>
  );
}
