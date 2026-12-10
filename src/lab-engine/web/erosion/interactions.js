// Gestes de l'élève sur la maquette : choisir roches et végétation, faire pleuvoir, faire souffler
// le vent, recommencer.
import * as E from '@/lab-engine/models/erosion/modele';

export function creerInteractions(store) {
  const get = () => store.getState();
  return {
    voir(id) {
      get().voir(id);
      get().ui({ selection: id });
    },
    regler(b, r) {
      if (E.commencee(get().montage)) {
        get().annoncer('attention', 'L’érosion a commencé : « Recommencer » pour changer les bandes.');
        return;
      }
      get().voir('bac-erosion');
      get().modifier((m) => E.regler(m, b, r));
    },
    pluieForte(v) {
      get().voir('arrosoir');
      get().modifier((m) => E.pluieForte(m, v));
    },
    averse(n = 1) {
      get().voir('arrosoir');
      get().modifier((m) => Array.from({ length: n }).reduce((x) => E.averse(x), m));
    },
    vent() {
      get().voir('ventilateur');
      get().modifier(E.vent);
    },
    recommencer() {
      get().modifier(E.recommencer);
      get().annoncer('info', 'Maquette refaite : quatre bandes de 10 cm.');
    },
  };
}
