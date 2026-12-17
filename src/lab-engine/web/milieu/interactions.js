// Gestes de l'élève dans le milieu : aller à une station, poser un instrument, choisir un élément,
// le classer, ramasser un déchet.
import * as M from '@/lab-engine/models/milieu/modele';

export function creerInteractions(store) {
  const get = () => store.getState();
  const m = () => get().montage;
  return {
    voir(id) {
      get().voir(id);
      get().ui({ selection: id });
    },
    aller(s) {
      get().voir('quadrat');
      get().modifier((x) => M.aller(x, s));
      get().ui({ extra: { ...get().extra, element: null } });
    },
    instrument(i) {
      get().voir(i);
      get().modifier((x) => M.basculer(x, i));
    },
    choisir(id) {
      const e = M.element(id);
      if (!e) return;
      if (e.station !== m().station) get().modifier((x) => M.aller(x, e.station));
      get().ui({ extra: { ...get().extra, element: id } });
    },
    filtrer(c) {
      get().ui({ extra: { ...get().extra, filtre: c } });
    },
    classer(id, c) {
      get().modifier((x) => M.classer(x, id, c));
      const e = M.element(id);
      if (!e) return;
      if (e.categorie === c) get().annoncer('succes', `${e.nom} : ${M.NOM_CATEGORIE[c]}. ${e.explication}`);
      else get().annoncer('attention', `${e.nom} n’est pas « ${M.NOM_CATEGORIE[c]} ». Un être vivant naît, se nourrit, respire, grandit, se reproduit et meurt.`);
    },
    ramasser(id) {
      const e = M.element(id);
      if (!e) return;
      if (e.categorie !== 'humain') {
        get().annoncer('attention', 'On ne ramasse que les déchets : on laisse en place les êtres vivants et les éléments naturels.');
        return;
      }
      get().modifier((x) => M.ramasser(x, id));
      get().annoncer('info', `${e.nom} ramassé(e) et mis(e) à la poubelle.`);
    },
  };
}
