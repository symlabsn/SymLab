// Gestes de l'élève sur le pavé droit : régler, déplier, toucher les faces, remplir de cubes.
import * as P from '@/lab-engine/models/pave/modele';

const NOMS_FACES = { dessous: 'le dessous', avant: 'la face avant', arriere: 'la face arrière', gauche: 'la face de gauche', droite: 'la face de droite', dessus: 'le dessus' };

export function creerInteractions(store) {
  const get = () => store.getState();
  const p = () => get().montage;
  const dire = (t, n = 'info') => get().annoncer(n, t);
  return {
    voir(id) {
      get().voir(id);
      get().ui({ selection: id });
    },
    regler(dim, v) {
      get().voir('pave-carton');
      const avant = p().cubes;
      get().modifier((m) => P.regler(m, dim, v));
      if (avant && !p().cubes) dire('Dimensions changées : la boîte a été vidée.');
    },
    deplier(t) {
      get().voir('pave-carton');
      get().modifier((m) => P.deplier(m, t));
    },
    basculerPatron() {
      get().voir('pave-carton');
      const ouvert = p().depliage > 0;
      if (!ouvert && p().cubes) get().modifier(P.vider);
      get().modifier((m) => P.deplier(m, ouvert ? 0 : 1));
      dire(ouvert ? 'Boîte refermée.' : 'Boîte dépliée : voici son patron, six rectangles.');
    },
    toucherFace(f) {
      get().voir('pave-carton');
      const deja = p().facesVues.includes(f);
      get().modifier((m) => P.toucherFace(m, f));
      if (!deja) dire(`Tu as touché ${NOMS_FACES[f]} (${p().facesVues.length} face(s) sur 6).`);
    },
    cubes(n) {
      get().voir('cubes-unite');
      if (p().depliage > 0) {
        dire('Referme d’abord la boîte pour la remplir.');
        return;
      }
      get().modifier((m) => P.ajouterCubes(m, n));
      if (p().cubes === P.capacite(p())) dire(`La boîte est pleine : ${p().cubes} cubes.`, 'succes');
    },
    vider() {
      get().modifier(P.vider);
    },
  };
}
