'use client';
// Reproduction de la poule, de la vache et du criquet en 3D (SVT 5e, L6) : adultes, gamètes géants,
// développement jour après jour, roue des cycles.
import { useEffect, useMemo, useRef, useState } from 'react';
import { useStore } from 'zustand';
import { COUPLES, GESTATION, STRUCTURES, etatCriquet } from '@/lab-engine/models/reproduction/modele';
import { SceneSVT } from '../svt3d/Ambiance';
import { AVEC } from './affichage';
import Couples3D, { cadrageCouple, limitesCouple } from './Couples3D';
import Fecondation3D, { LIMITES_FECONDATION, cadrageFecondation } from './Fecondation3D';
import Frise3D, { LIMITES_FRISE, cadrageFrise } from './Frise3D';
import Gestation3D, { LIMITES_GESTATION, cadrageGestation } from './Gestation3D';
import Oeuf3D, { LIMITES_OEUF, cadrageOeuf } from './Oeuf3D';
import Terrarium3D, { LIMITES_TERRARIUM, cadrageTerrarium } from './Terrarium3D';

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
function Calque({ calque, liste, choisi, faits, onChoisir }) {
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
        <button key={l.id} type="button" className={`an-legende${l.id === choisi ? ' is-choisi' : ''}${faits(l) ? ' rs-trouve' : ''}`} data-legende={l.id} data-suivi={l.id} style={{ visibility: 'hidden' }} onClick={() => onChoisir(l.id)}>
          {l.nom}
        </button>
      ))}
    </div>
  );
}
function PosteCouples({ r, actions, api, extra }) {
  const calque = useRef(null);
  const etroit = useEtroit();
  const e = r.espece;
  const cadrage = useMemo(() => cadrageCouple(e), [e]);
  return (
    <>
      <SceneSVT key={e} api={api} cadrage={cadrage} fov={36} label={`Deux adultes, mâle et femelle : ${AVEC[e]}`} controles={limitesCouple(e)}>
        <Couples3D r={r} choisi={extra.choisi ?? null} calque={calque} etroit={etroit} />
      </SceneSVT>
      <Calque calque={calque} liste={COUPLES[e].indices} choisi={extra.choisi} faits={(l) => r.indices.includes(`${e}:${l.id}`)} onChoisir={actions.indice} />
    </>
  );
}
function PosteDeveloppement({ r, actions, api, extra }) {
  const calque = useRef(null);
  const e = r.espece;
  const j = r.jours[e];
  const c = etatCriquet(r.jours.criquet, r.sol);
  const cleCriquet = c.phase === 'oeuf' ? (c.part < 0.12 ? 'ponte' : 'oeuf') : `${c.phase}${c.larve}`;
  const pas = j < 45 ? 0 : j < 100 ? 50 : j < 190 ? 110 : j < GESTATION ? 200 : GESTATION;
  const cadrage = useMemo(() => {
    if (e === 'poule') return cadrageOeuf;
    if (e === 'vache') return cadrageGestation(pas, r.vue);
    return cadrageTerrarium(c);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [e, pas, r.vue, cleCriquet]);
  const commun = { r, actions, choisi: extra.choisi ?? null, calque };
  return (
    <>
      <SceneSVT key={e} api={api} cadrage={cadrage} fov={36} label={`Développement de ${AVEC[e]}, jour ${j}`} controles={{ poule: LIMITES_OEUF, vache: LIMITES_GESTATION, criquet: LIMITES_TERRARIUM }[e]}>
        {e === 'poule' ? <Oeuf3D {...commun} /> : e === 'vache' ? <Gestation3D {...commun} /> : <Terrarium3D {...commun} />}
      </SceneSVT>
      <Calque calque={calque} liste={STRUCTURES[e]} choisi={extra.choisi} faits={(l) => r.structures.includes(`${e}:${l.id}`)} onChoisir={actions.structure} />
    </>
  );
}

export default function Scene3D({ store, actions, api }) {
  const r = useStore(store, (s) => s.montage);
  const extra = useStore(store, (s) => s.extra ?? {});
  const etroit = useEtroit();
  const frise = useMemo(() => cadrageFrise(r.echelle), [r.echelle]);
  if (r.poste === 'fecondation')
    return (
      <SceneSVT key={`f${r.espece}`} api={api} cadrage={cadrageFecondation} fov={36} label={`Gamètes très agrandis : ${AVEC[r.espece]}`} controles={LIMITES_FECONDATION}>
        <Fecondation3D r={r} actions={actions} nommes={extra.nommes?.[r.espece]} etroit={etroit} />
      </SceneSVT>
    );
  if (r.poste === 'frise')
    return (
      <SceneSVT key="frise" api={api} cadrage={frise} fov={36} label={r.echelle ? 'Trois cycles à la même échelle de temps' : `Roue du cycle : ${AVEC[r.espece]}`} controles={LIMITES_FRISE}>
        <Frise3D r={r} actions={actions} etroit={etroit} />
      </SceneSVT>
    );
  return r.poste === 'developpement' ? <PosteDeveloppement r={r} actions={actions} api={api} extra={extra} /> : <PosteCouples r={r} actions={actions} api={api} extra={extra} />;
}
