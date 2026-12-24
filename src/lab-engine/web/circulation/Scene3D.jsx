'use client';
// La circulation : cœur ouvert qui bat, double circuit, échanges dans un capillaire, repos et effort.
import { useStore } from 'zustand';
import { FIGE, PARTIES } from '@/lab-engine/models/circulation/modele';
import { Interactif, Laboratoire, SceneSVT } from '../svt3d/Ambiance';
import { CoeurOuvert, ZONES_COEUR } from '../svt3d/coeur';
import { inox } from '../paillasse/verres';
import { Circuit3D } from './Circuit3D';
import { Echanges3D } from './Echanges3D';
import { Effort3D } from './Effort3D';

const cap = (t) => t[0].toUpperCase() + t.slice(1);
const K = 0.27;
function Coeur({ m, actions, sel }) {
  return (
    <group position={[-0.35, 1.72, 0]}>
      <group scale={K}>
        <CoeurOuvert bpm={70} ralenti={0.33} fige={m.phase === 'libre' ? null : FIGE[m.phase]} fuite={m.fuite} />
        {Object.entries(PARTIES).map(([id, { nom }]) => (
          <Interactif key={id} nom={cap(nom)} onSelect={() => actions.partie(id)} actif={m.partie === id} halo={false} hauteurNom={ZONES_COEUR[id][1] + 0.3} position={ZONES_COEUR[id][0]}>
            <mesh><sphereGeometry args={[ZONES_COEUR[id][1], 14, 10]} /><meshBasicMaterial transparent opacity={0} depthWrite={false} /></mesh>
          </Interactif>
        ))}
      </group>
      <mesh position={[0.3, -1.66, -0.5]} material={inox()} castShadow receiveShadow><boxGeometry args={[1.9, 0.12, 1.2]} /></mesh>
      <mesh position={[0.3, -0.7, -0.78]} material={inox()} castShadow><cylinderGeometry args={[0.05, 0.05, 1.9, 16]} /></mesh>
    </group>
  );
}
const e = (a, d, f) => (a < 1 ? f / a : d);
const CADRES = {
  coeur: (a) => ({ position: [a < 1 ? 0 : -0.05, 2.5, e(a, 8.8, 5.9)], cible: [a < 1 ? 0 : -0.05, a < 1 ? 1.55 : 1.95, 0] }),
  circuit: (a) => ({ position: [0.1, 2.9, e(a, 10.2, 6.7)], cible: [0.1, a < 1 ? 1.95 : 2.15, 0] }),
  echanges: (a) => ({ position: [-0.1, 3.6, e(a, 11.6, 8.7)], cible: [-0.1, a < 1 ? 1.9 : 2.35, 0] }),
  effort: (a) => ({ position: [0.35, 3, e(a, 11.4, 7.9)], cible: [0.35, a < 1 ? 0.8 : 1.2, 0] }),
};
const NOMS = { coeur: 'Cœur ouvert qui bat', circuit: 'Double circulation : cœur, poumons et organes', echanges: 'Capillaire et cellules d’un organe', effort: 'Élève sur un tapis, cœur et débits des organes' };
export default function Scene3D({ store, actions, api }) {
  const m = useStore(store, (s) => s.montage);
  const r = useStore(store, (s) => s.resultat);
  const sel = useStore(store, (s) => s.selection);
  const p = { m, r, actions, sel };
  return (
    <SceneSVT api={api} cadrage={CADRES[m.poste]} label={NOMS[m.poste]} controles={{ min: 1.2, max: 18, polaire: 1.6 }} distanceVise={3.6}>
      <Laboratoire plateau="resine" table={[14, 9]} etendueOmbres={4.8} soleil={[-0.45, 0.8, 0.6]} />
      {m.poste === 'coeur' && <Coeur {...p} />}
      {m.poste === 'circuit' && <Circuit3D {...p} />}
      {m.poste === 'echanges' && <Echanges3D {...p} />}
      {m.poste === 'effort' && <Effort3D {...p} />}
    </SceneSVT>
  );
}
