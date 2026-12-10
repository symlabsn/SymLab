'use client';
// Boîte à choix vue de dessus : compartiments A et B, cloportes, effectifs.
import { useStore } from 'zustand';
import { compter, texteCompartiment } from '@/lab-engine/models/choix/modele';

export default function Vue2D({ store }) {
  const b = useStore(store, (s) => s.montage);
  const n = compter(b);
  const fond = (c) => (c.sombre ? (c.humide ? '#56677a' : '#6b6b6b') : c.humide ? '#b7c8d8' : '#f3ecdc');
  return (
    <svg viewBox="0 0 420 240" className="am-paillasse" role="img" aria-label={`Boîte à choix vue de dessus : ${n.A} cloportes en A, ${n.B} en B`}>
      <rect width="420" height="240" fill="#f7faff" />
      <rect x="20" y="50" width="190" height="150" fill={fond(b.A)} stroke="#0a2257" strokeWidth="2" />
      <rect x="210" y="50" width="190" height="150" fill={fond(b.B)} stroke="#0a2257" strokeWidth="2" />
      <path d="M210 50 V110 M210 140 V200" stroke="#0a2257" strokeWidth="3" />
      {b.cloportes.map((c, i) => (
        <ellipse key={i} cx={20 + c.x * 380} cy={50 + c.z * 150} rx="7" ry="4.5" fill="#3d3f44" />
      ))}
      <text x="115" y="30" textAnchor="middle" className="pv-titre">
        A : {texteCompartiment(b.A)}
      </text>
      <text x="305" y="30" textAnchor="middle" className="pv-titre">
        B : {texteCompartiment(b.B)}
      </text>
      <text x="115" y="222" textAnchor="middle" className="pv-dim">
        {b.t ? `${n.A} cloportes` : ''}
      </text>
      <text x="305" y="222" textAnchor="middle" className="pv-dim">
        {b.t ? `${n.B} cloportes` : ''}
      </text>
      <text x="210" y="236" textAnchor="middle" className="pv-dim">
        ⏱ {b.t} min
      </text>
    </svg>
  );
}
