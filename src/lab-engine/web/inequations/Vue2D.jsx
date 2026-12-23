'use client';
// Planche graduée en 2D : rubans des deux conditions, crochets et partie commune.
import { useStore } from 'zustand';
import { ecrireDemi, situation } from '@/lab-engine/models/inequations/modele';
import { valeur } from '@/lab-engine/models/rationnels/fraction';
import { fr } from '@/lab-engine/core/atelier';

const T = ['#d2422f', '#1f63c4'];
export default function Vue2D({ store, actions }) {
  const m = useStore(store, (s) => s.montage);
  const r = useStore(store, (s) => s.resultat);
  const s = situation(m.sit);
  const X = (x) => ((x - s.min) / (s.max - s.min) - 0.5) * 16.4;
  const ok = r.valeurs.every((v) => v.ok);
  const lire = (e) => {
    const b = e.currentTarget.getBoundingClientRect();
    actions.essayer(s.min + ((((e.clientX - b.left) / b.width) * 18 - 9) / 16.4 + 0.5) * (s.max - s.min));
    actions.noter();
  };
  const crochet = (h, k, y) => {
    const x = X(valeur(h.borne));
    const b = (h.cote === 'g' ? -1 : 1) * (h.inclus ? 1 : -1) * 0.28;
    return <path d={`M${x + b} ${y - 0.5} H${x} V${y + 0.5} H${x + b}`} fill="none" stroke={T[k]} strokeWidth="0.16" />;
  };
  const c = r.commun;
  return (
    <div className="fg2">
      <svg viewBox="-9 0 18 13" className="gf-feuille" role="img" aria-label={`Droite graduée, ${s.nom}`}>
        <rect x="-9" y="0" width="18" height="13" fill="#fbf7ee" />
        {r.textes.map((t, k) => (
          <text key={k} x="0" y={1 + k} textAnchor="middle" fontSize="0.72" fontWeight="700" fill={T[k]}>
            {s.ineqs.length > 1 ? `(${k + 1}) ` : ''}
            {t}
            {m.poses[k].juste ? ` : ${ecrireDemi(m.poses[k].demi)}` : ''}
          </text>
        ))}
        {m.poses.map((p, k) => {
          const y = 4 + k * 1.5;
          const x = X(valeur(p.demi.borne));
          const b = p.demi.cote === 'g' ? -8.8 : 8.8;
          return (
            <g key={k} opacity={p.pose ? 1 : 0.35}>
              <line x1={x} x2={b} y1={y} y2={y} stroke={T[k]} strokeWidth="0.42" strokeOpacity="0.55" />
              {crochet(p.demi, k, y)}
            </g>
          );
        })}
        {c && !c.vide && <line x1={c.bas ? X(valeur(c.bas.borne)) : -8.8} x2={c.haut ? X(valeur(c.haut.borne)) : 8.8} y1="8" y2="8" stroke="#1f9d4d" strokeWidth="0.6" strokeOpacity="0.7" />}
        <g onClick={lire} style={{ cursor: 'pointer' }}>
          <rect x="-9" y="7.2" width="18" height="3.4" fill="transparent" />
          <line x1="-8.8" x2="8.8" y1="8" y2="8" stroke="#1b2740" strokeWidth="0.08" />
          {Array.from({ length: s.max - s.min + 1 }, (_, i) => s.min + i).map((x) => (
            <g key={x}>
              <line x1={X(x)} x2={X(x)} y1="7.75" y2="8.25" stroke="#1b2740" strokeWidth="0.08" />
              <text x={X(x)} y="9.1" textAnchor="middle" fontSize="0.6" fill="#1b2740">
                {`${x < 0 ? '−' : ''}${Math.abs(x)}`}
              </text>
            </g>
          ))}
          <circle cx={X(m.x)} cy="8" r="0.32" fill={ok ? '#1f9d4d' : '#f07b22'} stroke="#fff" strokeWidth="0.1" />
        </g>
        <text x="0" y="11" textAnchor="middle" fontSize="0.62" fill="#0a2257">
          {`x = ${fr(m.x)} : ${r.valeurs.map((v) => (v.ok ? 'vrai' : 'faux')).join(' et ')}`}
        </text>
        {c && (
          <text x="0" y="12.1" textAnchor="middle" fontSize="0.7" fontWeight="700" fill="#17823b">
            {c.vide ? 'aucun nombre commun' : `solutions : ${c.texte}`}
          </text>
        )}
      </svg>
    </div>
  );
}
