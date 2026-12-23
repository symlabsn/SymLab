'use client';
// Station d'observation rapprochée : une scène par maladie.
import { useStore } from 'zustand';
import GiteMacro, { cadrageGite } from './GiteMacro';
import SolMacro, { cadrageSol } from './SolMacro';

const SCENES = { paludisme: GiteMacro, ascaridiase: SolMacro, cholera: GiteMacro };
export const cadrageAtelier = { paludisme: cadrageGite, ascaridiase: cadrageSol, cholera: cadrageGite };
export default function Atelier3D(props) {
  const Scene = SCENES[useStore(props.store, (s) => s.montage.maladie)];
  return <Scene {...props} />;
}
