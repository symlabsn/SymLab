// Gestes de l'élève : couper et regrouper les parts, superposer les gâteaux, mettre bout à bout ou
// retirer, adapter la recette.
import * as F from '@/lab-engine/models/fractions/modele';

const SCENE = { 'bandes-fractions': 'pain', 'cutter-fractions': 'pain', 'gateaux-ronds': 'gateau', 'recette-beignets': 'recette' };
const OBJET = { pain: 'bandes-fractions', gateau: 'gateaux-ronds', recette: 'recette-beignets' };

export function creerInteractions(store) {
  const get = () => store.getState();
  const f = () => get().montage;
  const dire = (t, n = 'info') => get().annoncer(n, t);
  const changer = (g) => get().modifier(g);
  const refuse = () => {
    const x = f();
    if (x.refus) dire(x.refus, 'attention');
    return !!x.refus;
  };
  const api = {
    voir(id) {
      get().voir(id);
      get().ui({ selection: id });
      if (SCENE[id]) changer((m) => ({ ...m, scene: SCENE[id], refus: null }));
    },
    scene: (s) => api.voir(OBJET[s]),
    activer: (nom) => changer((m) => F.activer(m, nom)),
    choisir: (nom, n, d) => changer((m) => F.choisir(m, nom, n, d)),
    couper(k) {
      get().voir('cutter-fractions');
      const nom = f().active;
      changer((m) => F.couper(m, nom, k));
      if (!refuse()) dire(`${nom.toUpperCase()} : chaque part coupée en ${k}, ${F.texteFrac(f()[nom])}. La quantité n’a pas changé.`);
    },
    regrouper(k) {
      get().voir('cutter-fractions');
      const nom = f().active;
      changer((m) => F.regrouper(m, nom, k));
      if (!refuse()) dire(`${nom.toUpperCase()} : parts regroupées par ${k}, ${F.texteFrac(f()[nom])}${F.irreductible(f()[nom]) ? ', fraction irréductible' : ''}.`, F.irreductible(f()[nom]) ? 'succes' : 'info');
    },
    assembler(op) {
      changer((m) => F.assembler({ ...m, superposer: false }, op));
      if (!refuse()) dire(`A ${op} B = ${F.texteFrac(f().resultat)}.`, 'succes');
    },
    superposer: () => changer((m) => ({ ...m, superposer: !m.superposer, resultat: null })),
    personnes: (p) => changer((m) => F.reglerPersonnes(m, p)),
  };
  return api;
}
