'use client';
// Station d'observation rapprochée : une scène par maladie.
import GiteMacro, { cadrageGite } from './GiteMacro';

export const cadrageAtelier = { paludisme: cadrageGite, ascaridiase: cadrageGite, cholera: cadrageGite };
export default function Atelier3D(props) {
  return <GiteMacro {...props} />;
}
