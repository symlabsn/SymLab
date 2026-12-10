// Gestes de l'élève : régler le côté de la plaque, choisir la grandeur et l'unité des ordonnées,
// placer un point par ses coordonnées, effacer les points.
import * as G from '@/lab-engine/models/graphique/modele';

const nombre = (t) => {
  const n = Number(String(t).replace(',', '.').replace('−', '-').trim());
  return String(t).trim() === '' ? NaN : n;
};

export function creerInteractions(store) {
  const get = () => store.getState();
  const dire = (t, n = 'info') => get().annoncer(n, t);
  return {
    voir(id) {
      get().voir(id);
      get().ui({ selection: id });
    },
    cote(c) {
      get().voir('plaque-carree');
      get().modifier((m) => G.reglerCote(m, c));
    },
    pas(k) {
      get().voir('plaque-carree');
      get().modifier((m) => G.reglerCote(m, m.cote + k * G.COTE.pas));
    },
    grandeur(x) {
      get().voir('repere-gradue');
      get().modifier((m) => G.choisirGrandeur(m, x));
    },
    pasY(p) {
      get().voir('repere-gradue');
      get().modifier((m) => G.choisirPas(m, p));
    },
    placer(tx, ty) {
      get().voir('repere-gradue');
      const v = G.placer(get().montage, nombre(tx), nombre(ty));
      if (!v.ok) {
        dire(v.raison, 'attention');
        return false;
      }
      get().modifier(() => v.g);
      return true;
    },
    effacer() {
      get().modifier((m) => G.effacerPoints(m));
    },
  };
}
