// Gestes de l'élève : changer de lieu, placer le départ du pion, ajouter ou soustraire un relatif, répéter un saut,
// recommencer.
import * as S from '@/lab-engine/models/sauts/modele';

const SCENE = { 'droite-sauts': 'droite', 'pion-sauteur': 'droite', 'cabine-altitude': 'altitude', 'thermometre-froid': 'temperature' };
const OBJET = { droite: 'pion-sauteur', altitude: 'cabine-altitude', temperature: 'thermometre-froid' };

export function creerInteractions(store) {
  const get = () => store.getState();
  const x = () => get().montage;
  const dire = (t, n = 'info') => get().annoncer(n, t);
  const api = {
    voir(id) {
      get().voir(id);
      get().ui({ selection: id });
      if (SCENE[id]) get().modifier((m) => S.allerScene(m, SCENE[id]));
    },
    scene: (s) => api.voir(OBJET[s]),
    depart(t) {
      const a = S.saisir(t);
      get().voir(x().scene === 'droite' ? 'droite-sauts' : OBJET[x().scene]);
      if (a === null || Math.abs(a) > S.BORNE) {
        dire(`Écris un départ entre −${S.BORNE} et ${S.BORNE}.`, 'attention');
        return false;
      }
      get().modifier(() => S.placerDepart(x(), a));
      return true;
    },
    sauter(op, tb, tk) {
      get().voir(OBJET[x().scene]);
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
      const { mobile, plus, moins, unite } = S.SCENES[x().scene];
      const u = unite ? ` ${unite}` : '';
      dire(`${S.texteSaut(s)} : ${mobile} ${d > 0 ? plus : moins} de ${S.texteNb(Math.abs(d))}${u}${op === '−' ? ' (soustraire, c’est ajouter l’opposé)' : ''}. Arrivée : ${S.texteNb(S.arrivee(r.x))}${u}.`);
      return true;
    },
    recommencer() {
      get().modifier((m) => S.recommencer(m));
    },
  };
  return api;
}
