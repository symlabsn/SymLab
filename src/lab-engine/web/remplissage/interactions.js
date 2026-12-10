// Gestes de l'élève sur le remplissage : ouvrir le robinet pendant une durée, vider le bidon,
// régler le débit et l'eau présente au départ.
import * as R from '@/lab-engine/models/remplissage/modele';

export function creerInteractions(store) {
  const get = () => store.getState();
  const r = () => get().montage;
  return {
    voir(id) {
      get().voir(id);
      get().ui({ selection: id });
    },
    ouvrir(s) {
      get().voir('robinet-debit');
      get().modifier((m) => R.ouvrir(m, s));
    },
    vider() {
      get().voir('bidon-gradue');
      get().modifier(R.vider);
      get().annoncer('info', r().initial ? `Bidon ramené à ${R.texteLitres(r().initial)} d’eau, chronomètre à zéro.` : 'Bidon vidé, chronomètre à zéro.');
    },
    debit(d) {
      get().voir('robinet-debit');
      get().modifier((m) => R.reglerDebit(m, d));
    },
    initial(dl) {
      get().voir('bidon-gradue');
      get().modifier((m) => R.reglerInitial(m, dl));
    },
  };
}
