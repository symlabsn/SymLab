'use client';
// Roches métamorphiques (SVT 3e, L13) : température et pression selon la profondeur ; minéraux qui se couchent quand on serre.
import { useMemo, useState } from 'react';
import { ecrireFr } from '@/lib/maths/nombres';
import { Cadre, Glissiere, Puces, Reglages, Txt } from '@/components/pc/labo3e/cadre';

const f = (x, d = 0) => ecrireFr(Math.round(x * 10 ** d) / 10 ** d);
const ZONES = [[200, 'argile', 'trop froid pour changer', '#c2bfb2'], [400, 'ardoise', 'épizone', '#8fa0ba'], [600, 'micaschiste', 'mésozone', '#c9ced4'], [750, 'gneiss', 'catazone', '#c39f86'], [9999, 'fusion', 'la roche commence à fondre', '#f0915f']];
export function Profondeur() {
  const [z, setZ] = useState(10);
  const [g, setG] = useState(30);
  const T = 15 + g * z;
  const i = ZONES.findIndex(([t]) => T < t);
  const [, roche, zone] = ZONES[i];
  const Y = (k) => 22 + k * 5.6;
  const X = (t) => 150 + (t / 1200) * 172;
  return (
    <Cadre
      vb="0 0 340 214"
      titre="Température sous la surface et roche obtenue"
      ok={i > 0 && i < 4 ? 'oui' : 'non'}
      bilan={`T = 15 + ${f(g)} × ${f(z)} = ${f(T)} °C. ${i === 0 ? 'Trop froid : l’argile reste une argile.' : i === 4 ? 'Au-dessus de 750 °C environ, la roche commence à fondre : ce n’est plus du métamorphisme.' : `L’argile devient ${{ ardoise: 'une ardoise', micaschiste: 'un micaschiste', gneiss: 'un gneiss' }[roche]} : ${zone}.`}`}
      note="On suppose une forte pression, comme dans une chaîne de montagnes. L’augmentation de température varie selon les régions : 30 °C par km est une valeur courante."
      dessin={
        <>
          <rect width="340" height="214" fill="#eaf3fb" />
          <path d="M14 22L34 10L48 17L70 6L92 16L112 9L126 22Z" fill="#8a9a63" />
          {ZONES.map(([t, , , c], k) => { const a = Math.min(30, Math.max(0, k ? (ZONES[k - 1][0] - 15) / g : 0)); const b = Math.min(30, (t - 15) / g); return b > a ? <rect key={k} x="14" y={Y(a)} width="112" height={Y(b) - Y(a)} fill={c} stroke="#33415c" strokeWidth="0.6" /> : null; })}
          {ZONES.map(([t, r], k) => { const a = Math.min(30, Math.max(0, k ? (ZONES[k - 1][0] - 15) / g : 0)); const b = Math.min(30, (t - 15) / g); return b - a > 2.2 ? <Txt key={k} x={44} y={(Y(a) + Y(b)) / 2 + 4} a="start" p>{r === 'fusion' ? 'fusion' : r}</Txt> : null; })}
          {[0, 10, 20, 30].map((k) => <g key={k}><path d={`M126 ${Y(k)}H131`} stroke="#33415c" /><Txt x={134} y={Y(k) + 4} a="start" p>{`${k}`}</Txt></g>)}
          <path d={`M150 22V190M150 22H326`} stroke="#33415c" />
          {[0, 300, 600, 900, 1200].map((t) => <g key={t}><path d={`M${X(t)} 22V190`} stroke="#33415c" strokeOpacity="0.15" /><Txt x={X(t)} y={16} p>{`${t}`}</Txt></g>)}
          <path d={`M${X(15)} 22L${X(15 + g * 30)} ${Y(30)}`} stroke="#d5401e" strokeWidth="2.4" fill="none" />
          <path d={`M150 ${Y(z)}H${X(T)}`} stroke="#13294b" strokeDasharray="4 3" />
          <circle cx={X(T)} cy={Y(z)} r="5" fill="#ffd23c" stroke="#13294b" strokeWidth="2" />
          <path d={`M30 8V${Y(z)}`} stroke="#33415c" strokeWidth="3" /><circle cx="30" cy={Y(z)} r="5" fill="#ffd23c" stroke="#13294b" strokeWidth="2" />
          <Txt x={14} y={206} a="start" p>profondeur (km)</Txt><Txt x={326} y={206} a="end" p>température (°C)</Txt>
        </>
      }
    >
      <Glissiere nom="Profondeur" texte={`${f(z)} km`} v={z} min={0} max={30} pas={1} onChange={setZ} />
      <Glissiere nom="Augmentation de température" texte={`${f(g)} °C par km`} v={g} min={20} max={40} pas={5} onChange={setG} />
    </Cadre>
  );
}

/** Tirages fixes : angle et place de 70 paillettes de mica. */
const PAILLETTES = Array.from({ length: 70 }, (_, i) => { const h = (k) => { const x = Math.sin(i * 12.9898 + k * 78.233) * 43758.5453; return x - Math.floor(x); }; return [((i % 10) + 0.5 + 0.6 * (h(1) - 0.5)) / 10, (Math.floor(i / 10) + 0.5 + 0.6 * (h(2) - 0.5)) / 7, (h(3) - 0.5) * 180, h(4)]; });
export function Serrer() {
  const [sens, setSens] = useState('vertical');
  const [p, setP] = useState(0);
  const k = p / 100;
  const angles = useMemo(() => PAILLETTES.map(([, , a]) => { const s = 1 - 0.42 * k; const t = Math.atan2(Math.sin((a * Math.PI) / 180) * (sens === 'vertical' ? s ** 4 : s ** -4), Math.cos((a * Math.PI) / 180)); return (t * 180) / Math.PI; }), [k, sens]);
  const ecart = angles.reduce((s, a) => s + Math.min(90, sens === 'vertical' ? Math.abs(a) : 90 - Math.abs(a)), 0) / angles.length;
  const s = 1 - 0.42 * k;
  const [w, h] = sens === 'vertical' ? [150 / Math.sqrt(s), 130 * s] : [150 * s, 130 / Math.sqrt(s)];
  const [x0, y0] = [170 - w / 2, 108 - h / 2];
  const ok = ecart < 15;
  const Fl = ({ x, y, r }) => <path transform={`translate(${x} ${y}) rotate(${r})`} d="M0 -24V-6M-5 -12L0 -5L5 -12" stroke="#d5401e" strokeWidth="4" fill="none" strokeLinecap="round" strokeLinejoin="round" opacity={0.25 + 0.75 * k} />;
  return (
    <Cadre
      vb="0 0 340 214"
      titre="Bloc de roche vu de côté : les paillettes sont des micas"
      ok={ok ? 'oui' : 'non'}
      bilan={`Écart moyen avec le plan des feuillets : ${f(ecart)}°. ${p === 0 ? 'Les micas sont dans tous les sens : pas de feuillets.' : ok ? `Les micas sont couchés : la roche se fend en feuillets ${sens === 'vertical' ? 'horizontaux' : 'verticaux'}, perpendiculaires à la poussée.` : 'Les micas commencent à se coucher.'}`}
      note="Modèle : le bloc s’aplatit et chaque paillette tourne avec lui. Dans la nature, de nouveaux micas poussent aussi directement à plat."
      dessin={
        <>
          <rect width="340" height="214" fill="#eef2f8" />
          <rect x={x0} y={y0} width={w} height={h} rx="5" fill="#d9d2c4" stroke="#5b5346" strokeWidth="1.6" />
          {PAILLETTES.map(([a, b, , c], i) => <rect key={i} x="-8" y="-1.7" width="16" height="3.4" rx="1.6" fill={['#3d434b', '#6a7480', '#8a6b3c'][Math.floor(c * 3)]} transform={`translate(${x0 + 9 + a * (w - 18)} ${y0 + 6 + b * (h - 12)}) rotate(${-angles[i]})`} />)}
          {sens === 'vertical' ? [-45, 0, 45].map((d) => <g key={d}><Fl x={170 + d} y={y0 - 2} r={0} /><Fl x={170 + d} y={y0 + h + 2} r={180} /></g>) : [-35, 0, 35].map((d) => <g key={d}><Fl x={x0 - 2} y={108 + d} r={-90} /><Fl x={x0 + w + 2} y={108 + d} r={90} /></g>)}
          <Txt x={12} y={204} a="start" p>flèches : poussée</Txt>
        </>
      }
    >
      <Puces nom="Sens de la poussée" v={sens} onChange={(x) => { setSens(x); setP(0); }} options={[['vertical', 'De haut en bas'], ['horizontal', 'Par les côtés']]} />
      <Glissiere nom="Force de la poussée" texte={`${f(p)} %`} v={p} min={0} max={100} pas={5} onChange={setP} />
      <Reglages>
        <button type="button" className="btn-sym btn-sym-sm" onClick={() => setP(0)}>Relâcher le bloc de départ</button>
      </Reglages>
    </Cadre>
  );
}
