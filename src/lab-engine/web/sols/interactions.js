// Gestes de l'élève : toucher les couches, agiter les bocaux, composer une terre, verser l'eau, comparer.
import * as S from '@/lab-engine/models/sols/modele';
import { NOM_ECHANTILLON, duree, legende } from './affichage';

export const OUTILS = { profil: 'bloc-sol', bocal: 'bocaux-sols', texture: 'cube-terre', eau: 'colonnes-sols' };
export function creerInteractions(store) {
  const get = () => store.getState();
  const m = () => get().montage;
  const dire = (t, n = 'info') => get().annoncer(n, t);
  const mod = (f) => get().modifier(f);
  const plus = (x) => get().ui({ extra: { ...(get().extra ?? {}), ...x } });
  const aller = (p) => {
    plus({ choisi: null, tableau: false });
    mod((x) => S.changerPoste(x, p));
  };
  const temps = (i) => {
    if (!m().verse) return void dire('Verse d’abord l’eau sur les colonnes.', 'attention');
    const avant = S.minutes(m());
    mod((x) => S.changerTemps(x, i));
    const t = S.minutes(m());
    const c = (id) => S.colonne(S.composition(m(), id), t);
    if (avant < 10 && t >= 10 && c('dior').finie) dire('Le sol dior a déjà laissé filer presque toute l’eau. Celle du hollaldé attend encore en surface.');
    else if (avant < 60 && t >= 60) dire('Une heure plus tard, le bécher du hollaldé est toujours vide.');
    else if (avant < 240 && t >= 240) dire('L’eau sort enfin du hollaldé, après plus de 3 heures.');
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
      if (!legende(m(), id)) return;
      plus({ choisi: id });
      if (m().poste === 'profil') mod((x) => S.toucherHorizon(x, id));
    },
    // ——— Profils ———
    sol(id) {
      plus({ choisi: null });
      mod((x) => S.choisirSol(x, id));
    },
    vue(v) {
      mod((x) => S.changerVue(x, x.vue === v ? 'naturel' : v));
      if (m().vue === 'eau') dire('Plus le bleu est foncé, plus la couche contient d’eau.');
      if (m().vue === 'humus') dire('Plus le brun est foncé, plus la couche contient d’humus.');
    },
    // ——— Échantillons ———
    echantillon(id) {
      plus({ choisi: null });
      mod((x) => S.poserEchantillon(x, id));
    },
    melange(x) {
      const avant = S.toucher(m().melange);
      const eau = m().verse;
      mod((s) => S.changerMelange(s, x));
      const n = S.toucher(m().melange);
      if (n !== avant && m().poste === 'texture') dire(S.TOUCHERS[n].texte);
      if (eau && m().poste === 'eau') dire('Nouveau mélange : les colonnes sont remplies de terre sèche. Verse l’eau.');
    },
    // ——— Bocaux ———
    agiter() {
      mod((x) => S.agiter(x));
      dire('Tout est mélangé. Laisse maintenant reposer les bocaux.');
    },
    instant(i) {
      const avant = m().instant;
      mod((x) => S.changerInstant(x, i));
      const n = m().instant;
      if (n === avant) return;
      const t = ['', 'En 5 secondes, les sables sont déjà au fond.', '', '', 'Les limons se sont déposés. L’eau reste trouble : les argiles flottent encore.', '', '', 'L’eau est claire : même les argiles sont tombées. Lis l’épaisseur de chaque couche.'][n];
      if (t && n > avant) dire(t);
    },
    // ——— Infiltration ———
    verser() {
      if (m().verse) return;
      mod((x) => S.verser(x));
      dire(`${S.EAU_VERSEE} mL d’eau sur chaque colonne. Avance dans le temps.`);
    },
    temps,
    attendre(sens) {
      temps(m().temps + sens);
    },
    vider() {
      mod((x) => S.viderColonnes(x));
    },
    // ——— Tableau ———
    ouvrirTableau() {
      plus({ tableau: !get().extra?.tableau });
    },
    tableau(l, sol, v) {
      mod((x) => S.noterTableau(x, l, sol, v));
      if (S.TABLEAU[l].reponse[sol] !== v)
        dire(
          {
            toucher: `Regarde le ${NOM_ECHANTILLON[sol]} au poste « La texture » : que devient-il quand on le roule ?`,
            passe: 'Compare les trois colonnes au bout de 10 minutes.',
            garde: 'Regarde ce qui manque dans le bécher quand l’eau a fini de couler : c’est l’eau gardée par la terre.',
            culture: 'Regarde la plante posée sur chaque bloc, au poste « Les profils ».',
          }[l],
          'attention',
        );
      else if (S.tableauJuste(m())) dire('Tableau juste : chaque sol a ses qualités, et ses cultures.');
    },
    duree,
  };
}
