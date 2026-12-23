'use client';
// Reproduction d'une plante sans fleurs en 3D (SVT 5e, L8) : fougère au bord de l'eau, sore géant,
// semis à l'échelle, fécondation dans l'eau, roue du cycle.
import { useEffect, useMemo, useRef, useState } from 'react';
import { useStore } from 'zustand';
import { SceneSVT } from '../svt3d/Ambiance';
import Cycle3D, { LIMITES_CYCLE, cadrageCycle } from './Cycle3D';
import Fecondation3D, { LIMITES_FECONDATION, cadrageFecondation } from './Fecondation3D';
import Plante3D, { LIMITES_PLANTE, cadragePlante } from './Plante3D';
import Prothalle3D, { LIMITES_PROTHALLE, cadrageProthalle, echelleSemis } from './Prothalle3D';
import Sore3D, { LIMITES_SORE, cadrageSore } from './Sore3D';
import { legendesVisibles } from './affichage';

function useEtroit() {
  const [etroit, setEtroit] = useState(false);
  useEffect(() => {
    const m = window.matchMedia('(max-width: 899px)');
    const maj = () => setEtroit(m.matches);
    maj();
    m.addEventListener('change', maj);
    return () => m.removeEventListener('change', maj);
  }, []);
  return etroit;
}
/** Légendes reliées par un trait aux parties de la scène. */
export function Calque({ calque, liste, choisi, vus = [], onChoisir }) {
  return (
    <div ref={calque} className="an-legendes" data-legendes={liste.length}>
      <svg aria-hidden="true">
        {liste.map((l) => (
          <g key={l.id} className={l.id === choisi ? 'is-choisi' : undefined}>
            <polyline data-trait={l.id} data-suivi={l.id} style={{ visibility: 'hidden' }} />
            <circle data-rond={l.id} data-suivi={l.id} r="3.4" style={{ visibility: 'hidden' }} />
          </g>
        ))}
      </svg>
      {liste.map((l) => (
        <button key={l.id} type="button" className={`an-legende${l.id === choisi ? ' is-choisi' : ''}${vus.includes(l.id) ? ' rs-trouve' : ''}`} data-legende={l.id} data-suivi={l.id} style={{ visibility: 'hidden' }} onClick={() => onChoisir(l.id)}>
          {l.nom}
        </button>
      ))}
    </div>
  );
}
const LABEL = { plante: 'Fougère au bord de l’eau, dans un bloc de terre coupé', sore: 'Sore géant et ses sporanges', prothalle: 'Semis de fougère grossi, avec une règle', fecondation: 'Face inférieure du prothalle, très grossie', cycle: 'Roue du cycle de la fougère' };
const LIMITES = { plante: LIMITES_PLANTE, sore: LIMITES_SORE, prothalle: LIMITES_PROTHALLE, fecondation: LIMITES_FECONDATION, cycle: LIMITES_CYCLE };
export default function Scene3D({ store, actions, api }) {
  const f = useStore(store, (s) => s.montage);
  const extra = useStore(store, (s) => s.extra ?? {});
  const etroit = useEtroit();
  const calque = useRef(null);
  const p = f.poste;
  const vue = p === 'plante' ? f.retournee : p === 'prothalle' ? echelleSemis(f) : 0;
  const dessous = p === 'prothalle' && f.dessous && vue >= 2 && vue < 4;
  const cadrage = useMemo(() => ({ plante: () => cadragePlante(vue), sore: () => cadrageSore, prothalle: () => cadrageProthalle(vue, dessous), fecondation: () => cadrageFecondation, cycle: () => cadrageCycle })[p](), [p, vue, dessous]);
  const commun = { f, actions, choisi: extra.choisi ?? null, calque };
  const liste = legendesVisibles(f);
  return (
    <>
      <SceneSVT key={p} api={api} cadrage={cadrage} fov={36} label={LABEL[p]} controles={LIMITES[p]}>
        {p === 'plante' && <Plante3D {...commun} />}
        {p === 'sore' && <Sore3D {...commun} />}
        {p === 'prothalle' && <Prothalle3D {...commun} />}
        {p === 'fecondation' && <Fecondation3D {...commun} />}
        {p === 'cycle' && <Cycle3D f={f} actions={actions} etroit={etroit} />}
      </SceneSVT>
      {liste.length > 0 && <Calque key={`l-${p}`} calque={calque} liste={liste} choisi={extra.choisi} vus={p === 'plante' || p === 'fecondation' ? f.vus : []} onChoisir={actions.legende} />}
    </>
  );
}
