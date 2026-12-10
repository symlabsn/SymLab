// Gestes de l'élève sur le tapis de numération : choisir une colonne, ajouter ou retirer un bloc,
// casser un bloc en dix, grouper dix blocs en un.
import * as B from '@/lab-engine/models/blocs/modele';

export function creerInteractions(store) {
  const get = () => store.getState();
  const b = () => get().montage;
  const col = () => get().extra.colonne ?? 'unites';
  const dire = (t, n = 'info') => get().annoncer(n, t);
  return {
    voir(id) {
      get().voir(id);
      get().ui({ selection: id });
    },
    colonne(k) {
      get().voir('tapis-numeration');
      get().ui({ extra: { ...get().extra, colonne: k } });
    },
    plus(k = col()) {
      get().voir('blocs-base-dix');
      const avant = b();
      get().modifier((m) => B.ajouter(m, k));
      if (b() === avant) dire('Le tapis est plein dans cette colonne.');
    },
    moins(k = col()) {
      get().voir('blocs-base-dix');
      const avant = b();
      get().modifier((m) => B.retirer(m, k));
      if (b() === avant) dire(`Plus de ${B.nomColonne(k, 2)} à retirer : casse d’abord un bloc de la colonne de gauche.`);
    },
    casser(k = col()) {
      get().voir('blocs-base-dix');
      if (!B.peutCasser(b(), k)) {
        dire(k === 'centiemes' ? 'Un petit cube (un centième) ne se casse pas ici.' : `Aucun bloc à casser dans les ${B.nomColonne(k, 2)}.`);
        return;
      }
      get().modifier((m) => B.casser(m, k));
      dire(`Une ${B.nomColonne(k, 1)} cassée en 10 : la valeur ne change pas.`);
    },
    grouper(k = col()) {
      get().voir('blocs-base-dix');
      if (!B.peutGrouper(b(), k)) {
        dire(k === 'dizaines' ? 'On ne groupe pas les dizaines ici.' : `Il faut au moins 10 ${B.nomColonne(k, 2)} pour grouper.`);
        return;
      }
      get().modifier((m) => B.grouper(m, k));
    },
    vider() {
      get().modifier(B.viderTapis);
    },
  };
}
