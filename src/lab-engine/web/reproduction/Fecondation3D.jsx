'use client';
// Poste « fécondation » : l'ovule et les spermatozoïdes d'une espèce, dans le corps de la femelle.
import { useCallback } from 'react';
import { CELLULES } from '@/lab-engine/models/reproduction/modele';
import { Etiquette, Exterieur, Particules } from '../svt3d/Ambiance';
import { FondConduit, OVULES, Spermatozoides, useAvance } from './gametes3d';

export const cadrageFecondation = (aspect) => {
  const etroit = aspect < 0.95;
  const d = 6.5 * (etroit ? 1.12 / aspect : Math.max(1, 1.12 / aspect));
  const cible = [-0.12 + d * (etroit ? -0.02 : 0), -d * (etroit ? 0.12 : 0.095), 0];
  return { position: [cible[0] - d * 0.05, cible[1] + d * 0.16, d * 0.98], cible };
};
export const LIMITES_FECONDATION = { min: 1.7, max: 12, polaire: 2.4, polaireMin: 0.6 };

export default function Fecondation3D({ r, actions, nommes, etroit }) {
  const e = r.espece;
  const o = OVULES[e];
  const etape = r.etapes[e];
  const avance = useAvance(etape >= 2);
  const init = useCallback((i, p, al) => Object.assign(p, { x: (al() - 0.5) * 7, y: (al() - 0.5) * 5, z: (al() - 0.6) * 4, vx: 0.04 + al() * 0.06, vie: al() * 6 }), []);
  const maj = useCallback((p, dt) => {
    p.x += p.vx * dt;
    p.y += Math.sin(p.x * 2 + p.vie) * 0.02 * dt;
    return p.x < 3.6;
  }, []);
  const cellules = CELLULES(etape);
  const vu = nommes ?? {};
  return (
    <>
      <Exterieur soleil={[-0.42, 0.72, 0.62]} etendueOmbres={3} intensite={3.0} brume={[40, 90]} solVisible={false} horizon={false} />
      <FondConduit />
      <hemisphereLight args={['#ffe9df', '#7a3a44', 0.7]} />
      <Particules nombre={70} init={init} maj={maj} taille={0.03} couleur="#ffd9c8" opacite={0.4} graine={5} />
      <group position={o.centre} scale={o.k}>
        <o.Ovule key={`${e}`} etape={etape} cellules={cellules} avance={avance} onSelect={() => actions.gamete('ovule')} />
        <Spermatozoides key={`s${e}${etape >= 2}`} espece={e} nombre={etape >= 3 ? 14 : 34} surface={o.surface} noyau={o.noyau} avance={avance} taille={o.taille} depart={o.depart} onSelect={() => actions.gamete('spermatozoide')} />
        <Etiquette position={o.nomme} variante={`cu-tag${vu.ovule ? ' cu-tag--choisi' : ''}`}>
          {cellules ? (cellules === 1 ? 'Cellule-œuf' : `${cellules} cellules`) : vu.ovule || etape ? 'Ovule' : 'Cellule A'}
        </Etiquette>
        {etape < 2 && (
          <Etiquette position={[o.depart[0], o.depart[1] - 1.02, o.depart[2] + 0.4]} variante={`cu-tag${vu.spermatozoide ? ' cu-tag--choisi' : ''}`}>
            {vu.spermatozoide || etape ? 'Spermatozoïdes' : 'Cellules B'}
          </Etiquette>
        )}
      </group>
    </>
  );
}
