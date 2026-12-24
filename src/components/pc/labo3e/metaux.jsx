'use client';
// Métal + dioxygène ou acide : équation lue en atomes ; volume de dihydrogène et réactif limitant (PC 3e, C3).
import { useState } from 'react';
import { Cadre, Glissiere, Puces, Reglages, Txt, f } from './cadre';

const METAUX = {
  aluminium: { s: 'Al', n: 'Aluminium', c: '#c9ced6', e: '#16203a', M: 27, z: 3, o2: [4, 3, 2, 'Al₂O₃'], produit: 'une poudre blanche, l’alumine', acide: [2, 6, 2, 'Al³⁺', 3] },
  zinc: { s: 'Zn', n: 'Zinc', c: '#8fa7c4', e: '#16203a', M: 65, z: 2, o2: [2, 1, 2, 'ZnO'], produit: 'une poudre blanche', acide: [1, 2, 1, 'Zn²⁺', 1] },
  fer: { s: 'Fe', n: 'Fer', c: '#767c85', e: '#ffffff', M: 56, z: 2, o2: [3, 2, 1, 'Fe₃O₄'], produit: 'un solide gris-noir', acide: [1, 2, 1, 'Fe²⁺', 1] },
  cuivre: { s: 'Cu', n: 'Cuivre', c: '#d9793f', e: '#ffffff', M: 63.5, z: 2, o2: [2, 1, 2, 'CuO'], produit: 'un solide noir' },
  plomb: { s: 'Pb', n: 'Plomb', c: '#565b67', e: '#ffffff', M: 207, z: 2, o2: [2, 1, 2, 'PbO'], produit: 'une poudre jaune' },
};
const FORMULE = { 'Al₂O₃': [2, 3], ZnO: [1, 1], 'Fe₃O₄': [3, 4], CuO: [1, 1], PbO: [1, 1] };
const Atome = ({ x, y, r = 11, c, e = '#fff', t }) => (
  <g>
    <circle cx={x} cy={y} r={r} fill={c} stroke="#16203a" strokeWidth="0.8" />
    <text x={x} y={y + r * 0.33} fontSize={r * (t.length > 2 ? 0.78 : 0.95)} fontWeight="800" textAnchor="middle" fill={e}>{t}</text>
  </g>
);
const O = '#d2281e';
/** Range `n` dessins de largeur `l` dans une colonne centrée en x. */
const pile = (n, x, y0, h, dessin) => Array.from({ length: n }, (_, i) => <g key={i} transform={`translate(${x} ${y0 + (i - (n - 1) / 2) * h})`}>{dessin(i)}</g>);
const nb = (n, t) => (n > 1 ? `${n} ${t}` : t);
export function ReactionMetal() {
  const [id, setId] = useState('fer');
  const [avec, setAvec] = useState('o2');
  const x = METAUX[id];
  const at = (cx, cy, r) => <Atome x={cx} y={cy} r={r} c={x.c} e={x.e} t={x.s} />;
  const oxy = avec === 'o2';
  const [a, b, c, p, d] = oxy ? x.o2 : (x.acide ?? []);
  const rien = !a;
  const equation = rien ? `${x.s} + H⁺ : pas de réaction` : oxy ? `${nb(a, x.s)} + ${nb(b, 'O₂')} → ${nb(c, p)}` : `${nb(a, x.s)} + ${nb(b, 'H⁺')} → ${nb(c, p)} + ${nb(d, 'H₂')}`;
  const [nm, no] = oxy ? FORMULE[p] : [];
  return (
    <Cadre
      titre={equation}
      ok={rien ? 'non' : 'oui'}
      bilan={rien ? `${x.n} et acide dilué : aucune réaction visible.` : equation}
      note={rien ? 'Les acides chlorhydrique et sulfurique dilués n’attaquent pas le cuivre, et pratiquement pas le plomb.' : oxy ? `À chaud, on obtient ${x.produit}. De chaque côté : ${a} atomes de ${x.n.toLowerCase()} et ${2 * b} atomes d’oxygène.` : `Charges : ${b} à gauche et ${b} à droite. Le métal devient ${p}, il se dégage du dihydrogène.`}
      dessin={
        <>
          <rect width="340" height="210" fill="#fdfcf6" />
          <Txt x={55} y={22} p>{x.n.toLowerCase()}</Txt>
          {pile(a || 1, 55, 108, 29, () => at(0, 0, 13))}
          <Txt x={98} y={114}>+</Txt>
          <Txt x={140} y={22} p>{oxy ? 'dioxygène' : 'acide'}</Txt>
          {oxy ? pile(b, 140, 108, 34, () => <><Atome x={-9} y={0} c={O} t="O" /><Atome x={9} y={0} c={O} t="O" /></>) : pile(Math.ceil((b || 2) / 2), 140, 108, 30, () => <><Atome x={-14} y={0} r={11} c={O} t="H⁺" /><Atome x={14} y={0} r={11} c={O} t="H⁺" /></>)}
          <path d="M178 108h28" stroke={rien ? '#8a96ab' : '#16203a'} strokeWidth="2.4" strokeDasharray={rien ? '4 4' : undefined} />
          <path d="M206 102l11 6l-11 6z" fill={rien ? '#8a96ab' : '#16203a'} />
          {rien ? <Txt x={275} y={112}>rien</Txt> : oxy ? (
            <>
              <Txt x={270} y={22} p>oxyde {p}</Txt>
              {pile(c, 270, 108, 62, () => (
                <>
                  {Array.from({ length: nm }, (_, i) => <g key={`m${i}`}>{at((i - (nm - 1) / 2) * 27, -9, 13)}</g>)}
                  {Array.from({ length: no }, (_, i) => <Atome key={`o${i}`} x={(i - (no - 1) / 2) * 23} y={13} c={O} t="O" />)}
                </>
              ))}
            </>
          ) : (
            <>
              <Txt x={245} y={22} p>ions</Txt>
              <Txt x={305} y={22} p>dihydrogène</Txt>
              {pile(c, 245, 108, 38, () => <Atome x={0} y={0} r={15} c={x.c} e={x.e} t={p} />)}
              {pile(d, 305, 108, 34, () => <><Atome x={-8} y={0} r={10} c="#ffffff" e="#16203a" t="H" /><Atome x={8} y={0} r={10} c="#ffffff" e="#16203a" t="H" /></>)}
            </>
          )}
          <Txt x={170} y={200}>{equation}</Txt>
        </>
      }
    >
      <Puces nom="Métal" options={Object.entries(METAUX).map(([k, m]) => [k, m.n])} v={id} onChange={setId} />
      <Puces nom="Réactif" options={[['o2', 'Dioxygène, à chaud'], ['acide', 'Acide dilué']]} v={avec} onChange={setAvec} />
    </Cadre>
  );
}
export function Dihydrogene() {
  const [id, setId] = useState('zinc');
  const [m, setM] = useState(0.65);
  const [nH, setNH] = useState(30);
  const x = METAUX[id];
  // Quantités en millimoles.
  const n = (1000 * m) / x.M;
  const besoin = n * x.z;
  const h2 = Math.min(besoin, nH) / 2;
  const V = h2 * 24;
  const reste = m * (1 - (2 * h2) / besoin);
  const equilibre = Math.abs(besoin - nH) < 0.05;
  const acide = nH < besoin && !equilibre;
  const Y = (v) => 184 - (v / 400) * 150;
  return (
    <Cadre
      titre={`${f(m, 2)} g de ${x.n.toLowerCase()} et ${nH} mmol d’ions H⁺ : ${f(V, 0)} mL de dihydrogène`}
      ok={acide ? 'non' : 'oui'}
      bilan={`${f(V, 0)} mL de H₂. ${acide ? `L’acide manque : il reste ${f(reste, 2)} g de métal.` : equilibre ? 'Les deux réactifs s’épuisent ensemble.' : 'Tout le métal a réagi : l’acide est en excès.'}`}
      note={`${f(m, 2)} g de ${x.n.toLowerCase()}, c’est environ ${f(n, 1)} mmol ; il faut ${f(besoin, 1)} mmol de H⁺ pour tout attaquer. Une mole de gaz occupe 24 L.`}
      dessin={
        <>
          <rect width="340" height="210" fill="#fdfcf6" />
          <Txt x={12} y={22} a="start">Ions H⁺</Txt>
          <rect x="12" y="32" width={nH * 3} height="20" rx="4" fill="#f0c0bc" />
          <rect x="12" y="32" width={Math.min(nH, besoin) * 3} height="20" rx="4" fill="#d2281e" />
          <Txt x={16} y={68} a="start" p>{`apportés : ${nH} mmol`}</Txt>
          <path d={`M${12 + Math.min(200, besoin * 3)} 28V56`} stroke="#16203a" strokeWidth="2" />
          <Txt x={12} y={100} a="start">{`Métal ${x.s}`}</Txt>
          <rect x="12" y="110" width={m * 180} height="20" rx="4" fill={x.c} stroke="#46546b" />
          <rect x="12" y="110" width={Math.max(0, m - reste) * 180} height="20" rx="4" fill="#fdfcf6" stroke="#46546b" strokeDasharray="4 3" />
          <Txt x={16} y={146} a="start" p>{`attaqué : ${f(m - reste, 2)} g sur ${f(m, 2)} g`}</Txt>
          <Txt x={12} y={182} a="start">{id === 'aluminium' ? '2 Al + 6 H⁺ → 2 Al³⁺ + 3 H₂' : `${x.s} + 2 H⁺ → ${x.acide[3]} + H₂`}</Txt>
          <rect x="262" y={34} width="34" height={V * 0.375} fill="#fff7dd" />
          <rect x="262" y={34 + V * 0.375} width="34" height={150 - V * 0.375} fill="#a9d6ea" />
          <path d="M262 188V34Q262 28 268 28H290Q296 28 296 34V188" fill="none" stroke="#5b7ea6" strokeWidth="3" />
          {[0, 100, 200, 300, 400].map((v) => (
            <g key={v}>
              <path d={`M296 ${Y(400 - v)}h6`} stroke="#0b2f7a" strokeWidth="1.6" />
              <Txt x={305} y={Y(400 - v) + 4} a="start" p>{v}</Txt>
            </g>
          ))}
          <Txt x={279} y={18} p>H₂ (mL)</Txt>
        </>
      }
    >
      <Puces nom="Métal" options={['aluminium', 'zinc', 'fer'].map((k) => [k, METAUX[k].n])} v={id} onChange={setId} />
      <Reglages>
        <Glissiere nom="Masse de métal" texte={`${f(m, 2)} g`} v={m} min={0.05} max={1} pas={0.05} onChange={(v) => setM(Math.round(v * 100) / 100)} />
        <Glissiere nom="Ions H⁺ apportés par l’acide" texte={`${nH} mmol`} v={nH} min={2} max={32} pas={2} onChange={setNH} />
      </Reglages>
    </Cadre>
  );
}
