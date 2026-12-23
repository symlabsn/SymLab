// Gestes de l'élève : mesurer le plan et faire rouler la moto, peser au marché, envoyer les deux
// livreurs, doser le bissap.
import * as T from '@/lab-engine/models/trajet/modele';

const SCENE = { 'plan-quartier': 'quartier', 'regle-plan': 'quartier', 'moto-compteur': 'quartier', 'chrono-trajet': 'quartier', 'balance-cadran': 'marche', 'motos-livreurs': 'livraison', 'carafes-bissap': 'bissap' };
const OBJET = { quartier: 'plan-quartier', marche: 'balance-cadran', livraison: 'motos-livreurs', bissap: 'carafes-bissap' };
const fr = (x) => String(x).replace('.', ',');

export function creerInteractions(store) {
  const get = () => store.getState();
  const p = () => get().montage;
  const dire = (t, n = 'info') => get().annoncer(n, t);
  const changer = (f) => get().modifier(f);
  const api = {
    voir(id) {
      get().voir(id);
      get().ui({ selection: id });
      if (SCENE[id]) changer((m) => T.allerScene(m, SCENE[id]));
    },
    scene: (s) => api.voir(OBJET[s]),
    regler(k, v) {
      get().voir(k === 'vitesse' ? 'moto-compteur' : 'plan-quartier');
      changer((m) => T.regler(m, k, v));
    },
    regle() {
      get().voir('regle-plan');
      changer((m) => T.poserRegle(m));
      dire(`Sur le plan : ${fr(T.longueurPlan(p()))} cm entre ${T.LIEUX[p().depart].nom} et ${T.LIEUX[p().arrivee].nom}.`);
    },
    /** Toucher un lieu du plan : il devient l'arrivée (ou, si c'est déjà l'arrivée, le départ). */
    lieu(id) {
      const m = p();
      if (id === m.depart) return;
      api.regler(id === m.arrivee ? 'depart' : 'arrivee', id);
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
      changer((m) => T.avancer(m, min));
      if (T.arrive(p())) dire(`Arrivée à ${T.LIEUX[p().arrivee].nom} : le compteur indique ${T.distanceReelle(p())} m.`, 'succes');
    },
    repartir: () => changer((m) => T.repartir(m)),
    produit(id) {
      changer((m) => T.choisirProduit(m, id));
      dire(`${T.PRODUITS[id].nom} : ${T.PRODUITS[id].prix} F le kilogramme.`);
    },
    doser(k, v) {
      changer((m) => T.doser(m, k, v));
    },
    ajouter(k, dv) {
      const avant = p()[k];
      changer((m) => T.doser(m, k, m[k] + dv));
      if (p()[k] === avant) dire(dv > 0 ? 'C’est le maximum.' : 'C’est le minimum.', 'attention');
      else if (k === 'eau' || k === 'fleurs') dire(`${fr(T.concentration(p()))} g de fleurs par litre : ${T.gout(p())}.`, T.gout(p()) === 'même goût' ? 'succes' : 'info');
    },
  };
  return api;
}
