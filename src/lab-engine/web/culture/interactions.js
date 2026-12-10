// Gestes de l'élève sur les bacs de culture : régler un bac avant le semis, faire passer les
// semaines, recommencer une culture.
import * as C from '@/lab-engine/models/culture/modele';

export function creerInteractions(store) {
  const get = () => store.getState();
  const c = () => get().montage;
  return {
    voir(id) {
      get().voir(id);
      get().ui({ selection: id });
    },
    regler(bac, r) {
      if (c().semaine > 0) {
        get().annoncer('attention', 'Les plants sont déjà semés : « Nouvelle culture » pour changer les réglages.');
        return;
      }
      get().voir(r.sol ? 'compost' : 'arrosoir');
      get().modifier((m) => C.regler(m, bac, r));
    },
    avancer(n) {
      get().voir('bacs-culture');
      if (c().semaine >= C.SEMAINES_MAX) {
        get().annoncer('info', `La culture dure ${C.SEMAINES_MAX} semaines : c’est l’heure de la récolte.`);
        return;
      }
      get().modifier((m) => C.avancer(m, n));
    },
    nouvelle() {
      get().modifier(C.nouvelleCulture);
      get().annoncer('info', 'Nouvelle culture : règle les bacs, puis fais passer les semaines.');
    },
  };
}
