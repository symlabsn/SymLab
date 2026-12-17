// Gestes de l'élève sur la paillasse « plantes sous cloche » : chaque geste appelle une action du
// modèle, puis une courte annonce dit ce qui s'est passé (le temps qui passe, ce que lisent les
// capteurs, le traitement subi par la feuille).
import * as A from '@/lab-engine/models/amidon/modele';

export const NOMS_ETAPES = {
  'eau-bouillante': 'Eau bouillante',
  alcool: 'Alcool chaud',
  rincage: 'Rincer à l’eau',
  'eau-iodee': 'Eau iodée',
};

const MATERIEL_ETAPE = { 'eau-bouillante': 'bain-alcool', alcool: 'bain-alcool', rincage: null, 'eau-iodee': 'eau-iodee' };
const MATERIEL_AIR = { normal: 'cloche-verre', potasse: 'potasse', enrichi: 'bicarbonate-co2' };

const EFFETS = {
  'eau-bouillante': 'La feuille est plongée quelques minutes dans l’eau bouillante : ses cellules sont tuées, elle se ramollit.',
  alcool: 'Dans l’alcool chaud (au bain-marie), la chlorophylle passe dans l’alcool, qui verdit : la feuille devient blanchâtre.',
  rincage: 'La feuille est rincée à l’eau : elle redevient souple.',
  'eau-iodee': 'La feuille est recouverte d’eau iodée. Observe la couleur de chaque partie.',
};

/** Durée d'une demi-heure simulée quand l'horloge tourne (ms). */
export const PAS_LECTURE_MS = 600;
/** L'horloge lancée avance de 12 h au plus, puis s'arrête. */
export const DUREE_LECTURE = 12;

const moinsDeMouvement = () => typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
const h = (x) => String(x).replace('.', ',');

export function creerInteractions(store) {
  const get = () => store.getState();
  const montage = () => get().montage;
  const dire = (texte, niveau = 'info') => get().annoncer(niveau, texte);
  const extra = (o) => get().ui({ extra: { ...get().extra, ...o } });
  let minuterie = null;
  let fin = 0;

  const capteurs = () => {
    const p = montage();
    return `Capteurs de CO₂ : cloche A ${Math.round(p.cloches.A.co2)} ppm, cloche B ${Math.round(p.cloches.B.co2)} ppm.`;
  };
  const arreter = () => {
    if (minuterie) clearInterval(minuterie);
    minuterie = null;
    if (get().extra?.lecture) extra({ lecture: false });
  };

  const actions = {
    /** Touche un objet du matériel : sa présentation s'ouvre dans les réglages. */
    voir(id) {
      get().voir(id);
      get().ui({ selection: id });
    },
    choisirFeuille(id) {
      get().voir('plante-panachee');
      get().ui({ selection: id });
    },
    choisirCloche(id) {
      get().voir('cloche-verre');
      get().ui({ selection: `cloche-${id}` });
    },
    obscurite() {
      arreter();
      get().voir('plante-panachee');
      get().modifier(A.mettreObscurite);
      extra({ nuit: (get().extra?.nuit ?? 0) + 1 });
      dire('Les deux plantes ont passé 48 h dans un placard noir : leurs feuilles ont utilisé l’amidon qu’elles contenaient. Elles sont replacées sous leurs cloches, refermées sur un air neuf.');
    },
    lampes(allumer = !A.CLOCHES.some((c) => montage().cloches[c].lumiere > 0)) {
      get().voir('lampe-eclairage');
      get().modifier((p) => A.lampes(p, allumer));
      dire(allumer ? 'Les deux lampes sont allumées à 100 %.' : 'Les deux lampes sont éteintes.');
    },
    lumiere(cloche, l) {
      get().voir('lampe-eclairage');
      get().modifier((p) => A.reglerLumiere(p, cloche, l));
      dire(`Cloche ${cloche} : ${A.nomLumiere(l)}.`);
    },
    arrosage(cloche, a) {
      get().voir('plante-panachee');
      get().modifier((p) => A.reglerArrosage(p, cloche, a));
      dire(a === 'seche' ? `Plante ${cloche} : sol sec depuis 5 jours. Ses feuilles s’affaissent : elle flétrit.` : `Plante ${cloche} arrosée : elle se redresse en quelques heures.`);
    },
    air(cloche, air) {
      if (montage().cloches[cloche].air === air) return;
      get().voir(MATERIEL_AIR[air]);
      get().voir('cloche-verre');
      get().modifier((p) => A.reglerAir(p, cloche, air));
      const texte = {
        normal: `Cloche ${cloche} soulevée, coupelle retirée, puis refermée sur l’air de la salle (${A.CO2_AIR} ppm de CO₂).`,
        potasse: `Coupelle de potasse posée sous la cloche ${cloche} : elle va absorber le dioxyde de carbone de l’air.`,
        enrichi: `Bécher de bicarbonate et de vinaigre sous la cloche ${cloche} : l’air est enrichi en dioxyde de carbone (${A.CO2_ENRICHI} ppm).`,
      }[air];
      dire(texte);
    },
    attendre(heures) {
      arreter();
      get().modifier((p) => A.attendre(p, heures));
      const allumees = A.CLOCHES.filter((c) => montage().cloches[c].lumiere > 0);
      dire(`${h(heures)} h passent${allumees.length ? '' : ', lampes éteintes'}. ${capteurs()}`);
    },
    /** Lance l'horloge : une demi-heure toutes les 0,6 s, jusqu'à 12 h ; pause si elle tourne déjà. */
    lancer() {
      if (minuterie) {
        arreter();
        dire(`Horloge arrêtée à ${h(montage().heures)} h. ${capteurs()}`);
        return;
      }
      if (moinsDeMouvement()) {
        actions.attendre(4);
        return;
      }
      fin = montage().heures + DUREE_LECTURE;
      extra({ lecture: true });
      minuterie = setInterval(() => {
        get().modifier((p) => A.attendre(p, 0.5));
        if (montage().heures >= fin - 1e-6) {
          arreter();
          dire(`12 h ont passé. ${capteurs()}`);
        }
      }, PAS_LECTURE_MS);
    },
    arreter,
    cache(id) {
      const f = montage().feuilles.find((x) => x.id === id);
      if (!f || f.prelevee) return;
      get().voir('cache-aluminium');
      get().modifier((p) => A.basculerCache(p, id));
      dire(f.cache ? `Cache retiré de la feuille ${id}.` : `Cache en aluminium posé sur les deux faces de la feuille ${id}.`);
    },
    prelever(id) {
      const p = montage();
      if (p.enTest) {
        dire(`La feuille ${p.enTest} est déjà dans la zone de test : range-la d’abord.`);
        return;
      }
      arreter();
      get().modifier((q) => A.prelever(q, id));
      get().ui({ selection: id });
      dire(`Feuille ${id} cueillie (cloche ${id[0]} soulevée puis refermée) et posée dans la zone de test${montage().feuilles.find((x) => x.id === id)?.cache ? ', cache retiré' : ''}.`);
    },
    traiter(etape) {
      if (!montage().enTest) {
        dire('Prélève d’abord une feuille : touche-la puis « Prélever ».');
        return;
      }
      const m = MATERIEL_ETAPE[etape];
      if (m) get().voir(m);
      get().modifier((p) => A.traiter(p, etape));
      dire(EFFETS[etape]);
    },
    ranger() {
      get().modifier(A.rangerFeuille);
      get().ui({ selection: null });
      dire('Feuille rangée dans sa boîte de Petri. Tu peux en tester une autre.');
    },
    /** Calque « racines » : la motte de la plante sort du pot (null pour la remettre). */
    racines(cloche) {
      const actuel = get().extra?.racines ?? null;
      const suivant = actuel === cloche ? null : cloche;
      get().voir('plante-panachee');
      extra({ racines: suivant, vol: (get().extra?.vol ?? 0) + 1 });
      if (suivant) {
        const seche = montage().cloches[suivant].arrosage === 'seche';
        dire(`Racines de la plante ${suivant} : elles se ramifient dans la terre ${seche ? 'sèche' : 'humide'} ; près de leur extrémité, des poils absorbants très fins puisent l’eau et les sels minéraux.`);
      }
    },
    /** Calque « échanges » : flèches animées du CO₂, du dioxygène, de l'eau et de la lumière. */
    echanges() {
      const on = !get().extra?.echanges;
      extra({ echanges: on });
      if (on) dire('Échanges montrés : la lumière arrive sur les feuilles, le CO₂ y entre, le dioxygène en sort, l’eau monte des racines. Leur intensité vient du modèle.');
    },
  };
  return actions;
}
