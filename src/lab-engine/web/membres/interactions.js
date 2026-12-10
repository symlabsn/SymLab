// Gestes de l'élève sur les modèles articulés : choisir un animal, mesurer un membre, noter le
// mode d'appui, lever une patte.
import * as M from '@/lab-engine/models/membres/modele';

export function creerInteractions(store) {
  const get = () => store.getState();
  return {
    voir(id) {
      get().voir(id);
      get().ui({ selection: id });
    },
    choisir(id) {
      get().voir('modeles-animaux');
      get().modifier((s) => M.choisir(s, id));
    },
    mesurer(membre) {
      get().voir('metre-ruban');
      get().modifier((s) => M.mesurer(s, membre));
      const a = M.animal(get().montage.animal);
      get().annoncer('info', `${a.nom}, membre ${membre === 'anterieur' ? 'antérieur' : 'postérieur'} : ${M.SEGMENTS[membre].map((n, i) => `${n} ${M.texteCm(a[membre][i])}`).join(' + ')} = ${M.texteCm(M.longueur(a, membre))}.`);
    },
    appui(v) {
      get().voir('loupe');
      get().modifier((s) => M.noterAppui(s, v || null));
    },
    lever() {
      get().voir('modeles-animaux');
      get().modifier(M.leverPatte);
    },
  };
}
