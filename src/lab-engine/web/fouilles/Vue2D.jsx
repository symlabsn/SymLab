'use client';
// Plan du chantier dans le repère (O, I, J) : on touche le plan pour déplacer la truelle ou le piquet.
import { useStore } from 'zustand';
import { fr } from '@/lab-engine/core/atelier';
import { COURONNE, ENFOUIE, PIERRES, TRACES, cercleTrouve, distance, estEnfouie, point, trouves } from '@/lab-engine/models/fouilles/modele';
import { ecrire, equation } from '@/lab-engine/models/fouilles/moteur';

const U = 26;
const X = (x) => 202 + x * U;
const Y = (y) => 164 - y * U;
export default function Vue2D({ store, actions }) {
  const m = useStore(store, (s) => s.montage);
  const r = useStore(store, (s) => s.resultat);
  const mobile = m.mode === 'fouille' || m.mode === 'cercle';
  const [de, vers] = [point(m.de), point(m.vers)];
  const tr = TRACES[m.trace];
  const pt = (n, p, c, k = n) => (
    <g key={k}>
      <circle cx={X(p[0])} cy={Y(p[1])} r="5" fill={c} />
      <text x={X(p[0]) + 8} y={Y(p[1]) - 7} fontSize="13" fontWeight="800" fill={c}>{n}</text>
    </g>
  );
  const seg = (p, q, c, w = 2, d) => <path key={`${p}${q}${c}`} d={`M${X(p[0])} ${Y(p[1])}L${X(q[0])} ${Y(q[1])}`} stroke={c} strokeWidth={w} strokeDasharray={d} />;
  return (
    <div className="fg2">
      <svg
        viewBox="0 0 404 340"
        className="gf-feuille"
        role="img"
        aria-label={r.message}
        onClick={(e) => {
          if (!mobile) return;
          const b = e.currentTarget.getBoundingClientRect();
          const k = Math.min(b.width / 404, b.height / 340);
          actions.placer(((e.clientX - b.left - (b.width - 404 * k) / 2) / k - 202) / U, (164 - (e.clientY - b.top - (b.height - 340 * k) / 2) / k) / U);
        }}
      >
        <defs>
          <clipPath id="fo-cadre"><rect x={X(-7)} y={Y(6)} width={14 * U} height={12 * U} /></clipPath>
        </defs>
        <rect width="404" height="340" fill="#fdfaf1" />
        <path d={`${Array.from({ length: 15 }, (_, i) => `M${X(i - 7)} ${Y(-6)}V${Y(6)}`).join('')}${Array.from({ length: 13 }, (_, j) => `M${X(-7)} ${Y(j - 6)}H${X(7)}`).join('')}`} stroke="#d9cfb6" />
        <path d={`M${X(-7)} ${Y(0)}H${X(7)}`} stroke="#c0271c" strokeWidth="2" />
        <path d={`M${X(0)} ${Y(-6)}V${Y(6)}`} stroke="#1553c1" strokeWidth="2" />
        <g fontSize="10" fontWeight="700" textAnchor="middle">
          {[-6, -4, -2, 2, 4, 6].map((v) => <text key={v} x={X(v)} y={Y(0) + 13} fill="#c0271c">{fr(v)}</text>)}
          {[-4, -2, 2, 4].map((v) => <text key={v} x={X(0) - 11} y={Y(v) + 4} fill="#1553c1">{fr(v)}</text>)}
        </g>
        <g fill="none" clipPath="url(#fo-cadre)">
          {m.mode === 'mesure' && [seg(de, vers, '#2f7de0', 3.5), m.su.includes('vecteur') && seg(de, [vers[0], de[1]], '#c0271c', 2, '5 4'), m.su.includes('vecteur') && seg([vers[0], de[1]], vers, '#1553c1', 2, '5 4'), m.angle && seg(point('B'), point('A'), '#a855c9'), m.angle && seg(point('B'), point('C'), '#a855c9')]}
          {m.mode === 'laser' && m.allume && seg([-7, -7 * m.a + m.b], [7, 7 * m.a + m.b], '#ff2a1c', 3)}
          {m.mode === 'laser' && [seg([0, m.b], [2, m.b], '#c0271c', 2, '4 3'), seg([2, m.b], [2, m.b + 2 * m.a], '#1553c1', 2, '4 3')]}
          {m.mode === 'cercle' && m.corde && <circle cx={X(m.x)} cy={Y(m.y)} r={distance([m.x, m.y], point('A')) * U} stroke={cercleTrouve(m) ? '#1f9a55' : '#e07b1c'} strokeWidth="3" />}
          {m.mode === 'cercle' && m.corde && Object.keys(PIERRES).map((n) => seg([m.x, m.y], point(n), '#7a8aa0', 2, '4 3'))}
        </g>
        {m.mode === 'fouille' && m.trous.map((t) => <rect key={t.join()} x={X(t[0]) - U / 2} y={Y(t[1]) - U / 2} width={U} height={U} fill="#b9774f" opacity="0.6" />)}
        {m.mode === 'fouille' && trouves(m).map((o) => pt(o.nom, o.p, '#1f7a45'))}
        {m.mode === 'fouille' && m.trous.some(estEnfouie) && pt('D', ENFOUIE, '#1f7a45')}
        {cercleTrouve(m) && COURONNE.map((p) => <circle key={p.join()} cx={X(p[0])} cy={Y(p[1])} r="6" fill="#a4603f" />)}
        {m.mode === 'laser' ? Object.entries(m.trace === 2 ? { A: point('A') } : tr.points).map(([n, p]) => pt(n, p, '#1f7a45')) : Object.keys(PIERRES).map((n) => pt(n, point(n), '#8a3f22'))}
        {m.mode === 'mesure' && m.su.includes('milieu') && pt('M', r.milieu, '#1f7a45')}
        {mobile && <path d={`M${X(m.x) - 8} ${Y(m.y)}h16M${X(m.x)} ${Y(m.y) - 8}v16`} stroke="#12233f" strokeWidth="3" />}
        <text x="202" y="335" fontSize="13" fontWeight="700" textAnchor="middle" fill="#0a2257">{m.mode === 'laser' ? equation(m.a, m.b) : m.mode === 'mesure' ? `${m.de} ${ecrire(de)}   ${m.vers} ${ecrire(vers)}` : `${m.mode === 'fouille' ? 'truelle' : 'piquet'} en ${ecrire([m.x, m.y])}`}</text>
      </svg>
    </div>
  );
}
