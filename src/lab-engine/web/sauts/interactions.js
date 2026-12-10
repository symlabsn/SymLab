// Gestes de l'élève : placer le départ du pion, ajouter ou soustraire un relatif, répéter un saut,
// recommencer.
import * as S from '@/lab-engine/models/sauts/modele';

export function creerInteractions(store) {
  const get = () => store.getState();
  const x = () => get().montage;
  const dire = (t, n = 'info') => get().annoncer(n, t);
  return {
    voir(id) {
      get().voir(id);
      get().ui({ selection: id });
    },
    depart(t) {
      const a = S.saisir(t);
      get().voir('droite-sauts');
      if (a === null || Math.abs(a) > S.BORNE) {
        dire(`Écris un départ entre −${S.BORNE} et ${S.BORNE}.`, 'attention');
        return false;
      }
      get().modifier(() => S.placerDepart(x(), a));
      return true;
    },
    sauter(op, tb, tk) {
      get().voir('pion-sauteur');
      const b = S.saisir(tb);
      const k = op === '×' ? S.saisir(tk) : undefined;
      if (b === null || (op === '×' && k === null)) {
        dire('Écris un nombre (par exemple −2,5).', 'attention');
        return false;
      }
      const r = S.sauter(x(), { op, b, ...(op === '×' ? { k } : {}) });
      if (r.refus) {
        dire(r.refus, 'attention');
        return false;
      }
      get().modifier(() => r.x);
      const s = r.x.sauts[r.x.sauts.length - 1];
      const d = S.deplacement(s) / 10;
      dire(`${S.texteSaut(s)} : le pion se déplace de ${S.texteNb(Math.abs(d))} vers la ${d > 0 ? 'droite' : 'gauche'}${op === '−' ? ' (soustraire, c’est ajouter l’opposé)' : ''}. Il est en ${S.texteNb(S.arrivee(r.x))}.`);
      return true;
    },
    recommencer() {
      get().modifier((m) => S.recommencer(m));
    },
  };
}
