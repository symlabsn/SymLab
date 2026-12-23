// Gestes : choisir la base, régler, déplier, poser, remplir, reconnaître les faces.
import * as P from '@/lab-engine/models/prisme/modele';

export function creerInteractions(store) {
  const get = () => store.getState();
  const m = () => get().montage;
  const majExtra = (x) => get().ui({ extra: { ...(get().extra ?? {}), ...x } });
  const dire = (t, n = 'info') => get().annoncer(n, t);
  const changer = (f) => get().modifier(f);
  const api = {
    voir(id) {
      get().voir(id);
      get().ui({ selection: id });
      if (id === 'etal-arachides') return api.allerA('objet');
      api.allerA('etabli');
      if (id === 'prisme-carton') api.deplier(0);
      if (id === 'patron-carton') api.deplier(m().depliage === 1 ? 0 : 1);
      if (id === 'couches-cm3') api.couche(1);
      return undefined;
    },
    allerA(station) {
      if (m().station === station) return;
      changer((x) => ({ ...x, station }));
      if (station === 'objet') get().voir('etal-arachides');
    },
    base: (b) => {
      changer((x) => P.choisirBase(x, b));
      majExtra({ face: null });
    },
    regler: (d, v) => changer((x) => P.regler(x, d, v)),
    deplier(t) {
      changer((x) => P.deplier(x, t));
      if (t === 1 && !P.dimensions(m()).patron.tient) dire('Ce patron dépasse de la feuille de carton (40 cm sur 28 cm).', 'attention');
    },
    poser: () => changer((x) => ({ ...x, debout: !x.debout, depliage: 0 })),
    couche(n) {
      const avant = m().couches;
      changer((x) => P.remplir(x, n));
      const { couches, h } = m();
      if (n > 0 && couches === avant && h % 1) dire(`Il reste ${String(h % 1).replace('.', ',')} cm en haut : une couche entière n’y entre pas.`);
    },
    montrer: () => changer((x) => ({ ...x, montrer: !x.montrer })),
    toucher: (face) => majExtra({ face: get().extra?.face === face ? null : face }),
    classer(role) {
      const face = get().extra?.face;
      if (!face) return;
      const { prisme, juste } = P.classer(m(), face, role);
      changer(() => prisme);
      if (!juste) dire(role === 'base' ? 'Regarde l’autre face superposable et parallèle : celle-ci est un rectangle qui relie les deux bases.' : 'Cette face est l’un des deux polygones superposables : ce n’est pas une face latérale.', 'attention');
      else {
        majExtra({ face: null });
        if (P.rolesFinis(prisme)) dire(`Toutes les faces sont reconnues : 2 bases et ${P.polygone(prisme).length} faces latérales.`, 'succes');
      }
    },
    remettre: () => changer((x) => ({ ...P.prismeDepart(), base: x.base, station: x.station, roles: x.roles, facesReconnues: x.facesReconnues, patronVu: x.patronVu })),
  };
  return api;
}
