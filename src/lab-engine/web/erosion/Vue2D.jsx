'use client';
// Vue 2D : carte d'observation du paysage (ou des deux paysages comparés), ou coupe du bac à
// érosion (hauteur de chaque bande, dépôts du bassin, dune).
import { useStore } from 'zustand';
import { BANDES, HAUTEUR, texteCm } from '@/lab-engine/models/erosion/modele';
import CarteObservation from './CarteObservation';

const COULEUR = { dure: '#4b4f58', argile: '#b0653f', sable: '#e2c98f' };
const SOL = 200;
const k = 14;
export default function Vue2D({ store, actions }) {
  const m = useStore(store, (s) => s.montage);
  const choisi = useStore(store, (s) => s.extra?.element ?? null);
  if (m.station === 'paysages')
    return (
      <div className="pg-vue">
        <CarteObservation m={m} lieu={m.lieu} choisi={choisi} onChoisir={actions.choisirElement} />
      </div>
    );
  if (m.station === 'comparer')
    return (
      <div className="pg-vue pg-vue--deux">
        {m.comparaison.map((l) => (
          <CarteObservation key={l} m={m} lieu={l} />
        ))}
      </div>
    );
  return <CoupeBac m={m} />;
}

function CoupeBac({ m }) {
  return (
    <svg viewBox="0 0 420 240" className="am-paillasse" role="img" aria-label={`Maquette d’érosion : ${m.averses} averses, ${m.coupsDeVent} coups de vent`}>
      <rect width="420" height="240" fill="#f7faff" />
      <line x1="30" x2="30" y1={SOL} y2={SOL - HAUTEUR * k} stroke="#0a2257" />
      {[0, 2, 4, 6, 8, 10].map((v) => (
        <g key={v}>
          <line x1="26" x2="34" y1={SOL - v * k} y2={SOL - v * k} stroke="#0a2257" />
          <text x="22" y={SOL - v * k + 3} textAnchor="end" className="pv-dim">
            {v}
          </text>
        </g>
      ))}
      <line x1="40" x2="330" y1={SOL - HAUTEUR * k} y2={SOL - HAUTEUR * k} stroke="#9aa4b8" strokeDasharray="4 3" />
      {BANDES.map((b, i) => {
        const x = 45 + i * 70;
        const h = m.hauteurs[b] * k;
        return (
          <g key={b}>
            <rect x={x} y={SOL - h} width="60" height={h} fill={COULEUR[m.bandes[b].roche]} />
            {m.bandes[b].vegetation && [10, 30, 50].map((dx) => <path key={dx} d={`M${x + dx - 5} ${SOL - h} l5 -10 l5 10 z`} fill="#3f8f3a" />)}
            <text x={x + 30} y={SOL + 16} textAnchor="middle" className="pv-dim">
              {b} : {texteCm(m.hauteurs[b])}
            </text>
          </g>
        );
      })}
      <rect x="40" y={SOL} width="290" height={Math.max(1, Math.min(14, m.bassin * 4))} fill="#9a7a50" />
      <path d={`M340 ${SOL} Q 372 ${SOL - m.dune * k * 2} 404 ${SOL} Z`} fill={COULEUR.sable} />
      <text x="372" y={SOL + 16} textAnchor="middle" className="pv-dim">
        dune {texteCm(m.dune)}
      </text>
      <text x="185" y="236" textAnchor="middle" className="pv-dim">
        dépôts du bassin : {texteCm(m.bassin)}
      </text>
      <text x="410" y="24" textAnchor="end" className="pv-titre">
        {m.averses} averse(s) · {m.coupsDeVent} vent
      </text>
    </svg>
  );
}
