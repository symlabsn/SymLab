// Gestes de l'élève : régler la rivière et lâcher les grains, user un grain, empiler puis enfouir des couches,
// tester cinq roches et trouver leur origine.
import * as S from '@/lab-engine/models/sediments/modele';
import { etapeEnfouissement, legende } from './affichage';

export const OUTILS = { voyage: 'riviere-coupee', grains: 'vitrine-grains', bassin: 'bassin-coupe', roches: 'cinq-roches' };
/** Film des postes « grains » et « bassin » : lecture, écriture, pas, maximum, durée d'un pas (ms). */
const FILM = {
  grains: [(s) => s.km, S.changerKm, 20, S.DISTANCE_MAX, 260],
  bassin: [(s) => s.enfoui, S.enfouir, 100, S.ENFOUISSEMENT_MAX, 330],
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
    plus({ choisi: null, tableau: false, sable: null });
    mod((x) => S.changerPoste(x, p));
  };
  const regler = (f) => {
    stop();
    mod(f);
  };
  const enfouir = (v) => {
    if (!m().pile.length) return dire('Le bassin est vide : fais d’abord tomber au moins une couche.', 'attention');
    const avant = m().enfoui;
    mod((x) => S.enfouir(x, v));
    if (m().enfoui > avant && etapeEnfouissement(avant) !== etapeEnfouissement(m().enfoui)) dire(etapeEnfouissement(m().enfoui));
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
    film() {
      if (minuterie) return stop();
      const p = m().poste;
      if (!FILM[p]) return undefined;
      const [lire, ecrire, pas, max, ms] = FILM[p];
      if (p === 'bassin' && !m().pile.length) return enfouir(0);
      if (lire(m()) >= max) mod((x) => ecrire(x, 0));
      plus({ film: true, tableau: false });
      minuterie = setInterval(() => {
        if (m().poste !== p || lire(m()) >= max) return stop();
        const n = Math.min(max, lire(m()) + pas);
        return p === 'bassin' ? enfouir(n) : mod((x) => ecrire(x, n));
      }, ms);
      return undefined;
    },
    // ——— Rivière ———
    riviere: (x) => mod((s) => S.changerRiviere(s, x)),
    commeDepart: () => mod((s) => S.changerRiviere(s, S.COURS)),
    lacher() {
      mod(S.lacher);
      dire('Les grains partent de la montagne. Chacun s’arrête là où l’eau devient trop lente pour le porter.');
    },
    suivre: (g) => mod((s) => S.suivre(s, g)),
    // ——— Grains ———
    agent(a) {
      regler((s) => S.changerAgent(s, a));
      dire(a === 'eau' ? 'Un grain neuf part dans la rivière.' : 'Un grain neuf part avec le vent.');
    },
    km: (v) => regler((s) => S.changerKm(s, v)),
    sable(id) {
      stop();
      plus({ sable: get().extra?.sable === id ? null : id });
    },
    nommer(id, t) {
      const q = S.SABLES.find((x) => x.id === id);
      mod((s) => S.nommerSable(s, id, t));
      if (t !== q.reponse) return dire(`Regarde encore ce sable. ${q.indice}`, 'attention');
      return dire(`Juste : c’est le ${q.nom.toLowerCase()}. ${S.TYPES_GRAIN[t].texte}`);
    },
    // ——— Bassin ———
    deposer(t) {
      if (m().enfoui > 0) return dire('Le bassin est enfoui. Ramène la profondeur à 0, ou vide le bassin, pour ajouter une couche.', 'attention');
      if (m().pile.length >= S.COUCHES_MAX) return dire(`Le bassin est plein : ${S.COUCHES_MAX} couches au plus.`, 'attention');
      plus({ choisi: null });
      mod((s) => S.deposer(s, t));
      return dire(S.couche(t).texte);
    },
    retirer() {
      if (m().enfoui > 0) return dire('Ramène d’abord la profondeur à 0.', 'attention');
      plus({ choisi: null });
      return mod(S.retirer);
    },
    vider() {
      stop();
      plus({ choisi: null });
      mod(S.viderBassin);
    },
    enfouir(v) {
      stop();
      enfouir(v);
    },
    legende(id) {
      if (legende(m(), get().resultat, id)) plus({ choisi: get().extra?.choisi === id ? null : id });
    },
    // ——— Roches ———
    roche(r) {
      plus({ joue: 0 });
      mod((s) => S.choisirRoche(s, r));
    },
    test(t) {
      plus({ joue: (get().extra?.joue ?? 0) + 1, tableau: false });
      mod((s) => S.tester(s, t));
    },
    ouvrirTableau() {
      stop();
      plus({ tableau: !get().extra?.tableau });
    },
    dire(r, o) {
      mod((s) => S.dire(s, r, o));
      const q = S.roche(r);
      if (o !== q.origine) dire(`Pas encore. ${q.formation}`, 'attention');
      else if (S.originesJustes(m())) dire('Bilan juste : trois origines, cinq roches bien rangées.');
    },
  };
}
