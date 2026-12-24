'use client';
// Groupes sanguins (SVT 3e, L9) : qui peut donner à qui ; carte de test à lire.
import { useState } from 'react';
import { Cadre, Puces, Txt } from '@/components/pc/labo3e/cadre';
import { GROUPES, LISTE_GROUPES, amas } from '@/lab-engine/models/groupes/modele';

const CA = { A: '#1f62d6', B: '#d2620f', D: '#1f8f52' };
const FORME = { A: (s) => `M0 ${-s}L${s * 0.62} ${s * 0.2}H${-s * 0.62}Z`, B: (s) => `M${-s * 0.5} ${-s * 0.4}a${s * 0.5} ${s * 0.5} 0 1 1 ${s} 0a${s * 0.5} ${s * 0.5} 0 1 1 ${-s} 0Z`, D: (s) => `M${-s * 0.42} ${-s * 0.9}h${s * 0.84}v${s}h${-s * 0.84}Z` };
/** Globule rouge avec ses antigènes : pointe bleue A, bouton orange B, carré vert D. */
function Globule({ x, y, r, ags, rh }) {
  return <g transform={`translate(${x} ${y})`}>{Array.from({ length: 8 }, (_, i) => { const t = i % 4 === 3 ? (rh ? 'D' : null) : ags.length ? ags[i % ags.length] : null; return t && <g key={i} transform={`rotate(${i * 45}) translate(0 ${-r * 1.08})`}><path d={FORME[t](r * 0.42)} fill={CA[t]} /></g>; })}<circle r={r} fill="#d0332b" stroke="#8d1a16" strokeWidth="1" /><circle r={r * 0.5} fill="#e2675e" /></g>;
}
const Anticorps = ({ x, y, a, t, s = 8 }) => <g transform={`translate(${x} ${y}) rotate(${a})`}><path d={`M0 ${s}V0L${-s * 0.75} ${-s * 0.8}M0 0L${s * 0.75} ${-s * 0.8}`} fill="none" stroke={CA[t]} strokeWidth={s * 0.32} strokeLinecap="round" /></g>;
const TAU = Math.PI * 2;
const LIBRES = [[-38, -34], [4, -46], [42, -24], [-46, 10], [0, 4], [44, 22], [-20, 44], [22, 48]];
const SERRES = [[0, 0], ...Array.from({ length: 6 }, (_, i) => [Math.cos((i / 6) * TAU) * 27, Math.sin((i / 6) * TAU) * 27]), [-46, 22]];
const signe = (r) => (r === '+' ? '+' : '−');
export function DonRecu() {
  const [d, setD] = useState('A'); const [rd, setRd] = useState('+'); const [r, setR] = useState('B'); const [rr, setRr] = useState('+');
  const [ag, ac] = [GROUPES[d].antigenes, GROUPES[r].anticorps]; const colle = amas(ac, ag); const rhesus = rd === '+' && rr === '-'; const fautif = ac.filter((x) => ag.includes(x));
  const bilan = colle ? `Incompatible : l’anti-${fautif.join(' et l’anti-')} du receveur agglutine les globules du donneur.` : rhesus ? 'Interdit : un receveur rhésus négatif fabriquerait des anticorps anti-D.' : ac.length === 0 ? 'Compatible : le receveur n’a ni anti-A ni anti-B.' : 'Compatible : aucun anticorps du receveur ne reconnaît ces globules.';
  return (
    <Cadre
      vb="0 0 340 200"
      titre="Globules rouges du donneur dans le plasma du receveur"
      ok={colle || rhesus ? 'non' : 'oui'}
      bilan={bilan}
      note="Pointe bleue : antigène A. Bouton orange : antigène B. Carré vert : antigène D (rhésus). Les anticorps ont la couleur de l’antigène qu’ils reconnaissent."
      dessin={
        <>
          <rect width="340" height="200" fill="#f4f8fd" />
          <rect x="16" y="34" width="66" height="86" rx="14" fill="#8f1015" /><rect x="24" y="54" width="50" height="34" rx="5" fill="#fff" /><text x="49" y="78" fontSize="19" fontWeight="800" textAnchor="middle" fill="#16203a">{`${d}${signe(rd)}`}</text><Txt x={49} y={24} p>donneur</Txt><path d="M49 120V150C49 166 66 172 92 168" fill="none" stroke="#a8161b" strokeWidth="5" strokeLinecap="round" />
          <circle cx="170" cy="100" r="80" fill="#f8e7b4" stroke="#b98a2e" strokeWidth="2.5" />
          {ac.flatMap((t, k) => Array.from({ length: 8 }, (_, i) => { const a = ((i + 0.5 * k) / 8) * TAU; const q = colle ? 40 : 66 - 8 * (i % 2); return <Anticorps key={`${t}${i}`} x={170 + Math.cos(a) * q} y={100 + Math.sin(a) * q} a={(a * 180) / Math.PI + 90} t={t} />; }))}
          {(colle ? SERRES : LIBRES).map(([a, b], i) => <Globule key={i} x={170 + a} y={100 + b} r={9.5} ags={ag} rh={rd === '+'} />)}
          <circle cx="298" cy="58" r="20" fill="#8a5a3d" /><path d="M262 128C262 92 334 92 334 128V140H262Z" fill="#1f6f8b" /><text x="298" y="124" fontSize="19" fontWeight="800" textAnchor="middle" fill="#fff">{`${r}${signe(rr)}`}</text><Txt x={298} y={24} p>receveur</Txt>
          <Txt x={294} y={162} p>{ac.length ? 'son plasma :' : 'ni anti-A'}</Txt><Txt x={294} y={178} p>{ac.length ? ac.map((x) => `anti-${x}`).join(', ') : 'ni anti-B'}</Txt>
        </>
      }
    >
      <Puces visible nom="Donneur" options={LISTE_GROUPES.map((g) => [g, g])} v={d} onChange={setD} />
      <Puces visible nom="Son rhésus" options={[['+', 'positif'], ['-', 'négatif']]} v={rd} onChange={setRd} />
      <Puces visible nom="Receveur" options={LISTE_GROUPES.map((g) => [g, g])} v={r} onChange={setR} />
      <Puces visible nom="Son rhésus" options={[['+', 'positif'], ['-', 'négatif']]} v={rr} onChange={setRr} />
    </Cadre>
  );
}
const SUJETS = { X: ['B', '+'], Y: ['O', '+'], Z: ['A', '-'], W: ['AB', '-'], V: ['O', '-'] };
const GRAINS = [[-14, -8], [-5, -16], [8, -11], [16, 1], [6, 6], [-8, 5], [-16, 8], [1, 16], [12, 13], [0, -4]];
function Case({ x, t, oui, nom }) {
  return <g><circle cx={x} cy="106" r="32" fill="#fff" stroke="#aeb9c6" strokeWidth="1.5" /><circle cx={x} cy="106" r="26" fill={oui ? '#f3cdb9' : '#c4262a'} stroke={oui ? '#cf8b72' : '#7d0f14'} strokeWidth="1.5" />{oui && GRAINS.map(([a, b], i) => <circle key={i} cx={x + a} cy={106 + b} r={2.4 + ((i * 7) % 5) * 0.6} fill="#a8161b" />)}<text x={x} y="158" fontSize="12.5" fontWeight="800" textAnchor="middle" fill={t ? CA[t] : '#44546e'}>{nom}</text></g>;
}
export function CarteMystere() {
  const [s, setS] = useState('X'); const [g, setG] = useState(''); const [rh, setRh] = useState(''); const [vg, vr] = SUJETS[s]; const ags = GROUPES[vg].antigenes; const fini = g && rh; const juste = g === vg && rh === vr;
  const vu = [ags.includes('A') && 'anti-A', ags.includes('B') && 'anti-B', vr === '+' && 'anti-D'].filter(Boolean);
  const bilan = !fini ? 'Où vois-tu des amas ? Choisis le groupe, puis le rhésus.' : juste ? `Exact : ${s} est du groupe ${vg}${signe(vr)}. Des amas montrent que l’antigène est présent.` : g !== vg ? `Relis les cases anti-A et anti-B : ${ags.length ? `il y a des amas avec ${ags.map((x) => `l’anti-${x}`).join(' et ')}` : 'il n’y a aucun amas'}.` : `Relis la case anti-D : ${vr === '+' ? 'il y a des amas' : 'il n’y a pas d’amas'}.`;
  const choisir = (k) => { setS(k); setG(''); setRh(''); };
  return (
    <Cadre
      vb="0 0 340 180"
      titre={`Carte de test du sujet ${s} : amas avec ${vu.length ? vu.join(', ') : 'aucun sérum'}`}
      ok={fini && juste ? 'oui' : 'non'}
      bilan={bilan}
      note="Le témoin contient du sang et de l’eau salée : il ne doit jamais former d’amas."
      dessin={
        <>
          <rect width="340" height="180" fill="#eef4fb" /><rect x="8" y="12" width="324" height="158" rx="10" fill="#fff" stroke="#c9d3e0" strokeWidth="1.5" /><path d="M8 46V22a10 10 0 0 1 10-10H322a10 10 0 0 1 10 10V46Z" fill="#c8241c" /><text x="22" y="35" fontSize="15" fontWeight="800" fill="#fff">{`Sujet ${s}`}</text><text x="318" y="35" fontSize="15" fontWeight="800" textAnchor="end" fill="#fff">{`groupe : ${g || '…'}${rh ? signe(rh) : ''}`}</text>
          <Case x={50} t="A" nom="anti-A" oui={ags.includes('A')} /><Case x={130} t="B" nom="anti-B" oui={ags.includes('B')} /><Case x={210} t="D" nom="anti-D" oui={vr === '+'} /><Case x={290} nom="témoin" />
        </>
      }
    >
      <Puces visible nom="Sujet" options={Object.keys(SUJETS).map((k) => [k, k])} v={s} onChange={choisir} />
      <Puces visible nom="Son groupe" options={LISTE_GROUPES.map((k) => [k, k])} v={g} onChange={setG} />
      <Puces visible nom="Son rhésus" options={[['+', 'positif'], ['-', 'négatif']]} v={rh} onChange={setRh} />
    </Cadre>
  );
}
