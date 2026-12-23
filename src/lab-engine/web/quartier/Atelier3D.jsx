'use client';
// Station d'observation rapprochée : une scène par maladie.
import { useStore } from 'zustand';
import EauMacro, { cadrageEau } from './EauMacro';
import GiteMacro, { cadrageGite } from './GiteMacro';
import SolMacro, { cadrageSol } from './SolMacro';

const SCENES = { paludisme: GiteMacro, ascaridiase: SolMacro, cholera: EauMacro };
export const cadrageAtelier = { paludisme: cadrageGite, ascaridiase: cadrageSol, cholera: cadrageEau };
export default function Atelier3D(props) {
  const Scene = SCENES[useStore(props.store, (s) => s.montage.maladie)];
  return <Scene {...props} />;
}
