'use client';
// Reproduction d'une plante à fleurs en 3D (SVT 5e, L7) : fleur démontable, transport du pollen, tubes
// polliniques, fruit semaine après semaine, deux lots de fleurs.
import { useEffect, useMemo, useRef, useState } from 'react';
import { useStore } from 'zustand';
import { SceneSVT } from '../svt3d/Ambiance';
import Essai3D, { LIMITES_ESSAI, cadrageEssai } from './Essai3D';
import Fleur3D, { LIMITES_FLEUR, cadrageFleur, modeFleur } from './Fleur3D';
import Fruit3D, { LIMITES_FRUIT, cadrageFruit, etapeFruit } from './Fruit3D';
import Pollen3D, { LIMITES_POLLEN, cadragePollen } from './Pollen3D';
import Tube3D, { LIMITES_TUBE, cadrageTube } from './Tube3D';
import { LEGENDES } from './affichage';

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
function Calque({ calque, liste, choisi, vus = [], onChoisir }) {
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

const NOMS = {
  fleur: { entiere: 'Fleur de flamboyant entière', eclatee: 'Fleur de flamboyant éclatée', planche: 'Fleur démontée sur la planche', ovaire: 'Ovaire ouvert' },
  fruit: { fleur: 'Fleur posée contre une règle', jeune: 'Jeune fruit contre une règle', gousse: 'Gousse contre une règle', plantule: 'Gousse ouverte et jeune plante' },
};
export default function Scene3D({ store, actions, api }) {
  const f = useStore(store, (s) => s.montage);
  const extra = useStore(store, (s) => s.extra ?? {});
  const etroit = useEtroit();
  const calque = useRef(null);
  const p = f.poste;
  const vue = p === 'fleur' ? modeFleur(f) : p === 'fruit' ? etapeFruit(f) : p === 'tube' ? !!extra.pres : '';
  const cadrage = useMemo(() => ({ fleur: () => cadrageFleur(vue), pollen: () => cadragePollen, tube: () => cadrageTube(vue), fruit: () => cadrageFruit(vue), essai: () => cadrageEssai })[p](), [p, vue]);
  const commun = { f, actions, choisi: extra.choisi ?? null, calque };
  const label = NOMS[p]?.[vue] ?? { pollen: 'Deux fleurs de flamboyant, une fleur de gombo, un pinceau et un souimanga', tube: 'Pistil géant ouvert en long', essai: 'Deux lots de dix fleurs' }[p];
  return (
    <>
      <SceneSVT key={p} api={api} cadrage={cadrage} fov={36} label={label} controles={{ fleur: LIMITES_FLEUR, pollen: LIMITES_POLLEN, tube: LIMITES_TUBE, fruit: LIMITES_FRUIT, essai: LIMITES_ESSAI }[p]}>
        {p === 'fleur' && <Fleur3D {...commun} />}
        {p === 'pollen' && <Pollen3D f={f} actions={actions} etroit={etroit} />}
        {p === 'tube' && <Tube3D {...commun} pres={!!extra.pres} />}
        {p === 'fruit' && <Fruit3D {...commun} />}
        {p === 'essai' && <Essai3D f={f} actions={actions} choisi={extra.lot ?? 0} visites={extra.visites ?? 0} />}
      </SceneSVT>
      {LEGENDES[p] && <Calque key={`l-${p}`} calque={calque} liste={LEGENDES[p]} choisi={extra.choisi} vus={p === 'fleur' ? f.vus : []} onChoisir={actions.legende} />}
    </>
  );
}
