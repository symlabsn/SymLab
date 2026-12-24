'use client';
// Cycle des roches (SVT 3e, L14) : une matière, une transformation, une flèche ; durée d'un tour et d'un raccourci.
import { useState } from 'react';
import { ecrireFr } from '@/lib/maths/nombres';
import { Cadre, Glissiere, Puces, Txt } from '@/components/pc/labo3e/cadre';

const BOITES = { magma: ['Magma', 54, 128, '#f0622a'], magmatique: ['Roche magmatique', 92, 38, '#d99a86'], sediment: ['Sédiments', 246, 38, '#e6c877'], sedimentaire: ['Roche sédimentaire', 284, 128, '#c98f4e'], metamorphique: ['Roche métamorphique', 170, 186, '#a9b1c2'] };
const EFFETS = [['refroidir', 'Elle refroidit'], ['user', 'Pluie et vent l’usent'], ['coller', 'On la tasse et on la colle'], ['ecraser', 'Écrasée et chauffée'], ['fondre', 'Elle fond']];
const NOM = { refroidir: 'refroidissement', user: 'érosion, transport, dépôt', coller: 'tassement, cimentation', ecraser: 'pression et chaleur', fondre: 'fusion' };
const SUITE = {
  magma: { refroidir: ['magmatique', 'Le magma durcit : granite s’il refroidit lentement, basalte s’il refroidit vite.'], user: 'Le magma est liquide et profond : la pluie ne l’atteint pas.', coller: 'Le magma n’est pas fait de grains : il n’y a rien à coller.', ecraser: 'Un liquide ne forme pas de feuillets. Il doit d’abord refroidir.', fondre: 'Le magma est déjà fondu.' },
  magmatique: { refroidir: 'La roche est déjà solide.', user: ['sediment', 'Une fois à la surface, la roche s’use et ses grains se déposent.'], coller: 'Ce n’est pas encore du sable : il faut d’abord l’user.', ecraser: ['metamorphique', 'Un raccourci : un granite devient directement un gneiss.'], fondre: ['magma', 'Une roche magmatique très chauffée fond de nouveau.'] },
  sediment: { refroidir: 'Les grains sont déjà froids.', user: 'Ce sont déjà des grains.', coller: ['sedimentaire', 'Le sable devient un grès, la boue une argile compacte.'], ecraser: 'Les grains doivent d’abord devenir une roche.', fondre: 'Au fond de l’eau, il fait bien trop froid.' },
  sedimentaire: { refroidir: 'La roche est déjà solide.', user: ['sediment', 'Une roche sédimentaire peut s’user à son tour et redonner des grains.'], coller: 'Ses grains sont déjà collés.', ecraser: ['metamorphique', 'Le grès devient un quartzite, l’argile un micaschiste.'], fondre: ['magma', 'Enfouie très profond, elle peut fondre.'] },
  metamorphique: { refroidir: 'Elle est solide : la refroidir ne change plus ses minéraux.', user: ['sediment', 'Soulevée puis usée, elle donne des grains.'], coller: 'Il faut d’abord la réduire en grains.', ecraser: 'Elle reste métamorphique : l’argile a donné un micaschiste, puis un gneiss.', fondre: ['magma', 'Au-delà de 700 °C environ, elle commence à fondre.'] },
};
function Fleche({ a, b, c, l = 3, o = 1 }) {
  const [[x0, y0], [x1, y1]] = [a, b]; const d = Math.hypot(x1 - x0, y1 - y0); const [ux, uy] = [(x1 - x0) / d, (y1 - y0) / d];
  const [ax, ay, bx, by] = [x0 + ux * 26, y0 + uy * 19, x1 - ux * 34, y1 - uy * 22];
  return <g opacity={o}><path d={`M${ax} ${ay}L${bx - ux * 5} ${by - uy * 5}`} stroke={c} strokeWidth={l} /><path d={`M${bx} ${by}l${-ux * 10 - uy * 6} ${-uy * 10 + ux * 6}l${uy * 12} ${-ux * 12}z`} fill={c} /></g>;
}
export function Fleches() {
  const [de, setDe] = useState('magma');
  const [e, setE] = useState('refroidir');
  const s = SUITE[de][e];
  const ok = Array.isArray(s);
  return (
    <Cadre
      vb="0 0 340 214"
      titre="Cycle des roches : la flèche suivie"
      ok={ok ? 'oui' : 'non'}
      bilan={ok ? `${NOM[e][0].toUpperCase()}${NOM[e].slice(1)} : ${BOITES[de][0].toLowerCase()} → ${BOITES[s[0]][0].toLowerCase()}. ${s[1]}` : `Pas de flèche ici. ${s}`}
      note="Le soulèvement, qui ramène une roche profonde à la surface, n’est pas dessiné : la roche ne change pas de famille."
      dessin={
        <>
          <rect width="340" height="214" fill="#f2f5fa" />
          {Object.entries(SUITE).flatMap(([a, l]) => Object.entries(l).filter(([, x]) => Array.isArray(x)).map(([k, [b]]) => <Fleche key={a + k} a={[BOITES[a][1], BOITES[a][2]]} b={[BOITES[b][1], BOITES[b][2]]} c="#b6c1d0" l={1.6} />))}
          {ok && <Fleche a={[BOITES[de][1], BOITES[de][2]]} b={[BOITES[s[0]][1], BOITES[s[0]][2]]} c="#d5401e" l={4.5} />}
          {Object.entries(BOITES).map(([k, [n, x, y, c]]) => { const w = k === 'magma' ? 62 : k === 'sediment' ? 72 : 92; const [p, q] = n.startsWith('Roche') ? ['Roche', n.slice(6)] : [n]; return <g key={k} onClick={() => setDe(k)} style={{ cursor: 'pointer' }}><rect x={x - w / 2} y={y - 17} width={w} height="34" rx="9" fill={c} stroke={k === de ? '#13294b' : '#ffffff'} strokeWidth={k === de ? 3 : 1.5} />{q ? <><Txt x={x} y={y - 3} p>{p}</Txt><Txt x={x} y={y + 10} p>{q}</Txt></> : <Txt x={x} y={y + 4} p>{p}</Txt>}</g>; })}
        </>
      }
    >
      <Puces nom="Matière de départ" v={de} onChange={setDe} options={Object.entries(BOITES).map(([k, [n]]) => [k, n])} />
      <Puces nom="Ce qui lui arrive" v={e} onChange={setE} options={EFFETS} />
    </Cadre>
  );
}

const ETAPES = [['refroidir', 'refroidissement', '#2f7fd6'], ['soulever', 'soulèvement', '#7d9a55'], ['user', 'érosion et dépôt', '#1f9aa8'], ['coller', 'cimentation', '#a8742a'], ['ecraser', 'pression, chaleur', '#7a4fc0'], ['fondre', 'fusion', '#e0471f']];
export function Durees() {
  const [d, setD] = useState({ refroidir: 1, soulever: 30, user: 10, coller: 20, ecraser: 20, fondre: 10 });
  const total = ETAPES.reduce((s, [k]) => s + d[k], 0);
  const court = d.refroidir + d.ecraser + d.fondre;
  const max = 160;
  const barre = (cles, y) => { let x = 14; return cles.map((k) => { const [, n, c] = ETAPES.find((e) => e[0] === k); const w = (d[k] / max) * 312; const r = <g key={k}><rect x={x} y={y} width={w} height="26" fill={c} stroke="#fff" />{w > 18 && <Txt x={x + w / 2} y={y + 17} p c="#fff">{ecrireFr(d[k])}</Txt>}<title>{n}</title></g>; x += w; return r; }); };
  const tours = Math.floor(4500 / total);
  return (
    <Cadre
      vb="0 0 340 214"
      titre="Durée d’un tour, en millions d’années"
      ok="oui"
      bilan={`Tour complet : ${ecrireFr(total)} millions d’années. Raccourci par la roche métamorphique : ${ecrireFr(court)}. Depuis 4 500 millions d’années, il y aurait eu le temps de faire ${ecrireFr(tours)} tours complets.`}
      note="Durées choisies pour comparer. Les vraies durées changent beaucoup d’une région à l’autre."
      dessin={
        <>
          <rect width="340" height="214" fill="#f2f5fa" />
          <Txt x={14} y={20} a="start" p>Tour complet</Txt>{barre(ETAPES.map((e) => e[0]), 27)}
          <Txt x={14} y={74} a="start" p>Raccourci</Txt>{barre(['refroidir', 'ecraser', 'fondre'], 81)}
          <path d="M14 122H326" stroke="#33415c" />{[0, 40, 80, 120, 160].map((t) => <g key={t}><path d={`M${14 + (t / max) * 312} 119v6`} stroke="#33415c" /><Txt x={14 + (t / max) * 312} y={137} p>{`${t}`}</Txt></g>)}
          {ETAPES.map(([k, n, c], i) => <g key={k}><rect x={14 + (i % 2) * 160} y={152 + Math.floor(i / 2) * 20} width="13" height="13" rx="3" fill={c} /><Txt x={33 + (i % 2) * 160} y={163 + Math.floor(i / 2) * 20} a="start" p>{n}</Txt></g>)}
        </>
      }
    >
      <Glissiere nom="Soulèvement" texte={`${ecrireFr(d.soulever)} millions d’années`} v={d.soulever} min={5} max={60} pas={5} onChange={(v) => setD({ ...d, soulever: v })} />
      <Glissiere nom="Érosion et dépôt" texte={`${ecrireFr(d.user)} millions d’années`} v={d.user} min={5} max={30} pas={5} onChange={(v) => setD({ ...d, user: v })} />
      <Glissiere nom="Pression et chaleur" texte={`${ecrireFr(d.ecraser)} millions d’années`} v={d.ecraser} min={5} max={35} pas={5} onChange={(v) => setD({ ...d, ecraser: v })} />
    </Cadre>
  );
}
