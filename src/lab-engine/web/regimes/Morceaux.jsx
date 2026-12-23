'use client';
// Ce que la bouche a fait de l'aliment : les morceaux dessinés à l'échelle, avec une règle.
import { INFO_ALIMENT, taille } from '@/lab-engine/models/regimes/modele';
import { alea } from '../svt3d/bruit';
import { COULEUR_ALIMENT, mm } from './affichage';

const L = 250;
const H = 58;
export default function Morceaux({ r }) {
  const t0 = INFO_ALIMENT[r.aliment].taille;
  const t = taille(r.animal, r.aliment, r.mouvement, r.coups) ?? t0;
  // 130 mm tiennent dans la largeur ; en dessous de 12 mm la loupe grossit dix fois.
  const loupe = t < 12 ? 10 : 1;
  const e = (L / 130) * loupe;
  const n = Math.max(1, Math.min(loupe > 1 ? 9 : 16, Math.round((t0 / t) ** 1.2)));
  const h = alea(5);
  const haut = r.aliment === 'graines' ? 0.8 : r.aliment === 'herbe' ? 0.09 : 0.42;
  const pas = L / n;
  return (
    <figure className="ra-morceaux" data-morceaux={t}>
      <svg viewBox={`0 0 ${L} ${H}`} role="img" aria-label={`Morceaux de ${mm(t)}, dessinés à l’échelle`}>
        <rect width={L} height={H} rx="6" fill="#fdfbf4" stroke="#d9cfb8" />
        {Array.from({ length: n }, (_, i) => {
          const w = t * e * (0.86 + h() * 0.28);
          const hh = Math.max(1.4, Math.min(34, w * haut));
          const x = n === 1 ? L / 2 : pas * (i + 0.5);
          const y = 22 + (n === 1 ? 0 : (h() - 0.5) * 18);
          return <rect key={i} x={x - w / 2} y={y - hh / 2} width={w} height={hh} rx={Math.min(hh, w) / 2.2} fill={COULEUR_ALIMENT[r.aliment]} stroke="#3b2a1a" strokeWidth="0.6" transform={`rotate(${n === 1 ? 0 : (h() - 0.5) * 60} ${x} ${y})`} />;
        })}
        <path d={`M10 ${H - 8} h${10 * (L / 130) * (loupe > 1 ? 1 : 1)} M10 ${H - 12} v8 M${10 + 10 * (L / 130)} ${H - 12} v8`} stroke="#0a2257" strokeWidth="1.6" />
        <text x={16 + 10 * (L / 130)} y={H - 4} fontSize="11" fontWeight="700" fill="#0a2257">
          {loupe > 1 ? '1 mm (loupe × 10)' : '1 cm'}
        </text>
      </svg>
    </figure>
  );
}
