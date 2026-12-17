// Gestes de l'élève sur le réseau alimentaire : toucher le mangé puis le mangeur, effacer les
// flèches, choisir une situation ou agir sur une population, faire passer les saisons.
import * as R from '@/lab-engine/models/reseau/modele';

const moinsDeMouvement = () => typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

export function creerInteractions(store) {
  const get = () => store.getState();
  const r = () => get().montage;
  let minuterie = null;
  const arreter = () => {
    if (minuterie) clearInterval(minuterie);
    minuterie = null;
    if (get().extra?.lecture) get().ui({ extra: { ...get().extra, lecture: false } });
  };
  const bilanSaison = () => {
    const x = r();
    if (!x.action) return;
    const t = R.trajectoire(x.action, x.saison);
    const p = t[t.length - 1];
    const disparus = R.ETRES.filter((e) => e.id !== x.action.cible && p[e.id] <= 0 && t[0][e.id] > 0).map((e) => e.nom.toLowerCase());
    const baisses = R.ETRES.filter((e) => e.id !== x.action.cible && p[e.id] > 0 && R.variation(p[e.id]) <= -15).map((e) => `${e.nom.toLowerCase()} ${R.variation(p[e.id])} %`);
    const hausses = R.ETRES.filter((e) => e.id !== x.action.cible && R.variation(p[e.id]) >= 15).map((e) => `${e.nom.toLowerCase()} +${R.variation(p[e.id])} %`);
    const morceaux = [disparus.length ? `disparu(s) : ${disparus.join(', ')}` : '', baisses.length ? `en baisse : ${baisses.join(', ')}` : '', hausses.length ? `en hausse : ${hausses.join(', ')}` : ''].filter(Boolean);
    get().annoncer(disparus.length ? 'attention' : 'info', `Saison ${x.saison} : ${morceaux.join(' ; ') || 'les autres populations bougent peu'}.`);
  };
  return {
    voir(id) {
      get().voir(id);
      get().ui({ selection: id });
    },
    toucher(id) {
      get().voir('cartes-savane');
      const avant = r().fleches.length;
      get().modifier((m) => R.toucher(m, id));
      const x = r();
      if (x.refus) get().annoncer('attention', x.refus);
      else if (x.fleches.length > avant) {
        get().voir('fleches');
        const f = x.fleches[x.fleches.length - 1];
        const t = R.relation(f.de, f.vers);
        get().annoncer(
          'succes',
          t === 'decomposition'
            ? `${R.nom(f.de)} → Décomposeurs : les restes (cadavres, excréments, feuilles mortes) sont décomposés.`
            : t === 'mineraux'
              ? `Décomposeurs → ${R.nom(f.vers)} : ils rendent au sol des sels minéraux, utilisés par le végétal.`
              : `${R.nom(f.de)} → ${R.nom(f.vers)} : ${R.nom(f.de)} est mangé par ${R.nom(f.vers)}.`,
        );
      }
    },
    effacer() {
      get().modifier(R.effacerFleches);
    },
    perturber(p) {
      arreter();
      get().voir('compteur-populations');
      get().modifier((m) => R.perturber(m, p));
      if (p) {
        const e = R.effets(p);
        const a = R.PERTURBATIONS[p].action;
        get().annoncer(
          e.prives.length ? 'attention' : 'info',
          a.type !== 'disparition'
            ? `${R.PERTURBATIONS[p].titre} : fais passer les saisons pour voir l’effet sur les autres populations.`
            : e.prives.length
              ? `Plus de nourriture pour : ${e.prives.map(R.nom).join(', ')}. Fais passer les saisons.`
              : 'Tous les animaux trouvent encore de quoi manger : le réseau compense. Fais passer les saisons.',
        );
      }
    },
    agir(cible, type) {
      arreter();
      get().voir('compteur-populations');
      if (!cible || !type) {
        get().modifier((m) => R.agir(m, null));
        return;
      }
      get().modifier((m) => R.agir(m, { cible, type }));
      const e = R.effetsAction({ cible, type });
      get().annoncer(
        e.prives.length ? 'attention' : 'info',
        `${R.nom(cible)} : ${R.NOM_ACTION[type]}.${e.prives.length ? ` Plus de nourriture pour : ${e.prives.map(R.nom).join(', ')}.` : ''} Fais passer les saisons.`,
      );
    },
    saisons(n) {
      if (!r().action) {
        get().annoncer('info', 'Choisis d’abord une situation ou une action sur une population.');
        return;
      }
      arreter();
      get().modifier((m) => R.avancer(m, n));
      bilanSaison();
    },
    lancer() {
      if (!r().action) {
        get().annoncer('info', 'Choisis d’abord une situation ou une action sur une population.');
        return;
      }
      if (minuterie) {
        arreter();
        return;
      }
      if (r().saison >= R.SAISONS_MAX) get().modifier((m) => ({ ...m, saison: 0 }));
      if (moinsDeMouvement()) {
        get().modifier((m) => R.avancer(m, R.SAISONS_MAX));
        bilanSaison();
        return;
      }
      get().ui({ extra: { ...get().extra, lecture: true } });
      minuterie = setInterval(() => {
        get().modifier((m) => R.avancer(m, 1));
        if (r().saison >= R.SAISONS_MAX) {
          arreter();
          bilanSaison();
        }
      }, 700);
    },
    /** Approcher la caméra d'un être vivant pour l'observer de près. */
    observer(id) {
      const ex = get().extra ?? {};
      get().ui({ extra: { ...ex, observe: id, vol: (ex.vol ?? 0) + 1 } });
    },
    revenir() {
      arreter();
      get().modifier((m) => ({ ...m, saison: 0 }));
    },
  };
}
