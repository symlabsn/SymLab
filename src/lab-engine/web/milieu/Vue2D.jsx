'use client';
// Plan du coin d'école en 2D : les trois stations, les éléments (pastilles), le cadre de la station
// étudiée.
import { useStore } from 'zustand';
import { ELEMENTS, NOM_STATION, STATIONS, bienClasse } from '@/lab-engine/models/milieu/modele';

const X = { soleil: 80, ombre: 210, mare: 340 };
export default function Vue2D({ store, actions }) {
  const m = useStore(store, (s) => s.montage);
  const choisi = useStore(store, (s) => s.extra.element ?? null);
  return (
    <svg viewBox="0 0 420 240" className="am-paillasse" role="img" aria-label="Plan du coin d’école : cour ensoleillée, ombre du baobab, bord de la mare" data-carte="milieu">
      <rect width="420" height="240" fill="#f3e6c4" />
      <circle cx={X.ombre} cy="120" r="70" fill="#000" fillOpacity="0.1" />
      <ellipse cx={X.mare} cy="125" rx="58" ry="48" fill="#4f8fc0" stroke="#6e5a43" strokeWidth="8" />
      {STATIONS.map((s) => (
        <g key={s}>
          <rect x={X[s] - 60} y="45" width="120" height="150" fill="none" stroke={s === m.station ? '#1553c1' : '#b8a888'} strokeWidth={s === m.station ? 3 : 1} strokeDasharray={s === m.station ? '' : '4 4'} />
          <text x={X[s]} y="36" textAnchor="middle" className="pv-titre">
            {NOM_STATION[s]}
          </text>
        </g>
      ))}
      {STATIONS.map((s) =>
        ELEMENTS.filter((e) => e.station === s && !m.ramasses.includes(e.id)).map((e, i, arr) => {
          const y = 62 + i * (130 / Math.max(1, arr.length - 1));
          const etat = m.classement[e.id] ? (bienClasse(m, e.id) ? '#2fa84f' : '#c0392b') : '#ffffff';
          return (
            <g key={e.id} onClick={() => actions.choisir(e.id)} style={{ cursor: 'pointer' }} data-element={e.id}>
              <circle cx={X[s] - 45} cy={y} r="7" fill={etat} stroke={e.id === choisi ? '#1553c1' : '#0a2257'} strokeWidth={e.id === choisi ? 3 : 1} />
              <text x={X[s] - 34} y={y + 4} className="pv-dim">
                {e.nom}
              </text>
            </g>
          );
        }),
      )}
    </svg>
  );
}
