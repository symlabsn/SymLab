'use client';
// Niveau de détail des animaux sculptés : maillage léger sur les appareils modestes, maillage
// complet sur ordinateur ou quand l'élève étudie l'animal de près.
import { createContext, useContext } from 'react';
import { useAmbiance } from './Ambiance';
import { useSculpture } from './sculpture/charger';
import { LEGERS } from './sculpture/legers';

const Proche = createContext(false);

/** Les animaux placés dedans gardent tous leurs détails, quel que soit l'appareil. */
export function AnimauxProches({ actif = true, children }) {
  return <Proche.Provider value={actif}>{children}</Proche.Provider>;
}

/** Comme useSculpture, avec le maillage qui convient à l'appareil. */
export function useAnimal(nom) {
  const { qualite } = useAmbiance();
  const proche = useContext(Proche);
  return useSculpture(nom && qualite === 'basse' && !proche && nom in LEGERS ? `${nom}-leger` : nom);
}
