'use client';
// Plaque quadrillée en 2D : carreaux de 1 cm, forme posée, copie retournée, carreaux comptés.
import { useStore } from 'zustand';
import { PLAQUE, carreaux, centreDisque, copie, sommets } from '@/lab-engine/models/aires/modele';

const U = 26; // px par cm
const X0 = 18;
const Y0 = 14;
const px = (x) => X0 + x * U;
const py = (y) => Y0 + (PLAQUE.hauteur - y) * U;
const chemin = (pts) => pts.map((p, i) => `${i ? 'L' : 'M'}${px(p.x)} ${py(p.y)}`).join(' ') + ' Z';

export default function Vue2D({ store }) {
  const a = useStore(store, (s) => s.montage);
  const c = a.quadrillage ? carreaux(a) : [];
  const s = sommets(a);
  const cp = copie(a);
  const contour = a.perimetreVu ? '#e07b00' : '#0a2257';
  return (
    <svg viewBox={`0 0 ${2 * X0 + PLAQUE.largeur * U} ${2 * Y0 + PLAQUE.hauteur * U}`} className="am-paillasse" role="img" aria-label="Plaque quadrillée en centimètres avec la forme posée">
      <rect x={px(0)} y={py(PLAQUE.hauteur)} width={PLAQUE.largeur * U} height={PLAQUE.hauteur * U} fill="#fbfdff" stroke="#5b7397" />
      {c.map((k) => (
        <rect key={`${k.x}-${k.y}`} x={px(k.x)} y={py(k.y + 1)} width={U} height={U} fill={k.etat === 'plein' ? '#8fd19e' : '#f6c560'} fillOpacity="0.75" data-carreau={k.etat} />
      ))}
      {Array.from({ length: PLAQUE.largeur + 1 }, (_, i) => (
        <line key={`v${i}`} x1={px(i)} x2={px(i)} y1={py(0)} y2={py(PLAQUE.hauteur)} stroke="#b9c8dc" strokeWidth="0.8" />
      ))}
      {Array.from({ length: PLAQUE.hauteur + 1 }, (_, i) => (
        <line key={`h${i}`} x1={px(0)} x2={px(PLAQUE.largeur)} y1={py(i)} y2={py(i)} stroke="#b9c8dc" strokeWidth="0.8" />
      ))}
      {a.forme === 'disque' ? (
        <circle cx={px(centreDisque(a).x)} cy={py(centreDisque(a).y)} r={a.dims.r * U} fill="#1553c1" fillOpacity="0.22" stroke={contour} strokeWidth={a.perimetreVu ? 3 : 2} />
      ) : (
        <path d={chemin(s)} fill="#1553c1" fillOpacity="0.22" stroke={contour} strokeWidth={a.perimetreVu ? 3 : 2} />
      )}
      {cp.length > 0 && <path d={chemin(cp)} fill="#b49ae0" fillOpacity="0.3" stroke="#6b4fb3" strokeWidth="2" strokeDasharray="6 4" />}
      <text x={px(PLAQUE.largeur) - 4} y={py(0) - 6} textAnchor="end" className="pv-dim">
        1 carreau = 1 cm²
      </text>
    </svg>
  );
}
