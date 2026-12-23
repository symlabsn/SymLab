'use client';
// Station « chaîne de transmission » : une scène par maladie, la même étape que dans le modèle.
import { useStore } from 'zustand';
import ChaineAscaridiase, { cadrageAscaridiase } from './ChaineAscaridiase';
import ChainePaludisme, { cadragePaludisme } from './ChainePaludisme';

const SCENES = { paludisme: ChainePaludisme, ascaridiase: ChaineAscaridiase, cholera: ChainePaludisme };
export const cadrageChaine = { paludisme: cadragePaludisme, ascaridiase: cadrageAscaridiase, cholera: cadragePaludisme };
export default function Chaine3D(props) {
  const Scene = SCENES[useStore(props.store, (s) => s.montage.maladie)];
  return <Scene {...props} />;
}
