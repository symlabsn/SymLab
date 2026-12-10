// Gestes de l'élève sur le réseau alimentaire : toucher le mangé puis le mangeur, effacer les
// flèches, appliquer une perturbation.
import * as R from '@/lab-engine/models/reseau/modele';

export function creerInteractions(store) {
  const get = () => store.getState();
  const r = () => get().montage;
  return {
    voir(id) {
      get().voir(id);
      get().ui({ selection: id });
    },
    toucher(id) {
      get().voir('cartes-savane');
      const avant = r().fleches.length;
      get().modifier((m) => R.toucher(m, id));
      const x = r();
      if (x.refus) get().annoncer('attention', x.refus);
      else if (x.fleches.length > avant) {
        get().voir('fleches');
        const f = x.fleches[x.fleches.length - 1];
        get().annoncer('succes', `${R.nom(f.de)} → ${R.nom(f.vers)} : ${R.nom(f.de)} est mangé par ${R.nom(f.vers)}.`);
      }
    },
    effacer() {
      get().modifier(R.effacerFleches);
    },
    perturber(p) {
      get().modifier((m) => R.perturber(m, p));
      if (p) {
        const e = R.effets(p);
        get().annoncer(e.prives.length ? 'attention' : 'info', e.prives.length ? `Plus de nourriture pour : ${e.prives.map(R.nom).join(', ')}.` : 'Tous les animaux trouvent encore de quoi manger : le réseau compense.');
      }
    },
  };
}
