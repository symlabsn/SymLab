'use client';
// Les deux diagrammes de l'enquête en 2D : bâtons ou circulaire, à partir des réponses recueillies.
import { useStore } from 'zustand';
import { fr } from '@/lab-engine/core/atelier';
import { total } from '@/lab-engine/models/enquete/modele';
import { TEINTES } from './teintes';

export default function Vue2D({ store }) {
  const m = useStore(store, (s) => s.montage);
  const r = useStore(store, (s) => s.resultat);
  const { modalites } = r.serie;
  const N = total(r.comptes);
  const max = Math.max(...m.effectifs, 4);
  const K = modalites.length;
  const X = (k) => 2.6 + ((k + 0.5) * 12.6) / K;
  const Y = (n) => 9.6 - (n / max) * 7.6;
  let a = -Math.PI / 2;
  return (
    <div className="fg2">
      <svg viewBox="0 0 16 12" className="gf-feuille" role="img" aria-label={`Diagramme, ${r.serie.nom} : ${modalites.map((t, k) => `${t} ${r.comptes[k]}`).join(', ')}`}>
        <rect width="16" height="12" fill="#fbf7ee" />
        <text x="8" y="0.95" textAnchor="middle" fontSize="0.6" fontWeight="700" fill="#0a2257">
          {`${r.serie.question} (${N} réponse${N > 1 ? 's' : ''})`}
        </text>
        {m.forme === 'cercle' && N > 0 ? (
          <>
            {r.comptes.map((n, k) => {
              if (!n) return null;
              const t = (n / N) * Math.PI * 2;
              const [x0, y0, x1, y1] = [8 + 4.4 * Math.cos(a), 6 + 4.4 * Math.sin(a), 8 + 4.4 * Math.cos(a + t), 6 + 4.4 * Math.sin(a + t)];
              const mi = a + t / 2;
              a += t;
              return (
                <g key={k}>
                  {n === N ? <circle cx="8" cy="6" r="4.4" fill={TEINTES[k]} /> : <path d={`M8 6 L${x0} ${y0} A4.4 4.4 0 ${t > Math.PI ? 1 : 0} 1 ${x1} ${y1} Z`} fill={TEINTES[k]} fillOpacity="0.8" stroke="#fff" strokeWidth="0.08" />}
                  <text x={8 + 5.4 * Math.cos(mi)} y={6 + 5 * Math.sin(mi) + 0.2} textAnchor={Math.cos(mi) < -0.2 ? 'end' : Math.cos(mi) > 0.2 ? 'start' : 'middle'} fontSize="0.5" fontWeight="700" fill="#24324a">
                    {`${modalites[k]}${m.reponses.angle?.juste ? ` ${fr((360 * n) / N, 1)}°` : ''}`}
                  </text>
                </g>
              );
            })}
          </>
        ) : (
          <>
            {Array.from({ length: Math.floor(max / 2) + 1 }, (_, i) => i * 2).map((n) => (
              <g key={n}>
                <line x1="2.2" x2="15.4" y1={Y(n)} y2={Y(n)} stroke="#d9d2c2" strokeWidth="0.04" />
                <text x="1.95" y={Y(n) + 0.18} textAnchor="end" fontSize="0.5">
                  {n}
                </text>
              </g>
            ))}
            {r.comptes.map((n, k) => (
              <g key={k}>
                <rect x={X(k) - 0.55} width="1.1" y={Y(n)} height={9.6 - Y(n)} fill={TEINTES[k]} />
                <text x={X(k)} y="10.4" textAnchor="middle" fontSize="0.55" fontWeight="700">
                  {modalites[k]}
                </text>
              </g>
            ))}
            <path d="M2.200 1.600 V9.600 H15.400" fill="none" stroke="#12233f" strokeWidth="0.08" />
            <text x="0.3" y="1.7" fontSize="0.5" fill="#1553c1" fontWeight="700">
              effectif
            </text>
          </>
        )}
      </svg>
    </div>
  );
}
