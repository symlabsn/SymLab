// Gestes de l'élève sur les bandes de fractions : choisir la bande, couper ses parts, les
// regrouper, mettre les bandes bout à bout ou retirer B de A.
import * as F from '@/lab-engine/models/fractions/modele';

export function creerInteractions(store) {
  const get = () => store.getState();
  const f = () => get().montage;
  const dire = (t, n = 'info') => get().annoncer(n, t);
  const apres = (avant) => {
    const x = f();
    if (x.refus) dire(x.refus, 'attention');
    return x !== avant && !x.refus;
  };
  return {
    voir(id) {
      get().voir(id);
      get().ui({ selection: id });
    },
    activer(nom) {
      get().voir('bandes-fractions');
      get().modifier((m) => F.activer(m, nom));
    },
    choisir(nom, n, d) {
      get().voir('bandes-fractions');
      get().modifier((m) => F.choisir(m, nom, n, d));
    },
    couper(k) {
      get().voir('cutter-fractions');
      const nom = f().active;
      get().modifier((m) => F.couper(m, nom, k));
      if (apres()) dire(`Bande ${nom.toUpperCase()} : chaque part coupée en ${k}, ${F.texteFrac(f()[nom])}. La longueur coloriée n’a pas changé.`);
    },
    regrouper(k) {
      get().voir('cutter-fractions');
      const nom = f().active;
      get().modifier((m) => F.regrouper(m, nom, k));
      if (apres()) dire(`Bande ${nom.toUpperCase()} : parts regroupées par ${k}, ${F.texteFrac(f()[nom])}${F.irreductible(f()[nom]) ? ', fraction irréductible' : ''}.`, F.irreductible(f()[nom]) ? 'succes' : 'info');
    },
    assembler(op) {
      get().voir('bandes-fractions');
      get().modifier((m) => F.assembler(m, op));
      const r = f().resultat;
      if (r && !f().refus) dire(`A ${op} B = ${F.texteFrac(r)}.`, 'succes');
      else apres();
    },
  };
}
