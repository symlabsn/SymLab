// Gestes de l'élève sur l'arbre de calcul : choisir l'opération à effectuer, changer d'expression,
// recommencer.
import * as C from '@/lab-engine/models/calcul/modele';

export function creerInteractions(store) {
  const get = () => store.getState();
  const c = () => get().montage;
  return {
    voir(id) {
      get().voir(id);
      get().ui({ selection: id });
    },
    effectuer(i) {
      get().voir('tableau-calcul');
      get().modifier((m) => C.effectuer(m, i));
      const x = c();
      if (x.refus) get().annoncer('attention', x.refus.raison);
      else if (C.termine(x)) get().annoncer('succes', `Calcul terminé : ${x.depart} = ${C.texteNb(C.resultat(x) ?? 0)}.`);
    },
    expression(texte) {
      if (!C.lire(texte)) {
        get().annoncer('attention', 'Expression mal écrite : utilise des nombres, + − × :, ^ pour une puissance (exposant entier jusqu’à 12) et des parenthèses fermées.');
        return false;
      }
      get().voir('arbre-calcul');
      get().modifier((m) => C.calculDepart(texte, m.liste));
      return true;
    },
    recommencer() {
      get().modifier((m) => C.calculDepart(m.depart, m.liste));
    },
  };
}
