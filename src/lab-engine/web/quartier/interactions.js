// Gestes de l'élève dans le quartier : choisir les mesures avant de lancer, faire passer le temps,
// recommencer.
import * as Q from '@/lab-engine/models/quartier/modele';

export function creerInteractions(store) {
  const get = () => store.getState();
  const q = () => get().montage;
  return {
    voir(id) {
      get().voir(id);
      get().ui({ selection: id });
    },
    basculer(id) {
      if (q().jour > 0) {
        get().annoncer('attention', 'L’observation a commencé : « Recommencer » pour changer les mesures.');
        return;
      }
      get().modifier((x) => Q.basculer(x, id));
    },
    avancer(n) {
      get().voir('quartier');
      if (q().jour >= Q.DUREE[q().maladie]) {
        get().annoncer('info', `L’observation dure ${Q.DUREE[q().maladie]} jours.`);
        return;
      }
      get().modifier((x) => Q.avancer(x, n));
    },
    recommencer() {
      get().modifier(Q.recommencer);
      get().annoncer('info', 'Le quartier repart du jour 0 : choisis les mesures, puis fais passer le temps.');
    },
  };
}
