'use client';
// Concentration d'une solution (masse, volume, solubilité) ; dilution et conservation du soluté (PC 3e, C1).
import { useState } from 'react';
import { Cadre, Glissiere, Puces, Reglages, Txt, f } from './cadre';

const SOLUTES = { sel: ['Sel', 58.5, 360, '#cfe3f2', '#5b7ea6'], sucre: ['Sucre', 342, 2000, '#f6ead2', '#b0803a'], cuivre: ['Sulfate de cuivre', 249.5, 320, '#1054cd', '#0b3ea8'] };
/** Couleur de l'eau : de plus en plus foncée avec la concentration (k de 0 à 1). */
const ton = (c, k) => `color-mix(in srgb, ${c} ${Math.round(k * 100)}%, #e6f3fa)`;
/** Suite de points bien répartis dans un rectangle (suite de Halton). */
const halton = (i, b) => {
  let [r, x] = [0, 1 / b];
  for (let n = i + 1; n > 0; n = Math.floor(n / b), x /= b) r += (n % b) * x;
  return r;
};
const Grains = ({ n, x, y, l, h, c, r = 3 }) => Array.from({ length: n }, (_, i) => <circle key={i} cx={x + r + halton(i, 2) * (l - 2 * r)} cy={y + r + halton(i, 3) * (h - 2 * r)} r={r} fill={c} />);

export function Concentration() {
  const [id, setId] = useState('sel');
  const [m, setM] = useState(20);
  const [V, setV] = useState(200);
  const [nom, M, sol, c, g] = SOLUTES[id];
  const max = (sol * V) / 1000;
  const dissous = Math.min(m, max);
  const Cm = (dissous / V) * 1000;
  const h = (V / 500) * 130;
  const depot = m - dissous;
  return (
    <Cadre
      titre={`${m} g de ${nom.toLowerCase()} dans un bécher de solution de ${V} mL`}
      ok={depot > 0 ? 'non' : undefined}
      bilan={depot > 0 ? `Solution saturée : ${f(depot, 1)} g de solide restent au fond. Cm ne dépasse pas ${f(sol)} g/L.` : `Cm = ${m} ÷ ${f(V / 1000, 2)} = ${f(Cm, 1)} g/L, et C ≈ ${f(Cm / M, 2)} mol/L.`}
      note="Double la masse : Cm double. Double le volume : Cm est divisée par 2."
      dessin={
        <>
          <rect width="340" height="210" fill="#fdfcf6" />
          <rect x="33" y={186 - h} width="124" height={h} fill={ton(c, Math.min(1, id === 'cuivre' ? 0.12 + Cm / 60 : 0.35 + Cm / 500))} />
          <Grains n={Math.min(70, Math.round(dissous / 1.5))} x={34} y={188 - h} l={122} h={h - 6} c={g} r={2.6} />
          {depot > 0 && <path d={`M38 186Q95 ${182 - Math.min(40, 8 + depot * 0.5)} 152 186Z`} fill={id === 'cuivre' ? '#1f6fe0' : '#ffffff'} stroke={g} />}
          <path d="M30 40V186H160V40" fill="none" stroke="#5b7ea6" strokeWidth="3" />
          {[100, 200, 300, 400, 500].map((v) => (
            <g key={v}>
              <path d={`M146 ${186 - (v / 500) * 130}h14`} stroke="#5b7ea6" strokeWidth="1.4" />
              <Txt x={166} y={190 - (v / 500) * 130} a="start" p>{v}</Txt>
            </g>
          ))}
          <Txt x={166} y={42} a="start" p>mL</Txt>
          <Txt x={206} y={64} a="start">Concentration massique</Txt>
          <Txt x={206} y={86} a="start" c="#0e7490">{`${f(Cm, 1)} g/L`}</Txt>
          <Txt x={206} y={116} a="start">Concentration molaire</Txt>
          <Txt x={206} y={138} a="start" c="#0e7490">{`${f(Cm / M, 2)} mol/L`}</Txt>
          <Txt x={206} y={166} a="start" p>{`M = ${f(M, 1)} g/mol`}</Txt>
          <Txt x={206} y={182} a="start" p>{`solubilité : ${f(sol)} g/L`}</Txt>
        </>
      }
    >
      <Puces nom="Soluté" options={Object.entries(SOLUTES).map(([k, x]) => [k, x[0]])} v={id} onChange={setId} />
      <Reglages>
        <Glissiere nom="Masse de soluté" texte={`${m} g`} v={m} min={5} max={100} pas={5} onChange={setM} />
        <Glissiere nom="Volume de solution" texte={`${V} mL`} v={V} min={100} max={500} pas={50} onChange={setV} />
      </Reglages>
    </Cadre>
  );
}

export function Dilution() {
  const [v1, setV1] = useState(20);
  const [v2, setV2] = useState(100);
  // Solution mère : 1 mol/L, un grain par millilitre.
  const C2 = v1 / v2;
  const h = (v2 / 250) * 126;
  const bleu = (C) => ton('#1054cd', 1 - Math.exp(-3.4 * C));
  return (
    <Cadre
      titre={`${v1} mL de solution mère complétés à ${v2} mL`}
      bilan={`C₂ = 1 × ${v1} ÷ ${v2} = ${f(C2, 3)} mol/L : la solution est diluée ${f(v2 / v1, 1)} fois.`}
      note={`Les ${v1} grains prélevés sont tous dans la solution fille : diluer n’enlève pas de soluté, cela l’étale dans plus d’eau.`}
      ok={v2 / v1 === 20 ? 'oui' : undefined}
      dessin={
        <>
          <rect width="340" height="210" fill="#fdfcf6" />
          <rect x="17" y="96" width="76" height="90" fill={bleu(1)} />
          <Grains n={60} x={18} y={98} l={74} h={86} c="#062a75" r={2.4} />
          <path d="M14 78V186H96V78" fill="none" stroke="#5b7ea6" strokeWidth="3" />
          <Txt x={55} y={204} p>mère : 1 mol/L</Txt>
          <rect x="131" y={150 - v1 * 1.6} width="18" height={v1 * 1.6} fill={bleu(1)} />
          <Grains n={v1} x={131} y={150 - v1 * 1.6} l={18} h={v1 * 1.6} c="#062a75" r={2.4} />
          <path d="M129 62V150L137 172H143L151 150V62" fill="none" stroke="#5b7ea6" strokeWidth="2.6" />
          <circle cx="140" cy="46" r="15" fill="#b3281d" />
          <Txt x={140} y={204} p>{`${v1} mL prélevés`}</Txt>
          <path d="M158 112h22m-7-6l7 6-7 6" stroke="#c2410c" strokeWidth="3" fill="none" />
          <rect x="197" y={186 - h} width="126" height={h} fill={bleu(C2)} />
          <Grains n={v1} x={198} y={187 - h} l={124} h={h - 3} c="#062a75" r={2.4} />
          <path d="M194 44V186H326V44" fill="none" stroke="#5b7ea6" strokeWidth="3" />
          <Txt x={260} y={204} p>{`fille : ${f(C2, 3)} mol/L`}</Txt>
          <Txt x={260} y={34}>{`V₂ = ${v2} mL`}</Txt>
        </>
      }
    >
      <Puces nom="Volume prélevé (pipette)" options={[5, 10, 20, 25, 50].map((x) => [x, `${x} mL`])} v={v1} onChange={setV1} />
      <Puces nom="Volume final (fiole)" options={[50, 100, 200, 250].map((x) => [x, `${x} mL`])} v={v2} onChange={setV2} />
    </Cadre>
  );
}
