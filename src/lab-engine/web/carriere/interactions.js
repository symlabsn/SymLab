// Gestes de l'élève : associer une roche à son usage, choisir un site, exploiter la carrière année par année,
// prendre des précautions, puis remettre le terrain en état.
import * as S from '@/lab-engine/models/carriere/modele';
import { faible, legendesVisibles } from './affichage';

export const OUTILS = { usages: 'roches-usages', carte: 'carte-sites', carriere: 'carriere-coupe', apres: 'carriere-apres' };
const FILM = {
  carriere: [(s) => s.ans, S.changerAns, S.ANS_MAX, 520],
  apres: [(s) => s.apres, S.changerApres, S.APRES_MAX, 520],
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
  const regler = (f) => {
    stop();
    mod(f);
  };
  /** Changer le temps ; un message signale la nappe atteinte ou la concession épuisée. */
  const ans = (n) => {
    const avant = get().resultat.bilan;
    mod((x) => S.changerAns(x, n));
    const b = get().resultat.bilan;
    if (b.epuise && !avant.epuise) dire('Toute la surface autorisée est creusée. Pour extraire plus, il aurait fallu creuser plus profond.', 'attention');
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
      const [lire, ecrire, max, ms] = FILM[p];
      if (lire(m()) >= max) mod((x) => ecrire(x, 0));
      plus({ film: true, tableau: false });
      minuterie = setInterval(() => {
        if (m().poste !== p || lire(m()) >= max) return stop();
        const n = lire(m()) + 1;
        return p === 'carriere' ? ans(n) : mod((x) => ecrire(x, n));
      }, ms);
      return undefined;
    },
    // ——— Usages ———
    roche: (r) => mod((s) => S.choisirRoche(s, r)),
    objet(o) {
      const r = S.rocheDe(m().roche);
      if (o !== r.objet) return dire(`Cet objet ne vient pas de cette roche. Indice : ${r.texte}`, 'attention');
      mod((s) => S.associer(s, o));
      dire(r.texte);
      const suite = S.ROCHES.find((q) => m().usages[q.id] !== q.objet);
      if (suite) mod((s) => S.choisirRoche(s, suite.id));
      return undefined;
    },
    // ——— Carte ———
    site(id) {
      regler((s) => S.choisirSite(s, id));
      plus({ choisi: null, sites: [...new Set([...(get().extra?.sites ?? []), id])] });
    },
    // ——— Carrière ———
    extraction: (x) => regler((s) => S.changerExtraction(s, x)),
    profondeur(x) {
      const avant = m().profondeur;
      regler((s) => S.changerProfondeur(s, x));
      const n = S.site(m().site).nappe;
      if (avant <= n && m().profondeur > n) dire(`La nappe est à ${n} m : plus bas, il faut pomper l’eau sans arrêt.`, 'attention');
    },
    ans(n) {
      stop();
      ans(n);
    },
    mesure(id) {
      mod((s) => S.basculerMesure(s, id));
      if (m().mesures.includes(id)) dire(S.MESURES.find((x) => x.id === id).texte);
    },
    legende(id) {
      if (legendesVisibles(m()).some((l) => l.id === id)) plus({ choisi: get().extra?.choisi === id ? null : id });
    },
    // ——— Après ———
    avenir(a) {
      regler((s) => S.choisirAvenir(s, a));
      dire(S.AVENIRS.find((x) => x.id === a).texte);
    },
    apres: (n) => regler((s) => S.changerApres(s, n)),
    ouvrirTableau() {
      stop();
      const ouvert = !get().extra?.tableau;
      plus({ tableau: ouvert });
      if (!ouvert) return;
      const f = faible(get().resultat.notes);
      if (f) dire(`Critère à améliorer : ${f.nom.toLowerCase()}. ${f.conseil}`, 'attention');
      else dire('Plan raisonné : aucun critère n’est sacrifié. Enregistre-le.');
    },
  };
}
