// Gestes de l'élève sur le globe : montrer les repères, viser un point pour lire ses coordonnées,
// placer un point (au toucher, au pas de 5°, ou par ses coordonnées exactes), effacer.
import * as G from '@/lab-engine/models/globe/modele';

const NOMS = {
  equateur: 'L’équateur : grand cercle à égale distance des deux pôles. Latitude 0°.',
  greenwich: 'Le méridien d’origine (Greenwich) : longitude 0°. Les longitudes se comptent vers l’Est ou vers l’Ouest à partir de lui.',
  poles: 'Les pôles Nord et Sud, aux extrémités de l’axe des pôles : latitudes 90° N et 90° S.',
  paralleles: 'Les parallèles : cercles parallèles à l’équateur, tracés ici tous les 15°. Tous leurs points ont la même latitude.',
  meridiens: 'Les méridiens : demi-cercles d’un pôle à l’autre, tracés ici tous les 15°. Tous leurs points ont la même longitude.',
};

export function creerInteractions(store) {
  const get = () => store.getState();
  const g = () => get().montage;
  const extra = () => get().extra;
  const dire = (t, n = 'info') => get().annoncer(n, t);
  const apresPlacement = (avant) => {
    const p = g().points.find((x) => x.id === g().lu);
    if (g().points.length === avant || !p) dire('Plus de place pour un nouveau point : efface-en un.');
    else dire(`Point ${p.id} placé.`);
  };
  return {
    voir(id) {
      get().voir(id);
      get().ui({ selection: id });
    },
    repere(r) {
      get().voir('globe-terrestre');
      get().modifier((m) => G.toucherRepere(m, r));
      get().ui({ extra: { ...extra(), surligne: extra().surligne === r ? null : r } });
      dire(NOMS[r]);
    },
    basculerPlacer() {
      get().ui({ extra: { ...extra(), placer: !extra().placer } });
    },
    toucherGlobe(lat, lon) {
      get().voir('globe-terrestre');
      if (!extra().placer) {
        dire('Pour poser un point, active d’abord « Placer un point ».');
        return;
      }
      const avant = g().points.length;
      get().modifier((m) => G.placer(m, G.auPas(lat), G.auPas(lon)));
      apresPlacement(avant);
    },
    placerCoord(lat, lon) {
      get().voir('globe-terrestre');
      const avant = g().points.length;
      get().modifier((m) => G.placer(m, lat, lon));
      apresPlacement(avant);
    },
    toucherPoint(id) {
      get().voir('curseur-coordonnees');
      get().modifier((m) => G.lire(m, id));
    },
    effacer() {
      const id = g().lu;
      const p = g().points.find((x) => x.id === id);
      if (!p) return;
      if (p.fixe) {
        dire(`Le point ${id} fait partie de l’énoncé : on ne peut pas l’effacer.`);
        return;
      }
      get().modifier((m) => G.effacer(m, id));
    },
  };
}
