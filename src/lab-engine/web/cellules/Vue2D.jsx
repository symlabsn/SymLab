'use client';
// Vue 2D légère : le panneau d'observation (mêmes images que la 3D) et la maquette en schéma
// (structures numérotées et étiquettes posées, ou étape de la division).
import { useStore } from 'zustand';
import * as C from '@/lab-engine/models/cellules/modele';
import Observation from './Observation';

const COULEUR = { juste: '#1a8f4a', faux: '#d6332b', vide: '#0a2257' };

function Numero({ x, y, n, etat, nom }) {
  return (
    <g>
      <circle cx={x} cy={y} r="7" fill="#fff" stroke={COULEUR[etat]} strokeWidth="2" />
      <text x={x} y={y + 3} textAnchor="middle" fontSize="8" fontWeight="700" fill={COULEUR[etat]}>
        {n}
      </text>
      {nom && (
        <text x={x + 10} y={y + 3} fontSize="8" fill={COULEUR[etat]}>
          {nom}
        </text>
      )}
    </g>
  );
}

function SchemaMaquette({ m }) {
  if (m.maquette === 'division') {
    const e = m.etape;
    const chromo = (x, y, r) => <path key={`${x}${y}`} d={`M${x - 3} ${y - 6} L${x + 3} ${y + 6} M${x + 3} ${y - 6} L${x - 3} ${y + 6}`} stroke="#57206f" strokeWidth="2.5" strokeLinecap="round" transform={`rotate(${r} ${x} ${y})`} />;
    return (
      <svg viewBox="0 0 200 150" className="cm-maquette2d" role="img" aria-label={`Division, étape ${e + 1} : ${C.ETAPES_DIVISION[e].nom}`}>
        <rect x="40" y="25" width="120" height="100" rx="8" fill="#f1e6c9" stroke="#8f9a55" strokeWidth="3" />
        {e <= 1 && <circle cx="100" cy="75" r="26" fill="#cbb6e6" stroke="#8d6db8" strokeWidth="2" strokeDasharray={e === 1 ? '4 3' : undefined} />}
        {e === 1 && [chromo(92, 68, 20), chromo(108, 80, -30), chromo(96, 86, 60), chromo(110, 64, 0)]}
        {e === 2 && (
          <>
            {[60, 140].map((x) => [40, 60, 75, 90, 110].map((y) => <line key={`${x}${y}`} x1={x} y1="75" x2="100" y2={y} stroke="#9aa6bd" strokeWidth="0.8" />))}
            {[50, 66, 84, 100].map((y) => chromo(100, y, 90))}
          </>
        )}
        {e === 3 && [70, 130].map((x) => [58, 70, 82, 94].map((y) => <line key={`${x}${y}`} x1={x - 4} y1={y} x2={x + 4} y2={y} stroke="#57206f" strokeWidth="2.5" strokeLinecap="round" />))}
        {e >= 4 && (
          <>
            <line x1="100" y1={e === 4 ? 45 : 25} x2="100" y2={e === 4 ? 105 : 125} stroke="#8f9a55" strokeWidth="3" />
            {[70, 130].map((x) => (
              <circle key={x} cx={x} cy="75" r={e === 4 ? 14 : 16} fill="#cbb6e6" stroke="#8d6db8" strokeWidth="2" />
            ))}
          </>
        )}
        <text x="100" y="16" textAnchor="middle" fontSize="9" fontWeight="700" fill="#0a2257">
          Étape {e + 1}/{C.ETAPES_DIVISION.length} · {C.ETAPES_DIVISION[e].nom}
        </text>
      </svg>
    );
  }
  const q = m.maquette;
  const etat = (s) => {
    const j = C.annotationJuste(m, q, s);
    return j === true ? 'juste' : j === false ? 'faux' : 'vide';
  };
  const nom = (s) => (m.annotations[q][s] ? C.NOM_ETIQUETTE[m.annotations[q][s]] : null);
  if (q === 'vegetale') {
    const p = { paroi: [24, 22], membrane: [30, 112], cytoplasme: [36, 92], noyau: [50, 70], vacuole: [110, 70] };
    return (
      <svg viewBox="0 0 200 140" className="cm-maquette2d" role="img" aria-label="Schéma de la cellule végétale numérotée">
        <rect x="14" y="30" width="172" height="80" rx="10" fill="#d3dca4" stroke="#8f9a55" strokeWidth="2" />
        <rect x="21" y="37" width="158" height="66" rx="7" fill="#f2e4bd" stroke="#e08f72" strokeWidth="2" />
        <rect x="72" y="44" width="102" height="52" rx="18" fill="#b9d6f1" />
        <circle cx="46" cy="70" r="13" fill="#8d6db8" />
        <circle cx="48" cy="68" r="4" fill="#4f3480" />
        {C.STRUCTURES.vegetale.map((s, i) => (
          <Numero key={s} x={p[s][0]} y={p[s][1]} n={i + 1} etat={etat(s)} nom={nom(s)} />
        ))}
      </svg>
    );
  }
  const p = { membrane: [30, 34], cytoplasme: [130, 96], noyau: [100, 70] };
  return (
    <svg viewBox="0 0 200 140" className="cm-maquette2d" role="img" aria-label="Schéma de la cellule animale numérotée">
      <path d="M30 70 q4 -38 60 -40 q64 -2 78 30 q12 36 -40 48 q-56 10 -84 -12 q-16 -12 -14 -26z" fill="#f6dccb" stroke="#e59a85" strokeWidth="3" />
      <ellipse cx="100" cy="70" rx="15" ry="12" fill="#8d6db8" />
      {C.STRUCTURES.animale.map((s, i) => (
        <Numero key={s} x={p[s][0]} y={p[s][1]} n={i + 1} etat={etat(s)} nom={nom(s)} />
      ))}
    </svg>
  );
}

export default function Vue2D({ store, actions }) {
  const m = useStore(store, (s) => s.montage);
  const maquette = useStore(store, (s) => s.extra?.station === 'maquette');
  return (
    <div className="cm-vue2d" data-station={maquette ? 'maquette' : 'microscope'}>
      <Observation store={store} actions={actions} fixe />
      <SchemaMaquette m={m} />
    </div>
  );
}
