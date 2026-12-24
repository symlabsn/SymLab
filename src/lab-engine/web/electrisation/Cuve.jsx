'use client';
// Poste « Courant dans une solution » : pile, ampèremètre, DEL et deux électrodes dans un bécher.
import { useMemo } from 'react';
import * as THREE from 'three';
import { SOLUTIONS } from '@/lab-engine/models/electrisation/modele';
import { fr } from '@/lab-engine/core/atelier';
import { une } from '../commun/mesures';
import { Gaine } from '../electricite/Fils';
import { Couteau, Croco, Del, Multimetre, PilePlate } from '../electricite/Pieces';
import { Ecriteau } from '../paillasse/appareils';
import { GrandBecher, plastiqueNoir } from '../paillasse/verres';
import { Interactif } from '../svt3d/Ambiance';
import { alea } from '../svt3d/bruit';
import { BLEU, Pastilles, ROUGE } from './Charges';

export const TEINTE = { distillee: ['#d4ecf5', 0.32], sucree: ['#e6eccb', 0.36], huile: ['#e7b92f', 0.62], robinet: ['#c9e4ee', 0.38], citron: ['#e9e48f', 0.6], salee: ['#cfe3ea', 0.44] };
const [R, H, NIV] = [0.95, 1.75, 0.72];
const XE = 0.6;
const V = (p) => new THREE.Vector3(...p);
const courbe = (...pts) => new THREE.CatmullRomCurve3(pts.map(V), false, 'centripetal');
/** Fils du circuit, dans le sens du courant : pile (+) → ampèremètre → DEL → électrode (+), puis retour par l'interrupteur. */
const FILS = () =>
  une('fils-cuve', () => [
    ['#d23a2e', courbe([-2.25, 1.3, -1.55], [-1.7, 1.75, -1.5], [-0.6, 1.9, -1.65], [0.5, 1.5, -1.4], [1.55, 0.62, -0.75])],
    ['#d23a2e', courbe([2.15, 0.62, -0.75], [2.45, 0.75, -0.2], [2.95, 0.4, 0.55], [2.54, 0.2, 1.0])],
    ['#d23a2e', courbe([1.3, 0.2, 1.0], [1.2, 0.9, 1.1], [1.05, 2.0, 0.7], [XE - 0.05, 2.12, 0.05])],
    ['#23272d', courbe([-XE, 2.12, 0.05], [-1.05, 2.1, 0.5], [-1.3, 1.0, 0.95], [-1.42, 0.2, 1.0])],
    ['#23272d', courbe([-2.66, 0.2, 1.0], [-3.15, 0.5, 0.5], [-3.2, 1.2, -0.8], [-2.85, 1.3, -1.55])],
  ]);
export function PosteSolutions({ m, r, actions, sel, loupe }) {
  const s = SOLUTIONS[m.solution];
  const I = r.circuit.I;
  const [couleur, opacite] = TEINTE[m.solution];
  const fils = FILS();
  const fond = 0.06;
  const haut = NIV * H * 0.86;
  const alees = useMemo(() => {
    const a = alea(8);
    return Array.from({ length: 40 }, () => [a(), a(), a(), a()]);
  }, []);
  // Vitesse de dérive : nulle circuit ouvert, dessinée plus rapide que dans la réalité.
  const v = I ? 0.1 + I * 8 : 0;
  const ion = (k, sens) => (i, t) => {
    const [a, b, c, d] = alees[i + k];
    const u = v ? (a + t * v * 0.5) % 1 : a;
    const x = (u * 2 - 1) * (XE - 0.12) * sens;
    return [x + Math.sin(t * 2 + d * 9) * 0.02, fond + 0.16 + b * (haut - 0.32) + Math.sin(t * 1.6 + a * 7) * 0.025, (c - 0.5) * 0.9];
  };
  const electrons = (c, n) => (i, t) => {
    // Les électrons vont en sens inverse du courant.
    const u = 1 - ((i / n + (I ? t * (0.08 + I * 4) : 0)) % 1);
    const p = c.getPointAt(u);
    return [p.x, p.y, p.z];
  };
  return (
    <group position={[0, 0, -0.1]}>
      <group position={[-2.55, 0, -1.55]}>
        <PilePlate inverse />
      </group>
      <group position={[1.85, 0, -1.3]}>
        <Multimetre role="A" texte={m.ferme ? fr(I * 1000) : '0'} unite="mA" calibre="200 mA" l={1.2} h={1.6} />
      </group>
      <Interactif nom="Circuit de test" rayon={0.3} halo={false} hauteurNom={1} position={[1.92, 0, 1.0]} actif={sel === 'cuve-electrodes'} onSelect={() => actions.voir('cuve-electrodes')}>
        <group rotation={[0, Math.PI, 0]}>
          <Del allumee={I > 0} />
        </group>
      </Interactif>
      <Interactif nom="Interrupteur" rayon={0.3} halo={false} hauteurNom={0.9} position={[-2.04, 0, 1.0]} actif={sel === 'cuve-electrodes'} onSelect={() => actions.fermer()}>
        <Couteau ferme={m.ferme} />
      </Interactif>
      {fils.map(([c, k], i) => (
        <group key={i}>
          <Gaine courbe={k} couleur={c} rayon={0.034} />
          {loupe && <Pastilles key={`${I > 0}`} texte="−" couleur={BLEU} n={5} bouge={electrons(k, 5)} taille={0.13} opacite={I ? 1 : 0.55} />}
        </group>
      ))}
      <Interactif nom={s.nom} rayon={0.5} halo={false} hauteurNom={2.4} actif={sel === 'solutions-essai'} onSelect={() => actions.solutionSuivante()}>
        <GrandBecher rayon={R} h={H} niveau={NIV} couleur={couleur} opacite={opacite} vmax={400} bec={false} />
        <mesh position={[0, 1.93, 0]} material={plastiqueNoir()} castShadow>
          <boxGeometry args={[1.75, 0.09, 0.3]} />
        </mesh>
        {[-XE, XE].map((x) => (
          <group key={x} position={[x, 0, 0]}>
            <mesh position={[0, 1.18, 0]} castShadow>
              <cylinderGeometry args={[0.055, 0.055, 1.75, 20]} />
              <meshStandardMaterial color="#2f3237" metalness={0.45} roughness={0.42} />
            </mesh>
            <group position={[0, 2.12, 0]} rotation={[0, x > 0 ? 0 : Math.PI, 0]}>
              <Croco couleur={x > 0 ? '#d23a2e' : '#23272d'} />
            </group>
          </group>
        ))}
        {loupe && s.plus && (
          <>
            <Pastilles key={`p${m.solution}`} texte={s.plus} couleur={ROUGE} n={12} bouge={ion(0, -1)} taille={0.25} />
            <Pastilles key={`m${m.solution}`} texte={m.solution === 'citron' ? 'cit⁻' : s.moins} couleur={BLEU} n={12} bouge={ion(14, 1)} taille={0.25} />
          </>
        )}
        {loupe && !s.plus && <Pastilles key={m.solution} texte={m.solution === 'huile' ? 'huile' : m.solution === 'sucree' ? 'sucre' : 'H₂O'} couleur="#7b8794" n={12} bouge={ion(0, 1)} taille={0.25} opacite={0.85} />}
      </Interactif>
      <Ecriteau texte={s.nom} sous={m.ferme ? (I ? 'conductrice' : 'isolante') : ''} l={1.5} h={0.42} position={[0, 0.25, 1.35]} />
    </group>
  );
}
