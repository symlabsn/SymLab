'use client';
// Vues à plat : la droite graduée avec les arcs des sauts, ou une graduation verticale (altitude au
// bord de la mer, thermomètre) avec les flèches des déplacements.
import { useStore } from 'zustand';
import { BORNE, SCENES, positions, texteNb } from '@/lab-engine/models/sauts/modele';

const W = 640;
const X0 = 20;
const Y = 150;
const U = (W - 2 * X0) / (2 * BORNE);
const px = (v) => X0 + (v + BORNE) * U;
const VERT = '#2fa24f';
const ORANGE = '#e07b00';

const Fleche = () => (
  <defs>
    <marker id="sr-fleche" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M0 0 L10 5 L0 10 z" fill="#0a2257" />
    </marker>
  </defs>
);

function Droite({ x, actions }) {
  const p = positions(x);
  return (
    <svg viewBox={`0 0 ${W} 200`} className="am-paillasse" role="img" aria-label="Droite graduée des relatifs avec les sauts">
      <line x1={X0} x2={W - X0} y1={Y} y2={Y} stroke="#0a2257" strokeWidth="2" />
      {Array.from({ length: 2 * BORNE + 1 }, (_, i) => i - BORNE).map((v) => (
        <g key={v} onClick={() => actions?.depart(v)} style={{ cursor: 'pointer' }}>
          <rect x={px(v) - U / 2} y={Y - 12} width={U} height="42" fill="transparent" />
          <line x1={px(v)} x2={px(v)} y1={Y - (v % 5 ? 4 : 8)} y2={Y + (v % 5 ? 4 : 8)} stroke="#0a2257" strokeWidth={v === 0 ? 2.5 : 1} />
          {v % 5 === 0 && (
            <text x={px(v)} y={Y + 24} textAnchor="middle" className="pv-dim">
              {texteNb(v)}
            </text>
          )}
        </g>
      ))}
      {p.slice(1).map((v, i) => {
        const a = px(p[i]);
        const b = px(v);
        const h = Math.min(90, 14 + Math.abs(b - a) * 0.35);
        return <path key={i} d={`M${a} ${Y - 6} Q${(a + b) / 2} ${Y - 6 - 2 * h} ${b} ${Y - 6}`} fill="none" stroke={v > p[i] ? VERT : ORANGE} strokeWidth="2.5" markerEnd="url(#sr-fleche)" data-saut={i} />;
      })}
      <Fleche />
      <circle cx={px(p[0])} cy={Y} r="6" fill="#1553c1" />
      <circle cx={px(p[p.length - 1])} cy={Y} r="8" fill="#c0392b" stroke="#fff" strokeWidth="2" />
      <text x={px(p[p.length - 1])} y={Y + 44} textAnchor="middle" className="pv-dim" fontWeight="700">
        {texteNb(p[p.length - 1])}
      </text>
    </svg>
  );
}

const V = 11; // px par unité
const py = (v) => 260 - v * V;
function Verticale({ x, actions }) {
  const p = positions(x);
  const mer = x.scene === 'altitude';
  const fin = p[p.length - 1];
  const u = SCENES[x.scene].unite;
  return (
    <svg viewBox="0 0 560 520" className="am-paillasse" role="img" aria-label={`${mer ? 'Altitude' : 'Température'} : ${texteNb(fin)} ${u}`}>
      <rect width="560" height="520" fill={mer ? '#dff0fa' : '#eef5fb'} />
      {mer && <rect y={py(0)} width="560" height={520 - py(0)} fill="#2f8bb8" opacity="0.75" />}
      {mer && <path d={`M0 ${py(20)}H120L150 ${py(12)}L138 ${py(2)}L165 ${py(-8)}L150 ${py(-21)}H0Z`} fill="#a4683f" />}
      {mer && <rect y={py(-21)} width="560" height="30" fill="#d9bd86" />}
      {!mer && (
        <>
          <rect x="236" y={py(21)} width="28" height={42 * V} rx="14" fill="#fff" stroke="#8fa3bd" strokeWidth="3" />
          <rect x="244" y={py(fin)} width="12" height={py(-21.5) - py(fin)} fill="#d8262a" />
          <circle cx="250" cy={py(-21.5)} r="18" fill="#d8262a" />
        </>
      )}
      {Array.from({ length: 2 * BORNE + 1 }, (_, i) => i - BORNE).map((v) => (
        <g key={v} onClick={() => actions?.depart(v)} style={{ cursor: 'pointer' }}>
          <rect x="268" y={py(v) - V / 2} width="70" height={V} fill="transparent" />
          <line x1="270" x2={v % 5 ? 280 : 290} y1={py(v)} y2={py(v)} stroke="#0a2257" strokeWidth={v === 0 ? 3 : 1.4} />
          {v % 5 === 0 && (
            <text x="296" y={py(v) + 5} className="pv-dim">
              {texteNb(v)}
            </text>
          )}
        </g>
      ))}
      {mer && (
        <>
          <line x1="205" x2="205" y1={py(23)} y2={py(fin)} stroke="#333" strokeWidth="2" />
          <circle cx="205" cy={py(fin)} r="12" fill="#f2b90c" stroke="#8a6400" strokeWidth="2" />
        </>
      )}
      {p.slice(1).map((v, i) => (
        <g key={i} data-saut={i}>
          <line x1={360 + i * 30} x2={360 + i * 30} y1={py(p[i])} y2={py(v)} stroke={v > p[i] ? VERT : ORANGE} strokeWidth="4" markerEnd="url(#sr-fleche)" />
          <line x1="292" x2={360 + i * 30} y1={py(p[i])} y2={py(p[i])} stroke="#5b7397" strokeDasharray="3 4" />
        </g>
      ))}
      <Fleche />
      <text x="540" y={py(fin) + 6} textAnchor="end" className="pv-dim" style={{ fontWeight: 700, fontSize: 20 }}>
        {`${texteNb(fin)} ${u}`}
      </text>
    </svg>
  );
}

export default function Vue2D({ store, actions }) {
  const x = useStore(store, (s) => s.montage);
  return x.scene === 'droite' ? <Droite x={x} actions={actions} /> : <Verticale x={x} actions={actions} />;
}
