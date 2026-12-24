'use client';
// Bougie allumée devant une vitre, bougie éteinte derrière : l'image se pose sur la seconde.
import { Interactif } from '../svt3d/Ambiance';
import { inox, plastiqueNoir } from '../paillasse/verres';
import { ObjetLumiere } from '../lumiere/Objets';
import { RailGradue } from '../optique/Rail';
import { Glace } from '../optique/Glace';

export const K = 0.06;
const [LV, HV] = [3.1, 2.3];
export function Bougies3D({ m, r, actions, sel }) {
  const miroir = m.glace === 'miroir';
  return (
    <>
      <group position={[0, 0, 0.62]}>
        <RailGradue x0={0} k={K} max={50} z={0} />
      </group>
      <group position={[0, 0, 0.62]}>
        <RailGradue x0={-50 * K} k={K} max={50} z={0} inverse />
      </group>
      <Interactif nom={miroir ? 'Miroir' : 'Vitre'} position={[0, 0, 0]} rayon={1.2} halo={false} hauteurNom={HV + 0.35} actif={sel === 'vitre-bougies'} onSelect={() => actions.glace()}>
        <group position={[0, 0.14 + HV / 2, 0]} rotation={[0, -Math.PI / 2, 0]}>
          <Glace key={m.glace} l={LV} h={HV} part={miroir ? 1 : 0.62} />
          {miroir && (
            <mesh position={[0, 0, -0.03]}>
              <boxGeometry args={[LV, HV, 0.04]} />
              <meshStandardMaterial color="#5a6472" roughness={0.6} />
            </mesh>
          )}
          {[[0, HV / 2 + 0.03, LV + 0.12, 0.06], [-LV / 2 - 0.03, 0, 0.06, HV], [LV / 2 + 0.03, 0, 0.06, HV], [0, -HV / 2 - 0.05, LV + 0.12, 0.1]].map(([x, y, l, h], i) => (
            <mesh key={i} position={[x, y, 0]} material={inox()} castShadow>
              <boxGeometry args={[l, h, 0.07]} />
            </mesh>
          ))}
        </group>
        {[-1.3, 1.3].map((z) => (
          <mesh key={z} position={[0, 0.05, z]} material={plastiqueNoir()} castShadow>
            <boxGeometry args={[0.7, 0.1, 0.14]} />
          </mesh>
        ))}
      </Interactif>
      <Interactif nom={`Bougie allumée, à ${m.d} cm`} position={[-m.d * K, 0, 0]} rayon={0.42} halo={false} hauteurNom={1.55} actif={sel === 'bougie-objet'} onSelect={() => actions.objet(m.d >= 45 ? 10 : m.d + 5)}>
        <ObjetLumiere id="bougie" allume />
      </Interactif>
      <Interactif nom={`Bougie témoin éteinte, à ${m.t} cm`} position={[m.t * K, 0, 0]} rayon={0.42} halo={false} hauteurNom={1.55} actif={sel === 'bougie-temoin'} onSelect={() => actions.temoin(m.t >= 45 ? 10 : m.t + 5)}>
        <ObjetLumiere id="bougie" />
      </Interactif>
    </>
  );
}
