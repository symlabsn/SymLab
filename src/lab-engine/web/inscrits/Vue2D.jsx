'use client';
// Le cercle vu de dessus : angle au centre, angle inscrit et arc intercepté.
import { useStore } from 'zustand';
import { fr } from '@/lab-engine/core/atelier';
import { ENIGMES } from '@/lab-engine/models/inscrits/modele';
import { RAYON, arcVise, marque } from './figure';

const d = (pts) => pts.map((p) => `${p[0]},${-p[1]}`).join(' ');
export default function Vue2D({ store, actions }) {
  const m = useStore(store, (s) => s.montage);
  const r = useStore(store, (s) => s.resultat);
  const arc = arcVise(m, r);
  const e = m.mode === 'enigme' ? ENIGMES[m.enigme] : null;
  const [aM, aO] = [marque(r.M, r.A, r.B, 0.9), marque([0, 0], r.A, r.B, 0.75, r.centre > 180)];
  const nom = (p, k = 1.12) => ({ x: p[0] * k, y: -p[1] * k + 0.2 });
  return (
    <div className="fg2">
      <svg
        viewBox="-8 -7 16 14.6"
        className="gf-feuille"
        role="img"
        aria-label={`Angle inscrit AMB ${m.masque ? 'masqué' : `${fr(r.inscrit)} degrés`}, angle au centre ${fr(r.centre)} degrés`}
        onClick={(ev) => {
          const b = ev.currentTarget.getBoundingClientRect();
          const k = Math.min(b.width / 16, b.height / 14.6);
          const x = (ev.clientX - b.left - b.width / 2) / k;
          const y = (ev.clientY - b.top - b.height / 2) / k + 0.3;
          actions.tourner((Math.atan2(-y, x) * 180) / Math.PI);
        }}
      >
        <rect x="-8" y="-7" width="16" height="14.6" fill="#fdfcf6" />
        <circle r={RAYON} fill="#fbf0d6" stroke="#33404d" strokeWidth="0.08" />
        <polygon points={d([r.M, ...arc])} fill="#f07a1f" fillOpacity="0.2" />
        <polygon points={d([[0, 0], ...arc])} fill="#2f7de0" fillOpacity="0.2" />
        <polyline points={d(arc)} fill="none" stroke="#e0a800" strokeWidth="0.2" />
        <polyline points={d([r.A, r.M, r.B])} fill="none" stroke="#d2622f" strokeWidth="0.1" />
        <polyline points={d([r.A, [0, 0], r.B])} fill="none" stroke="#1553c1" strokeWidth="0.1" />
        <polyline points={d(aM.pts)} fill="none" stroke="#d2622f" strokeWidth="0.14" />
        <polyline points={d(aO.pts)} fill="none" stroke="#1553c1" strokeWidth="0.14" />
        {[r.A, r.B, r.M, [0, 0]].map((p, i) => <circle key={i} cx={p[0]} cy={-p[1]} r="0.16" fill={i === 2 ? '#d2622f' : '#12233f'} />)}
        <g fontSize="0.62" fontWeight="800" textAnchor="middle">
          <text {...nom(r.A)}>A</text>
          <text {...nom(r.B)}>B</text>
          <text {...nom(r.M, m.rho < 0.6 ? 1.35 : 1.12)} fill="#b04a1a">M</text>
          <text x="0.45" y="0.55">O</text>
          <text x={aM.milieu[0]} y={-aM.milieu[1] + 0.2} fill="#b04a1a">{m.masque && (!e || e.cherche === 'M') ? '?' : `${fr(r.inscrit)}°`}</text>
          <text x={aO.milieu[0]} y={-aO.milieu[1] + 0.2} fill="#1553c1">{m.masque && e?.cherche === 'O' ? '?' : `${fr(r.centre)}°`}</text>
        </g>
        <text y="6.9" fontSize="0.5" fontWeight="700" textAnchor="middle" fill="#0a2257">{e ? `On donne ${e.donne}` : r.surCercle ? 'M est sur le cercle' : m.rho > 1 ? 'M est hors du cercle' : 'M est dans le cercle'}</text>
      </svg>
    </div>
  );
}
