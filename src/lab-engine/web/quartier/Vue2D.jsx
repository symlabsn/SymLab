'use client';
// Plan du quartier vu de dessus et courbe des malades jour après jour.
import { useStore } from 'zustand';
import { DUREE, simuler } from '@/lab-engine/models/quartier/modele';
import { COULEUR, GITES, HABITANT, MAISONS } from './disposition';

export default function Vue2D({ store }) {
  const q = useStore(store, (s) => s.montage);
  const r = useStore(store, (s) => s.resultat);
  const X = (x) => 110 + x * 24;
  const Y = (z) => 110 + z * 24;
  const h = simuler(q).historique;
  const max = 60;
  const gx = (t) => 240 + (t / DUREE[q.maladie]) * 165;
  const gy = (v) => 200 - (v / max) * 150;
  return (
    <svg viewBox="0 0 420 240" className="am-paillasse" role="img" aria-label={`Quartier, jour ${q.jour} : ${r.malades} malades`}>
      <rect width="420" height="240" fill="#f7faff" />
      <rect x="10" y="40" width="200" height="140" rx="6" fill="#e9dcbc" />
      {q.maladie === 'paludisme' && GITES.slice(0, r.milieu).map((g, k) => <circle key={k} cx={X(g.x)} cy={Y(g.z)} r="4" fill="#4f8fc0" />)}
      {MAISONS.map((m, i) => (
        <rect key={i} x={X(m.x) - 10} y={Y(m.z) - 12} width="20" height="12" fill="#b5653a" />
      ))}
      {r.personnes.map((e, i) => {
        const p = HABITANT(i);
        return <circle key={i} cx={X(p.x)} cy={Y(p.z)} r="3" fill={COULEUR[e]} stroke="#55607a" strokeWidth="0.6" />;
      })}
      <line x1="240" y1="200" x2="410" y2="200" stroke="#0a2257" />
      <line x1="240" y1="200" x2="240" y2="45" stroke="#0a2257" />
      <polyline points={h.map((d) => `${gx(d.jour)},${gy(d.malades)}`).join(' ')} fill="none" stroke="#d64545" strokeWidth="2" />
      <polyline points={h.map((d) => `${gx(d.jour)},${gy(d.cas)}`).join(' ')} fill="none" stroke="#0a2257" strokeWidth="1.5" strokeDasharray="4 2" />
      <text x="244" y="40" className="pv-dim">
        rouge : malades · pointillés : cas cumulés
      </text>
      <text x="410" y="214" textAnchor="end" className="pv-dim">
        {DUREE[q.maladie]} jours
      </text>
      <text x="14" y="28" className="pv-titre">
        Jour {q.jour}
      </text>
      <text x="14" y="200" className="pv-dim">
        blanc : sain · rouge : malade · vert : guéri
      </text>
    </svg>
  );
}
