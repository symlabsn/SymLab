'use client';
// Progression de l'élève dans les chapitres de la bibliothèque V2, gardée sur l'appareil
// (localStorage, clé « symlab-bibliotheque-v1 », effacée par la page Confidentialité).
import { useCallback, useSyncExternalStore } from 'react';

const CLE = 'symlab-bibliotheque-v1';
const VIDE = Object.freeze({});
let cache = null;
const abonnes = new Set();

function lire() {
  if (cache) return cache;
  if (typeof window === 'undefined') return VIDE;
  try {
    const v = JSON.parse(window.localStorage.getItem(CLE) || 'null');
    cache = v && typeof v === 'object' ? v : {};
  } catch {
    cache = {};
  }
  return cache;
}

function ecrire(suivant) {
  cache = suivant;
  try {
    window.localStorage.setItem(CLE, JSON.stringify(suivant));
  } catch {
    // Mémoire pleine ou navigation privée : la progression reste en mémoire pour la séance.
  }
  abonnes.forEach((f) => f());
}

function abonner(f) {
  abonnes.add(f);
  const surStockage = (e) => {
    if (e.key === CLE || e.key === null) {
      cache = null;
      f();
    }
  };
  window.addEventListener('storage', surStockage);
  return () => {
    abonnes.delete(f);
    window.removeEventListener('storage', surStockage);
  };
}

/** [progression du chapitre, mettre à jour(fn)] ; la progression vaut {} avant la lecture. */
export function useProgressionChapitre(ref) {
  const tout = useSyncExternalStore(abonner, lire, () => VIDE);
  const maj = useCallback(
    (fn) => {
      const t = lire();
      const avant = t[ref] || {};
      ecrire({ ...t, [ref]: { ...avant, ...fn(avant), modifie: Date.now() } });
    },
    [ref],
  );
  return [tout[ref] || VIDE, maj];
}
