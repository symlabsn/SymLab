'use client';
// Vue 2D de la vision : coupe de l'œil et pièces détachées, mise au point, consultation.
import { useStore } from 'zustand';
import { DEFAUTS, ENDROITS, LOIN, PARTIES, PATIENTS, TESTS, visible } from '@/lab-engine/models/vision/modele';
import { T } from '../lentilles/Vue2D';

const nb = (x, d = 1) => Number(x.toFixed(d)).toLocaleString('fr-FR').replace('-', '−');
const arc = (cx, cy, rx, ry, a) => Array.from({ length: 49 }, (_, i) => { const t = ((-a + (i * a) / 24) * Math.PI) / 180; return `${i ? 'L' : 'M'}${(cx + rx * Math.cos(t)).toFixed(2)} ${(cy + ry * Math.sin(t)).toFixed(2)}`; }).join('');
const exagere = (e) => Math.max(-0.95, Math.min(0.95, e * 0.28));
/** Œil en coupe, lumière venant de la gauche ; rayon 2 autour de (cx, cy). */
function Oeil({ cx, cy, bombe = 0, pupille = 0.5, long = 1, sauf = [], onPart }) {
  const p = (id) => (onPart ? { onClick: () => onPart(id), style: { cursor: 'pointer' } } : {});
  const x = (k) => cx + k * 2 * long;
  const on = (id) => !sauf.includes(id);
  return (
    <g>
      <path d={arc(cx, cy, 2 * long, 2, 136)} fill={on('vitree') ? '#e4f2f8' : '#fbfaf4'} stroke="#d8d0c4" strokeWidth="0.2" {...p('sclerotique')} />
      <path d={arc(cx, cy, 1.86 * long, 1.86, 134)} fill="none" stroke="#5a221a" strokeWidth="0.09" {...p('choroide')} />
      {on('retine') && <path d={arc(cx, cy, 1.74 * long, 1.74, 122)} fill="none" stroke="#e08a5b" strokeWidth="0.12" {...p('retine')} />}
      <path d={`M${x(0.86)} ${cy + 0.55}L${x(1.35)} ${cy + 1.0}M${x(0.92)} ${cy + 0.42}L${x(1.42)} ${cy + 0.86}`} stroke="#d7b25e" strokeWidth="0.2" {...p('nerf')} />
      {on('cornee') && <path d={`M${x(-0.72)} ${cy - 1.36}Q${x(-1.34)} ${cy} ${x(-0.72)} ${cy + 1.36}`} fill="#cfe6f2" fillOpacity="0.7" stroke="#6fa8c4" strokeWidth="0.09" {...p('cornee')} />}
      {on('iris') && [1, -1].map((s) => <path key={s} d={`M${x(-0.68)} ${cy + s * 1.3}L${x(-0.7)} ${cy + s * pupille}`} stroke="#7a4820" strokeWidth="0.16" {...p('iris')} />)}
      {on('cristallin') && <ellipse cx={x(-0.5)} cy={cy} rx={0.24 + 0.16 * bombe} ry={0.8 - 0.08 * bombe} fill="#fbe9bd" stroke="#c79a3a" strokeWidth="0.06" {...p('cristallin')} />}
    </g>
  );
}
function Rayons({ cx, cy, xo, loin, ecart, long = 1, verre = null, verres = 0, c = '#e08a00', h = 0.42 }) {
  const xc = cx - 1.0 * long;
  const xr = cx + 1.72 * long;
  const xf = xr + exagere(ecart);
  return [h, 0, -h].map((e) => {
    const de = loin ? e : 0;
    const fin = e * (1 - (xr - xc) / (xf - xc));
    const hv = verre === null ? 0 : de + ((e - de) * (verre - xo)) / (xc - xo);
    return <path key={e} d={`M${xo} ${cy + de}${verre === null ? '' : `L${verre} ${cy + hv}`}L${xc} ${cy + e * (1 + verres)}L${xr} ${cy + fin}`} fill="none" stroke={c} strokeWidth="0.06" />;
  });
}
const Flou = ({ x, y, l, h, ex, ey, id, children }) => (
  <g>
    <defs>
      <filter id={id} x="-5%" y="-5%" width="110%" height="110%"><feGaussianBlur stdDeviation={`${Math.min(0.16, Math.abs(ex) * 0.045)} ${Math.min(0.16, Math.abs(ey) * 0.045)}`} /></filter>
      <clipPath id={`${id}c`}><rect x={x} y={y} width={l} height={h} rx="0.15" /></clipPath>
    </defs>
    <rect x={x} y={y} width={l} height={h} rx="0.15" fill="#fbfaf4" stroke="#33415c" strokeWidth="0.06" />
    <g clipPath={`url(#${id}c)`}><g filter={ex || ey ? `url(#${id})` : undefined}>{children}</g></g>
  </g>
);
const PLACES = { cornee: [1.5, 2.0], iris: [1.5, 4.2], cristallin: [1.5, 6.3], aqueuse: [4.3, 8.7], vitree: [13.9, 6.6], retine: [13.9, 2.2] };
function Dissection({ m, actions }) {
  const e = m.etape;
  const sauf = [e >= 2 && 'cornee', e >= 3 && 'iris', e >= 4 && 'cristallin', e >= 6 && 'vitree', e >= 7 && 'retine'].filter(Boolean);
  const l = Object.keys(PLACES).filter((p) => visible(m, p));
  return (
    <>
      <rect x="0.2" y="0.9" width="15.6" height="8.8" rx="0.3" fill="#dfe5ea" stroke="#9aa7b5" strokeWidth="0.08" />
      <T x={0.4} y={0.65} a="start" t={0.44}>{`Œil de bœuf : geste ${e} sur 7`}</T>
      {e < 1 && [[5.8, 3], [6.6, 2.2], [8, 1.9], [9.6, 2.3], [10.4, 3.6], [10.5, 6.3], [9.6, 7.4], [8, 7.8], [6.4, 7.4]].map(([x, y]) => <ellipse key={`${x}${y}`} cx={x} cy={y} rx="0.95" ry="0.6" fill="#f0dfae" stroke="#cdb270" strokeWidth="0.05" />)}
      <Oeil cx={8} cy={4.9} sauf={sauf} onPart={actions.montrer} />
      {l.map((p) => {
        const [x, y] = PLACES[p];
        return (
          <g key={p} onClick={() => actions.montrer(p)} style={{ cursor: 'pointer' }}>
            {p === 'cornee' && <path d={`M${x - 0.8} ${y}Q${x} ${y - 0.95} ${x + 0.8} ${y}`} fill="#cfe6f2" stroke="#6fa8c4" strokeWidth="0.08" />}
            {p === 'iris' && <><circle cx={x} cy={y - 0.35} r="0.62" fill="#7a4820" /><ellipse cx={x} cy={y - 0.35} rx="0.3" ry="0.17" fill="#dfe5ea" /></>}
            {p === 'cristallin' && <><rect x={x - 1} y={y - 0.85} width="2" height="1.05" fill="#fbfaf4" stroke="#b9b09a" strokeWidth="0.04" /><T x={x} y={y - 0.12} t={0.62}>Aa</T><ellipse cx={x} cy={y - 0.34} rx="0.6" ry="0.44" fill="#fbe9bd" fillOpacity="0.45" stroke="#c79a3a" strokeWidth="0.05" /></>}
            {p === 'aqueuse' && <ellipse cx={x} cy={y - 0.35} rx="1.1" ry="0.2" fill="#a9d6ea" />}
            {p === 'vitree' && <path d={`M${x - 1} ${y}Q${x - 0.8} ${y - 1} ${x} ${y - 0.9}T${x + 1} ${y}Z`} fill="#cfe9f4" stroke="#7fb4cb" strokeWidth="0.05" />}
            {p === 'retine' && <path d={`M${x} ${y}Q${x - 0.9} ${y - 0.4} ${x - 0.7} ${y - 1}Q${x} ${y - 0.8} ${x + 0.8} ${y - 1.05}Q${x + 0.8} ${y - 0.3} ${x} ${y}Z`} fill="#f0b99c" stroke="#c26a45" strokeWidth="0.05" />}
            <T x={x} y={y + 0.6} t={0.34}>{PARTIES[p].nom}</T>
          </g>
        );
      })}
      {m.partie && <T x={8} y={9.4} t={0.36} c="#7a1f14">{PARTIES[m.partie].nom}</T>}
    </>
  );
}
function Accommodation({ m, r }) {
  const loin = m.distance >= LOIN;
  const xo = loin ? 0.6 : 4.9 - 3.6 * (Math.log(Math.min(200, m.distance) / 5) / Math.log(40));
  return (
    <>
      <T x={0.4} y={0.7} a="start" t={0.44}>{`${m.age} ans, objet ${loin ? 'loin' : `à ${nb(m.distance, 0)} cm`}`}</T>
      <Oeil cx={8.6} cy={5.4} bombe={Math.min(1, m.effort / 10)} pupille={0.12 + ((r.pupille - 2) / 6) * 0.62} />
      <Rayons cx={8.6} cy={5.4} xo={xo} loin={loin} ecart={r.net ? 0 : r.ecart} />
      {!loin && <g><rect x={xo - 0.12} y={4.7} width="0.24" height="1.4" rx="0.05" fill="#14181f" /><path d={`M${xo} 6.1V7.9M0.6 7.9H5.2`} stroke="#5b6b80" strokeWidth="0.08" /></g>}
      <T x={8.6} y={8.3} t={0.36}>{`accommodation ${nb(m.effort)} δ sur ${nb(r.max)} δ possibles`}</T>
      <Flou x={11.6} y={1.1} l={4} h={2.5} ex={r.net ? 0 : r.ecart} ey={r.net ? 0 : r.ecart} id="vi-a">{loin ? <><rect x="11.6" y="2.9" width="4" height="0.8" fill="#d9bf86" /><path d="M13 3Q13.1 2.2 13 1.9H13.4Q13.3 2.2 13.5 3Z" fill="#6b5444" /><ellipse cx="13.2" cy="1.75" rx="0.75" ry="0.35" fill="#5b8a3c" /></> : <><T x={13.6} y={2.1} t={0.4}>Salam ! Tu viens</T><T x={13.6} y={2.8} t={0.4}>dimanche ?</T></>}</Flou>
      <T x={13.6} y={4.1} t={0.34} c={r.net ? '#1f7a45' : '#b02a1c'}>{r.net ? 'image nette' : `image ${r.ecart < 0 ? 'avant' : 'derrière'} la rétine`}</T>
      <circle cx="13.6" cy="6.3" r="1.2" fill="#8a5426" stroke="#2b150a" strokeWidth="0.1" />
      <circle cx="13.6" cy="6.3" r={(r.pupille / 12) * 1.2} fill="#050406" />
      <T x={13.6} y={8.1} t={0.36}>{`pupille ${nb(r.pupille)} mm`}</T>
      <T x={13.6} y={8.65} t={0.32} c="#5b6b80">{ENDROITS[Math.round(m.lumiere)]}</T>
    </>
  );
}
function Consultation({ m, r }) {
  const p = PATIENTS[m.patient];
  const v = r.vue;
  const long = 1 + (p.trop > 0 ? 0.05 : 0.04) * p.trop;
  const loin = m.test !== 'pres';
  const c = { convergent: '#1f7a45', divergent: '#b23a24', cylindrique: '#6a3fa0' }[m.verre];
  const e = v.net ? [0, 0] : [v.horizontal, v.vertical];
  return (
    <>
      <T x={0.4} y={0.7} a="start" t={0.44}>{`${p.nom}, ${p.age} ans. ${TESTS[m.test].nom}`}</T>
      <Oeil cx={8.2} cy={5.9} bombe={Math.min(1, v.effort / 10)} long={long} />
      <Rayons cx={8.2} cy={5.9} xo={loin ? 0.6 : 1.4} loin={loin} ecart={v.net ? 0 : v.deux ? v.horizontal : v.pire} long={long} verre={m.verre === 'aucun' ? null : 3.9} />
      {v.deux && <Rayons cx={8.2} cy={5.9} xo={0.6} loin ecart={v.vertical} long={long} c="#1f86ff" h={0.6} verre={m.verre === 'aucun' ? null : 3.9} />}
      {m.verre === 'convergent' && <path d="M3.9 4.6Q4.4 5.9 3.9 7.2Q3.4 5.9 3.9 4.6Z" fill="#dff0fb" stroke={c} strokeWidth="0.08" />}
      {m.verre === 'divergent' && <path d="M3.55 4.6H4.25Q3.95 5.9 4.25 7.2H3.55Q3.85 5.9 3.55 4.6Z" fill="#dff0fb" stroke={c} strokeWidth="0.08" />}
      {m.verre === 'cylindrique' && <path d="M3.75 4.6H3.9Q4.45 5.9 3.9 7.2H3.75Z" fill="#eee6fb" stroke={c} strokeWidth="0.08" />}
      <T x={3.9} y={8.1} t={0.34}>{m.verre === 'aucun' ? 'sans verre' : `${m.verre}, ${nb(m.force)} δ`}</T>
      <Flou x={11.4} y={1.2} l={4.2} h={2.9} ex={e[0]} ey={e[1]} id="vi-c">
        {m.test === 'cadran' ? Array.from({ length: 12 }, (_, i) => { const a = (i * Math.PI) / 12; return <path key={i} d={`M${13.5 + 0.4 * Math.cos(a)} ${2.65 + 0.4 * Math.sin(a)}l${Math.cos(a)} ${Math.sin(a)}M${13.5 - 0.4 * Math.cos(a)} ${2.65 - 0.4 * Math.sin(a)}l${-Math.cos(a)} ${-Math.sin(a)}`} stroke="#141a24" strokeWidth="0.09" />; }) : <><T x={13.5} y={2.3} t={0.52}>{loin ? 'La vision' : 'Salam !'}</T><T x={13.5} y={3.3} t={0.52}>{loin ? 'H N E Z' : '9 h 30'}</T></>}
      </Flou>
      <T x={13.5} y={4.7} t={0.34} c={v.net ? '#1f7a45' : '#b02a1c'}>{v.net ? 'vision nette' : v.deux ? 'un sens est flou' : `image ${v.pire < 0 ? 'avant' : 'derrière'} la rétine`}</T>
      {r.avisJuste && <T x={8.2} y={9.0} t={0.42} c="#1f7a45">{DEFAUTS[p.defaut].nom}</T>}
    </>
  );
}
const VUES = { dissection: Dissection, accommodation: Accommodation, consultation: Consultation };
export default function Vue2D({ store, actions }) {
  const m = useStore(store, (s) => s.montage);
  const r = useStore(store, (s) => s.resultat);
  const V = VUES[m.poste];
  return (
    <div className="fg2">
      <svg className="gf-feuille" viewBox="0 0 16 10" role="img" aria-label={r.message}>
        <rect width="16" height="10" fill="#fdfcf6" />
        <V m={m} r={r} actions={actions} />
      </svg>
    </div>
  );
}
