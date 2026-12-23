// Gestes de l'élève : retourner la fronde, sécher le sore, faire pousser le semis, ajouter de l'eau,
// ranger le cycle, comparer spore et graine.
import * as F from '@/lab-engine/models/fougere/modele';
import { legende, pl } from './affichage';

export const OUTILS = { plante: 'fougere-bloc', sore: 'sore-geant', prothalle: 'boite-semis', fecondation: 'prothalle-geant', cycle: 'roue-fougere' };
/** Jours où l'élève s'arrête avec « Étape suivante ». */
export const ARRETS = [0, 18, 40, 65, 90, 130, 180];
export function creerInteractions(store) {
  const get = () => store.getState();
  const m = () => get().montage;
  const dire = (t, n = 'info') => get().annoncer(n, t);
  const mod = (f) => get().modifier(f);
  const plus = (x) => get().ui({ extra: { ...(get().extra ?? {}), ...x } });
  const aller = (p) => {
    plus({ choisi: null });
    mod((x) => F.changerPoste(x, p));
    if (p === 'fecondation' && !F.mature(m())) dire(`Ton prothalle a ${pl(Math.round(F.age(m().jour, m().sol)), 'jour')} de croissance : ses organes ne sont pas mûrs. Il lui en faut ${F.MUR}.`, 'attention');
  };
  /** Dit ce qui vient de changer quand on avance dans les jours. */
  const jour = (j) => {
    const avant = F.stade(m()).id;
    mod((x) => F.changerJour(x, j));
    const s = F.stade(m());
    if (m().sol < F.SOL.mort && j > 0) return dire('Le sol est trop sec : la spore ne germe pas. Augmente son humidité.', 'attention');
    if (s.id !== avant) {
      plus({ choisi: null });
      dire(`${s.nom}. ${s.texte}`);
    } else if (s.id === 'mur' && j > F.age(m().jour, m().sol) - 1 && m().fecondeLe === null && j >= 110) dire('Le prothalle est mûr, mais rien ne sort : il manque la fécondation. Va au poste « La fécondation ».', 'attention');
    return undefined;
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
      if (!F.visible(m(), id)) return void dire('Retourne d’abord la fronde : les sores sont dessous.', 'attention');
      plus({ choisi: id });
      mod((x) => F.toucher(x, id));
    },
    // ——— Plante ———
    retourner() {
      plus({ choisi: null });
      mod((x) => F.retourner(x));
      if (m().retournee) dire('Sous la fronde, des amas bruns bien rangés : ce sont les sores.');
    },
    // ——— Sore ———
    air(v) {
      const avant = F.sporangesOuverts(m().airMin);
      mod((x) => F.changerAir(x, v));
      const n = F.sporangesOuverts(m().airMin);
      if (!avant && n) dire('L’air sèche : les premiers sporanges s’ouvrent et lancent leurs spores.');
      else if (avant < F.SPORANGES && n === F.SPORANGES) dire('Tous les sporanges de ce sore sont ouverts.');
    },
    nouveauSore() {
      plus({ choisi: null });
      mod((x) => F.nouveauSore(x));
    },
    // ——— Semis ———
    jour,
    etape(sens) {
      const j = m().jour;
      const l = ARRETS.filter((x) => (sens > 0 ? x > j : x < j));
      jour(sens > 0 ? (l[0] ?? F.JOURS_MAX) : (l.at(-1) ?? 0));
    },
    sol(v) {
      const f = m().fecondeLe !== null;
      mod((x) => F.changerSol(x, v));
      if (f) dire('Nouveau semis : la fécondation est à refaire.');
    },
    dessous() {
      plus({ choisi: null });
      mod((x) => F.retournerProthalle(x));
      if (m().dessous && !F.mature(m())) dire('Le prothalle est encore trop jeune : ses organes ne sont pas visibles.', 'attention');
    },
    // ——— Fécondation ———
    gouttes(n) {
      const avant = F.feconde(m());
      mod((x) => F.changerGouttes(x, n));
      const f = m();
      if (!F.mature(f)) return void (n > 0 && dire('Les organes ne sont pas mûrs : l’eau ne suffit pas. Attends le jour 60 en sol humide.', 'attention'));
      if (!avant && F.feconde(f)) dire('Les gamètes mâles nagent jusqu’au col. L’un d’eux rejoint le gamète femelle : une cellule-œuf se forme.');
      else if (f.gouttes === 1 && !F.feconde(f)) dire('Les gamètes mâles sortent, mais la goutte ne va pas jusqu’à l’organe femelle : ils ne peuvent pas l’atteindre.', 'attention');
      return undefined;
    },
    murir() {
      mod((x) => F.changerJour(x.sol < F.SOL.lent ? F.changerSol(x, 80) : x, F.MUR));
      dire('Jour 60, sol humide : les organes du prothalle sont mûrs.');
    },
    nouveauProthalle() {
      mod((x) => F.nouveauProthalle(x));
    },
    // ——— Cycle ———
    carte(id) {
      const n = m().erreurs;
      mod((x) => F.poserEtape(x, id));
      if (m().erreurs > n) dire(['On commence par la fougère adulte : que porte-t-elle sous ses frondes ?', 'Les sores sont mûrs : que lancent-ils ?', 'La spore tombe sur un sol humide : que fait-elle ?', 'Le filament vert s’élargit : que devient-il ?', 'Le prothalle est mûr et il pleut : que se passe-t-il dans l’eau ?', 'La cellule-œuf se divise : que donne-t-elle ?'][m().ordre], 'attention');
      else if (F.cycleComplet(m())) dire('Le cycle est complet : la jeune fougère portera à son tour des sores.');
    },
    melanger() {
      mod((x) => F.melanger(x));
    },
    tableau(l, qui, v) {
      mod((x) => F.noterTableau(x, l, qui, v));
      const c = F.COMPARAISON[l];
      if (c[qui] !== v) dire({ cellules: 'La spore est une cellule isolée ; la graine contient déjà une petite plante.', reserves: 'La spore est minuscule. Pense à ce que tu manges dans une graine de niébé.', origine: 'La graine vient d’un ovule fécondé. La spore se forme dans un sporange, sans gamètes.', donne: 'Regarde ce qui sort de la spore, au poste « Le semis ».' }[l], 'attention');
      else if (F.tableauJuste(m())) dire('Tableau juste : la spore est une cellule sans réserves, la graine contient un embryon et des réserves.');
    },
  };
}
