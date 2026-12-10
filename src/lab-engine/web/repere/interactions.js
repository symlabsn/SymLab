// Gestes de l'élève sur le repère : choisir le nom du point, le placer (toucher ou coordonnées),
// l'effacer.
import * as R from '@/lab-engine/models/repere/modele';

export function creerInteractions(store) {
  const get = () => store.getState();
  const r = () => get().montage;
  return {
    voir(id) {
      get().voir(id);
      get().ui({ selection: id });
    },
    choisir(nom) {
      get().modifier((m) => R.choisir(m, nom));
    },
    placer(x, y) {
      get().voir('repere-plan');
      const avant = r().hors;
      get().modifier((m) => R.placer(m, x, y));
      if (r().hors > avant) get().annoncer('attention', `Le repère va de −${R.BORNE} à ${R.BORNE} sur chaque axe : ce point est en dehors.`);
    },
    effacer() {
      get().modifier(R.effacer);
    },
  };
}
