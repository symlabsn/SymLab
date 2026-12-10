// Gestes de l'élève sur le cadre de multiplication : régler les deux côtés, découper en pièces.
import * as P from '@/lab-engine/models/produit/modele';

export function creerInteractions(store) {
  const get = () => store.getState();
  return {
    voir(id) {
      get().voir(id);
      get().ui({ selection: id });
    },
    regler(k, texte) {
      get().voir('cadre-multiplication');
      const v = Number(String(texte).replace(',', '.'));
      if (!Number.isFinite(v)) return;
      get().modifier((m) => P.regler(m, k, v * 10));
    },
    decouper() {
      get().voir('pieces-multiplication');
      get().modifier(P.basculerDecoupe);
    },
  };
}
