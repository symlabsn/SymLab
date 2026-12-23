'use client';
// Station « chaîne de transmission » : une scène par maladie, la même étape que dans le modèle.
import { useStore } from 'zustand';
import ChaineAscaridiase, { cadrageAscaridiase } from './ChaineAscaridiase';
import ChaineCholera, { cadrageCholera } from './ChaineCholera';
import ChainePaludisme, { cadragePaludisme } from './ChainePaludisme';

const SCENES = { paludisme: ChainePaludisme, ascaridiase: ChaineAscaridiase, cholera: ChaineCholera };
export const cadrageChaine = { paludisme: cadragePaludisme, ascaridiase: cadrageAscaridiase, cholera: cadrageCholera };
export default function Chaine3D(props) {
  const Scene = SCENES[useStore(props.store, (s) => s.montage.maladie)];
  return <Scene {...props} />;
}
