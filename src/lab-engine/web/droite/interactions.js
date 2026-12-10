// Gestes de l'élève sur la droite graduée : déplacer le curseur, toucher la règle, loupe,
// choisir une carte et la poser au curseur.
import * as D from '@/lab-engine/models/droite/modele';

export function creerInteractions(store) {
  const get = () => store.getState();
  const d = () => get().montage;
  const dire = (t, n = 'info') => get().annoncer(n, t);
  return {
    voir(id) {
      get().voir(id);
      get().ui({ selection: id });
    },
    deplacer(delta) {
      get().voir('droite-graduee');
      get().modifier((m) => D.deplacer(m, delta));
    },
    viser(v) {
      get().voir('droite-graduee');
      get().modifier((m) => D.viser(m, v));
    },
    loupe() {
      get().voir('droite-graduee');
      get().modifier(D.basculerLoupe);
      dire(d().loupe ? 'Loupe : la règle se lit maintenant au centième.' : 'Sans loupe : la règle se lit au dixième.');
    },
    choisir(id) {
      get().voir('cartes-nombres');
      const c = d().cartes.find((x) => x.id === id);
      if (c && c.pose !== null) get().modifier((m) => D.reprendre(m, id));
      else get().modifier((m) => D.choisir(m, d().choisie === id ? null : id));
    },
    poser() {
      if (!d().choisie) {
        dire('Choisis d’abord une carte.');
        return;
      }
      const id = d().choisie;
      get().modifier(D.poser);
      const c = d().cartes.find((x) => x.id === id);
      dire(`Carte ${id} posée en ${D.texteNombre(c.pose)}.`);
    },
  };
}
