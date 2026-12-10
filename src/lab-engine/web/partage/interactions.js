// Gestes de l'élève sur le partage : choisir une colonne du tas, distribuer ses blocs entre les
// parts, casser un bloc en dix, régler le nombre et le nombre de parts.
import * as P from '@/lab-engine/models/partage/modele';
import { nomColonne } from '@/lab-engine/models/blocs/modele';

export function creerInteractions(store) {
  const get = () => store.getState();
  const p = () => get().montage;
  const col = () => get().extra.colonne ?? 'unites';
  const dire = (t, n = 'info') => get().annoncer(n, t);
  return {
    voir(id) {
      get().voir(id);
      get().ui({ selection: id });
    },
    colonne(k) {
      get().voir('blocs-base-dix');
      get().ui({ extra: { ...get().extra, colonne: k } });
    },
    distribuer(k = col()) {
      get().voir('assiettes-partage');
      if (!P.peutDistribuer(p(), k)) {
        dire(p().tas[k] ? `Pas assez de ${nomColonne(k, 2)} pour en donner un à chaque part : casse un bloc.` : `Plus de ${nomColonne(k, 2)} dans le tas.`);
        return;
      }
      get().modifier((m) => P.distribuer(m, k));
    },
    casser(k = col()) {
      get().voir('blocs-base-dix');
      if (!P.peutCasser(p(), k)) {
        dire(k === 'centiemes' ? 'Un centième ne se casse pas ici : ce qui reste est le reste.' : `Aucun bloc à casser dans les ${nomColonne(k, 2)}.`);
        return;
      }
      get().modifier((m) => P.casser(m, k));
    },
    regler(nombreTexte, parts) {
      const v = Number(String(nombreTexte).replace(',', '.'));
      if (!Number.isFinite(v) || v <= 0) return;
      get().modifier((m) => P.regler(m, Math.round(v * 100), parts));
    },
  };
}
