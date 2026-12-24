// Instrument Interaction Engine (circuits) — traduit les gestes de l'élève (toucher une borne,
// glisser un appareil, basculer un interrupteur, tourner un sélecteur…) en actions pures du
// modèle (models/circuit/actions.ts). La vue 3D et la vue 2D appellent les mêmes fonctions :
// un geste fait dans l'une se retrouve dans l'autre, et le circuit est recalculé à chaque fois.
import * as A from '@/lab-engine/models/circuit/actions';
import { nomBorne } from './geometrie';

export const NOMS_TYPES = {
  generateur: 'Générateur',
  pile: 'Pile 4,5 V',
  resistor: 'Conducteur ohmique',
  lampe: 'Lampe 6 V',
  interrupteur: 'Interrupteur',
  multimetre: 'Multimètre',
};

export function creerInteractions(store) {
  const get = () => store.getState();
  const composant = (id) => get().montage.composants.find((c) => c.id === id);
  const extra = (patch) => get().ui({ extra: { ...get().extra, ...patch } });

  return {
    /** Toucher une borne : début d'un fil, puis fin du fil sur une autre borne. */
    toucherBorne(ref) {
      const s = get();
      const de = s.extra.filDe;
      const c = composant(ref.c);
      if (!c) return;
      if (s.outil === 'supprimer') {
        const fils = s.montage.fils.filter((f) => (f.de.c === ref.c && f.de.b === ref.b) || (f.a.c === ref.c && f.a.b === ref.b));
        if (fils.length) s.modifier((m) => fils.reduce((x, f) => A.supprimer(x, f.id), m));
        return;
      }
      if (!de) {
        s.ui({ selection: c.id, extra: { ...s.extra, filDe: ref } });
        s.voir(c.type);
        return;
      }
      if (de.c === ref.c && de.b === ref.b) {
        extra({ filDe: null });
        return;
      }
      let id = null;
      const couleur = s.extra.couleur ?? 'rouge';
      s.modifier((m) => {
        const r = A.relier(m, de, ref, couleur);
        id = r.id;
        return r.circuit;
      });
      extra({ filDe: null });
      if (!id) s.annoncer('info', `Un fil relie déjà ${nomBorne(s.montage.composants, de)} et ${nomBorne(s.montage.composants, ref)}.`);
    },

    annulerFil() {
      extra({ filDe: null });
    },

    /** Toucher un appareil (sans le déplacer) : sélection, levier de l'interrupteur, outils. */
    toucherComposant(id, partie = null) {
      const s = get();
      const c = composant(id);
      if (!c) return;
      if (s.outil === 'supprimer') {
        s.modifier((m) => A.supprimer(m, id));
        s.ui({ selection: null, extra: { ...s.extra, filDe: null } });
        return;
      }
      if (s.outil === 'pivoter') {
        s.modifier((m) => A.pivoter(m, id), { resoudre: false });
        s.ui({ selection: id });
        return;
      }
      // Basculer le levier est un geste, pas une sélection : l'élève garde sous les yeux ce
      // qu'il regardait (sur téléphone, les mesures plutôt que les réglages de K1).
      if (c.type === 'interrupteur' && partie === 'levier') {
        s.modifier((m) => A.basculer(m, id));
        return;
      }
      s.ui({ selection: id });
      s.voir(c.type);
    },

    toucherFil(id) {
      const s = get();
      if (s.outil === 'supprimer') {
        s.modifier((m) => A.supprimer(m, id));
        s.ui({ selection: null });
        return;
      }
      s.ui({ selection: id });
    },

    toucherVide() {
      const s = get();
      if (s.selection !== null || s.extra.filDe) s.ui({ selection: null, extra: { ...s.extra, filDe: null } });
    },

    /** Glisser : la position ne change pas le circuit électrique, pas besoin de le recalculer. */
    deplacer(id, x, z) {
      get().modifier((m) => A.deplacer(m, id, x, z), { resoudre: false });
    },

    ajouter(type) {
      const s = get();
      let id = null;
      s.modifier((m) => {
        const r = A.ajouter(m, type, type === 'generateur' ? { E: 0 } : type === 'multimetre' ? { mode: 'OFF', calibre: 0 } : {});
        id = r.id;
        return r.circuit;
      });
      s.ui({ selection: id, outil: 'deplacer' });
      s.voir(type);
      return id;
    },

    supprimer(id) {
      get().modifier((m) => A.supprimer(m, id));
      get().ui({ selection: null });
    },

    pivoter(id) {
      get().modifier((m) => A.pivoter(m, id), { resoudre: false });
    },

    basculer(id) {
      get().modifier((m) => A.basculer(m, id));
    },

    regler(id, reglage) {
      get().modifier((m) => A.regler(m, id, reglage));
    },

    remplacerLampe(id) {
      get().modifier((m) => A.remplacerLampe(m, id));
    },

    remplacerFusible(id) {
      get().modifier((m) => A.remplacerFusible(m, id));
    },

    outil(outil) {
      get().ui({ outil });
    },

    voirCourant() {
      extra({ courant: get().extra.courant === false });
    },

    couleur(couleur) {
      extra({ couleur });
    },
  };
}
