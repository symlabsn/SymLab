'use client';
// Remplissage en 2D : coupe du bidon gradué (traits tous les 0,5 L), niveau d'eau, chronomètre.
import { useStore } from 'zustand';
import { CAPACITE, texteTemps, volume } from '@/lab-engine/models/remplissage/modele';

const BAS = 220;
const HAUT = 30;
const y = (dl) => BAS - (dl / CAPACITE) * (BAS - HAUT);

export default function Vue2D({ store }) {
  const r = useStore(store, (s) => s.montage);
  const v = volume(r);
  return (
    <svg viewBox="0 0 420 240" className="am-paillasse" role="img" aria-label="Coupe du bidon gradué de 0 à 20 litres et chronomètre">
      <rect width="420" height="240" fill="#f7faff" />
      <rect x="150" y={y(v)} width="100" height={BAS - y(v)} fill="#3d8fe0" fillOpacity="0.7" />
      <path d={`M150 ${HAUT - 10} V${BAS} H250 V${HAUT - 10}`} fill="none" stroke="#0a2257" strokeWidth="2.5" />
      {Array.from({ length: 41 }, (_, i) => (
        <line key={i} x1="150" x2={i % 2 ? 158 : 166} y1={y(i * 5)} y2={y(i * 5)} stroke="#0a2257" strokeWidth={i % 10 ? 0.6 : 1.2} />
      ))}
      {[0, 5, 10, 15, 20].map((l) => (
        <text key={l} x="142" y={y(l * 10) + 3} textAnchor="end" className="pv-dim">
          {l} L
        </text>
      ))}
      <path d="M60 12 H200 V22" fill="none" stroke="#8a97a8" strokeWidth="8" />
      <text x="300" y="80" className="pv-titre">
        ⏱ {texteTemps(r.t)}
      </text>
      <text x="300" y="100" className="pv-dim">
        débit : {String(r.debit / 10).replace('.', ',')} L/min
      </text>
      <text x="300" y="116" className="pv-dim">
        au départ : {String(r.initial / 10).replace('.', ',')} L
      </text>
    </svg>
  );
}
