'use client';
// Le pagne vu de dessus : figures, axes, centres et réglages, sans la 3D.
import { useStore } from 'zustand';
import { fr } from '@/lab-engine/core/atelier';
import { BEC, composee, paire, pointMotif, reussi } from '@/lab-engine/models/pagne/modele';

const U = 26;
const X = (x) => 202 + x * U;
const Y = (y) => 146 - y * U;
const OISEAU = [[[-0.62, 0.02], [-0.3, 0.36], [0.12, 0.48], [0.5, 0.26], [0.52, -0.05], [0.2, -0.36], [-0.25, -0.3]], [[0.55, 0.3], [0.6, 0.58], [0.8, 0.6], [0.92, 0.45], [1.22, 0.36], [0.92, 0.3], [0.7, 0.22]], [[-0.62, 0.05], [-1.2, 0.42], [-0.95, 0.06], [-1.25, -0.2], [-0.6, -0.08]], [[0.02, -0.38], [0.02, -0.86], [0.2, -0.86], [0.09, -0.8], [0.09, -0.38]]];
const COULEURS = ['#1c3f94', '#c4511a', '#17683c', '#6b2c86', '#a3222b'];
export default function Vue2D({ store, actions }) {
  const m = useStore(store, (s) => s.montage);
  const r = useStore(store, (s) => s.resultat);
  const base = m.mode === 'trouver' ? COULEURS[m.enigme] : COULEURS[0];
  const ok = reussi(m);
  const A = pointMotif(r.figures[0].pose, BEC);
  const droite = (c, phi, coul, k) => {
    const [dx, dy] = [Math.cos((phi * Math.PI) / 180) * 12, Math.sin((phi * Math.PI) / 180) * 12];
    return <path key={k} d={`M${X(c[0] - dx)} ${Y(c[1] - dy)}L${X(c[0] + dx)} ${Y(c[1] + dy)}`} stroke={coul} strokeWidth="3" />;
  };
  const centre = (c, nom, k) => (
    <g key={k}>
      <circle cx={X(c[0])} cy={Y(c[1])} r="5" fill="#c0271c" />
      <text x={X(c[0]) + 8} y={Y(c[1]) + 15} fontSize="13" fontWeight="800" fill="#c0271c">{nom}</text>
    </g>
  );
  const libre = m.mode === 'trouver' && m.type !== 'translation';
  return (
    <div className="fg2">
      <svg
        viewBox="0 0 404 306"
        className="gf-feuille"
        role="img"
        aria-label={r.message}
        onClick={(e) => {
          if (!libre) return;
          const b = e.currentTarget.getBoundingClientRect();
          const k = Math.min(b.width / 404, b.height / 306);
          actions.regler({ c: [((e.clientX - b.left - (b.width - 404 * k) / 2) / k - 202) / U, (146 - (e.clientY - b.top - (b.height - 306 * k) / 2) / k) / U] });
        }}
      >
        <defs>
          <clipPath id="pg-toile"><rect x={X(-7)} y={Y(5)} width={14 * U} height={10 * U} /></clipPath>
        </defs>
        <rect width="404" height="306" fill="#fdfaf1" />
        <path d={`${Array.from({ length: 15 }, (_, i) => `M${X(i - 7)} ${Y(-5)}V${Y(5)}`).join('')}${Array.from({ length: 11 }, (_, j) => `M${X(-7)} ${Y(j - 5)}H${X(7)}`).join('')}`} stroke="#d6dfec" />
        <path d={`M${X(-7)} ${Y(0)}H${X(7)}M${X(0)} ${Y(-5)}V${Y(5)}`} stroke="#9fb0c8" strokeWidth="1.5" />
        <g clipPath="url(#pg-toile)">
          {r.figures.map((f, i) => (
            <g key={i} fill={f.genre === 'essai' ? (ok ? '#1f9a55' : '#d98a12') : f.genre === 'etape' ? '#8f9bb0' : f.genre === 'image' ? '#17683c' : base} opacity={f.genre === 'essai' ? 0.6 : f.genre === 'etape' ? 0.6 : 0.9}>
              {OISEAU.map((l, k) => <polygon key={k} points={l.map((q) => pointMotif(f.pose, q)).map(([x, y]) => `${X(x).toFixed(1)},${Y(y).toFixed(1)}`).join(' ')} />)}
            </g>
          ))}
          {m.mode === 'trouver' && m.type === 'symetrie' && droite(m.c, m.phi, '#d9a441', 'ax')}
          {m.mode === 'trouver' && m.type === 'translation' && <path d={`M${X(A[0])} ${Y(A[1])}l${m.u[0] * U} ${-m.u[1] * U}`} stroke="#c0271c" strokeWidth="3" strokeDasharray="6 4" />}
          {m.mode === 'deux' && m.config !== 'centres' && paire(m).map((t, i) => droite(t.c, t.phi, i ? '#c4793a' : '#d9a441', i))}
        </g>
        {m.mode === 'trouver' && (m.type === 'rotation' || m.type === 'centrale') && centre(m.c, 'O')}
        {m.mode === 'deux' && m.config === 'centres' && paire(m).map((t, i) => centre(t.c, 'PR'[i], i))}
        {m.mode === 'deux' && m.config === 'secants' && centre([0, 0], 'I')}
        {m.mode === 'rosace' && centre([0, 0], 'I')}
        <text x="202" y="299" fontSize="13" fontWeight="700" textAnchor="middle" fill="#0a2257">{m.mode === 'deux' ? (m.trouve ? (composee(m).type === 'translation' ? `translation de ${fr(2 * m.ecart)} cases` : m.theta === 90 ? 'symétrie de centre I' : `rotation de ${fr(2 * m.theta)}°`) : m.config === 'secants' ? `angle des axes : ${fr(m.theta)}°` : `écart : ${fr(m.ecart)} cases`) : m.mode === 'rosace' ? `${m.copies} oiseaux, ${fr(m.alpha)}° entre deux` : ok ? 'superposition exacte' : 'une case = 15 cm'}</text>
      </svg>
    </div>
  );
}
