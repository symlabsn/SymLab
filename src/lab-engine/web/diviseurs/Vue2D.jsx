'use client';
// Vue de dessus : jetons rangés (reste en orange) ou sol carrelé (chute hachurée en rouge).
import { useStore } from 'zustand';
import { carrelage, rangement } from '@/lab-engine/models/diviseurs/modele';

const W = 520;
const H = 360;

function Jetons({ d }) {
  const r = rangement(d);
  const lignes = r.lignes + (r.reste ? 1 : 0);
  const p = Math.min((W - 40) / d.colonnes, (H - 60) / Math.max(1, lignes), 46);
  const x0 = (W - p * d.colonnes) / 2;
  const y0 = 30;
  return (
    <>
      {Array.from({ length: d.n }, (_, i) => {
        const li = Math.floor(i / d.colonnes);
        const co = i % d.colonnes;
        const restant = li === r.lignes;
        return <circle key={i} cx={x0 + (co + 0.5) * p} cy={y0 + (li + 0.5) * p} r={p * 0.4} fill={restant ? '#f08a24' : '#1553c1'} stroke="#0a2257" strokeWidth="1" data-jeton={restant ? 'reste' : 'ligne'} />;
      })}
      {r.lignes > 0 && <rect x={x0 - 3} y={y0 - 3} width={p * d.colonnes + 6} height={p * r.lignes + 6} fill="none" stroke={r.rectangle ? '#2fa24f' : '#5b7397'} strokeWidth="2" strokeDasharray={r.rectangle ? '' : '6 4'} rx="6" />}
      <text x={W / 2} y={H - 12} textAnchor="middle" className="pv-dim">
        {`${d.n} = ${d.colonnes} × ${r.lignes} + ${r.reste}`}
      </text>
    </>
  );
}

function Sol({ d }) {
  const k = carrelage(d);
  const s = Math.min((W - 40) / d.L, (H - 60) / d.l);
  const x0 = (W - d.L * s) / 2;
  const y0 = 24;
  const tuiles = [];
  for (let i = 0; i < k.nL; i++) for (let j = 0; j < k.nl; j++) tuiles.push(<rect key={`${i}-${j}`} x={x0 + i * d.c * s} y={y0 + j * d.c * s} width={d.c * s} height={d.c * s} fill={(i + j) % 2 ? '#9cc3f5' : '#d8e7fb'} stroke="#0a2257" strokeWidth="0.6" />);
  return (
    <>
      <defs>
        <pattern id="dv-hachure" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <rect width="6" height="6" fill="#fde8e6" />
          <line x1="0" y1="0" x2="0" y2="6" stroke="#c0392b" strokeWidth="2" />
        </pattern>
      </defs>
      <rect x={x0} y={y0} width={d.L * s} height={d.l * s} fill="url(#dv-hachure)" stroke="#0a2257" strokeWidth="2" />
      {tuiles}
      <text x={W / 2} y={y0 + d.l * s + 18} textAnchor="middle" className="pv-dim">
        {`${d.L} cm`}
      </text>
      <text x={x0 - 6} y={y0 + (d.l * s) / 2} textAnchor="end" className="pv-dim">
        {`${d.l} cm`}
      </text>
      <text x={W / 2} y={H - 8} textAnchor="middle" className="pv-dim">
        {k.exact ? `${k.nL} × ${k.nl} = ${k.entiers} carreaux de ${d.c} cm, sans coupe` : `${k.entiers} carreaux entiers ; chute ${k.resteL} cm et ${k.restel} cm (hachures)`}
      </text>
    </>
  );
}

export default function Vue2D({ store }) {
  const d = useStore(store, (s) => s.montage);
  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="am-paillasse" role="img" aria-label={d.scene === 'jetons' ? 'Jetons rangés en lignes, vus de dessus' : 'Sol carrelé vu de dessus'}>
      {d.scene === 'jetons' ? <Jetons d={d} /> : <Sol d={d} />}
    </svg>
  );
}
