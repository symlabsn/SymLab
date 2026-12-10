// Gestes de l'élève sur la paillasse « amidon » : chaque geste appelle une action du modèle,
// puis une courte annonce dit ce qui s'est passé (le temps qui passe, le traitement subi).
import * as A from '@/lab-engine/models/amidon/modele';

export const NOMS_ETAPES = {
  'eau-bouillante': 'Eau bouillante',
  alcool: 'Alcool chaud',
  rincage: 'Rincer à l’eau',
  'eau-iodee': 'Eau iodée',
};

const MATERIEL_ETAPE = { 'eau-bouillante': 'bain-alcool', alcool: 'bain-alcool', rincage: null, 'eau-iodee': 'eau-iodee' };

const EFFETS = {
  'eau-bouillante': 'La feuille est plongée quelques minutes dans l’eau bouillante : ses cellules sont tuées, elle se ramollit.',
  alcool: 'Dans l’alcool chaud (au bain-marie), la chlorophylle passe dans l’alcool : la feuille devient blanchâtre.',
  rincage: 'La feuille est rincée à l’eau : elle redevient souple.',
  'eau-iodee': 'La feuille est recouverte d’eau iodée. Observe la couleur de chaque partie.',
};

export function creerInteractions(store) {
  const get = () => store.getState();
  const montage = () => get().montage;
  const dire = (texte, niveau = 'info') => get().annoncer(niveau, texte);

  return {
    /** Touche un objet du matériel : sa présentation s'ouvre dans les réglages. */
    voir(id) {
      get().voir(id);
      get().ui({ selection: id });
    },
    choisirFeuille(id) {
      get().voir('plante-panachee');
      get().ui({ selection: id });
    },
    obscurite() {
      get().voir('plante-panachee');
      get().modifier(A.mettreObscurite);
      dire('La plante a passé 48 h dans un placard noir : ses feuilles ont utilisé l’amidon qu’elles contenaient.');
    },
    lampe() {
      get().voir('lampe-eclairage');
      get().modifier(A.basculerLampe);
      dire(montage().plante.lampe ? 'Lampe allumée : la plante est éclairée.' : 'Lampe éteinte.');
    },
    attendre(h) {
      get().modifier((p) => A.attendre(p, h));
      dire(montage().plante.lampe ? `${h} h d’éclairement de plus.` : `${h} h passent, lampe éteinte : les feuilles ne reçoivent pas de lumière.`);
    },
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
      get().modifier((q) => A.prelever(q, id));
      get().ui({ selection: id });
      dire(`Feuille ${id} cueillie et posée dans la boîte de Petri${montage().feuilles.find((x) => x.id === id)?.cache ? ', cache retiré' : ''}.`);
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
  };
}
