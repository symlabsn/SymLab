// Gestes de l'élève : choisir un animal, ouvrir sa bouche, repérer ses outils, lui donner un aliment
// et le faire mâcher, suivre une bouchée, dérouler les intestins, comparer deux têtes, remplir le
// tableau d'adaptation.
import * as R from '@/lab-engine/models/regimes/modele';
import { metres, mm, nombre } from './affichage';

const { INFO } = R;
const maj = (t) => t.charAt(0).toUpperCase() + t.slice(1);

export function creerInteractions(store) {
  const get = () => store.getState();
  const m = () => get().montage;
  const dire = (t, n = 'info') => get().annoncer(n, t);
  const extra = (e) => get().ui({ extra: { ...get().extra, ...e } });
  const actions = {
    voir(id) {
      get().voir(id);
      get().ui({ selection: id });
    },
    animal(a) {
      if (m().animal === a) return;
      get().modifier((x) => R.choisirAnimal(x, a));
      extra({ outil: null });
      dire(`${INFO[a].nom} (${INFO[a].groupe}) : mange ${INFO[a].menu}.`);
    },
    animalSuivant() {
      actions.animal(R.ANIMAUX[(R.ANIMAUX.indexOf(m().animal) + 1) % R.ANIMAUX.length]);
    },
    second(a) {
      get().modifier((x) => R.choisirSecond(x, a));
    },
    /** Tête touchée dans le face à face : son outil principal est rappelé. */
    voirAnimal(a) {
      const o = INFO[a].outils.find((x) => x.id === INFO[a].cle);
      dire(`${INFO[a].nom} : ${o.nom.toLowerCase()}. ${o.role}`);
    },
    poste(p) {
      get().voir({ bouche: 'cranes-animaux', digestion: 'maquettes-digestives', piste: 'piste-graduee', duo: 'cranes-animaux' }[p]);
      get().modifier((x) => {
        const y = R.changerPoste(x, p);
        // Le moustique n'a pas d'intestin à dérouler : la piste ne dépend pas de l'animal choisi.
        return y;
      });
      extra({ outil: null });
    },
    couche() {
      get().voir('cranes-animaux');
      get().modifier((x) => R.changerCouche(x, x.couche === 'crane' ? 'vivant' : 'crane'));
      if (m().couche === 'crane' && INFO[m().animal].groupe === 'oiseau') dire(`${maj(INFO[m().animal].article)} n’a pas de dents : son outil est son bec, il se voit de l’extérieur.`);
    },
    ouvrir(v) {
      get().modifier((x) => R.ouvrir(x, v));
    },
    basculerBouche() {
      if (!INFO[m().animal].mouvements.length) return dire('Le moustique n’a pas de mâchoire qui s’ouvre : sa trompe est une aiguille.', 'attention');
      get().modifier((x) => R.ouvrir(x, x.ouverture > 0.4 ? 0 : 1));
    },
    glisser(v) {
      if (!INFO[m().animal].mouvements.includes('lateral')) return dire(`La mâchoire de ${INFO[m().animal].article} ne glisse pas de côté : son articulation la guide de haut en bas.`, 'attention');
      get().modifier((x) => R.glisser(x, v));
    },
    reperer(piece) {
      const a = m().animal;
      const o = INFO[a].outils.find((x) => x.id === piece) ?? (piece === 'bec' || INFO[a].groupe === 'oiseau' ? INFO[a].outils[0] : null);
      if (!o) {
        const autre = { crane: 'Le crâne porte les dents du haut.', mandibule: 'La mandibule porte les dents du bas ; elle bouge.', langue: 'La langue pousse la nourriture entre les dents.', labre: 'La lèvre du dessus ferme la bouche du criquet.', levre: 'La lèvre du dessous retient la nourriture.' }[piece];
        if (autre) dire(autre);
        return;
      }
      get().voir('cranes-animaux');
      extra({ outil: o.id });
      get().modifier((x) => R.reperer(x, o.id));
      dire(`${o.nom} : ${o.role}`);
    },
    donner(al) {
      get().voir('aliments-varies');
      get().modifier((x) => R.donner(x, al));
      const v = get().resultat.verdict;
      const a = INFO[m().animal];
      if (v === 'impossible') dire(al === 'sang' ? `${maj(a.article)} n’a pas de trompe pour aspirer un liquide sous la peau.` : `${maj(a.article)} ne peut pas entamer cet aliment : sa trompe aspire des liquides, elle ne mâche pas.`, 'attention');
      else if (v === 'adapte') dire('La trompe perce la peau et aspire le sang : l’abdomen se gonfle. Rien n’est mâché.');
      else if (v === 'avale') dire('La poule avale les graines entières : le gésier les broiera plus tard. Va voir son tube digestif.');
      else dire(`${R.INFO_ALIMENT[al].nom} : ${R.INFO_ALIMENT[al].note}. Fais mâcher.`);
    },
    macher(mv) {
      const a = INFO[m().animal];
      if (!m().aliment) return dire('Donne d’abord un aliment.', 'attention');
      if (!a.mouvements.length) return dire('Le moustique ne mâche pas : il aspire.', 'attention');
      if (!a.mouvements.includes(mv)) return dire(mv === 'lateral' ? `Impossible : la mâchoire de ${a.article} est guidée de haut en bas, elle ne glisse pas de côté.` : 'Impossible : les mandibules du criquet s’ouvrent sur les côtés, pas de haut en bas.', 'attention');
      get().modifier((x) => R.macher(x, mv));
      const { taille, verdict } = get().resultat;
      const fin = { adapte: 'L’outil est adapté.', peu: 'L’outil n’est pas adapté à cet aliment.', impossible: 'L’outil n’entame pas cet aliment.', avale: 'Les graines sont avalées entières.' }[verdict] ?? '';
      dire(`${m().coups} coups ${mv === 'lateral' ? 'de gauche à droite' : 'de haut en bas'} : ${taille === null ? 'aucun effet' : `morceaux de ${mm(taille)}`}. ${fin}`, verdict === 'peu' || verdict === 'impossible' ? 'attention' : 'info');
    },
    avancer(n = 1) {
      get().voir('maquettes-digestives');
      get().modifier((x) => R.avancer(x, n));
    },
    recommencerTrajet() {
      get().modifier((x) => R.allerEtape(x, 0));
    },
    organe(piece) {
      const l = INFO[m().animal].digestion;
      const o = l.find((d) => d.id === piece) ?? (piece === 'caecums' ? { nom: 'Caecums', role: 'Ces doigts de gant versent les sucs digestifs.' } : piece === 'intestin' ? l.find((d) => d.id === 'grele') : piece === 'proventricule' ? l.find((d) => d.id === 'estomac') : null);
      if (o) dire(`${o.nom} : ${o.role}`);
    },
    derouler(a) {
      get().voir('piste-graduee');
      if (R.estDeroule(m(), a)) return dire(`${INFO[a].nom} : ${metres(INFO[a].intestin)} d’intestin, ${nombre(R.rapport(a))} fois la longueur du corps.`);
      get().modifier((x) => R.derouler(x, a));
      dire(`${INFO[a].nom} : intestin de ${metres(INFO[a].intestin)} pour un corps de ${metres(INFO[a].corps)}.`);
    },
    toutDerouler() {
      get().voir('piste-graduee');
      get().modifier((x) => R.PISTE.reduce((y, a) => R.derouler(y, a), x));
      dire('Les six intestins sont déroulés. Passe à « corps égaux » pour les comparer justement.');
    },
    regle(v) {
      extra({ regle: v });
      dire(v === 'corps' ? 'Tous les corps ont maintenant la même longueur : on lit combien de fois l’intestin contient le corps.' : 'Longueurs réelles, en mètres.');
    },
    converger() {
      const { animal: a, second: b } = m();
      const [i, j] = [INFO[a], INFO[b]];
      get().modifier((x) => R.declarerConvergence(x));
      if (R.converge(a, b)) return dire(`Oui : ${i.article} (${i.groupe}) et ${j.article} (${j.groupe}) ne sont pas de la même famille, mais ils ont le même régime et des outils qui font le même travail. C’est une convergence.`);
      dire(i.groupe === j.groupe ? `Non : ${i.article} et ${j.article} sont du même groupe (${i.groupe}s). Une convergence rapproche des groupes différents.` : i.regime === j.regime ? `Non : ${i.article} et ${j.article} mangent un peu de tout, mais leurs outils ne se ressemblent pas : des dents qui écrasent, un bec qui picore.` : `Non : leurs régimes sont différents (${R.NOM_REGIME[i.regime].toLowerCase()} et ${R.NOM_REGIME[j.regime].toLowerCase()}).`, 'attention');
    },
    remplir(a, k, v) {
      get().voir('tableau-adaptation');
      get().modifier((x) => R.remplir(x, a, k, v));
      const l = m().tableau[a] ?? {};
      if (['regime', 'outil', 'mouvement'].every((q) => R.juste(a, q, l[q]))) dire(`${INFO[a].nom} : ligne juste.`);
      else if (!R.juste(a, k, v)) dire(`${INFO[a].nom} : observe encore ${k === 'regime' ? 'ce qu’il mange' : k === 'outil' ? 'sa bouche' : 'sa mâchoire quand il mâche'}.`, 'attention');
    },
  };
  return actions;
}
