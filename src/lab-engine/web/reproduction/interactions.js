// Gestes de l'élève : observer les caractères et noter les sexes, réunir les gamètes, avancer dans
// les jours, toucher les structures, ranger les étapes d'un cycle.
import * as R from '@/lab-engine/models/reproduction/modele';

export const OUTILS = { couples: 'couples-animaux', fecondation: 'gametes-geants', developpement: { poule: 'couveuse-mirage', vache: 'vache-gestante', criquet: 'terrarium-criquets' }, frise: 'cycles-maquettes' };
const outilDe = (poste, espece) => (poste === 'developpement' ? OUTILS.developpement[espece] : OUTILS[poste]);
export function creerInteractions(store) {
  const get = () => store.getState();
  const m = () => get().montage;
  const dire = (t, n = 'info') => get().annoncer(n, t);
  const mod = (f) => get().modifier(f);
  const plus = (x) => get().ui({ extra: { ...(get().extra ?? {}), ...x } });
  return {
    voir(id) {
      get().voir(id);
      get().ui({ selection: id });
      const cible = { 'couples-animaux': ['couples'], 'gametes-geants': ['fecondation'], 'couveuse-mirage': ['developpement', 'poule'], 'vache-gestante': ['developpement', 'vache'], 'terrarium-criquets': ['developpement', 'criquet'], 'cycles-maquettes': ['frise'] }[id];
      if (!cible) return;
      plus({ choisi: null, nommer: false });
      mod((x) => R.changerPoste(cible[1] ? R.choisirEspece(x, cible[1]) : x, cible[0]));
    },
    poste(p) {
      get().voir(outilDe(p, m().espece));
      plus({ choisi: null, nommer: false });
      mod((x) => R.changerPoste(x, p));
    },
    espece(e) {
      get().voir(outilDe(m().poste, e));
      plus({ choisi: null, nommer: false });
      mod((x) => R.choisirEspece(x, e));
    },
    indice(id) {
      get().voir('couples-animaux');
      plus({ choisi: id });
      mod((x) => R.toucherIndice(x, id));
    },
    sexe(i, s) {
      const r = m();
      const e = r.espece;
      mod((x) => R.noterSexe(x, i, s));
      const juste = R.COUPLES[e][i] === s;
      if (!juste) return dire('Regarde encore les caractères de cet animal : lequel appartient à un seul sexe ?', 'attention');
      if (R.sexeJuste(m(), e, 'a') && R.sexeJuste(m(), e, 'b')) dire(R.indicesUtiles(m(), e) >= 2 ? `Couple reconnu : ${R.COUPLES[e].noms.male} et ${R.COUPLES[e].noms.femelle}.` : 'C’est juste. Touche maintenant au moins deux caractères qui le prouvent.');
      return undefined;
    },
    // ——— Fécondation ———
    gamete(g) {
      if (m().etapes[m().espece] > 0) return;
      plus({ nommer: g });
    },
    nommer(gamete, nom) {
      if (gamete !== nom) return dire(gamete === 'ovule' ? 'Cette cellule est grosse et immobile : ce n’est pas un spermatozoïde.' : 'Ces cellules sont minuscules et nagent : ce ne sont pas des ovules.', 'attention');
      const deja = { ...(get().extra?.nommes ?? {}) };
      const e = m().espece;
      deja[e] = { ...(deja[e] ?? {}), [gamete]: true };
      plus({ nommes: deja, nommer: false });
      if (deja[e].ovule && deja[e].spermatozoide) {
        mod((x) => R.nommerGametes(x));
        dire('Les deux gamètes sont reconnus. Laisse maintenant les spermatozoïdes nager jusqu’à l’ovule.');
      }
      return undefined;
    },
    rapprocher() {
      if (R.CELLULES(m().etapes[m().espece])) return;
      if (m().etapes[m().espece] === 0) return void dire('Reconnais d’abord les deux sortes de gamètes.', 'attention');
      mod((x) => R.feconder(x));
      dire(`Un seul spermatozoïde entre et fusionne avec l’ovule : c’est la fécondation. Elle a lieu ${R.GAMETES[m().espece].lieu}.`);
    },
    diviser() {
      if (m().etapes[m().espece] < 2) return void dire('Il faut d’abord une cellule-œuf.', 'attention');
      mod((x) => R.diviser(x));
    },
    refaire() {
      plus({ nommes: { ...(get().extra?.nommes ?? {}), [m().espece]: {} } });
      mod((x) => R.refaireFecondation(x));
    },
    // ——— Développement ———
    jour(j) {
      get().voir(outilDe('developpement', m().espece));
      mod((x) => R.changerJour(x, j));
    },
    avancer(n) {
      mod((x) => R.changerJour(x, x.jours[x.espece] + n));
    },
    vue(v) {
      mod((x) => R.changerVue(x, v));
    },
    temperature(t) {
      mod((x) => R.changerTemperature(x, t));
      if (!R.couveuseBonne(m().temperature)) dire('À cette température, l’embryon s’arrête vers le 3e jour.', 'attention');
    },
    sol(t) {
      mod((x) => R.changerSol(x, t));
    },
    structure(id) {
      const s = R.STRUCTURES[m().espece].find((x) => x.id === id);
      if (!s) return;
      plus({ choisi: id });
      mod((x) => R.toucherStructure(x, id));
    },
    designer(n) {
      if (!R.mirageLisible(m())) return void dire('Trop tôt pour décider : place la lampe derrière les œufs et attends au moins le 4e jour, vers 37,5 °C.', 'attention');
      mod((x) => R.designer(x, n));
      if (n === 2) dire('Oui : l’œuf 2 reste clair, sans vaisseaux. Il n’a pas été fécondé, aucun poussin n’en sortira.');
      else dire('L’œuf 1 montre des vaisseaux et un embryon : il est fécondé.', 'attention');
    },
    // ——— Lignes du temps ———
    carte(id) {
      get().voir('cycles-maquettes');
      const r = m();
      const l = R.CYCLES[r.espece];
      if (l.findIndex((c) => c.id === id) < r.ordre[r.espece]) return;
      mod((x) => R.poserCarte(x, id));
      const n = m();
      if (n.erreurs[n.espece] > r.erreurs[r.espece]) dire(r.ordre[r.espece] ? `Pas encore. Que se passe-t-il juste après « ${l[r.ordre[r.espece] - 1].nom.toLowerCase()} » ?` : 'Pas encore. Par quoi commence la vie d’un nouvel animal ?', 'attention');
      else if (R.cycleComplet(n, n.espece)) dire('Cycle complet : les adultes peuvent se reproduire à leur tour, et tout recommence.');
    },
    melanger() {
      mod((x) => R.melanger(x));
    },
    echelle() {
      const r = m();
      if (!r.echelle && !R.ESPECES.some((e) => R.cycleComplet(r, e))) return void dire('Range d’abord au moins un cycle.', 'attention');
      mod((x) => R.basculerEchelle(x));
    },
    bilan(e, quoi, v) {
      mod((x) => R.noterBilan(x, e, quoi, v));
      if (R.BILAN[e][quoi] !== v) dire(quoi === 'mode' ? 'Où se développe l’embryon : dans un œuf pondu, ou dans le corps de la mère ?' : 'Le jeune ressemble-t-il déjà à l’adulte, ou doit-il se transformer ?', 'attention');
    },
  };
}
