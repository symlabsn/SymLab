'use client';
// Respiration des animaux en 3D (SVT 5e, L5) : animaux dans leur milieu, surfaces d'échange
// géantes, enceinte de mesure avec son témoin.
import { useEffect, useMemo, useRef, useState } from 'react';
import { useStore } from 'zustand';
import { INFO, INFO_CONTENU, INFO_SURFACE } from '@/lab-engine/models/respiration/modele';
import { SceneSVT } from '../svt3d/Ambiance';
import Animaux3D, { cadrageAnimal, limitesAnimal } from './Animaux3D';
import Enceinte3D, { LIMITES_ENCEINTE, cadrageEnceinte } from './Enceinte3D';
import Surfaces3D, { LIMITES_SURFACE, cadrageSurface } from './Surfaces3D';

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
function PosteAnimaux({ r, actions, api, extra }) {
  const calque = useRef(null);
  const etroit = useEtroit();
  const id = r.animal;
  const i = INFO[id];
  const lieux = [...i.trajet, ...i.pieges];
  const cadrage = useMemo(() => cadrageAnimal(id), [id]);
  return (
    <>
      <SceneSVT key={id} api={api} cadrage={cadrage} fov={36} label={`${i.nom} ${r.transparent ? 'transparent' : 'vivant'} dans son milieu`} controles={limitesAnimal(id)} exposition={id === 'tilapia' ? 1.05 : 0.98}>
        <Animaux3D r={r} actions={actions} choisi={extra.lieu ?? null} calque={calque} etroit={etroit} />
      </SceneSVT>
      <div ref={calque} className="an-legendes" data-legendes={lieux.length}>
        <svg aria-hidden="true">
          {lieux.map((l) => (
            <g key={l.id} className={l.id === extra.lieu ? 'is-choisi' : undefined}>
              <polyline data-trait={l.id} data-suivi={l.id} style={{ visibility: 'hidden' }} />
              <circle data-rond={l.id} data-suivi={l.id} r="3.4" style={{ visibility: 'hidden' }} />
            </g>
          ))}
        </svg>
        {lieux.map((l) => {
          const rang = i.trajet.findIndex((x) => x.id === l.id);
          const trouve = rang >= 0 && rang < r.trajets[id];
          return (
            <button key={l.id} type="button" className={`an-legende${l.id === extra.lieu ? ' is-choisi' : ''}${trouve ? ' rs-trouve' : ''}`} data-legende={l.id} data-suivi={l.id} style={{ visibility: 'hidden' }} onClick={() => actions.lieu(l.id)}>
              {trouve ? `${rang + 1}. ${l.nom}` : l.nom}
            </button>
          );
        })}
      </div>
    </>
  );
}

function PosteSurfaces({ r, passage, api }) {
  const etroit = useEtroit();
  const cadrage = useMemo(() => cadrageSurface(r.surface), [r.surface]);
  return (
    <SceneSVT key={r.surface} api={api} cadrage={cadrage} fov={36} label={`${INFO_SURFACE[r.surface].nom} : modèle géant de la surface d’échange`} controles={LIMITES_SURFACE}>
      <Surfaces3D r={r} passage={passage} etroit={etroit} />
    </SceneSVT>
  );
}
function PosteEnceinte({ r, actions, api }) {
  const cadrage = useMemo(() => cadrageEnceinte(r.contenu), [r.contenu]);
  const etroit = useEtroit();
  return (
    <SceneSVT key={r.contenu} api={api} cadrage={cadrage} fov={36} label={`Enceinte fermée : ${INFO_CONTENU[r.contenu].nom} et son témoin`} controles={LIMITES_ENCEINTE}>
      <Enceinte3D r={r} actions={actions} etroit={etroit} />
    </SceneSVT>
  );
}

export default function Scene3D({ store, actions, api }) {
  const r = useStore(store, (s) => s.montage);
  const extra = useStore(store, (s) => s.extra ?? {});
  const passage = useStore(store, (s) => s.resultat.passage);
  if (r.poste === 'surfaces') return <PosteSurfaces r={r} passage={passage} api={api} />;
  if (r.poste === 'enceinte') return <PosteEnceinte r={r} actions={actions} api={api} />;
  return <PosteAnimaux r={r} actions={actions} api={api} extra={extra} />;
}
