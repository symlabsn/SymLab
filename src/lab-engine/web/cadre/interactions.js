// Gestes de l'élève : choisir un milieu et un point de vue, noter les huit critères, poser ou
// retirer un aménagement, dégrader, planter, laisser passer les mois, recommencer.
import * as C from '@/lab-engine/models/cadre/modele';

export function creerInteractions(store) {
  const get = () => store.getState();
  const m = () => get().montage;
  const e = () => m().etats[m().lieu];
  const dire = (t, n = 'info') => get().annoncer(n, t);
  const extra = (x) => get().ui({ extra: { ...get().extra, ...x } });
  const passer = (n) => {
    if (e().mois >= C.MOIS_MAX) return dire('Trois ans sont passés : « Recommencer » remet ce lieu en mai de la première année.', 'attention');
    get().modifier((x) => C.avancer(x, n));
    const b = C.bilan(m().lieu, e());
    const mm = b.pluie;
    dire(`${C.NOMS_MOIS[C.moisCalendrier(e())]} : ${mm ? `${mm} mm de pluie` : 'pas de pluie'}${b.inonde >= 10 ? `, ${b.inonde} % de la zone basse sous l’eau` : ''}.`);
  };
  const api = {
    voir(id) {
      get().voir(id);
      get().ui({ selection: id });
      if (id === 'grille-cadre' && !get().extra?.critere) extra({ critere: 'proprete' });
    },
    lieu(l) {
      get().voir('maquettes-cadre');
      extra({ critere: null });
      get().modifier((x) => C.allerLieu(x, l));
      dire(`${C.NOM_LIEU[l].nom}, ${C.NOM_LIEU[l].type}. ${C.NOM_LIEU[l].resume}`);
    },
    point: (p) => get().modifier((x) => C.choisirPoint(x, p)),
    choisirCritere(c) {
      get().voir('grille-cadre');
      extra({ critere: get().extra?.critere === c ? null : c });
    },
    critereSuivant() {
      const i = C.CRITERES.indexOf(get().extra?.critere);
      extra({ critere: C.CRITERES[(i + 1) % C.CRITERES.length] });
    },
    noter(niveau) {
      const c = get().extra?.critere;
      if (!c) return;
      get().modifier((x) => C.noter(x, c, niveau));
      if (!C.noteJuste(m(), m().lieu, c)) dire(`Relis la règle : ${C.texteRegle(c)}.`, 'attention');
    },
    basculer(x) {
      get().voir('boite-amenagements');
      get().modifier((q) => C.basculer(q, x));
      const on = e().actifs.includes(x);
      dire(on ? `${C.NOM_ELEMENT[x].nom} : ${C.NOM_ELEMENT[x].effet}.` : `${C.NOM_ELEMENT[x].nom} : retiré.`, on && C.DEGRADATIONS.includes(x) ? 'attention' : 'info');
    },
    planter() {
      get().voir('boite-amenagements');
      if (e().plantations >= C.PLANTATIONS_MAX) return dire('Il n’y a plus de place : trois plantations au plus dans chaque lieu.', 'attention');
      get().modifier((x) => C.planter(x));
      dire(`${C.PLANTS_PAR_GESTE} jeunes arbres plantés. ${e().actifs.includes('eau') ? 'Arrosés à la borne-fontaine, ils seront adultes dans douze mois.' : 'Sans eau proche, la plupart mourront en trois mois.'}`);
    },
    mois() {
      get().voir('calendrier-cadre');
      passer(1);
    },
    hivernage() {
      get().voir('calendrier-cadre');
      passer(C.jusquAout(e()));
    },
    recommencer() {
      get().modifier((x) => C.recommencer(x));
      dire('Ce lieu revient en mai de la première année, sans aménagement.');
    },
  };
  return api;
}
