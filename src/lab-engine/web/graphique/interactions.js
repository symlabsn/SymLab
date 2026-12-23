// Gestes de l'élève : mesurer la plaque, ouvrir le robinet, saisir son tableau, puis placer, faire
// glisser, annoter ou retirer des points.
import * as G from '@/lab-engine/models/graphique/modele';

const SCENE = { 'plaque-carree': 'carre', 'robinet-recipients': 'bassin', 'feuille-valeurs': 'libre' };
const OBJET = { carre: 'plaque-carree', bassin: 'robinet-recipients', libre: 'feuille-valeurs' };
const fr = (x) => String(x).replace('.', ',');
const nombre = (t) => {
  const n = Number(String(t).replace(',', '.').replace('−', '-').trim());
  return String(t).trim() === '' ? NaN : n;
};

export function creerInteractions(store) {
  const get = () => store.getState();
  const g = () => get().montage;
  const dire = (t, n = 'info') => get().annoncer(n, t);
  const changer = (f) => get().modifier(f);
  const choisir = (x) => get().ui({ extra: { ...get().extra, point: x } });
  const essayer = (v) => {
    if (!v.ok) {
      dire(v.raison, 'attention');
      return false;
    }
    changer(() => v.g);
    return true;
  };
  const verifier = (x) => {
    const s = G.serieCourante(g());
    const p = g().points[s].find((q) => q.x === x);
    if (p && !G.juste(s, p)) dire(`(${fr(p.x)} ; ${fr(p.y)}) ne correspond pas au tableau : relis la colonne ${fr(p.x)}.`, 'attention');
  };
  const api = {
    voir(id) {
      get().voir(id);
      get().ui({ selection: id });
      if (SCENE[id]) {
        if (SCENE[id] !== g().scene) choisir(null);
        changer((m) => G.allerScene(m, SCENE[id]));
      }
    },
    scene: (s) => api.voir(OBJET[s]),
    cote(c) {
      get().voir('plaque-carree');
      changer((m) => G.reglerCote(m, c));
    },
    pas: (k) => api.cote(g().cote + k * G.COTE.pas),
    grandeur(x) {
      get().voir('repere-gradue');
      choisir(null);
      changer((m) => G.choisirGrandeur(m, x));
    },
    recipient(r) {
      choisir(null);
      changer((m) => G.choisirRecipient(m, r));
      dire({ fut: 'Fût vide, à bords droits.', entame: `Le même fût, avec déjà ${G.FUT.depart} cm d’eau.`, bassine: 'Bassine vide, plus large en haut qu’en bas.' }[r]);
    },
    couler() {
      get().voir('robinet-recipients');
      if (g().minutes >= G.MINUTES) {
        dire('Six minutes : le relevé est terminé, « Vider » recommence.', 'attention');
        return;
      }
      changer((m) => G.couler(m, 1));
    },
    vider: () => changer((m) => G.vider(m)),
    pasY(p) {
      get().voir('repere-gradue');
      changer((m) => G.choisirPas(m, p));
    },
    pasX(p) {
      get().voir('repere-gradue');
      changer((m) => G.choisirPasX(m, p));
    },
    relier: () => changer((m) => G.relier(m)),
    placer(tx, ty) {
      get().voir('repere-gradue');
      const x = nombre(tx);
      if (!essayer(G.placer(g(), x, nombre(ty)))) return false;
      choisir(x);
      verifier(x);
      return true;
    },
    /** Toucher le quadrillage : le point se pose sur la graduation la plus proche. */
    poser(p) {
      const v = G.viser(g(), p.x, p.y);
      api.placer(v.x, v.y);
    },
    glisser(x0, p) {
      const v = G.viser(g(), p.x, p.y);
      changer((m) => G.deplacer(m, x0, p.x, p.y));
      const s = G.serieCourante(g());
      const x = g().points[s].some((q) => q.x === v.x && q.y === v.y) ? v.x : x0;
      choisir(x);
      verifier(x);
    },
    choisir,
    annoter(x, note) {
      changer((m) => G.annoter(m, x, note));
    },
    retirer(x) {
      const s = G.serieCourante(g());
      changer((m) => ({ ...m, points: { ...m.points, [s]: m.points[s].filter((p) => p.x !== x) } }));
      choisir(null);
    },
    effacer() {
      choisir(null);
      changer((m) => G.effacerPoints(m));
    },
    saisir(i, k, t) {
      const v = nombre(t);
      changer((m) => G.saisir(m, i, k, Number.isFinite(v) ? v : null));
    },
    nommer: (k, t) => changer((m) => G.nommer(m, k, t)),
    generer() {
      get().voir('repere-gradue');
      if (essayer(G.generer(g()))) dire(`${g().points.libre.length} points : chaque colonne du tableau en donne un.`, 'succes');
    },
  };
  return api;
}
