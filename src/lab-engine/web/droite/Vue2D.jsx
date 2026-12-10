'use client';
// Droite graduée en 2D : la règle entière, ou une fenêtre d'une unité autour du curseur avec la
// loupe. Toucher la règle déplace le curseur.
import { useStore } from 'zustand';
import { texteNombre } from '@/lab-engine/models/droite/modele';

const X0 = 20;
const LARG = 380;
const Y = 120;

export default function Vue2D({ store, actions }) {
  const d = useStore(store, (s) => s.montage);
  const span = d.loupe ? 100 : d.max - d.min;
  const debut = d.loupe ? Math.max(d.min, Math.min(d.max - 100, d.curseur - 50)) : d.min;
  const fin = debut + span;
  const x = (v) => X0 + ((v - debut) / span) * LARG;
  const ticks = [];
  const pasTick = span <= 200 ? 1 : 10;
  for (let v = Math.ceil(debut / pasTick) * pasTick; v <= fin; v += pasTick) ticks.push(v);
  const toucher = (e) => {
    const svg = e.currentTarget.ownerSVGElement;
    const pt = svg.createSVGPoint();
    pt.x = e.clientX;
    pt.y = e.clientY;
    const q = pt.matrixTransform(svg.getScreenCTM().inverse());
    actions.viser(debut + ((q.x - X0) / LARG) * span);
  };
  const etiquette = (v) => v % 100 === 0 || (d.loupe && v % 10 === 0);
  return (
    <svg viewBox="0 0 420 240" className="am-paillasse" role="group" aria-label={`Droite graduée de ${texteNombre(debut)} à ${texteNombre(fin)}`}>
      <rect width="420" height="240" fill="#f7faff" />
      <text x="20" y="22" className="pv-titre">
        {d.loupe ? `Loupe : de ${texteNombre(debut)} à ${texteNombre(fin)}, graduée au centième` : 'Règle entière, graduée au dixième'}
      </text>
      <rect x={X0 - 6} y={Y - 30} width={LARG + 12} height="44" fill="#f6e7c1" rx="4" onClick={toucher} data-regle="droite" />
      <g pointerEvents="none">
        <line x1={X0} x2={X0 + LARG} y1={Y} y2={Y} stroke="#0a2257" strokeWidth="1.5" />
        {ticks.map((v) => {
          const h = v % 100 === 0 ? 16 : v % 10 === 0 ? 10 : 5;
          return <line key={v} x1={x(v)} x2={x(v)} y1={Y} y2={Y - h} stroke="#0a2257" strokeWidth={v % 100 === 0 ? 1.4 : 0.7} />;
        })}
        {ticks.filter(etiquette).map((v) => (
          <text key={`t${v}`} x={x(v)} y={Y + 14} textAnchor="middle" className="pv-dim">
            {texteNombre(v)}
          </text>
        ))}
        {d.curseur >= debut && d.curseur <= fin && (
          <>
            <path d={`M${x(d.curseur)} ${Y - 2} l-6 -12 h12 Z`} fill="#d1342f" />
            <text x={x(d.curseur)} y={Y - 20} textAnchor="middle" className="pv-titre" fill="#d1342f">
              {texteNombre(d.curseur)}
            </text>
          </>
        )}
        {d.cartes
          .filter((c) => c.pose !== null && c.pose >= debut && c.pose <= fin)
          .map((c, i) => (
            <g key={c.id}>
              <line x1={x(c.pose)} x2={x(c.pose)} y1={Y + 18} y2={Y + 40 + (i % 3) * 16} stroke="#1553c1" />
              <text x={x(c.pose)} y={Y + 52 + (i % 3) * 16} textAnchor="middle" className="pv-titre" fill="#1553c1">
                {c.id}
              </text>
            </g>
          ))}
      </g>
    </svg>
  );
}
