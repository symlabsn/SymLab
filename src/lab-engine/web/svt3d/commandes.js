// Commandes communes à toutes les scènes 3D réalistes : pause, vitesse de l'animation, légendes.
// Un seul réglage pour la page (il n'est pas enregistré : on repart toujours d'une scène vivante).
import { create } from 'zustand';

export const VITESSES = [0.25, 0.5, 1, 2];
export const useCommandes = create((set, get) => ({
  pause: false,
  vitesse: 1,
  legendes: false,
  basculerPause: () => set({ pause: !get().pause }),
  /** Passe à la vitesse suivante (¼, ½, 1, 2 fois). */
  vitesseSuivante: () => set({ vitesse: VITESSES[(VITESSES.indexOf(get().vitesse) + 1) % VITESSES.length], pause: false }),
  basculerLegendes: () => set({ legendes: !get().legendes }),
  remettre: () => set({ pause: false, vitesse: 1, legendes: false }),
}));
/** Rythme du temps de la scène : 0 en pause. */
export const rythme = () => {
  const { pause, vitesse } = useCommandes.getState();
  return pause ? 0 : vitesse;
};
export const texteVitesse = (v) => `× ${String(v).replace('.', ',')}`;
