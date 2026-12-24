'use client';
// Vue 2D : schéma du bécher et courbe de température, ou tableau des huit phénomènes.
import { useStore } from 'zustand';
import { fr } from '@/lab-engine/core/atelier';
import { PHENOMENES } from '@/lab-engine/models/etats/modele';
import { useTic } from '../paillasse/horloge';

const couper = (t, n) => {
  const l = [''];
  for (const w of t.split(' ')) if ((l.at(-1) + w).length > n) l.push(w);
    else l[l.length - 1] = `${l.at(-1)} ${w}`.trim();
  return l;
};
function Tableau({ m, actions }) {
  return (
    <svg viewBox="0 0 16 12" className="gf-feuille" role="img" aria-label="Huit phénomènes à classer">
      <rect width="16" height="12" fill="#fbf7ee" />
      {PHENOMENES.map((p, i) => {
        const e = m.essais[p.id];
        const [x, y] = [0.4 + (i % 4) * 3.85, 0.5 + Math.floor(i / 4) * 5.7];
        const actif = m.phenomene === p.id;
        const juste = e.choix === p.type;
        const lignes = [...couper(p.nom, 18).map((t) => [t, true]), ...(e.lance ? couper(p.vu, 27).map((t) => [t]) : []), ...(e.preuve ? couper(p.preuve, 27).map((t) => [t, false, '#1f6d3a']) : [])];
        return (
          <g key={p.id} onClick={() => actions.phenomene(p.id)} style={{ cursor: 'pointer' }}>
            <rect x={x} y={y} width="3.65" height="5.4" rx="0.25" fill={e.choix ? (juste ? '#e6f5ea' : '#fdecea') : '#ffffff'} stroke={actif ? '#1553c1' : '#cddbeb'} strokeWidth={actif ? 0.12 : 0.05} />
            {lignes.map(([t, gras, c], k) => (
              <text key={k} x={x + 0.18} y={y + 0.55 + k * 0.42} fontSize={gras ? 0.36 : 0.265} fontWeight={gras ? 700 : 500} fill={c ?? '#16203a'}>
                {t}
              </text>
            ))}
            {e.choix && (
              <text x={x + 1.82} y={y + 5.15} textAnchor="middle" fontSize="0.4" fontWeight="800" fill={juste ? '#1f9d4d' : '#c0392b'}>
                {`${e.choix} ${juste ? '✓' : '?'}`}
              </text>
            )}
          </g>
        );
      })}
    </svg>
  );
}

function Courbe({ m, r }) {
  const eau = r.corps.id === 'eau';
  const [y0, y1] = [eau ? -20 : 0, 120];
  const xMax = Math.max(12, Math.ceil(m.t / 60 / 6) * 6);
  const X = (t) => 6.6 + (t / 60 / xMax) * 8.8;
  const Y = (T) => 10.9 - ((T - y0) / (y1 - y0)) * 9.6;
  const total = r.masseSolide + r.masseLiquide;
  const hl = (total / 250) * 5.2 * 1.2;
  const solide = r.masseSolide / Math.max(1e-6, total);
  const pts = [...m.courbe.map((p) => [p.t, p.T]), [m.t, r.T]];
  return (
    <svg viewBox="0 0 16 12" className="gf-feuille" role="img" aria-label={`Bécher de ${r.corps.nom} à ${fr(r.T, 1)} °C et courbe de température`}>
      <rect width="16" height="12" fill="#fdfcf6" />
      {/* bécher */}
      <rect x="0.9" y={9 - hl} width="3.4" height={hl} fill={eau ? '#bfe0f2' : '#f3e2b0'} opacity={1 - solide * 0.75} />
      {eau
        ? Array.from({ length: 7 }, (_, i) => {
            const s = 0.95 * Math.cbrt(solide);
            return solide > 0.002 && <rect key={i} x={1.05 + (i % 4) * 0.8} y={solide > 0.97 ? 8 - Math.floor(i / 4) * 0.95 : 9 - hl - s * 0.2} width={s} height={s} rx="0.15" fill="#eaf6fd" stroke="#7fb6d8" strokeWidth="0.05" />;
          })
        : solide > 0.002 && <rect x={2.6 - 1.6 * Math.cbrt(solide)} y={9 - hl * Math.cbrt(solide)} width={3.2 * Math.cbrt(solide)} height={hl * Math.cbrt(solide)} rx="0.15" fill="#fffdf5" stroke="#b9ad85" strokeWidth="0.05" />}
      <path d="M0.75 4.2 L0.9 4.4 V9 H4.3 V4.4 L4.55 4.1" fill="none" stroke="#5b7a96" strokeWidth="0.12" />
      <rect x="2.9" y="2" width="0.26" height="6.4" rx="0.13" fill="#fff" stroke="#5b7a96" strokeWidth="0.05" />
      <rect x="2.98" y={8.2 - ((r.T + 20) / 140) * 5.8} width="0.1" height={0.2 + ((r.T + 20) / 140) * 5.8} fill="#d42a1f" />
      <circle cx="3.03" cy="8.4" r="0.2" fill="#d42a1f" />
      <text x="3.4" y="2.6" fontSize="0.5" fontWeight="700" fill="#b3261e">{`${fr(r.T, 1)} °C`}</text>
      {r.phase === 'ebullition' && [1.3, 2, 2.6, 3.6, 4].map((x, i) => <circle key={x} cx={x} cy={9 - ((i * 37) % 10) * hl * 0.09} r="0.11" fill="#fff" stroke="#7fb6d8" strokeWidth="0.03" />)}
      {m.couvercle && <path d="M0.6 3.8 L4.7 3.4" stroke="#7fb6d8" strokeWidth="0.22" />}
      <rect x="0.6" y="9.15" width="4" height="0.55" rx="0.1" fill={m.mode === 'chauffe' ? '#d2422f' : m.mode === 'froid' ? '#5fb4e6' : '#8b949e'} />
      <text x="2.6" y="10.4" textAnchor="middle" fontSize="0.42" fontWeight="700" fill="#24324a">
        {{ chauffe: 'plaque allumée', froid: 'bain froid', arret: 'arrêt' }[m.mode]}
      </text>
      <text x="2.6" y="11" textAnchor="middle" fontSize="0.4" fill="#24324a">
        {`solide ${fr(r.masseSolide, 0)} g ; liquide ${fr(r.masseLiquide, 0)} g`}
      </text>
      {m.vapeur > 0 && (
        <text x="2.6" y="11.55" textAnchor="middle" fontSize="0.4" fill="#24324a">
          {`vapeur ${fr(m.vapeur, 0)} g`}
        </text>
      )}
      {/* courbe */}
      {Array.from({ length: (y1 - y0) / 20 + 1 }, (_, i) => y0 + i * 20).map((T) => (
        <g key={T}>
          <line x1="6.6" x2="15.4" y1={Y(T)} y2={Y(T)} stroke="#cddbeb" strokeWidth="0.04" />
          <text x="6.4" y={Y(T) + 0.15} textAnchor="end" fontSize="0.42">
            {String(T).replace('-', '−')}
          </text>
        </g>
      ))}
      {Array.from({ length: 7 }, (_, i) => (i * xMax) / 6).map((t) => (
        <g key={t}>
          <line y1={Y(y0)} y2={Y(y1)} x1={X(t * 60)} x2={X(t * 60)} stroke="#cddbeb" strokeWidth="0.04" />
          <text x={X(t * 60)} y="11.45" textAnchor="middle" fontSize="0.42">
            {fr(t)}
          </text>
        </g>
      ))}
      <text x="5.6" y="0.7" fontSize="0.46" fontWeight="700" fill="#1553c1">
        température (°C)
      </text>
      <text x="15.6" y="11.9" textAnchor="end" fontSize="0.42" fontWeight="700" fill="#1553c1">
        temps (min)
      </text>
      <polyline points={pts.map(([t, T]) => `${X(t)},${Y(T)}`).join(' ')} fill="none" stroke="#d2422f" strokeWidth="0.13" strokeLinejoin="round" />
      <circle cx={X(m.t)} cy={Y(r.T)} r="0.17" fill="#0a2257" />
    </svg>
  );
}

export default function Vue2D({ store, actions }) {
  const m = useStore(store, (s) => s.montage);
  const r = useStore(store, (s) => s.resultat);
  useTic(m.marche && m.poste === 'chauffe', (dt) => actions.passer(dt * 12));
  return <div className="fg2">{m.poste === 'chauffe' ? <Courbe m={m} r={r} /> : <Tableau m={m} actions={actions} />}</div>;
}
