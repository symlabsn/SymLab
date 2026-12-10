// Gestes de l'élève au microscope : placer une lame, choisir l'objectif, mettre au point,
// colorer, déplacer la lame, noter ses comptages.
import * as C from '@/lab-engine/models/cellules/modele';

export function creerInteractions(store) {
  const get = () => store.getState();
  const m = () => get().montage;
  return {
    voir(id) {
      get().voir(id);
      get().ui({ selection: id });
    },
    placer(p) {
      get().voir('lames');
      get().modifier((x) => C.placer(x, p || null));
      if (p) get().annoncer('info', `Lame « ${C.NOM_PREPARATION[p]} » posée. On repart de l’objectif ×4.`);
    },
    objectif(o) {
      get().voir('microscope');
      get().modifier((x) => C.objectif(x, o));
    },
    vis(d) {
      get().voir('microscope');
      if (Math.abs(d) > 1 && m().objectif === 40) {
        get().annoncer('danger', 'Au ×40, n’utilise que la vis micrométrique : la vis macrométrique pourrait écraser la lame contre l’objectif.');
        return;
      }
      get().modifier((x) => C.tourner(x, d));
    },
    colorer() {
      get().voir('bleu-methylene');
      if (!m().prep) {
        get().annoncer('attention', 'Place d’abord une lame.');
        return;
      }
      get().modifier(C.colorer);
    },
    deplacer() {
      get().voir('lames');
      get().modifier(C.deplacer);
    },
    noter(cle, n) {
      get().modifier((x) => C.noter(x, cle, n));
    },
  };
}
