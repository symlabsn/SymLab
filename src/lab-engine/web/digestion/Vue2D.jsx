'use client';
// Vue 2D : schéma du tube digestif, tableau des tubes, surface et sang.
import { useStore } from 'zustand';
import { useTic } from '../paillasse/horloge';
import { fr } from '@/lab-engine/core/atelier';
import { ETAPES, NIVEAUX, NOM_ALIMENT, NOM_ENZYME, NOM_ETAT, NUTRIMENTS, REPAS_MAX, concentration, coupe, fehling, iode, surfaceA } from '@/lab-engine/models/digestion/modele';

const T = ({ x, y, t = 0.4, a = 'middle', c = '#16203a', g = 600, children }) => <text x={x} y={y} fontSize={t} textAnchor={a} fill={c} fontWeight={g}>{children}</text>;
const LIEUX = [null, [3.2, 1.5], [3.3, 3.2], [3.7, 4.9], [3.3, 7], [3.3, 6.1], [3.3, 8.7]];
function Voyage({ m, actions }) {
  const on = (i) => ({ onClick: () => actions.etape(i), style: { cursor: 'pointer' }, stroke: m.etape === i ? '#1553c1' : '#7a3020', strokeWidth: m.etape === i ? 0.16 : 0.06 });
  const l = [['amidon', '#2f6fd0', 'glucose'], ['protides', '#c2431d', 'acides aminés'], ['lipides', '#b97a08', 'acides gras, glycérol'], ['fibres', '#5d7a2a', 'inchangées']];
  return (
    <>
      <path d="M2.6 0.7h1.4a.7.7 0 0 1 .7.7v.5a.6.6 0 0 1-.6.6H2.6Z" fill="#f6c9b4" {...on(1)} />
      <path d="M3.15 2.5h.4V4.3h-.4Z" fill="#e8a08c" {...on(2)} />
      <path d="M3.1 4.3C4.4 4 5.2 4.6 4.9 5.3C4.6 6 3.5 6 3.1 5.6C3.6 5.2 3.6 4.7 3.1 4.3Z" fill="#d9786a" {...on(3)} />
      <path d="M1.6 8.6V6.2h3.7V8.6H4.7V6.8H2.2V8.6Z" fill="#c98b74" {...on(5)} />
      <path d="M2.4 7h2.2v.35H2.6v.25h2v.35h-2v.25h2v.4H2.4v-.4h1.9v-.2H2.4v-.4h1.9v-.2H2.4Z" fill="#f0a890" {...on(4)} />
      <path d="M3.1 8.6h.6v.8h-.6Z" fill="#b06a54" {...on(6)} />
      {m.etape > 0 && <circle cx={LIEUX[m.etape][0]} cy={LIEUX[m.etape][1]} r="0.24" fill="#ffd23c" stroke="#7a5a00" strokeWidth="0.05" />}
      <T x={6} y={1.7} a="start" t={0.55} g={800} c="#1553c1">{ETAPES[m.etape].nom}</T>
      <T x={6} y={2.4} a="start" t={0.38}>{`Suc : ${ETAPES[m.etape].suc}`}</T>
      {l.map(([f, c, fin], i) => {
        const k = coupe(f, m.etape, m.mache);
        return (
          <g key={f} opacity={m.suivie && m.suivie !== f ? 0.35 : 1}>
            <T x={6} y={3.5 + i * 1.1} a="start" g={800} c={c}>{f}</T>
            <rect x="8.1" y={3.15 + i * 1.1} width="4.2" height="0.42" rx="0.1" fill="#dfe6ef" />
            {k > 0 && <rect x="8.1" y={3.15 + i * 1.1} width={4.2 * k} height="0.42" rx="0.1" fill={c} />}
            <T x={8.1} y={3.95 + i * 1.1} a="start" t={0.32}>{k >= 0.99 ? fin : k > 0 ? `coupé à ${fr(k * 100, 0)} %` : 'entier'}</T>
          </g>
        );
      })}
    </>
  );
}
function Tubes({ m, actions }) {
  const n = m.tubes.length;
  const X = (i) => 2 + i * 2.3;
  return (
    <>
      {m.tubes.map((t, i) => (
        <g key={i} onClick={() => actions.tube(i)} style={{ cursor: 'pointer' }}>
          <rect x={X(i) - 0.75} y="3.1" width="1.5" height="2.1" rx="0.15" fill={{ 0: '#cfe9fb', 37: '#fdebd2', 100: '#fbd0c4' }[t.T]} stroke="#7b8797" strokeWidth="0.05" />
          <path d={`M${X(i) - 0.28} 1.9V4.6a.28 .28 0 0 0 .56 0V1.9`} fill={t.aliment === 'huile' ? (t.bile ? '#f0e6b0' : '#d3e8f3') : t.x > 0.9 ? '#d3e8f3' : '#ffffff'} stroke={m.choisi === i ? '#1553c1' : '#16203a'} strokeWidth={m.choisi === i ? 0.12 : 0.06} />
          {t.aliment === 'huile' && !t.bile && t.x < 0.95 && <rect x={X(i) - 0.25} y="2.6" width="0.5" height="0.35" fill="#e8b81c" />}
          <T x={X(i)} y={1.6} g={800} t={0.5}>{i + 1}</T>
          <T x={X(i)} y={5.65} t={0.38} g={800} c="#c2431d">{`${t.T} °C`}</T>
          <T x={X(i)} y={6.2} t={0.29}>{NOM_ALIMENT[t.aliment]}</T>
          <T x={X(i)} y={6.6} t={0.29}>{t.entier ? 'gros morceau' : ''}</T>
          <T x={X(i)} y={7} t={0.29} c="#1553c1">{`${NOM_ENZYME[t.enzyme]}${t.acide ? ' + acide' : ''}${t.bile ? ' + bile' : ''}`}</T>
          <T x={X(i)} y={7.4} t={0.29}>{NOM_ETAT[t.etat].split(' ')[0]}</T>
          {m.iode && <circle cx={X(i) - 0.35} cy="8.1" r="0.3" fill={iode(t) ? '#16123f' : '#d9902a'} stroke="#7b8797" strokeWidth="0.05" />}
          {m.fehling && <circle cx={X(i) + 0.35} cy="8.1" r="0.3" fill={fehling(t) ? '#c2431d' : '#2f7fe0'} stroke="#7b8797" strokeWidth="0.05" />}
        </g>
      ))}
      <T x={0.5} y={9.3} a="start" t={0.36} g={800}>{`${fr(m.minutes, 0)} min`}</T>
      <T x={0.5} y={9.9} a="start" t={0.33}>{m.iode || m.fehling ? 'à gauche eau iodée, à droite Fehling' : `${n} tubes à comparer`}</T>
    </>
  );
}
function Paroi({ m }) {
  if (m.apres > 0) {
    const x = (t) => 1.6 + (t / REPAS_MAX) * 10.4;
    const y = (c) => 7.5 - (c / 2.5) * 5.4;
    return (
      <>
        {[0, 0.5, 1, 1.5, 2, 2.5].map((c) => <g key={c}><path d={`M1.6 ${y(c)}H12`} stroke="#d5deea" strokeWidth="0.03" /><T x={1.45} y={y(c) + 0.12} t={0.35} a="end">{fr(c, 1)}</T></g>)}
        {[0, 60, 120, 180, 240, 300].map((t) => <T key={t} x={x(t)} y={8} t={0.35}>{t}</T>)}
        <path d="M1.6 2V7.5H12" fill="none" stroke="#16203a" strokeWidth="0.07" />
        {Object.entries(NUTRIMENTS).map(([id, n], i) => <g key={id}><polyline points={Array.from({ length: Math.floor(m.apres / 5) + 1 }, (_, k) => `${x(k * 5)},${y(concentration(id, k * 5, m.aplaties))}`).join(' ')} fill="none" stroke={{ glucose: '#2f6fd0', aa: '#c2431d', graisses: '#b97a08' }[id]} strokeWidth="0.12" /><T x={5.2 + [0, 1.9, 5][i]} y={1.5} a="start" t={0.36} g={800} c={{ glucose: '#2f6fd0', aa: '#c2431d', graisses: '#b97a08' }[id]}>{n.nom}</T></g>)}
        <T x={0.6} y={1.5} a="start" t={0.36} g={800} c="#1553c1">dans le sang (g/L)</T>
        <T x={0.6} y={8.9} a="start" t={0.36} g={800} c="#1553c1">minutes après le repas</T>
      </>
    );
  }
  return (
    <>
      <T x={0.6} y={1.6} a="start" t={0.5} g={800} c="#1553c1">Surface de la paroi</T>
      {NIVEAUX.map((n, i) => {
        const on = i <= m.niveau;
        const s = surfaceA(i);
        return (
          <g key={n.id} opacity={on ? 1 : 0.4}>
            <T x={0.8} y={2.9 + i * 1.35} a="start" g={800}>{`${i ? '+ ' : ''}${n.nom}${i ? ` (× ${n.facteur})` : ''}`}</T>
            <T x={12} y={2.9 + i * 1.35} a="end" g={800} c="#c2431d">{on ? `${fr(s, s < 2 ? 2 : 0)} m²` : '?'}</T>
            <rect x="0.8" y={3.1 + i * 1.35} width="11.2" height="0.3" rx="0.08" fill="#dfe6ef" />
            {on && <rect x="0.8" y={3.1 + i * 1.35} width={Math.max(0.04, (11.2 * s) / 200)} height="0.3" rx="0.08" fill="#e0705c" />}
          </g>
        );
      })}
    </>
  );
}
export default function Vue2D({ store, actions }) {
  const m = useStore(store, (s) => s.montage);
  useTic(m.marche, (dt) => actions.passer(dt * 7.5));
  const V = { voyage: Voyage, tubes: Tubes, paroi: Paroi }[m.poste];
  return (
    <div className="fg2">
      <svg className="gf-feuille" viewBox="0 -0.7 18 14.8" role="img" aria-label={{ voyage: 'Schéma du tube digestif', tubes: 'Tubes à essai', paroi: 'Surface et nutriments dans le sang' }[m.poste]}><V m={m} actions={actions} /></svg>
    </div>
  );
}
