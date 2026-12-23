// Gestes de l'élève : tester un échantillon et noter le résultat, servir des portions, choisir le
// personnage et son activité, laisser avancer un manque puis changer l'alimentation.
import * as N from '@/lab-engine/models/nutrition/modele';
import { NOM_REACTIF, observation } from './affichage';

export function creerInteractions(store) {
  const get = () => store.getState();
  const m = () => get().montage;
  const dire = (t, n = 'info') => get().annoncer(n, t);
  const mod = (f) => get().modifier(f);
  const POSTE = { table: 'repas-du-jour', tests: 'coffret-reactifs', corps: 'loupe-organes' };
  return {
    voir(id) {
      get().voir(id);
      get().ui({ selection: id });
      const poste = { 'repas-du-jour': 'table', 'personnages-fictifs': 'table', 'tableau-nutrition': 'table', 'coffret-reactifs': 'tests', 'loupe-organes': 'corps' }[id];
      if (poste) mod((x) => N.changerPoste(x, poste));
    },
    poste(p) {
      get().voir(POSTE[p]);
      mod((x) => N.changerPoste(x, p));
    },
    echantillon(e) {
      get().voir('coffret-reactifs');
      mod((x) => N.choisirEchantillon(x, e));
    },
    verser(r) {
      get().voir('coffret-reactifs');
      mod((x) => N.verser(x, r));
    },
    noter(plus) {
      const { echantillon: e, reactif: r } = m();
      if (!r) return dire('Verse d’abord un réactif.', 'attention');
      mod((x) => N.noter(x, plus));
      if (!N.noteJuste(m(), e, r)) return dire(`${NOM_REACTIF[r]} : ${observation(e, r)} Compare avec le témoin, l’eau distillée.`, 'attention');
      if (N.completJuste(m(), e)) {
        const c = N.INFO_ECHANTILLON[e].constituants;
        dire(`${N.INFO_ECHANTILLON[e].nom} : ${c.length ? `contient ${c.map((x) => N.NOM_CONSTITUANT[x]).join(', ')}` : 'aucun test positif, c’est le témoin'}.`);
      }
    },
    repas(r) {
      get().voir('repas-du-jour');
      mod((x) => N.choisirRepas(N.changerPoste(x, 'table'), r));
    },
    portion(a, pas) {
      get().voir('repas-du-jour');
      const avant = m().journee[m().repas][a] ?? 0;
      if (pas > 0 && avant >= N.PORTIONS_MAX) return dire(`Pas plus de ${N.PORTIONS_MAX} portions du même aliment par repas.`, 'attention');
      mod((x) => N.changerPortion(x, a, pas));
    },
    vider() {
      mod((x) => N.viderRepas(x));
      dire('Le plat est vide. Les autres repas ne changent pas.');
    },
    personne(p) {
      get().voir('personnages-fictifs');
      mod((x) => N.choisirPersonne(x, p));
      dire(`${N.INFO_PERSONNE[p].nom}, ${N.INFO_PERSONNE[p].qui} : ses besoins remplacent les précédents. Le menu reste le même.`);
    },
    activite(a) {
      get().voir('personnages-fictifs');
      mod((x) => N.choisirActivite(x, a));
    },
    effet(e) {
      get().voir('loupe-organes');
      mod((x) => N.choisirEffet(N.changerPoste(x, 'corps'), e));
    },
    stade(s) {
      get().voir('loupe-organes');
      mod((x) => N.changerStade(x, s));
    },
    corriger(c) {
      const i = N.INFO_EFFET[m().effet];
      if (m().stade === 0) return dire('Fais d’abord avancer le temps : rien n’a encore changé.', 'attention');
      if (c !== i.remede) return dire('Ce choix ne corrige pas le problème. Cherche l’aliment qui convient.', 'attention');
      mod((x) => N.corriger(x, c));
      dire(i.explication);
    },
  };
}
