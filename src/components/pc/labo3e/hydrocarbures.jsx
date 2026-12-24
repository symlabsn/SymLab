'use client';
// Chaîne carbonée et formule générale ; air nécessaire à une combustion complète (PC 3e, C4).
import { useState } from 'react';
import { GAZ, brute, equationCombustion, hydrogenes, nommer, planche, semiDeveloppee } from '@/lab-engine/models/hydrocarbures/modele';
import { Cadre, Glissiere, Puces, Reglages, Txt, f } from './cadre';

const FAM = { 1: ['alcane', 'CₙH₂ₙ₊₂', (n) => `2 × ${n} + 2 = ${2 * n + 2}`], 2: ['alcène', 'CₙH₂ₙ', (n) => `2 × ${n} = ${2 * n}`], 3: ['alcyne', 'CₙH₂ₙ₋₂', (n) => `2 × ${n} − 2 = ${2 * n - 2}`] };
export function ChaineCarbonee() {
  const [n, setN] = useState(3);
  const [liaison, setLiaison] = useState(1);
  const l = n < 2 ? 1 : liaison;
  const { carbones, hydrogenes: hyd, liaisons } = planche(n, l, false);
  const k = Math.min(46, 270 / (n + 0.6));
  const P = ([x, y]) => [170 + (x - (n - 1) / 2) * k, 96 - y * k];
  const [nom, formule, calcul] = FAM[l];
  const h = hydrogenes(n, l);
  const x = nommer(n, l, false);
  const trait = (a, b, o, cle) => {
    const d = Math.hypot(b[0] - a[0], b[1] - a[1]);
    const [u, v] = [(b[0] - a[0]) / d, (b[1] - a[1]) / d];
    return Array.from({ length: o }, (_, i) => { const e = (i - (o - 1) / 2) * k * 0.13; return <path key={`${cle}${i}`} d={`M${a[0] - v * e} ${a[1] + u * e}L${b[0] - v * e} ${b[1] + u * e}`} stroke={['#5b6b80', '#e08a1a', '#d23b2a'][o - 1]} strokeWidth={Math.max(2, k * 0.06)} />; });
  };
  return (
    <Cadre
      titre={`${x.usuel || x.nom}, ${brute(n, h)}`}
      ok="oui"
      bilan={`${n} C et ${h} H : ${brute(n, h)}, un ${nom}.`}
      note={n < 2 && liaison > 1 ? 'Avec un seul carbone, il n’y a pas de liaison C–C : seul le méthane existe.' : `Formule générale des ${nom}s : ${formule}. Ici H : ${calcul(n)}. Masse molaire : ${12 * n + h} g/mol.`}
      dessin={
        <>
          <rect width="340" height="210" fill="#fdfcf6" />
          {liaisons.map((q) => trait(P(carbones[q.a]), P(carbones[q.b]), q.ordre, `c${q.a}`))}
          {hyd.map((q, i) => trait(P(carbones[q.c]), P(q.p), 1, `h${i}`))}
          {carbones.map((p, i) => <g key={i}><circle cx={P(p)[0]} cy={P(p)[1]} r={k * 0.25} fill="#2f3338" /><Txt x={P(p)[0]} y={P(p)[1] + 4} c="#ffffff">C</Txt></g>)}
          {hyd.map((q, i) => <g key={i}><circle cx={P(q.p)[0]} cy={P(q.p)[1]} r={k * 0.19} fill="#ffffff" stroke="#5b6b80" /><Txt x={P(q.p)[0]} y={P(q.p)[1] + 3.6} p>H</Txt></g>)}
          <Txt x={170} y={182} c="#7a1f14">{semiDeveloppee(n, l, false)}</Txt>
        </>
      }
    >
      <Glissiere nom="Atomes de carbone" texte={`${n}`} v={n} min={1} max={6} onChange={setN} />
      <Reglages>
        <Puces nom="Liaison entre les deux premiers carbones" v={l} onChange={setLiaison} options={[[1, 'Simple'], [2, 'Double'], [3, 'Triple']]} />
      </Reglages>
    </Cadre>
  );
}
export function FlammeAir() {
  const [id, setId] = useState('methane');
  const [air, setAir] = useState(20);
  const { nom, n, h } = GAZ[id];
  const besoin = 5 * (n + h / 4);
  const ok = air >= besoin;
  const noir = air < 0.55 * besoin;
  const H = Math.min(1, air / 40);
  return (
    <Cadre
      titre={`${nom} : ${equationCombustion(n, h).texte}`}
      ok={ok ? 'oui' : 'non'}
      bilan={ok ? `Combustion complète : ${f(besoin)} L d’air suffisent pour 1 L de gaz.` : `Combustion incomplète : il manque ${f(besoin - air)} L d’air.`}
      note={ok ? 'Il ne se forme que du dioxyde de carbone et de l’eau. La flamme est bleue.' : 'Une partie du carbone donne du monoxyde de carbone CO, toxique, et de la suie noire.'}
      dessin={
        <>
          <rect width="340" height="210" fill="#1d2733" />
          <path d="M70 200h44l-6-12h-9v-56h-14v56h-9z" fill="#9aa5b4" />
          {ok ? <><path d="M92 58Q114 98 99 132H85Q70 98 92 58Z" fill="#3f7bff" /><path d="M92 96Q100 114 96 132H88Q84 114 92 96Z" fill="#d2f4ff" /></> : <><path d="M92 34Q124 90 102 132H82Q60 90 92 34Z" fill="#ff9a1e" /><path d="M92 74Q106 106 97 132H87Q78 106 92 74Z" fill="#ffe9a8" /></>}
          {noir && [0, 1, 2, 3, 4, 5, 6].map((i) => <circle key={i} cx={82 + ((i * 13) % 26)} cy={34 - i * 4.4} r={3.4} fill="#0a0908" stroke="#4a4540" strokeWidth="0.5" />)}
          <rect x="180" y="20" width="44" height="164" rx="4" fill="#2a3a4c" stroke="#6b7f95" />
          <rect x="182" y={182 - 160 * H} width="40" height={160 * H} rx="3" fill={ok ? '#4fa3e0' : '#d98a2b'} />
          <path d={`M174 ${182 - 160 * (besoin / 40)}H230`} stroke="#7dff9a" strokeWidth="2.4" strokeDasharray="5 3" />
          <Txt x={236} y={186 - 160 * (besoin / 40)} a="start" c="#7dff9a">{f(besoin)} L</Txt>
          <Txt x={202} y={200} c="#e8eef5" p>air : {f(air)} L</Txt>
          <Txt x={296} y={30} c="#e8eef5" p>pour 1 L</Txt>
          <Txt x={296} y={44} c="#e8eef5" p>de gaz</Txt>
        </>
      }
    >
      <Reglages>
        <Puces nom="Gaz" v={id} onChange={setId} options={Object.entries(GAZ).map(([k, g]) => [k, g.nom])} />
      </Reglages>
      <Glissiere nom="Volume d’air pour 1 L de gaz" texte={`${f(air)} L`} v={air} min={2} max={40} pas={0.5} onChange={setAir} />
    </Cadre>
  );
}
