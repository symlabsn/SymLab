'use client';
// Vue 2D des métaux : lames, coupelle au chalumeau, cinq tubes, gaz recueilli.
import { useStore } from 'zustand';
import { ACIDES, CLIMATS, DUREES, EPROUVETTE, METAUX, OXYDES, TUBE, corrosion, lames, masseLame, tube, vraie } from '@/lab-engine/models/metaux/modele';
import { fr } from '@/lab-engine/core/atelier';
import { T } from '../lentilles/Vue2D';
import { ORDRE, TEINTE_ION } from './noms';

const TACHES = Array.from({ length: 60 }, (_, i) => [((i * 0.618) % 1) * 0.92 + 0.04, ((i * 0.377 + 0.13) % 1) * 0.92 + 0.04, 0.08 + ((i * 0.29) % 1) * 0.14]);
const TEINTE_COUCHE = { fer: '#a8501f', zinc: '#b6bbbb', aluminium: '#ced3d7', plomb: '#76797f', cuivre: '#5b301e' };
function Lames({ m, actions }) {
  const l = lames(m);
  const p = 14.6 / l.length;
  return (
    <>
      <T x={0.5} y={0.75} a="start" t={0.42}>{`${CLIMATS[m.climat]} : ${DUREES[m.duree][1]}`}</T>
      {l.map((id, i) => {
        const v = vraie(id);
        const c = corrosion(v, m.climat, id === 'X' ? 0 : DUREES[m.duree][0]);
        const [x, L, H] = [0.7 + i * p + p * 0.09, p * 0.82, 5.4];
        const f = m.essais[id] ?? [];
        return (
          <g key={id} onClick={() => actions.lame(id)} style={{ cursor: 'pointer' }}>
            <clipPath id={`lame-${id}`}><rect x={x} y="1.3" width={L} height={H} /></clipPath>
            <rect x={x} y="1.3" width={L} height={H} fill={id === 'X' ? '#f1f0ea' : METAUX[v].couleur} />
            <g clipPath={`url(#lame-${id})`}>
              {id !== 'X' && TACHES.slice(0, Math.round(60 * c.couvre)).map(([a, b, r], j) => <circle key={j} cx={x + a * L} cy={1.3 + b * H} r={r * 4.4} fill={j < 60 * c.vert ? '#5fae95' : TEINTE_COUCHE[v]} opacity={v === 'aluminium' ? 0.4 : 0.85} />)}
              {c.percee && TACHES.slice(0, 7).map(([a, b, r], j) => <ellipse key={j} cx={x + a * L} cy={1.3 + b * H} rx={r * 1.7} ry={r * 2.4} fill="#fdfcf6" />)}
              {f.includes('gratter') && <path d={`M${x + L * 0.2} 5.2L${x + L * 0.8} 2.6`} stroke={METAUX[v].couleur} strokeWidth="0.9" />}
            </g>
            <rect x={x} y="1.3" width={L} height={H} fill="none" stroke={m.lame === id ? '#ffb000' : '#5b6b80'} strokeWidth={m.lame === id ? 0.16 : 0.05} />
            {f.includes('aimant') && <T x={x + L / 2} y={7.95} t={0.3} g={600} c={METAUX[v].aimant ? '#b3261e' : '#4a5a70'}>{METAUX[v].aimant ? 'collée à l’aimant' : 'pas attirée'}</T>}
            <T x={x + L / 2} y={7.35} t={0.42}>{id === 'X' ? 'Lame X' : METAUX[v].nom}</T>
            {f.includes('peser') && <T x={x + L / 2} y={8.5} t={0.36} c="#0e7490">{`${fr(masseLame(id), 0)} g`}</T>}
          </g>
        );
      })}
      <T x={0.5} y={9.5} a="start" t={0.32} g={500}>Lames de 10 cm × 20 cm × 1 mm, soit 20 cm³.</T>
    </>
  );
}
function Chauffer({ m, r }) {
  const o = r.oxydation;
  const ox = OXYDES[m.metal];
  const R = 1 + Math.cbrt(m.mC) * 0.42;
  const x = 5 + R - 2 * R * o.x;
  return (
    <>
      <T x={0.5} y={0.8} a="start" t={0.44}>{`${METAUX[m.metal].nom} chauffé dans ${m.gaz === 'air' ? 'l’air' : 'le dioxygène pur'}`}</T>
      <clipPath id="brule"><rect x={x} y="0" width="10" height="10" /></clipPath>
      <path d={`M${5 - R} 5.5Q5 ${5.5 - R * 0.95} ${5 + R} 5.5Z`} fill={METAUX[m.metal].couleur} stroke="#4a5a70" strokeWidth="0.05" />
      <path d={`M${5 - R} 5.5Q5 ${5.5 - R * 0.95} ${5 + R} 5.5Z`} fill={ox.couleur} stroke="#4a5a70" strokeWidth="0.05" clipPath="url(#brule)" />
      <path d="M2.4 5.1Q2.7 6.1 3.6 6.1H6.4Q7.3 6.1 7.6 5.1" fill="none" stroke="#8a96ab" strokeWidth="0.14" />
      <rect x="2.6" y="6.3" width="4.8" height="0.25" fill="#9aa5b4" />
      <rect x="2.2" y="6.6" width="5.6" height="1.7" rx="0.2" fill="#e8ecef" stroke="#8a96ab" strokeWidth="0.05" />
      <rect x="3.2" y="6.95" width="3.6" height="1" fill="#c6d8b0" />
      <T x={6.5} y={7.7} a="end" t={0.62}>{`${fr(o.total, 2)} g`}</T>
      {o.x > 0 && o.x < 1 && <path d="M9.6 3.3L7.4 4.6L9.4 3.9Z" fill="#3f7bff" stroke="#bfe0ff" strokeWidth="0.06" />}
      <path d="M9.4 3.6L11 2.8" stroke="#6b7685" strokeWidth="0.26" />
      {[['métal au départ', `${fr(m.mC, 1)} g`], ['dioxygène fixé', `${fr(o.mO2, 2)} g`], [ox.formule, `${fr(o.oxyde, 2)} g`]].map(([a, b], i) => (
        <g key={a}>
          <T x={11} y={4.4 + i * 1.4} a="start" t={0.34} g={500}>{a}</T>
          <T x={11} y={5 + i * 1.4} a="start" t={0.5} c="#0e7490">{b}</T>
        </g>
      ))}
      <T x={8} y={9.4} t={0.52} c="#7a1f14">{ox.equation}</T>
    </>
  );
}
function Tubes({ m, actions }) {
  return (
    <>
      <T x={0.5} y={0.75} a="start" t={0.42}>{`${ACIDES[m.acide].nom}${m.verse ? ` : ${m.tT} min` : ''}`}</T>
      {ORDRE.map((id, i) => {
        const t = tube(m, id);
        const x = 1.7 + i * 3.15;
        const h = 0.9 + 1.5 * (t.reste / TUBE.m);
        const n = Math.round(t.bulles * 26);
        return (
          <g key={id} onClick={() => actions.lame(id)} style={{ cursor: 'pointer' }}>
            <rect x={x - 1.3} y="1.2" width="2.6" height="7.9" rx="0.2" fill={m.metal === id ? '#fff1c2' : '#f3f5f7'} />
            {m.verse && <path d={`M${x - 0.6} 4.4V6.9Q${x - 0.6} 7.5 ${x} 7.5T${x + 0.6} 6.9V4.4Z`} fill={ACIDES[m.acide].couleur} />}
            {t.reste > 0.002 && <rect x={x - 0.2} y={7.3 - h} width="0.4" height={h} fill={METAUX[id].couleur} stroke="#4a5a70" strokeWidth="0.04" />}
            {Array.from({ length: n }, (_, j) => <circle key={j} cx={x - 0.42 + ((j * 0.37) % 0.85)} cy={7.1 - ((j * 0.61) % 2.6)} r="0.075" fill="#fff" stroke="#6f8aa5" strokeWidth="0.025" />)}
            <path d={`M${x - 0.6} 2V6.9Q${x - 0.6} 7.5 ${x} 7.5T${x + 0.6} 6.9V2`} fill="none" stroke="#5b7ea6" strokeWidth="0.08" />
            {m.flamme[id] !== undefined && <T x={x} y={1.75} t={0.3} c={m.flamme[id] ? '#b3261e' : '#4a5a70'}>{m.flamme[id] ? 'pop !' : 'rien'}</T>}
            <T x={x} y={8.15} t={0.4}>{METAUX[id].nom}</T>
            <T x={x} y={8.8} t={0.34} c={t.h2 > 0 ? TEINTE_ION[id] : '#4a5a70'}>{t.h2 > 0 ? `${fr(t.h2, 1)} mL` : m.verse && m.tT ? 'pas de bulle' : ''}</T>
          </g>
        );
      })}
    </>
  );
}
function Volume({ m, r }) {
  const f = r.flacon;
  const h = 0.8 + m.V / 55;
  const v = Math.min(EPROUVETTE, f.h2);
  const n = f.bulles > 0.004 ? Math.round(4 + f.bulles * 40) : 0;
  const k = Math.cbrt(Math.max(0, f.reste) / m.mV) * (0.7 + 0.5 * Math.cbrt(m.mV));
  return (
    <>
      <T x={0.4} y={0.75} a="start" t={0.38}>{`${fr(m.mV, 2)} g de ${METAUX[m.metal].nom.toLowerCase()}, ${m.V} mL d’acide à ${fr(m.C, 1)} mol/L`}</T>
      <clipPath id="erlm"><path d="M2.6 3.2V4.6L0.8 8.2Q0.7 8.8 1.2 8.8H5.4Q5.9 8.8 5.8 8.2L4 4.6V3.2Z" /></clipPath>
      <rect x="0.6" y={8.8 - h} width="5.4" height={h} fill="#d5e9f2" clipPath="url(#erlm)" />
      <path d="M2.6 3.2V4.6L0.8 8.2Q0.7 8.8 1.2 8.8H5.4Q5.9 8.8 5.8 8.2L4 4.6V3.2" fill="none" stroke="#5b7ea6" strokeWidth="0.08" />
      {k > 0.05 && [-0.55, 0, 0.5].map((d) => <ellipse key={d} cx={(m.plonge ? 3.3 : 6.9) + d * k} cy="8.65" rx={0.32 * k} ry={0.17 * k} fill={METAUX[m.metal].couleur} stroke="#4a5a70" strokeWidth="0.04" />)}
      {Array.from({ length: n }, (_, i) => <circle key={i} cx={2.4 + ((i * 0.41) % 1.9)} cy={8.45 - ((i * 0.53) % Math.max(0.3, h - 0.5))} r="0.08" fill="#fff" stroke="#7f9bb5" strokeWidth="0.025" />)}
      <path d="M7.6 6.8V8.8H12V6.8" fill="none" stroke="#5b7ea6" strokeWidth="0.08" />
      <rect x="7.65" y="7.2" width="4.3" height="1.55" fill="#bcdcec" />
      <rect x="9.3" y={1.7 + (v / 250) * 5.2} width="1.1" height={8.2 - 1.7 - (v / 250) * 5.2} fill="#bcdcec" />
      <path d="M9.3 8.2V1.7H10.4V8.2" fill="none" stroke="#5b7ea6" strokeWidth="0.08" />
      {[0, 50, 100, 150, 200, 250].map((g) => (
        <g key={g}>
          <path d={`M10.4 ${1.7 + (g / 250) * 5.2}h.25`} stroke="#0b2f7a" strokeWidth="0.05" />
          <T x={10.75} y={1.8 + (g / 250) * 5.2} a="start" t={0.28} g={500}>{g}</T>
        </g>
      ))}
      {m.plonge && <path d="M3.3 3.6V2.4H7V8.5H9.85V7.7" fill="none" stroke="#9db4c4" strokeWidth="0.14" />}
      {[['durée', `${m.tV} min`], ['dihydrogène', `${fr(f.h2, 0)} mL`], ['métal restant', `${fr(f.reste, 2)} g`]].map(([a, b], i) => (
        <g key={a}>
          <T x={12.5} y={3 + i * 1.4} a="start" t={0.32} g={500}>{a}</T>
          <T x={12.5} y={3.6 + i * 1.4} a="start" t={0.46} c="#0e7490">{b}</T>
        </g>
      ))}
    </>
  );
}
const VUES = { lames: Lames, chauffer: Chauffer, tubes: Tubes, volume: Volume };
export default function Vue2D({ store, actions }) {
  const m = useStore(store, (s) => s.montage);
  const r = useStore(store, (s) => s.resultat);
  const Vue = VUES[m.poste];
  return (
    <div className="fg2">
      <svg className="gf-feuille" viewBox="0 0 16 10" role="img" aria-label={r.message}>
        <rect width="16" height="10" fill="#fdfcf6" />
        <Vue m={m} r={r} actions={actions} />
      </svg>
    </div>
  );
}
