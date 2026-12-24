'use client';
// Propagation rectiligne : plaques, cartons percés, banc des ombres et maquette des éclipses.
import { useMemo } from 'react';
import { useStore } from 'zustand';
import { ASTRES, lunePosition } from '@/lab-engine/models/ombres/modele';
import { SceneSVT } from '../svt3d/Ambiance';
import { ChambreNoire, Projecteur } from '../optique/Penombre';
import { Milieux3D } from './Milieux3D';
import { K1, K2, Ombre3D, Trous3D, X1, X2, Y1, Y2 } from './Banc3D';
import { Eclipses3D } from './Eclipses3D';

const e = (a, d, f) => (a < 1 ? f / a : d);
const CADRES = {
  milieux: (a) => ({ position: [0.35, 3, e(a, 9.2, 8.6)], cible: [0.2, a < 1 ? 0.15 : 0.72, 0] }),
  trous: (a) => ({ position: [-3.7, 3.4, e(a, 7.9, 7.6)], cible: [0.4, a < 1 ? 0.3 : 0.95, 0] }),
  ombre: (a) => ({ position: [-4.3, 3.7, e(a, 8, 8)], cible: [0.45, a < 1 ? 0.35 : 1.2, -0.4] }),
  eclipse: (a) => ({ position: [a < 1 ? -1 : -2.4, 3, e(a, 9.2, 7.4)], cible: [a < 1 ? 0.35 : -1.75, a < 1 ? -0.9 : -0.45, 0] }),
  pres: () => ({ position: [-2.75, 1.5, 1.75], cible: [-0.1, -0.12, 0.05] }),
};
export default function Scene3D({ store, actions, api }) {
  const m = useStore(store, (s) => s.montage);
  const r = useStore(store, (s) => s.resultat);
  const extra = useStore(store, (s) => s.extra);
  const sel = useStore(store, (s) => s.selection);
  const espace = m.poste === 'eclipse';
  const ciel = espace && !!extra.ciel;
  const cadre = useMemo(() => {
    if (!ciel) return CADRES[espace && extra.pres ? 'pres' : m.poste];
    // Observateur posé sur la Terre, regard tourné vers la Lune.
    const l = lunePosition(m.phase, m.orbite);
    const k = (ASTRES.RT + 0.02) / ASTRES.DL;
    return () => ({ position: l.map((x) => x * k), cible: l });
  }, [ciel, espace, extra.pres, m.poste, m.phase, m.orbite]);
  const [x, y] = m.poste === 'trous' ? [X1, Y1] : [X2, Y2];
  const banc = m.poste === 'trous' || m.poste === 'ombre';
  return (
    <SceneSVT
      key={espace ? 'espace' : 'salle'}
      api={api}
      cadrage={cadre}
      label={{ milieux: 'Plaque devant une lettre et une torche', trous: 'Trois cartons percés entre une lampe et un écran', ombre: 'Banc d’optique et ombre d’un disque', eclipse: 'Soleil, Terre et Lune' }[m.poste]}
      controles={{ min: ciel ? 0.2 : espace ? 1 : 2, max: 18, polaire: espace ? 3 : 1.5 }}
      distanceVise={ciel ? 1.2 : 4}
      colonne={!ciel}
    >
      {!espace && (
        <>
          <ChambreNoire plafond={m.poste === 'milieux'} lueur={0.28} />
          <pointLight position={[x + 0.25, y, 0]} color="#ffedc6" intensity={banc ? 3.2 : 0} distance={9} decay={1.6} />
          <Projecteur de={[x + 0.02, y, 0]} vers={[x + (m.poste === 'trous' ? 10 * K1 : 90 * K2), y, 0]} intensite={banc ? 9 : 0} angle={0.5} />
        </>
      )}
      {m.poste === 'milieux' && <Milieux3D {...{ m, r, actions, sel }} />}
      {m.poste === 'trous' && <Trous3D {...{ m, r, actions, sel }} />}
      {m.poste === 'ombre' && <Ombre3D {...{ m, r, actions, sel }} />}
      {espace && <Eclipses3D {...{ m, r, actions, sel, ciel, pres: !!extra.pres }} />}
    </SceneSVT>
  );
}
