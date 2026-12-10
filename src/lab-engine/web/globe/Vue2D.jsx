'use client';
// Globe en 2D : planisphère quadrillé (longitude en abscisse, latitude en ordonnée, 15° par case).
// Toucher la carte pose un point (au pas de 5°) quand « Placer un point » est actif ; toucher un
// point le vise avec le curseur de lecture.
import { useStore } from 'zustand';
import { texteLat, texteLon } from '@/lab-engine/models/globe/modele';

const X0 = 30;
const Y0 = 22;
const K = 1; // px par degré
const x = (lon) => X0 + (lon + 180) * K;
const y = (lat) => Y0 + (90 - lat) * K;

export default function Vue2D({ store, actions }) {
  const g = useStore(store, (s) => s.montage);
  const extra = useStore(store, (s) => s.extra);
  const lecture = useStore(store, (s) => s.resultat.lecture);
  const surligne = extra.surligne ?? null;
  const toucher = (e) => {
    const svg = e.currentTarget.ownerSVGElement ?? e.currentTarget;
    const pt = svg.createSVGPoint();
    pt.x = e.clientX;
    pt.y = e.clientY;
    const q = pt.matrixTransform(svg.getScreenCTM().inverse());
    actions.toucherGlobe(90 - (q.y - Y0) / K, (q.x - X0) / K - 180);
  };
  const lons = Array.from({ length: 25 }, (_, i) => -180 + 15 * i);
  const lats = Array.from({ length: 13 }, (_, i) => -90 + 15 * i);
  return (
    <svg viewBox="0 0 420 228" className="am-paillasse gl-carte" role="group" aria-label="Planisphère quadrillé : longitudes de 180° O à 180° E, latitudes de 90° S à 90° N">
      <rect width="420" height="228" fill="#f7faff" />
      <rect x={x(-180)} y={y(90)} width={360 * K} height={180 * K} fill="#cfe3f7" stroke="#5b7397" onClick={toucher} data-carte="planisphere" />
      <g pointerEvents="none">
        {lons.map((l) => (
          <line key={`m${l}`} x1={x(l)} x2={x(l)} y1={y(90)} y2={y(-90)} stroke={surligne === 'meridiens' ? '#1a8f4a' : '#8aa0bf'} strokeWidth={surligne === 'meridiens' ? 0.9 : 0.4} />
        ))}
        {lats.map((l) => (
          <line key={`p${l}`} x1={x(-180)} x2={x(180)} y1={y(l)} y2={y(l)} stroke={surligne === 'paralleles' ? '#e07b00' : '#8aa0bf'} strokeWidth={surligne === 'paralleles' ? 0.9 : 0.4} />
        ))}
        <line x1={x(-180)} x2={x(180)} y1={y(0)} y2={y(0)} stroke="#d1342f" strokeWidth={surligne === 'equateur' ? 2.4 : 1.3} />
        <line x1={x(0)} x2={x(0)} y1={y(90)} y2={y(-90)} stroke="#1a8f4a" strokeWidth={surligne === 'greenwich' ? 2.4 : 1.3} />
        {surligne === 'poles' && (
          <>
            <line x1={x(-180)} x2={x(180)} y1={y(90)} y2={y(90)} stroke="#0a2257" strokeWidth="2.4" />
            <line x1={x(-180)} x2={x(180)} y1={y(-90)} y2={y(-90)} stroke="#0a2257" strokeWidth="2.4" />
          </>
        )}
        {[-180, -90, 0, 90, 180].map((l) => (
          <text key={`tl${l}`} x={x(l)} y={y(-90) + 10} textAnchor="middle" className="pv-dim">
            {texteLon(l)}
          </text>
        ))}
        {[-90, -45, 0, 45, 90].map((l) => (
          <text key={`ta${l}`} x={X0 - 4} y={y(l) + 3} textAnchor="end" className="pv-dim">
            {texteLat(l)}
          </text>
        ))}
        <text x={x(0) + 3} y={y(90) - 4} className="pv-dim">Greenwich</text>
        <text x={x(180) - 2} y={y(0) - 3} textAnchor="end" className="pv-dim">équateur</text>
        {lecture && (
          <>
            <line x1={x(0)} x2={x(lecture.lon)} y1={y(0)} y2={y(0)} stroke="#1a8f4a" strokeWidth="3" />
            <line x1={x(lecture.lon)} x2={x(lecture.lon)} y1={y(0)} y2={y(lecture.lat)} stroke="#e07b00" strokeWidth="3" />
          </>
        )}
      </g>
      {g.points.map((p) => (
        <g key={p.id} data-point={p.id} role="button" tabIndex={0} aria-label={`Point ${p.id}`} onClick={() => actions.toucherPoint(p.id)} onKeyDown={(e) => e.key === 'Enter' && actions.toucherPoint(p.id)} className="pv-face">
          <circle cx={x(p.lon)} cy={y(p.lat)} r={g.lu === p.id ? 5 : 3.6} fill={p.fixe ? '#0a2257' : '#1553c1'} stroke={g.lu === p.id ? '#f2b51d' : '#fff'} strokeWidth="1.5" />
          <text x={x(p.lon) + 5} y={y(p.lat) - 5} className="pv-titre">
            {p.id}
          </text>
        </g>
      ))}
      {extra.placer && (
        <text x="210" y="14" textAnchor="middle" className="pv-dim">
          Touche la carte : le point est posé au degré multiple de 5 le plus proche.
        </text>
      )}
    </svg>
  );
}
