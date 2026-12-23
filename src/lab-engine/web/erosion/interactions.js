// Gestes de l'élève : choisir un paysage, une époque et un point de vue, relever et classer les
// éléments, juger ce qui a changé, comparer deux paysages ; sur le bac, choisir roches et
// végétation, faire pleuvoir, faire souffler le vent, recommencer.
import * as E from '@/lab-engine/models/erosion/modele';
import * as P from '@/lab-engine/models/erosion/paysages';

const STATION = { 'diorama-paysages': 'paysages', 'carte-observation': 'paysages', 'bac-erosion': 'bac', arrosoir: 'bac', ventilateur: 'bac', 'regle-plants': 'bac' };
/** Rappel donné quand l'élément est rangé dans la mauvaise catégorie. */
const RAPPEL = {
  relief: 'Le relief, c’est la forme du terrain : colline, dune, plaine, falaise.',
  eau: 'Dans « Eau », on range l’océan, les fleuves et les mares.',
  vegetation: 'La végétation, ce sont les plantes qui ne sont pas cultivées ni construites.',
  humain: 'Un élément humain est construit, cultivé ou élevé par l’Homme.',
};

export function creerInteractions(store) {
  const get = () => store.getState();
  const m = () => get().montage;
  const extra = () => get().extra ?? {};
  const majExtra = (x) => get().ui({ extra: { ...extra(), ...x } });
  const dire = (texte, niveau = 'info') => get().annoncer(niveau, texte);

  const api = {
    voir(id) {
      get().voir(id);
      get().ui({ selection: id });
      const s = STATION[id];
      if (s) api.allerA(s);
      if (id === 'carte-observation') api.choisirPoint('ciel');
      if (id === 'arrosoir' || id === 'ventilateur') majExtra({ regardBac: id, bande: null });
      if (id === 'regle-plants') majExtra({ regardBac: null, bande: extra().bande ?? 'A' });
      if (id === 'bac-erosion') majExtra({ regardBac: null, bande: null });
    },
    allerA(station) {
      if (m().station === station) return;
      majExtra({ element: null, regardBac: null, bande: null });
      get().modifier((x) => P.allerStation(x, station));
    },
    choisirLieu(lieu) {
      majExtra({ element: null });
      get().modifier((x) => P.choisirLieu(P.allerStation(x, 'paysages'), lieu));
      const p = P.PAYSAGES[lieu];
      dire(`${p.nom} (${p.lieu}). ${p.resume}`);
    },
    choisirEpoque(epoque) {
      const e = extra().element && P.element(m().lieu, extra().element);
      if (e && !P.visible(e, epoque)) majExtra({ element: null });
      get().modifier((x) => P.choisirEpoque(x, epoque));
    },
    choisirPoint(point) {
      get().modifier((x) => P.choisirPoint(x, point));
      if (point === 'sol') dire('Au sol, tu vois des plans : le premier plan est proche, l’arrière-plan est loin.');
      if (point === 'ciel') dire('Vu du ciel, le paysage ressemble à une carte. Passe en 2D pour voir ta carte d’observation.');
    },
    choisirElement(id) {
      majExtra({ element: extra().element === id ? null : id });
    },
    annoter(categorie) {
      const id = extra().element;
      const e = id && P.element(m().lieu, id);
      if (!e) {
        dire('Touche d’abord une épingle de la maquette.', 'attention');
        return;
      }
      get().modifier((x) => P.annoter(x, id, categorie));
      if (e.categorie === categorie) dire(`${e.nom} : ${P.NOM_CATEGORIE[categorie].toLowerCase()}. ${e.info}`);
      else dire(`${e.nom} : à revoir. ${RAPPEL[categorie]}`, 'attention');
    },
    juger(avis) {
      const id = extra().element;
      const e = id && P.element(m().lieu, id);
      if (!e) return;
      get().modifier((x) => P.jugerChangement(x, id, avis));
      const juste = (e.change?.cause ?? 'inchange') === avis;
      if (juste) dire(e.change ? e.change.texte : `${e.nom} : pas de changement important entre les deux époques de la maquette.`);
      else dire(e.change ? `${e.nom} : compare encore « Autrefois » et « Aujourd’hui »${avis === 'inchange' ? '.' : ', et cherche ce qui a surtout agi.'}` : `${e.nom} : regarde bien, cet élément est resté le même.`, 'attention');
    },
    choisirComparaison(rang, lieu) {
      get().modifier((x) => P.choisirComparaison(x, rang, lieu));
    },
    choisirBande(b) {
      majExtra({ bande: extra().bande === b ? null : b, regardBac: null });
      get().voir('regle-plants');
    },
    regarderBac(quoi) {
      majExtra({ regardBac: quoi, bande: null });
    },
    regler(b, r) {
      if (E.commencee(m())) {
        dire('L’érosion a commencé : « Recommencer » pour changer les bandes.', 'attention');
        return;
      }
      get().voir('bac-erosion');
      get().modifier((x) => E.regler(x, b, r));
    },
    pluieForte(v) {
      get().voir('arrosoir');
      get().modifier((x) => E.pluieForte(x, v));
    },
    averse(n = 1) {
      get().voir('arrosoir');
      if (extra().regardBac) majExtra({ regardBac: null });
      get().modifier((x) => Array.from({ length: n }).reduce((y) => E.averse(y), x));
    },
    vent() {
      get().voir('ventilateur');
      if (extra().regardBac === 'arrosoir') majExtra({ regardBac: null });
      get().modifier(E.vent);
    },
    recommencer() {
      get().modifier(E.recommencer);
      majExtra({ regardBac: null });
      dire('Maquette refaite : quatre bandes de 10 cm.');
    },
  };
  return api;
}
