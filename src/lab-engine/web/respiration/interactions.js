// Gestes de l'élève : suivre le dioxygène, noter l'organe, compter les mouvements, régler une
// surface d'échange, laisser passer le temps dans l'enceinte.
import * as R from '@/lab-engine/models/respiration/modele';

const POSTE = { animaux: 'animaux-transparents', surfaces: 'surfaces-geantes', enceinte: 'enceinte-respiration' };
export function creerInteractions(store) {
  const get = () => store.getState();
  const m = () => get().montage;
  const dire = (t, n = 'info') => get().annoncer(n, t);
  const mod = (f) => get().modifier(f);
  return {
    voir(id) {
      get().voir(id);
      get().ui({ selection: id });
      const p = { 'animaux-transparents': 'animaux', 'fiche-respiration': 'animaux', 'compteur-souffle': 'animaux', 'surfaces-geantes': 'surfaces', 'enceinte-respiration': 'enceinte' }[id];
      if (p) mod((x) => R.changerPoste(x, p));
    },
    poste(p) {
      get().voir(POSTE[p]);
      mod((x) => R.changerPoste(x, p));
    },
    animal(a) {
      get().voir('animaux-transparents');
      get().ui({ extra: { ...(get().extra ?? {}), lieu: null, compteur: null } });
      mod((x) => R.choisirAnimal(x, a));
    },
    transparent() {
      mod((x) => R.rendreTransparent(x, !x.transparent));
    },
    lieu(id) {
      get().voir('animaux-transparents');
      const r = m();
      const i = R.INFO[r.animal];
      get().ui({ extra: { ...(get().extra ?? {}), lieu: id } });
      const deja = i.trajet.findIndex((l) => l.id === id);
      if (deja >= 0 && deja < r.trajets[r.animal]) return undefined;
      if (R.prochain(r)?.id === id) {
        mod((x) => R.toucherLieu(x, id));
        if (R.trajetComplet(m(), r.animal)) dire(`Trajet complet. ${i.bilan} Note l’organe sur la fiche.`);
        return undefined;
      }
      const piege = i.pieges.find((l) => l.id === id);
      if (piege) return dire(piege.texte, 'attention');
      return dire(`Pas encore : avant d’arriver là, le dioxygène passe par un autre endroit.`, 'attention');
    },
    recommencer() {
      get().ui({ extra: { ...(get().extra ?? {}), lieu: null } });
      mod((x) => R.recommencerTrajet(x));
    },
    noter(o) {
      get().voir('fiche-respiration');
      const r = m();
      if (!R.trajetComplet(r, r.animal)) return dire('Suis d’abord le trajet du dioxygène jusqu’au bout.', 'attention');
      mod((x) => R.noterOrgane(x, o));
      if (!R.ficheJuste(m(), r.animal)) return dire(`Regarde encore ${R.INFO[r.animal].article} : où le dioxygène quitte-t-il l’air ou l’eau pour entrer dans le corps ?`, 'attention');
      return undefined;
    },
    effort(oui) {
      get().ui({ extra: { ...(get().extra ?? {}), compteur: null } });
      mod((x) => R.changerEffort(x, oui));
    },
    temperature(t) {
      get().ui({ extra: { ...(get().extra ?? {}), compteur: null } });
      mod((x) => R.changerTemperature(x, t));
    },
    /** Lance le chronomètre de 15 s ; `compteur` = { reste, n } vit dans l'état d'affichage. */
    demarrer() {
      get().voir('compteur-souffle');
      if (R.rythmeRespiratoire(m().animal, m()) === 0) return dire('Aucun mouvement visible : le ver échange les gaz par toute sa peau, sans bouger.');
      get().ui({ extra: { ...(get().extra ?? {}), compteur: { reste: R.DUREE_COMPTE, n: 0 } } });
      return undefined;
    },
    plusUn() {
      const c = get().extra?.compteur;
      if (c && c.reste > 0) get().ui({ extra: { ...get().extra, compteur: { ...c, n: c.n + 1 } } });
    },
    /** Le temps passe (dt en secondes de la scène). À zéro, le compte est noté et vérifié. */
    avancer(dt) {
      const c = get().extra?.compteur;
      if (!c || c.reste <= 0) return;
      const reste = Math.max(0, c.reste - dt);
      get().ui({ extra: { ...get().extra, compteur: { ...c, reste } } });
      if (reste > 0) return;
      const r = m();
      mod((x) => R.noterCompte(x, c.n));
      const cle = R.cleCompte(r);
      const parMin = R.rythmeNote(m(), cle);
      if (parMin === null) dire(`Tu as compté ${c.n} mouvements : ce n’est pas ce que l’on voit. Recommence, au ralenti si c’est trop rapide.`, 'attention');
      else dire(`${c.n} mouvements en 15 secondes : ${c.n} × 4 = ${parMin} par minute.`);
    },
    surface(s) {
      get().voir('surfaces-geantes');
      mod((x) => R.choisirSurface(x, s));
    },
    regler(plus) {
      get().voir('surfaces-geantes');
      mod((x) => R.reglerSurface(x, plus));
    },
    milieu(v) {
      get().voir('surfaces-geantes');
      mod((x) => R.reglerSurface(x, { milieu: v }));
      const s = m().surface;
      if (v !== R.INFO_SURFACE[s].milieux[0]) dire(R.INFO_SURFACE[s].autre, 'attention');
    },
    remettre() {
      mod((x) => R.remettreSurface(x));
    },
    contenu(c) {
      get().voir('enceinte-respiration');
      mod((x) => R.choisirContenu(x, c));
    },
    attendre() {
      get().voir('enceinte-respiration');
      const r = m();
      if (R.securite(r.contenu, r.minutes[r.contenu], r.temperature)) return dire('Le dioxygène est trop bas : aère d’abord l’aquarium.', 'attention');
      mod((x) => R.attendre(x));
      const n = m();
      if (R.securite(n.contenu, n.minutes[n.contenu], n.temperature)) dire('3 mg/L : le poisson va manquer de dioxygène. Note la mesure, puis aère l’aquarium.', 'attention');
      return undefined;
    },
    aerer() {
      mod((x) => R.aerer(x));
      dire('L’enceinte est ouverte et aérée : l’air ou l’eau est renouvelé, le temps repart de zéro.');
    },
  };
}
