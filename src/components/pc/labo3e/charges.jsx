'use client';
// Bilan de charges de deux boules et interaction ; loi des nœuds et quantité d'électricité (PC 3e, P5).
import { useState } from 'react';
import { Cadre, Glissiere, Reglages, Txt, f } from './cadre';

const Charge = ({ x, y, s, r = 7 }) => (
  <g>
    <circle cx={x} cy={y} r={r} fill={s > 0 ? '#d2281e' : '#1f6fe0'} />
    <path d={`M${x - r * 0.55} ${y}h${r * 1.1}${s > 0 ? `M${x} ${y - r * 0.55}v${r * 1.1}` : ''}`} stroke="#ffffff" strokeWidth="2" />
  </g>
);
const N = 8;
const signe = (e) => Math.sign(N - e);
const nomSigne = (e) => (e === N ? 'neutre' : e > N ? `négative (${e - N} électron${e - N > 1 ? 's' : ''} en trop)` : `positive (${N - e} électron${N - e > 1 ? 's' : ''} en moins)`);
export function Charges() {
  const [A, setA] = useState(11);
  const [B, setB] = useState(8);
  const p = (A - N) * (B - N);
  const effet = p > 0 ? -1 : p < 0 ? 1 : 0;
  const l = 12 + Math.sqrt(Math.abs(p)) * 7;
  const boule = (x, e, nom, c) => (
    <g>
      <path d={`M${x} 14V52`} stroke="#94a3b8" strokeWidth="1.6" />
      <circle cx={x} cy="100" r="49" fill="#f3ead8" stroke="#a8895a" strokeWidth="2" />
      {Array.from({ length: N }, (_, i) => <Charge key={`p${i}`} x={x - 27 + (i % 4) * 18} y={78 + Math.floor(i / 4) * 17} s={1} />)}
      {Array.from({ length: e }, (_, i) => <Charge key={`e${i}`} x={x - 30 + (i % 6) * 12} y={114 + Math.floor(i / 6) * 13} s={-1} r={5.5} />)}
      <Txt x={x} y={171} c={signe(e) > 0 ? '#c2281e' : signe(e) < 0 ? '#1f5fc0' : '#475569'}>{`${nom} : ${N - e > 0 ? '+' : e > N ? '−' : ''}${Math.abs(N - e)}${e === N ? '' : ' e'}`}</Txt>
      {effet !== 0 && (
        <g>
          <path d={`M${x + c * effet * 53} 100h${c * effet * l}`} stroke="#e8590c" strokeWidth="4" />
          <path d="M8 0L-4 -7V7Z" fill="#e8590c" transform={`translate(${x + c * effet * (53 + l)} 100) rotate(${c * effet > 0 ? 0 : 180})`} />
        </g>
      )}
    </g>
  );
  return (
    <Cadre
      titre="Deux boules suspendues, avec leurs charges positives et leurs électrons"
      ok={effet ? 'oui' : 'non'}
      bilan={`A est ${A === N ? '' : 'de charge '}${nomSigne(A)}, B est ${B === N ? '' : 'de charge '}${nomSigne(B)}. ${effet > 0 ? 'Signes contraires : les boules s’attirent.' : effet < 0 ? 'Même signe : les boules se repoussent.' : A === N && B === N ? 'Deux boules neutres n’agissent pas l’une sur l’autre.' : 'Règle des signes sans effet : une boule est neutre.'}`}
      note="e est la charge élémentaire, 1,6 × 10⁻¹⁹ C. Une boule chargée attire quand même un peu un corps neutre et léger, parce qu’elle y déplace des électrons ; le schéma ne le montre pas."
      dessin={
        <>
          <rect width="340" height="210" fill="#fdfcf6" />
          <path d="M20 14H320" stroke="#7a4d26" strokeWidth="5" />
          {boule(98, A, 'A', 1)}
          {boule(242, B, 'B', -1)}
          <Txt x={170} y={198} c={effet > 0 ? '#15803d' : effet < 0 ? '#c2410c' : '#475569'}>{effet > 0 ? 'attraction' : effet < 0 ? 'répulsion' : 'pas d’interaction'}</Txt>
        </>
      }
    >
      <Reglages>
        <Glissiere nom="Électrons de A" texte={String(A)} v={A} min={4} max={12} onChange={setA} />
        <Glissiere nom="Électrons de B" texte={String(B)} v={B} min={4} max={12} onChange={setB} />
      </Reglages>
    </Cadre>
  );
}
/** Deux lampes en dérivation : I = I1 + I2, puis Q = I × t. */
export function Noeud() {
  const [a, setA] = useState(30);
  const [b, setB] = useState(20);
  const [t, setT] = useState(60);
  const [I1, I2] = [a / 100, b / 100];
  const I = (a + b) / 100;
  const Q = ((a + b) * t) / 100;
  const fl = (x, y, r, i) => <path d="M7 0L-5 -6V6Z" fill="#e8590c" transform={`translate(${x} ${y}) rotate(${r}) scale(${0.7 + i * 0.6})`} />;
  const lampe = (y, i, nom) => (
    <g>
      <circle cx="238" cy={y} r="15" fill={`rgba(255, 196, 30, ${0.15 + i * 1.4})`} stroke="#16203a" strokeWidth="2.5" />
      <path d={`M227.5 ${y - 10.5}l21 21M248.5 ${y - 10.5}l-21 21`} stroke="#16203a" strokeWidth="2" />
      <Txt x={238} y={y - 21}>{nom}</Txt>
    </g>
  );
  return (
    <Cadre
      titre="Générateur et deux lampes en dérivation, avec les intensités de chaque branche"
      bilan={`Au nœud A : I = I₁ + I₂ = ${f(I1)} + ${f(I2)} = ${f(I)} A. En ${t} s, le générateur fait circuler Q = ${f(I)} × ${t} = ${f(Q)} C.`}
      note={`Ces ${f(Q)} C correspondent à environ ${f(Q / 1.6, 1)} × 10¹⁹ électrons. Les flèches orange donnent le sens du courant ; les électrons vont en sens inverse.`}
      dessin={
        <>
          <rect width="340" height="210" fill="#fdfcf6" />
          <path d="M44 94V34H150M150 34V74H292V160M150 74V122H292M292 160V188H44V102" stroke="#16203a" strokeWidth="2.5" fill="none" />
          <path d="M28 94H60" stroke="#16203a" strokeWidth="2.5" />
          <path d="M36 102H52" stroke="#16203a" strokeWidth="6" />
          <Txt x={22} y={92} c="#c2281e">+</Txt>
          <Txt x={22} y={114} c="#1f5fc0">−</Txt>
          {lampe(74, I1, 'L₁')}
          {lampe(122, I2, 'L₂')}
          <circle cx="150" cy="74" r="5" fill="#7b3fb0" />
          <circle cx="292" cy="122" r="5" fill="#7b3fb0" />
          <Txt x={136} y={79} a="end" c="#7b3fb0">A</Txt>
          <Txt x={304} y={127} a="start" c="#7b3fb0">B</Txt>
          {fl(100, 34, 0, I)}
          {fl(190, 74, 0, I1)}
          {fl(190, 122, 0, I2)}
          {fl(170, 188, 180, I)}
          <Txt x={100} y={23} c="#c2410c">{`I = ${f(I)} A`}</Txt>
          <Txt x={188} y={63} c="#c2410c" p>{`I₁ = ${f(I1)} A`}</Txt>
          <Txt x={188} y={143} c="#c2410c" p>{`I₂ = ${f(I2)} A`}</Txt>
        </>
      }
    >
      <Reglages>
        <Glissiere nom="Lampe L₁" texte={`${f(I1)} A`} v={a} min={5} max={50} pas={5} onChange={setA} />
        <Glissiere nom="Lampe L₂" texte={`${f(I2)} A`} v={b} min={5} max={50} pas={5} onChange={setB} />
        <Glissiere nom="Durée" texte={`${t} s`} v={t} min={10} max={300} pas={10} onChange={setT} />
      </Reglages>
    </Cadre>
  );
}
