// Gestes de l'élève sur le germoir : régler une boîte avant de lancer, faire passer les jours,
// recommencer, ouvrir une graine et en toucher les parties.
import * as G from '@/lab-engine/models/germination/modele';

export function creerInteractions(store) {
  const get = () => store.getState();
  const g = () => get().montage;
  return {
    voir(id) {
      get().voir(id);
      get().ui({ selection: id });
    },
    regler(boite, r) {
      if (g().jour > 0) {
        get().annoncer('attention', 'L’expérience a commencé : « Recommencer » pour changer les conditions.');
        return;
      }
      get().voir(r.temperature ? 'refrigerateur' : 'boites-petri');
      get().modifier((x) => G.regler(x, boite, r));
    },
    avancer(n) {
      get().voir('graines-niebe');
      if (g().jour >= G.JOURS_MAX) {
        get().annoncer('info', `L’observation dure ${G.JOURS_MAX} jours.`);
        return;
      }
      get().modifier((x) => G.avancer(x, n));
    },
    recommencer() {
      get().modifier(G.recommencer);
      get().annoncer('info', 'Nouvelles graines : règle les boîtes, puis fais passer les jours.');
    },
    ouvrir() {
      get().voir('scalpel');
      get().modifier(G.ouvrir);
    },
    partie(p) {
      if (!g().grainOuverte) return;
      get().modifier((x) => G.voirPartie(x, p));
      get().annoncer('info', `${G.NOM_PARTIE[p]} : ${G.ROLE_PARTIE[p]}.`);
    },
  };
}
