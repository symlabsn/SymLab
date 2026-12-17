// Gestes de l'élève dans l'atelier « Courir, voler, nager » : choisir un animal, un milieu, une
// allure, une distance, une couche d'anatomie ; tourner le modèle ; mettre les trois animaux en
// mouvement ; chronométrer un essai (le chronomètre défile, puis le modèle donne le temps exact).
import * as M from '@/lab-engine/models/membres/modele';

const moinsDeMouvement = () => typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

export function creerInteractions(store) {
  const get = () => store.getState();
  const extra = () => get().extra ?? {};
  const majExtra = (x) => get().ui({ extra: { ...extra(), ...x } });
  let minuterie = null;
  const arreter = () => {
    if (minuterie) clearInterval(minuterie);
    minuterie = null;
  };
  const changer = (f) => {
    arreter();
    get().modifier(f);
    majExtra({ chrono: null });
  };
  return {
    voir(id) {
      get().voir(id);
      get().ui({ extra: extra(), selection: id });
    },
    choisirAnimal(id) {
      get().voir(`modele-${id}`);
      changer((s) => M.choisirAnimal(s, id));
      get().ui({ extra: { ...extra(), angle: 0 }, selection: `modele-${id}` });
    },
    milieu(m) {
      get().voir('piste-essais');
      changer((s) => M.choisirMilieu(s, m));
      const s = get().montage;
      const a = M.animal(s.animal);
      if (!M.possible(a, m)) get().annoncer('attention', a.impossible[m] ?? 'Déplacement impossible.');
    },
    allure(id) {
      changer((s) => M.choisirAllure(s, id || null));
    },
    distance(d) {
      get().voir('piste-essais');
      changer((s) => M.choisirDistance(s, Number(d)));
    },
    couche(c) {
      get().voir('calques-anatomie');
      get().modifier((s) => M.choisirCouche(s, c));
    },
    remplir(id, champ, valeur) {
      get().modifier((s) => M.remplir(s, id, champ, valeur || null));
    },
    tourner(sens = 1) {
      majExtra({ angle: (extra().angle ?? 0) + (sens * Math.PI) / 4 });
    },
    face() {
      majExtra({ angle: 0 });
    },
    ralenti() {
      majExtra({ ralenti: !extra().ralenti });
    },
    comparer() {
      majExtra({ comparer: !extra().comparer });
    },
    chronometrer() {
      const s = get().montage;
      const a = M.animal(s.animal);
      const al = M.allureDe(a, s.milieu, s.allure);
      if (!al) {
        get().annoncer('attention', M.possible(a, s.milieu) ? 'Choisis d’abord une allure : l’animal doit être en mouvement.' : a.impossible[s.milieu] ?? 'Déplacement impossible.');
        return;
      }
      get().voir('chronometre-piste');
      arreter();
      const t = M.temps(s.distance, al);
      const fin = () => {
        arreter();
        get().modifier(M.chronometrer);
        majExtra({ chrono: { ...extra().chrono, ecoule: t, fini: true } });
        get().annoncer('info', `${a.nom} : ${M.texteM(s.distance, 0)} en ${M.texteS(t)}.`);
      };
      const duree = Math.min(6, Math.max(1.5, t));
      majExtra({ chrono: { id: Date.now(), t, d: s.distance, cadence: al.cadence, acceleration: Math.round((t / duree) * 10) / 10, ecoule: 0, fini: false } });
      if (moinsDeMouvement()) {
        fin();
        return;
      }
      const debut = performance.now();
      minuterie = setInterval(() => {
        const p = (performance.now() - debut) / 1000 / duree;
        if (p >= 1) fin();
        else majExtra({ chrono: { ...extra().chrono, ecoule: Math.round(p * t * 10) / 10 } });
      }, 100);
    },
  };
}
