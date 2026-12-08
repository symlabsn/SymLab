// Chargement des paillasses à l'avance : une fois téléchargées (et mises en cache
// par le service worker), elles fonctionnent même sans connexion.
export const BENCH_LOADERS = {
  pendule: () => import('./PenduleBench'),
  ohm: () => import('./OhmBench'),
  ressort: () => import('./RessortBench'),
  coeur: () => import('./CoeurBench'),
  bissap: () => import('./BissapBench'),
  reaction: () => import('./ReactionBench'),
};

/** Précharge une paillasse (ou toutes) sans bloquer l'affichage. */
export function preloadBenches(ids = Object.keys(BENCH_LOADERS)) {
  if (typeof navigator !== 'undefined' && navigator.connection?.saveData) return;
  ids.forEach((id) => {
    BENCH_LOADERS[id]?.().catch(() => {});
  });
}
