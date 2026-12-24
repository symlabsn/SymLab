'use client';
// Fermentation (SVT 3e, L5) : bilan des levures avec ou sans air ; activité des levures et des ferments selon la température.
import { useState } from 'react';
import { Cadre, Glissiere, Puces, Txt, f } from '@/components/pc/labo3e/cadre';
import { ENERGIE, BILAN, T_FERMENTS, T_LEVURE, activite } from '@/lab-engine/models/fermentation/modele';

const K = { glucose: '#2f6fd0', dioxygène: '#e23b3b', alcool: '#e2702a', gaz: '#8d99a8', eau: '#4fb4e6' };
export function BilanLevure() {
  const [air, setAir] = useState(false);
  const [g, setG] = useState(5);
  const entre = air ? [['glucose', g, K.glucose], ['dioxygène', g * BILAN.o2R, K.dioxygène]] : [['glucose', g, K.glucose]];
  const sort = air ? [['eau', g * BILAN.eauR, K.eau], ['gaz carbonique', g * BILAN.co2R, K.gaz]] : [['alcool', g * BILAN.alcool, K.alcool], ['gaz carbonique', g * BILAN.co2F, K.gaz]];
  const E = g * (air ? ENERGIE.air : ENERGIE.sansAir);
  const pile = (l, x) => { let y = 150; return l.map(([n, v, c]) => { const h = v * 4.6; y -= h; return <g key={n}><rect x={x} y={y} width="42" height={h} fill={c} stroke="#16203a" strokeWidth=".8" /><text x={x + 21} y={y + h / 2 + 3.5} fontSize="10" fontWeight="800" fill="#fff" textAnchor="middle">{h > 11 ? f(v, 1) : ''}</text><text x={x < 100 ? x - 4 : x + 46} y={y + h / 2 + 3.5} fontSize="9.5" fontWeight="700" fill="#16203a" textAnchor={x < 100 ? 'end' : 'start'}>{n}</text></g>; }); };
  return (
    <Cadre
      vb="0 0 340 200"
      titre="Bilan d’une levure"
      bilan={air ? `Avec de l’air, elle respire : ${f(g, 0)} g de glucose libèrent ${f(E, 0)} kJ.` : `Sans air, elle fermente : ${f(g, 0)} g de glucose libèrent seulement ${f(E, 1)} kJ.`}
      note="Hauteur des piles : masse en grammes. La masse totale qui entre est égale à la masse totale qui sort."
      dessin={
        <>
          <rect width="340" height="200" fill="#f7f3e6" />
          {pile(entre, 76)}{pile(sort, 218)}
          <path d="M52 150H290" stroke="#16203a" strokeWidth="1.4" /><Txt x={97} y={164} p>entre</Txt><Txt x={239} y={164} p>sort</Txt>
          <path d="M124 104H138M200 104H212" stroke="#16203a" strokeWidth="2.4" /><path d="M136 99l8 5-8 5zM209 99l8 5-8 5z" fill="#16203a" />
          <ellipse cx="172" cy="104" rx="24" ry="29" fill="#f0d79c" stroke="#8a6a2a" strokeWidth="2" /><ellipse cx="189" cy="76" rx="10" ry="11" fill="#f0d79c" stroke="#8a6a2a" strokeWidth="2" /><circle cx="178" cy="94" r="7" fill="#7d3f8c" /><ellipse cx="166" cy="114" rx="10" ry="8" fill="#fffdf4" stroke="#cdb67e" />
          <rect x="20" y="176" width="300" height="12" rx="3" fill="#e5e0cf" /><rect x="20" y="176" width={Math.max(2, (E / 160) * 300)} height="12" rx="3" fill={air ? '#1f9aa8' : '#b0558e'} />
          <text x={Math.min(250, 26 + (E / 160) * 300)} y="186" fontSize="10" fontWeight="800" fill={E > 130 ? '#fff' : '#16203a'}>{E > 130 ? '' : `énergie : ${f(E, 1)} kJ`}</text>{E > 130 && <text x="30" y="186" fontSize="10" fontWeight="800" fill="#fff">{`énergie : ${f(E, 0)} kJ`}</text>}
        </>
      }
    >
      <Puces nom="Air" v={air ? 'oui' : 'non'} onChange={(v) => setAir(v === 'oui')} options={[['non', 'Sans air'], ['oui', 'Avec air']]} />
      <Glissiere nom="Glucose utilisé" texte={`${f(g, 0)} g`} v={g} min={1} max={10} pas={1} onChange={setG} />
    </Cadre>
  );
}
const dire = (a) => (a <= 0 ? 0 : a < 0.1 ? 1 : a < 0.6 ? 2 : a < 0.85 ? 3 : 4);
const MOT = ['aucune activité', 'activité très faible', 'activité faible', 'bonne activité', 'activité très forte'];
export function DouceChaleur() {
  const [t, setT] = useState(20);
  const X = (x) => 34 + (x / 65) * 290; const Y = (q) => 158 - q * 118;
  const courbe = (p) => `M${Array.from({ length: 131 }, (_, i) => `${X(i / 2).toFixed(1)} ${Y(activite(i / 2, p)).toFixed(1)}`).join('L')}`;
  const [a, b] = [activite(t, T_LEVURE), activite(t, T_FERMENTS)];
  return (
    <Cadre
      vb="0 0 340 200"
      titre="Activité selon la température"
      bilan={`À ${f(t, 0)} °C, levures : ${t >= T_LEVURE[2] ? 'mortes' : MOT[dire(a)]}${t < T_LEVURE[2] && a > 0 ? ` (${f(a * 100, 0)} %)` : ''}. Ferments lactiques : ${t >= T_FERMENTS[2] ? 'morts' : MOT[dire(b)]}${t < T_FERMENTS[2] && b > 0 ? ` (${f(b * 100, 0)} %)` : ''}.`}
      note="100 % : activité la plus forte. Les valeurs changent un peu d’une levure ou d’un ferment à l’autre."
      dessin={
        <>
          <rect width="340" height="200" fill="#f2f6fb" />
          {[0, 0.5, 1].map((q) => <g key={q}><path d={`M34 ${Y(q)}H324`} stroke="#cfd8e3" /><text x="30" y={Y(q) + 3.5} fontSize="9.5" fontWeight="700" textAnchor="end" fill="#16203a">{q * 100}</text></g>)}
          {[0, 10, 20, 30, 40, 50, 60].map((x) => <text key={x} x={X(x)} y="173" fontSize="9.5" fontWeight="700" textAnchor="middle" fill="#16203a">{x}</text>)}
          <Txt x={179} y={190} p>température (°C)</Txt><text x="8" y="22" fontSize="10" fontWeight="800" fill="#16203a">activité (%)</text>
          <path d={courbe(T_LEVURE)} fill="none" stroke="#c98a1c" strokeWidth="3" /><path d={courbe(T_FERMENTS)} fill="none" stroke="#5a6fd8" strokeWidth="3" />
          <text x="112" y="76" fontSize="11" fontWeight="800" fill="#8a5c06" textAnchor="end">levures</text><text x="268" y="62" fontSize="11" fontWeight="800" fill="#3f52b5">ferments</text>
          <path d={`M${X(t)} 34V158`} stroke="#16203a" strokeWidth="1.6" strokeDasharray="5 4" /><circle cx={X(t)} cy={Y(a)} r="6" fill="#c98a1c" stroke="#fff" strokeWidth="2" /><circle cx={X(t)} cy={Y(b)} r="6" fill="#5a6fd8" stroke="#fff" strokeWidth="2" />
        </>
      }
    >
      <Glissiere nom="Température" texte={`${f(t, 0)} °C`} v={t} min={0} max={65} pas={1} onChange={setT} />
      <Puces nom="Aller à" v={String(t)} onChange={(v) => setT(Number(v))} options={[['5', 'Réfrigérateur'], ['35', 'Pâte au repos'], ['43', 'Yaourtière'], ['60', 'Eau brûlante']]} />
    </Cadre>
  );
}
