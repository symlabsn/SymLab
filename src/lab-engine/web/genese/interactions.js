// Gestes de l'élève : choisir les agents, laisser passer le temps, toucher les couches, changer le milieu,
// protéger le champ. Un « film » fait défiler le temps du poste ouvert.
import * as S from '@/lab-engine/models/genese/modele';
import { etape, legende } from './affichage';

export const OUTILS = { roche: 'bloc-granite', litiere: 'sacs-litiere', temps: 'bloc-genese', facteurs: 'blocs-compares', proteger: 'champ-pente' };
/** Pas du film de chaque poste : lecture, écriture, pas, maximum, durée d'un pas (ms). */
const FILM = {
  roche: [(g) => g.ansRoche, S.changerAnsRoche, 100, S.ANS_ROCHE_MAX, 420],
  litiere: [(g) => g.semaines, S.changerSemaines, 1, S.SEMAINES_MAX, 520],
  temps: [(g) => g.temps, S.changerTemps, 1, S.INSTANTS.length - 1, 1100],
  facteurs: [(g) => g.temps, S.changerTemps, 1, S.INSTANTS.length - 1, 1100],
  proteger: [(g) => g.annees, S.changerAnnees, 5, S.ANNEES_MAX, 480],
};
export function creerInteractions(store) {
  let minuterie = null;
  const get = () => store.getState();
  const m = () => get().montage;
  const dire = (t, n = 'info') => get().annoncer(n, t);
  const mod = (f) => get().modifier(f);
  const plus = (x) => get().ui({ extra: { ...(get().extra ?? {}), ...x } });
  const stop = () => {
    if (minuterie) clearInterval(minuterie);
    minuterie = null;
    if (get().extra?.film) plus({ film: false });
  };
  const aller = (p) => {
    stop();
    plus({ choisi: null, tableau: false });
    mod((x) => S.changerPoste(x, p));
  };
  /** Un geste sur un réglage arrête le film. */
  const regler = (f) => {
    stop();
    mod(f);
  };
  const temps = (i) => {
    const avant = m().temps;
    mod((x) => S.changerTemps(x, i));
    const c = get().extra?.choisi;
    if (c && !legende(m(), c)) plus({ choisi: null });
    if (m().temps > avant && m().poste === 'temps' && etape(S.ans(m())) !== etape(S.INSTANTS[avant])) dire(etape(S.ans(m())));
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
    film() {
      if (minuterie) return stop();
      const p = m().poste;
      const [lire, ecrire, pas, max, ms] = FILM[p];
      if (p === 'roche' && !m().agents.length) return dire('Choisis au moins un agent : le chaud et le froid, l’eau ou les racines.', 'attention');
      if (lire(m()) >= max) mod((x) => ecrire(x, 0));
      plus({ film: true, tableau: false });
      minuterie = setInterval(() => {
        if (m().poste !== p || lire(m()) >= max) return stop();
        const n = Math.min(max, lire(m()) + pas);
        return p === 'temps' ? temps(n) : mod((x) => ecrire(x, n));
      }, ms);
      return undefined;
    },
    legende(id) {
      if (!legende(m(), id)) return;
      plus({ choisi: id });
      mod((x) => S.toucherHorizon(x, id));
    },
    // ——— Roche ———
    agent(a) {
      regler((x) => S.basculerAgent(x, a));
      if (m().agents.includes(a)) dire(S.AGENTS.find((x) => x.id === a).texte);
    },
    ansRoche: (n) => regler((x) => S.changerAnsRoche(x, n)),
    // ——— Litière ———
    semaines: (n) => regler((x) => S.changerSemaines(x, n)),
    humidite(h) {
      const avant = m().semaines;
      regler((x) => S.changerHumidite(x, h));
      if (avant) dire('Nouvelle humidité : l’essai recommence avec 20 g de feuilles dans chaque sac.');
    },
    sac(id) {
      mod((x) => S.choisirSac(x, id));
    },
    // ——— Temps et facteurs ———
    temps(i) {
      stop();
      temps(i);
    },
    milieu(x) {
      regler((s) => S.changerMilieu(s, x));
      if (S.ecarts(m().milieu).length === 2 && !get().extra?.prevenu) {
        plus({ prevenu: true });
        dire('Deux réglages diffèrent du témoin. Pour savoir lequel agit, change un seul facteur à la fois.', 'attention');
      }
    },
    commeTemoin() {
      regler((x) => S.memeQueTemoin(x));
      plus({ prevenu: false });
    },
    // ——— Champ ———
    pratique(p) {
      regler((x) => S.basculerPratique(x, p));
      if (m().pratiques.includes(p)) dire(S.PRATIQUES.find((x) => x.id === p).texte);
    },
    annees: (n) => regler((x) => S.changerAnnees(x, n)),
    // ——— Bilan ———
    ouvrirTableau() {
      stop();
      plus({ tableau: !get().extra?.tableau });
    },
    tableau(f, v) {
      mod((x) => S.noterTableau(x, f, v));
      if (S.FACTEURS[f].reponse !== v) dire(f === 'duree' ? 'Regarde le film au poste « Le sol se forme ».' : 'Refais l’essai au poste « Changer le milieu » : ne change que ce facteur, puis avance dans le temps.', 'attention');
      else if (S.tableauJuste(m())) dire('Bilan juste : la pluie, les plantes, la pente et la durée commandent la formation du sol.');
    },
  };
}
