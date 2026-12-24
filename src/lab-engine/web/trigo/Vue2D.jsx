'use client';
// Le triangle rectangle de la situation, à l'échelle, avec ses trois côtés nommés.
import { useStore } from 'zustand';
import { fr } from '@/lab-engine/core/atelier';

const r3 = (v, n = 2) => fr(v, n);
export default function Vue2D({ store, actions }) {
  const m = useStore(store, (s) => s.montage);
  const r = useStore(store, (s) => s.resultat);
  const cherche = { echelle: m.metre ? '' : 'adjacent oppose', planche: '', phare: m.resolues.includes('hauteur') ? '' : 'oppose', pirogue: m.resolues.includes(`large:${m.pirogue}`) ? '' : 'adjacent' }[m.mode];
  const val = (k) => (cherche.includes(k) ? '?' : `${r3(r[k], m.mode === 'planche' ? 3 : 2)} m`);
  const k = Math.min(250 / Math.max(r.adjacent, 0.05), 190 / Math.max(r.oppose, 0.05), m.mode === 'planche' ? 190 : 1e9);
  const [w, h] = [r.adjacent * k, r.oppose * k];
  const [x0, y0] = [200 - w / 2, 262];
  const t = (r.angle * Math.PI) / 180;
  const c = Math.min(44, Math.max(24, w * 0.4));
  return (
    <div className="fg2">
      <svg viewBox="0 0 400 330" className="gf-feuille" role="img" aria-label={`Triangle rectangle, angle ${fr(r.angle)} degrés`}
        onClick={(e) => {
          if (m.mode !== 'planche') return;
          const b = e.currentTarget.getBoundingClientRect();
          const q = Math.min(b.width / 400, b.height / 330);
          const [x, y] = [(e.clientX - b.left - b.width / 2) / q + 200 - x0, y0 - ((e.clientY - b.top - b.height / 2) / q + 165)];
          actions.tourner((Math.atan2(y, x) * 180) / Math.PI);
        }}
      >
        <rect width="400" height="330" fill="#fdfcf6" />
        {m.mode === 'planche' && <path d={`M${x0 + 190} ${y0}A190 190 0 0 0 ${x0} ${y0 - 190}`} fill="none" stroke="#9fb2cc" strokeWidth="1.5" strokeDasharray="5 4" />}
        <path d={`M${x0} ${y0}H${x0 + w}V${y0 - h}Z`} fill="#eaf2fd" />
        <path d={`M${x0} ${y0}H${x0 + w}`} stroke="#1553c1" strokeWidth="4" />
        <path d={`M${x0 + w} ${y0}V${y0 - h}`} stroke="#d2622f" strokeWidth="4" />
        <path d={`M${x0} ${y0}L${x0 + w} ${y0 - h}`} stroke="#e0a800" strokeWidth="4" />
        <path d={`M${x0 + w - 12} ${y0}v-12h12`} fill="none" stroke="#33404d" strokeWidth="1.6" />
        <path d={`M${x0 + c} ${y0}A${c} ${c} 0 0 0 ${x0 + c * Math.cos(t)} ${y0 - c * Math.sin(t)}`} fill="none" stroke="#1f8a4d" strokeWidth="3" />
        <g fontSize="14" fontWeight="700" textAnchor="middle">
          <text x={x0 + w / 2} y={y0 + 22} fill="#1553c1">{`adjacent : ${val('adjacent')}`}</text>
          <text x={Math.min(332, x0 + w + 62)} y={y0 - h / 2} fill="#b04a1a">{`opposé : ${val('oppose')}`}</text>
          <text x={Math.max(66, x0 + w / 2 - 52)} y={y0 - h / 2 - 18} fill="#8a6500">{m.mode === 'echelle' || m.mode === 'planche' ? `${r3(r.hypotenuse)} m` : 'hypoténuse'}</text>
          <text x={x0 - 26} y={y0 + 4} fill="#1f8a4d">{`${fr(r.angle)}°`}</text>
        </g>
        <text x="200" y="316" fontSize="13" fontWeight="600" textAnchor="middle" fill="#0a2257">{`cos ≈ ${r3(r.cos, 3)}   sin ≈ ${r3(r.sin, 3)}   tan ≈ ${r.tan === null ? 'non définie' : r3(r.tan, 3)}`}</text>
      </svg>
    </div>
  );
}
