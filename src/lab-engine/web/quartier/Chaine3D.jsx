'use client';
// Station « chaîne de transmission » : une scène par maladie, la même étape que dans le modèle.
import ChainePaludisme, { cadragePaludisme } from './ChainePaludisme';

export const cadrageChaine = cadragePaludisme;
export default function Chaine3D(props) {
  return <ChainePaludisme {...props} />;
}
