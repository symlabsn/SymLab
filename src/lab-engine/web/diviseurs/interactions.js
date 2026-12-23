// Gestes de l'élève : ranger des oranges, marquer des multiples, couper un nombre en facteurs,
// carreler un plateau, faire avancer l'heure à la gare routière.
import * as D from '@/lab-engine/models/diviseurs/modele';

const SCENE = { jetons: 'jetons', 'grille-nombres': 'grille', 'arbre-facteurs': 'facteurs', 'sol-carrelage': 'carrelage', 'carreaux-carres': 'carrelage', 'cars-rapides': 'cars' };
const OBJET = { jetons: 'jetons', grille: 'grille-nombres', facteurs: 'arbre-facteurs', carrelage: 'sol-carrelage', cars: 'cars-rapides' };

export function creerInteractions(store) {
  const get = () => store.getState();
  const d = () => get().montage;
  const dire = (t, n = 'info') => get().annoncer(n, t);
  const changer = (f) => get().modifier(f);
  const api = {
    voir(id) {
      get().voir(id);
      get().ui({ selection: id });
      if (SCENE[id]) changer((m) => D.changerScene(m, SCENE[id]));
    },
    scene: (s) => api.voir(OBJET[s]),
    regler(k, v) {
      const x0 = d();
      changer((m) => D.regler(m, k, v));
      const x = d();
      if (x.scene === 'jetons' && (k === 'colonnes' || k === 'n')) {
        const r = D.rangement(x);
        if (r.rectangle) dire(`Rectangle de ${r.lignes} ligne${r.lignes > 1 ? 's' : ''} de ${x.colonnes} : ${x.colonnes} divise ${x.n}.`, 'succes');
      }
      if (x.scene === 'carrelage' && k === 'c' && D.carrelage(x).exact) dire(`Les carreaux de ${x.c} cm tombent juste sur les deux côtés.`, 'succes');
      if (k === 'minute' && x.minute !== x0.minute && x.minute > 0 && D.departs(x).ensemble) dire(`${D.heure(x.minute)} : les deux cars partent ensemble, ${x.minute} est un multiple de ${x.a} et de ${x.b}.`, 'succes');
    },
    pas(k, delta) {
      api.regler(k, d()[k] + delta);
    },
    sol(i) {
      const [L, l] = D.SOLS[i] ?? D.SOLS[0];
      changer((m) => D.regler(D.regler(m, 'L', L), 'l', l));
    },
    // Grille
    table: (k) => changer((m) => D.basculerTable(m, k)),
    crible: (oui) => changer((m) => D.basculerCrible(m, oui)),
    // Arbre de facteurs
    choisirNoeud(id) {
      const n = d().noeuds[id];
      if (!n || n.enfants) return;
      if (D.estPremier(n.v)) return dire(`${n.v} est un nombre premier : on ne peut plus le couper.`);
      changer((m) => ({ ...m, noeud: id }));
    },
    couper(k) {
      const m = d();
      const n = m.noeuds[m.noeud];
      if (!n || n.enfants) return;
      if (n.v === k || D.estPremier(n.v)) return dire(`${n.v} est premier : c’est le bout de la branche.`);
      if (n.v % k) return dire(`${k} ne divise pas ${n.v} : ${n.v} = ${k} × ${Math.floor(n.v / k)} + ${n.v % k}.`, 'attention');
      changer((x) => D.couper(x, m.noeud, k));
      const y = d();
      if (D.fini(y)) dire(`Arbre terminé : ${y.noeuds[0].v} = ${D.produit(D.feuilles(y).map((f) => f.v))}.`, 'succes');
    },
    recommencer: () => changer((m) => D.regler(m, 'nombre', m.noeuds[0].v)),
    // Gare routière
    prochain(ligne) {
      const m = d();
      const t = ligne === 'A' ? D.prochain(m.a, m.minute) : ligne === 'B' ? D.prochain(m.b, m.minute) : Math.min(D.prochain(m.a, m.minute), D.prochain(m.b, m.minute));
      api.regler('minute', t);
    },
    lignes(i) {
      const [a, b] = D.LIGNES[i] ?? D.LIGNES[0];
      changer((m) => ({ ...m, a, b, minute: 0 }));
    },
  };
  return api;
}
