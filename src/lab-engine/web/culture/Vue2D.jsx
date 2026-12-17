'use client';
// Mini-ferme vue de face (vue 2D légère) : les quatre parcelles avec leurs neuf pieds à la taille
// calculée, un jalon gradué, puis les deux enclos avec leurs moutons (taille selon la masse).
import { useStore } from 'zustand';
import * as C from '@/lab-engine/models/culture/modele';

const SOL = 190;
const ECH = 150 / 260; // px par cm (jalon de 0 à 260 cm)

function Pied({ x, h, semaine, stress, recolte }) {
  if (recolte) return <line x1={x} x2={x} y1={SOL} y2={SOL - 10} stroke="#c9b37a" strokeWidth="2.5" />;
  if (!semaine) return <circle cx={x} cy={SOL - 1.5} r="2" fill="#8f6b48" />;
  const H = h * ECH;
  const vert = stress > 0.7 ? '#b9a45a' : stress > 0.3 ? '#8e9c48' : '#3f8a35';
  return (
    <g>
      <line x1={x} x2={x} y1={SOL} y2={SOL - H} stroke={vert} strokeWidth="2" />
      {[0.3, 0.5, 0.7].map((k, i) => (
        <path key={i} d={`M${x} ${SOL - H * k} q ${i % 2 ? 10 : -10} -6 ${i % 2 ? 14 : -14} 4`} fill="none" stroke={vert} strokeWidth="1.6" />
      ))}
      {semaine >= 8 && <rect x={x - 2.2} y={SOL - H - 12} width="4.4" height="12" rx="2" fill={semaine >= 11 ? '#a8946a' : '#9fa35a'} />}
    </g>
  );
}

export default function Vue2D({ store, actions }) {
  const f = useStore(store, (s) => s.montage);
  return (
    <svg viewBox="0 0 520 240" className="am-paillasse" role="img" aria-label={`Mini-ferme, semaine ${f.semaine}`}>
      <rect width="520" height="240" fill="#f7faff" />
      <rect y={SOL} width="520" height="50" fill="#e3c99a" />
      <line x1="16" x2="16" y1={SOL} y2={SOL - 250 * ECH} stroke="#c8261e" strokeWidth="3" />
      {[0, 50, 100, 150, 200, 250].map((v) => (
        <text key={v} x="22" y={SOL - v * ECH + 3} className="am-legende">
          {v}
        </text>
      ))}
      {C.PARCELLES.map((p, i) => {
        const x0 = 44 + i * 74;
        const pr = f.parcelles[p];
        const h = C.hauteurs(f, p);
        const stress = { aucun: 1, peu: 0.55, exces: 0.45 }[pr.eau] ?? 0;
        const rend = C.rendement(f, p);
        return (
          <g key={p} className="am-objet" role="button" tabIndex={0} aria-label={`Parcelle ${p}`} onClick={() => actions?.choisirParcelle(p)}>
            <rect x={x0} y={SOL} width="66" height="9" fill={pr.fumure === 'compost' ? '#4a3626' : pr.eau === 'exces' ? '#8c7a5c' : pr.eau === 'aucun' ? '#d9bd8e' : '#b0905f'} />
            {pr.lumiere === 'ombre' && <rect x={x0 - 2} y={SOL - 168} width="70" height="4" fill="#2f6b3a" opacity="0.8" />}
            {h.slice(0, 5).map((x, k) => (
              <Pied key={k} x={x0 + 7 + k * 13} h={x} semaine={f.semaine} stress={stress} recolte={f.recolte} />
            ))}
            <text x={x0 + 33} y={SOL + 24} textAnchor="middle" className="am-etiquette">
              {p} · {f.recolte ? C.texteRendement(rend ?? 0) : C.texteCm(C.moyenne(h))}
            </text>
            <text x={x0 + 33} y={SOL + 36} textAnchor="middle" className="am-legende">
              {C.EAU[pr.eau].court}, {C.FUMURE[pr.fumure].court}
            </text>
          </g>
        );
      })}
      {C.ENCLOS.map((e, i) => {
        const x0 = 350 + i * 86;
        const p = C.poids(f, e);
        return (
          <g key={e} className="am-objet" role="button" tabIndex={0} aria-label={`Enclos ${e}`} onClick={() => actions?.choisirEnclos(e)}>
            <rect x={x0} y={SOL - 46} width="78" height="46" fill="none" stroke="#7a5c3a" strokeWidth="2" strokeDasharray="4 3" />
            {p.map((kg, k) => {
              const s = 0.7 + (kg - 22) / 40;
              const cx = x0 + 15 + k * 24;
              return (
                <g key={k}>
                  <ellipse cx={cx} cy={SOL - 20} rx={11 * s} ry={7 * s} fill="#f3eee2" stroke="#7a6a55" />
                  <ellipse cx={cx + 11 * s} cy={SOL - 25} rx="4" ry="3" fill="#e6dcc8" stroke="#7a6a55" />
                  <line x1={cx - 6 * s} x2={cx - 6 * s} y1={SOL - 15} y2={SOL} stroke="#7a6a55" />
                  <line x1={cx + 6 * s} x2={cx + 6 * s} y1={SOL - 15} y2={SOL} stroke="#7a6a55" />
                </g>
              );
            })}
            <text x={x0 + 39} y={SOL + 24} textAnchor="middle" className="am-etiquette">
              Enclos {e} · {C.texteKg(C.moyenne(p))}
            </text>
            <text x={x0 + 39} y={SOL + 36} textAnchor="middle" className="am-legende">
              {C.ALIMENTATION[f.enclos[e].alimentation].court}
            </text>
          </g>
        );
      })}
      <text x="260" y="18" textAnchor="middle" className="am-etiquette">
        Semaine {f.semaine} · {f.recolte ? 'récolte pesée' : C.stade(f.semaine)}
      </text>
    </svg>
  );
}
