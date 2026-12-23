// Gestes : tourner les demi-droites et les droites, choisir deux angles, nommer leur relation.
import * as A from '@/lab-engine/models/angles/modele';

const RAPPEL = {
  opposes: 'Deux angles opposés par le sommet ont le même sommet et sont face à face.',
  correspondants: 'Deux angles correspondants sont du même côté de la sécante, à la même place sur chaque droite.',
  'alternes-internes': 'Alternes : de part et d’autre de la sécante. Internes : entre les deux droites.',
  'alternes-externes': 'Alternes : de part et d’autre de la sécante. Externes : à l’extérieur des deux droites.',
  supplementaires: 'Deux angles adjacents supplémentaires ont un côté commun et forment ensemble un angle plat.',
};
const STATION = { 'demi-droites': 'point', 'droites-secante': 'secante', 'passage-niveau': 'objet' };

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
      if (STATION[id]) api.allerA(STATION[id]);
      if (id === 'rapporteur') {
        if (m().station === 'objet') api.allerA('secante');
        majExtra({ rapporteur: !get().extra?.rapporteur });
      }
    },
    allerA(station) {
      if (m().station === station) return;
      changer((x) => ({ ...x, station }));
      get().voir(Object.keys(STATION).find((k) => STATION[k] === station));
      if (station === 'objet') dire('Les rails sont les droites (d1) et (d2), le trait blanc de la route est la sécante (s).');
    },
    rayon: (i, d) => changer((x) => A.tournerRayon(x, i, d)),
    droite: (n, d) => changer((x) => A.tournerDroite(x, n, d)),
    secante: (d) => changer((x) => A.tournerSecante(x, d)),
    aimant: () => changer((x) => ({ ...x, aimant: !x.aimant })),
    montrer: () => changer((x) => ({ ...x, montrer: !x.montrer })),
    choisir: (n) => changer((x) => A.choisirAngle(x, n)),
    nommer(r) {
      if (m().paire.length < 2) return dire('Touche d’abord deux angles de couleur.', 'attention');
      const { angles, juste } = A.nommer(m(), r);
      changer(() => angles);
      if (!juste) return dire(RAPPEL[r], 'attention');
      const [p, q] = angles.paire.map((n) => A.mesureAngle(angles, n));
      const egaux = r === 'supplementaires' ? `leur somme est ${p + q}°` : p === q ? 'ils sont égaux' : 'ici, ils ne sont pas égaux car (d1) et (d2) ne sont pas parallèles';
      return dire(`Exact, angles ${A.NOM_RELATION[r]} : ${egaux}.`, 'succes');
    },
    remettre: () => changer((x) => ({ ...A.anglesDepart(), station: x.station, trouvees: x.trouvees })),
  };
  return api;
}
