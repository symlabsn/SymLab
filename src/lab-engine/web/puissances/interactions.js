// Gestes : faire pousser l'arbre, changer le côté de la dalle ou de la cuve, plier la feuille.
import * as P from '@/lab-engine/models/puissances/modele';

const STATION = { 'arbre-puissances': 'arbre', 'dalle-cuve': 'aires', 'papier-plie': 'pliage' };

export function creerInteractions(store) {
  const get = () => store.getState();
  const m = () => get().montage;
  const dire = (t, n = 'info') => get().annoncer(n, t);
  const changer = (f) => get().modifier(f);
  const api = {
    voir(id) {
      get().voir(id);
      get().ui({ selection: id });
      if (STATION[id]) changer((x) => ({ ...x, station: STATION[id] }));
    },
    allerA: (station) => api.voir(Object.keys(STATION).find((k) => STATION[k] === station)),
    regler(k, v) {
      const avant = m();
      changer((x) => P.regler(x, k, v));
      const p = m();
      if (k === 'plis' && p.plis > avant.plis) {
        const [e0, e1] = [P.epaisseur(avant.plis), P.epaisseur(p.plis)];
        const r = P.REPERES.filter((x) => x.h > e0 && x.h <= e1).at(-1);
        if (r) dire(`Avec ${p.plis} plis, la pile dépasse : ${r.nom} (${P.longueur(r.h)}).`, 'succes');
      }
      if (k === 'n' && v > p.n) dire(`L’arbre s’arrête à ${P.grand(P.puissance(p.a, p.n))} bouts : au-delà, il y en aurait plus de 1 024.`);
    },
    pas(k, d) {
      api.regler(k, m()[k] + d);
    },
    dim: (d) => changer((x) => ({ ...x, dim: d })),
    montrer: () => changer((x) => ({ ...x, montrer: !x.montrer })),
  };
  return api;
}
