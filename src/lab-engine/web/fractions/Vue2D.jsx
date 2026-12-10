'use client';
// Bandes de fractions vues de face : une unité = une longueur fixe, coupée en d parts ; n parts
// coloriées. La bande résultat (somme ou différence) s'affiche en dessous.
import { useStore } from 'zustand';
import { encadrement, texteFrac } from '@/lab-engine/models/fractions/modele';

const W = 560;
const U = 220; // px par unité
const X0 = 70;

function Bande({ f, y, couleur, nom, active }) {
  const unites = Math.max(1, Math.ceil(f.n / f.d));
  const p = U / f.d;
  return (
    <g data-bande={nom}>
      <text x={X0 - 12} y={y + 22} textAnchor="end" className="pv-dim" fontWeight={active ? 700 : 400}>
        {nom.toUpperCase()}
      </text>
      {Array.from({ length: unites * f.d }, (_, i) => (
        <rect key={i} x={X0 + i * p} y={y} width={p} height={34} fill={i < f.n ? couleur : '#fff'} stroke="#0a2257" strokeWidth={f.d > 30 ? 0.4 : 1} />
      ))}
      {Array.from({ length: unites + 1 }, (_, u) => (
        <line key={u} x1={X0 + u * U} x2={X0 + u * U} y1={y - 6} y2={y + 40} stroke="#0a2257" strokeWidth="2.4" />
      ))}
      <text x={X0 + unites * U + 10} y={y + 22} className="pv-dim">
        {texteFrac(f)}
      </text>
    </g>
  );
}

export default function Vue2D({ store }) {
  const f = useStore(store, (s) => s.montage);
  const r = f.resultat;
  const H = r ? 270 : 200;
  return (
    <svg viewBox={`0 0 ${W + Math.max(0, (Math.ceil(Math.max(f.a.n / f.a.d, f.b.n / f.b.d, r ? r.n / r.d : 0)) - 2) * U)} ${H}`} className="am-paillasse" role="img" aria-label="Bandes de fractions">
      <text x={X0} y={22} className="pv-dim">
        unité
      </text>
      <Bande f={f.a} y={40} couleur="#3d7be0" nom="a" active={f.active === 'a'} />
      <Bande f={f.b} y={110} couleur="#2fa24f" nom="b" active={f.active === 'b'} />
      {r && (
        <>
          <Bande f={r} y={190} couleur="#8e6bd6" nom={r.op === '+' ? 'A+B' : 'A−B'} />
          <text x={X0} y={258} className="pv-dim">
            {`${encadrement(r)[0]} ≤ ${texteFrac(r)} ≤ ${encadrement(r)[1]}`}
          </text>
        </>
      )}
    </svg>
  );
}
