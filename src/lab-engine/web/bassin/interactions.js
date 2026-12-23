// Gestes de l'élève : ouvrir ou fermer une source, poser une protection, changer le temps, laisser
// couler les heures, choisir une station, prélever, analyser et juger chaque résultat.
import * as B from '@/lab-engine/models/bassin/modele';

export function creerInteractions(store) {
  const get = () => store.getState();
  const m = () => get().montage;
  const dire = (t, n = 'info') => get().annoncer(n, t);
  return {
    voir(id) {
      get().voir(id);
      get().ui({ selection: id });
    },
    basculer(s) {
      get().voir('maquette-bassin');
      get().modifier((x) => B.basculerSource(x, s));
      const e = m().sources[s];
      dire(e.active ? `${B.INFO_SOURCE[s].nom} : rejette ${B.INFO_SOURCE[s].rejet}.` : `${B.INFO_SOURCE[s].nom} : arrêt du rejet. L’eau déjà polluée continue de descendre.`, e.active && !e.protegee ? 'attention' : 'info');
    },
    proteger(s) {
      get().voir('barrieres-pollution');
      get().modifier((x) => B.basculerProtection(x, s));
      const i = B.INFO_SOURCE[s];
      dire(m().sources[s].protegee ? `${i.protection} : ${i.effet}.` : `${i.protection} : retirée.`);
    },
    temps(t) {
      if (m().temps === t) return;
      get().modifier((x) => B.changerTemps(x, t));
      dire(t === 'pluie' ? 'Hivernage : la pluie lave les champs et le dépôt, l’eau va deux fois plus vite. On repart de l’heure 0.' : 'Saison sèche : peu d’eau, elle avance d’un kilomètre par heure. On repart de l’heure 0.');
    },
    attendre() {
      if (m().heure >= B.HEURES_MAX) return dire('Deux jours sont passés : « Rivière propre » remet la rivière à l’heure 0.', 'attention');
      get().modifier((x) => B.attendre(x));
      const morts = B.STATIONS.some((s) => get().resultat.stations[s].impact.poissons === 'morts');
      dire(`Heure ${m().heure} : l’eau a encore descendu ${B.PAS_HEURES * B.VITESSE[m().temps]} km.${morts ? ' Des poissons morts flottent.' : ''}`, morts ? 'attention' : 'info');
    },
    nettoyer() {
      get().modifier((x) => B.nettoyer(x));
      dire('Rivière propre, heure 0 : toutes les sources sont arrêtées.');
    },
    station(s) {
      get().voir('maquette-bassin');
      get().modifier((x) => B.allerStation(x, s));
    },
    stationSuivante() {
      const i = B.STATIONS.indexOf(m().station);
      get().modifier((x) => B.allerStation(x, B.STATIONS[(i + 1) % B.STATIONS.length]));
    },
    prelever() {
      get().voir('flacons-prelevement');
      get().modifier((x) => B.prelever(x));
    },
    analyser(a) {
      get().voir('mallette-analyse');
      if (!m().echantillon) return dire('Prélève d’abord un échantillon dans la rivière.', 'attention');
      if (m().vue !== 'analyses') get().modifier((x) => B.changerVue(x, 'analyses'));
      get().modifier((x) => B.analyser(x, a));
      get().ui({ extra: { ...get().extra, analyse: a } });
    },
    juger(a, auDela) {
      get().modifier((x) => B.juger(x, a, auDela));
      if (!B.avisJuste(m(), a)) return dire(`Relis la règle : ${B.INFO_ANALYSE[a].regle}.`, 'attention');
      const reste = B.ANALYSES.find((x) => !(x in m().avis));
      if (reste && m().faites.includes(reste)) get().ui({ extra: { ...get().extra, analyse: reste } });
    },
    vue(v) {
      if (v === 'analyses') get().voir('mallette-analyse');
      get().modifier((x) => B.changerVue(x, v));
    },
  };
}
