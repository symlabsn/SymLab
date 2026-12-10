// Gestes de l'élève sur la boîte à choix : régler chaque compartiment, laisser passer le temps,
// recommencer un essai.
import * as C from '@/lab-engine/models/choix/modele';

export function creerInteractions(store) {
  const get = () => store.getState();
  return {
    voir(id) {
      get().voir(id);
      get().ui({ selection: id });
    },
    regler(cote, reglage) {
      get().voir(reglage.humide !== undefined ? 'papier-humide' : 'cache-carton');
      get().modifier((b) => C.regler(b, cote, reglage));
      get().annoncer('info', 'Nouvel essai : les cloportes sont reposés au milieu de la boîte.');
    },
    attendre(min) {
      get().voir('cloportes');
      get().modifier((b) => C.attendre(b, min));
    },
    recommencer() {
      get().modifier(C.recommencer);
    },
  };
}
