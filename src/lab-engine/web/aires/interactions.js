// Gestes de l'élève sur la plaque quadrillée : choisir une forme, régler ses dimensions, afficher
// le comptage des carreaux, doubler la forme, suivre son contour (périmètre).
import * as A from '@/lab-engine/models/aires/modele';

export function creerInteractions(store) {
  const get = () => store.getState();
  const a = () => get().montage;
  const dire = (t, n = 'info') => get().annoncer(n, t);
  return {
    voir(id) {
      get().voir(id);
      get().ui({ selection: id });
    },
    forme(f) {
      get().voir('formes-carton');
      get().modifier((m) => A.choisirForme(m, f));
      dire(`Forme posée : ${A.NOMS[f]} (${A.texteDims(a())}).`);
    },
    regler(k, v) {
      get().voir('formes-carton');
      get().modifier((m) => A.regler(m, k, v));
    },
    quadrillage() {
      get().voir('plaque-quadrillee');
      get().modifier((m) => A.basculer(m, 'quadrillage'));
    },
    doubler() {
      get().voir('formes-carton');
      if (!A.peutDoubler(a())) {
        dire('On double ici un triangle ou un trapèze.');
        return;
      }
      get().modifier((m) => A.basculer(m, 'double'));
      if (a().double) dire(a().forme === 'triangle' ? 'Deux triangles identiques, l’un retourné : ils forment un parallélogramme (un rectangle si le triangle est rectangle).' : 'Deux trapèzes identiques, l’un retourné : ils forment un parallélogramme.');
    },
    perimetre() {
      get().voir('plaque-quadrillee');
      get().modifier((m) => A.basculer(m, 'perimetreVu'));
    },
  };
}
