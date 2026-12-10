// Gestes de l'élève : choisir un trajet et une échelle, poser la règle sur le plan, faire rouler la
// moto à vitesse constante minute par minute.
import * as T from '@/lab-engine/models/trajet/modele';

export function creerInteractions(store) {
  const get = () => store.getState();
  const p = () => get().montage;
  const dire = (t, n = 'info') => get().annoncer(n, t);
  return {
    voir(id) {
      get().voir(id);
      get().ui({ selection: id });
    },
    regler(k, v) {
      get().voir(k === 'vitesse' ? 'moto-compteur' : 'plan-quartier');
      get().modifier((m) => T.regler(m, k, v));
    },
    regle() {
      get().voir('regle-plan');
      get().modifier((m) => T.poserRegle(m));
      dire(`Sur le plan : ${String(T.longueurPlan(p())).replace('.', ',')} cm entre ${T.LIEUX[p().depart].nom} et ${T.LIEUX[p().arrivee].nom}.`);
    },
    avancer(min) {
      get().voir('chrono-trajet');
      if (p().depart === p().arrivee) {
        dire('Choisis deux lieux différents.', 'attention');
        return;
      }
      if (T.arrive(p())) {
        dire('La moto est déjà arrivée : « Repartir » la ramène au départ.', 'attention');
        return;
      }
      get().modifier((m) => T.avancer(m, min));
      if (T.arrive(p())) dire(`Arrivée à ${T.LIEUX[p().arrivee].nom} : le compteur indique ${T.distanceReelle(p())} m.`, 'succes');
    },
    repartir() {
      get().modifier((m) => T.repartir(m));
    },
  };
}
