// Gestes de l'élève : ranger des jetons en lignes (division euclidienne), ou poser des carreaux
// carrés sur un sol (diviseurs communs).
import * as D from '@/lab-engine/models/diviseurs/modele';

export function creerInteractions(store) {
  const get = () => store.getState();
  const d = () => get().montage;
  const dire = (t, n = 'info') => get().annoncer(n, t);
  return {
    voir(id) {
      get().voir(id);
      get().ui({ selection: id });
    },
    scene(s) {
      get().voir(s === 'jetons' ? 'jetons' : 'sol-carrelage');
      get().modifier((m) => D.changerScene(m, s));
    },
    regler(k, v) {
      get().voir(d().scene === 'jetons' ? 'jetons' : k === 'c' ? 'carreaux-carres' : 'sol-carrelage');
      get().modifier((m) => D.regler(m, k, v));
      const x = d();
      if (x.scene === 'jetons' && (k === 'colonnes' || k === 'n')) {
        const r = D.rangement(x);
        if (r.rectangle) dire(`Rectangle de ${r.lignes} ligne(s) de ${x.colonnes} : ${x.colonnes} divise ${x.n}.`, 'succes');
      }
      if (x.scene === 'carrelage' && k === 'c' && D.carrelage(x).exact) dire(`Les carreaux de ${x.c} cm tombent juste sur les deux côtés.`, 'succes');
    },
    pas(k, delta) {
      this.regler(k, d()[k] + delta);
    },
    sol(i) {
      const [L, l] = D.SOLS[i] ?? D.SOLS[0];
      get().voir('sol-carrelage');
      get().modifier((m) => D.regler(D.regler(m, 'L', L), 'l', l));
    },
  };
}
