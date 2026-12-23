// Gestes de l'élève : démonter la fleur, charger et décharger le pinceau, suivre les tubes et le fruit,
// préparer deux lots de fleurs.
import * as F from '@/lab-engine/models/fleur/modele';
import { LES_PIECES, NOM_FLEUR, NOM_TRANSPORT, TEXTE_TRANSPORT, legende, nomFecondes } from './affichage';

export const OUTILS = { fleur: 'fleur-demontable', pollen: 'pinceau-pollen', tube: 'pistil-geant', fruit: 'gousse-regle', essai: 'lots-fleurs' };
export function creerInteractions(store) {
  const get = () => store.getState();
  const m = () => get().montage;
  const dire = (t, n = 'info') => get().annoncer(n, t);
  const mod = (f) => get().modifier(f);
  const plus = (x) => get().ui({ extra: { ...(get().extra ?? {}), ...x } });
  const aller = (p) => {
    plus({ choisi: null, pres: false });
    if (p !== 'fruit') return mod((x) => F.changerPoste(x, p));
    // Le fruit suivi est celui de la fleur pollinisée au poste « tube ».
    const n = F.ovulesFecondes(m().grains, F.HEURES_MAX, m().etranger);
    mod((x) => (x.graines === n ? F.changerPoste(x, 'fruit') : F.suivreFruit(x)));
    if (!n) dire('Aucun ovule fécondé dans cette fleur. Regarde ce qu’elle devient, ou dépose d’abord du pollen au poste « Tube pollinique ».', 'attention');
    return undefined;
  };
  const deposer = (f) => {
    mod(f);
    const d = m().depots.at(-1);
    const t = F.typeDepot(d);
    dire(`${NOM_TRANSPORT[t]}. ${TEXTE_TRANSPORT[t]}`, t === 'etrangere' ? 'attention' : 'info');
  };
  return {
    voir(id) {
      get().voir(id);
      get().ui({ selection: id });
      const p = Object.keys(OUTILS).find((k) => OUTILS[k] === id);
      if (p) aller(p);
    },
    poste(p) {
      get().voir(OUTILS[p]);
      aller(p);
    },
    legende(id) {
      if (!legende(m().poste, id)) return;
      plus({ choisi: id });
      if (m().poste === 'fleur') mod((x) => F.toucherOrgane(x, id));
    },
    // ——— Fleur ———
    organe(id) {
      plus({ choisi: id });
      mod((x) => F.toucherOrgane(x, id));
    },
    piece(sorte, id) {
      const f = m();
      plus({ choisi: id });
      mod((x) => F.toucherOrgane(x, id));
      if (f.eclat > 25 || F.demontee(f)) return;
      const t = F.tourSuivant(f);
      if (t !== sorte && f.detachees[sorte] < F.NOMBRE[sorte]) return void dire(`Commence par l’extérieur : détache d’abord ${LES_PIECES[t]}.`, 'attention');
      mod((x) => F.detacher(x, sorte));
    },
    detacherTour() {
      const t = F.tourSuivant(m());
      if (!t) return;
      plus({ choisi: { sepale: 'sepale', petale: 'petale', etamine: 'anthere' }[t] });
      mod((x) => F.detacher(x, t, true));
      if (F.demontee(m())) dire('Il ne reste que le pistil. Ouvre l’ovaire pour voir ce qu’il contient.');
    },
    eclater() {
      mod((x) => F.eclater(x, x.eclat > 25 ? 0 : 100));
    },
    ecart(v) {
      mod((x) => F.eclater(x, v));
    },
    ouvrir() {
      if (!F.demontee(m())) return void dire('Dégage d’abord le pistil : détache sépales, pétales et étamines.', 'attention');
      mod((x) => F.ouvrirOvaire(x));
      const o = m().ouvert ? 'ovule' : 'ovaire';
      plus({ choisi: o });
      mod((x) => F.toucherOrgane(x, o));
    },
    remonter() {
      plus({ choisi: null });
      mod((x) => F.remonter(x));
    },
    role(p, r) {
      mod((x) => F.noterRole(x, p, r));
      if (F.ROLE[p] !== r) dire({ sepale: 'Les sépales ne contiennent ni pollen, ni ovules.', petale: 'Les pétales ne contiennent ni pollen, ni ovules.', etamine: 'L’anthère produit le pollen, qui apporte les gamètes mâles.', pistil: 'Le pistil contient les ovules, qui portent les gamètes femelles.' }[p], 'attention');
      else if (F.rolesJustes(m())) dire('Tous les rôles sont justes : une fleur de flamboyant porte à la fois les organes mâles et l’organe femelle.');
    },
    // ——— Pollen ———
    prendre(x) {
      mod((f) => F.chargerPinceau(f, x));
      dire(`Le pinceau porte du pollen de la ${NOM_FLEUR[x]}. Dépose-le sur un stigmate.`);
    },
    stigmate(x) {
      if (!m().pinceau) return void dire('Le pinceau est propre. Touche d’abord les étamines d’une fleur pour prendre du pollen.', 'attention');
      deposer((f) => F.deposerPinceau(f, x));
    },
    nettoyer() {
      mod((x) => F.nettoyerPinceau(x));
    },
    visiter() {
      deposer((x) => F.visiter(x));
    },
    // ——— Tube ———
    grains(n) {
      mod((x) => F.changerGrains(x, n));
    },
    etranger(v) {
      mod((x) => F.changerEtranger(x, v));
    },
    heures(h) {
      mod((x) => F.changerHeures(x, h));
    },
    avancerHeures(n) {
      if (!m().grains) return void dire('Dépose d’abord des grains de pollen sur le stigmate.', 'attention');
      const avant = F.fecondes(m());
      mod((x) => F.changerHeures(x, x.heures + n));
      const f = m();
      if (f.etranger && f.heures >= 5) dire('Les grains de gombo ne germent pas sur ce stigmate : pas de tube, pas de fécondation.', 'attention');
      else if (!avant && F.fecondes(f)) dire(`Les premiers tubes ont atteint les ovules : ${nomFecondes(F.fecondes(f))}.`);
    },
    pres() {
      plus({ pres: !(get().extra?.pres ?? false), choisi: null });
    },
    // ——— Fruit ———
    semaine(s) {
      mod((x) => F.changerSemaine(x, s));
    },
    avancerSemaines(n) {
      mod((x) => F.changerSemaine(x, x.semaine + n));
    },
    coupe() {
      mod((x) => F.basculerCoupe(x));
    },
    devenir(o, d) {
      mod((x) => F.noterDevenir(x, o, d));
      if (F.DEVENIR[o] !== d) dire({ ovaire: 'Compare la place de l’ovaire dans la fleur et celle de la gousse : c’est la même.', ovule: 'Ouvre la gousse : que trouve-t-on à la place des ovules ?', petales: 'Regarde la fleur aux semaines 1 et 2.' }[o], 'attention');
      else if (F.devenirsJustes(m())) dire('C’est juste : l’ovaire devient le fruit, chaque ovule fécondé devient une graine.');
    },
    // ——— Lots ———
    choisirLot(i) {
      plus({ lot: i });
    },
    lot(i, v) {
      plus({ lot: i, visites: (get().extra?.visites ?? 0) + 1 });
      mod((x) => F.reglerLot(x, i, v));
    },
    refleurir() {
      mod((x) => F.reglerLot(x, 0, {}));
    },
    recolter() {
      mod((x) => F.recolter(x));
      const d = F.differences(...m().lots);
      if (d.length === 0) dire('Les deux lots sont traités de la même façon : l’expérience ne compare rien. Change un réglage dans un seul lot.', 'attention');
      else if (d.length > 1) dire('Plusieurs réglages changent à la fois : on ne sait pas lequel explique la différence. N’en change qu’un.', 'attention');
    },
  };
}
