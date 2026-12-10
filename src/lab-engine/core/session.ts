/**
 * Scientific Simulation Engine — session d'expérience.
 *
 * Une session réunit l'expérience (protocole, questions, défis), un moteur de simulation
 * (modèle calculé : circuit électrique, etc.) et ce que fait l'élève (montage, mesures,
 * observations, réponses). Chaque modification du montage est résolue par le moteur avant
 * d'être affichée : la vue 3D et la vue 2D ne lisent que le résultat calculé.
 * Magasin Zustand « vanilla » : utilisable tel quel sur le Web, Android et iOS.
 */
import { createStore, type StoreApi } from 'zustand/vanilla';
import type { Experience, ModeExperience } from './types';
import { cleSession, lireJSON, stockageMemoire, type AdaptateurStockage } from './stockage';
import { compatible } from './versions';

export interface MoteurSimulation<M, R, D> {
  id: string;
  version: string;
  /** Résout le montage ; applique les événements irréversibles (lampe grillée…). */
  resoudre(montage: M): { montage: M; resultat: R; evenements: { type: string; id: string }[] };
  /** Ce que l'élève relève quand il enregistre une mesure. */
  mesurer(montage: M, resultat: R): D;
  /** Valeurs suivies dans le temps (graphique d'évolution). */
  echantillon(montage: M, resultat: R): Record<string, number | null>;
  /** Phrase annonçant un événement à l'élève. */
  annonce(e: { type: string; id: string }, montage: M): string;
}

export interface Mesure<D> {
  n: number;
  t: number;
  donnees: D;
  note: string;
}

export interface Annonce {
  id: number;
  niveau: 'danger' | 'info' | 'succes';
  texte: string;
}

/** Ce que l'élève a fait dans un mode (guidé, libre ou un défi). */
export interface Travail<M, D> {
  montage: M;
  vus: string[];
  mesures: Mesure<D>[];
  observations: string[];
  hypothese: string;
  reponses: Record<string, string>;
  reponseDefi: string;
  conclusion: string;
  modelisation: boolean;
}

export interface EtatSession<M, R, D> extends Travail<M, D> {
  experienceId: string;
  versionExperience: string;
  versionModele: string;
  mode: ModeExperience;
  defiId: string | null;
  resultat: R;
  selection: string | null;
  outil: 'deplacer' | 'pivoter' | 'supprimer';
  vue: '3d' | '2d';
  /** État d'interface propre au moteur (fil en cours de pose, couleur choisie…). */
  extra: Record<string, unknown>;
  historique: { t: number; v: Record<string, number | null> }[];
  annonces: Annonce[];
  /** Travaux des autres modes, gardés quand on change de mode. */
  autres: Record<string, Travail<M, D>>;
  creeLe: number;
  majLe: number;
}

export interface ActionsSession<M, R, D> {
  modifier(fn: (m: M) => M, options?: { resoudre?: boolean }): void;
  ui(patch: Partial<Pick<EtatSession<M, R, D>, 'selection' | 'outil' | 'vue' | 'extra'>>): void;
  voir(id: string): void;
  enregistrerMesure(note?: string): Mesure<D>;
  supprimerMesure(n: number): void;
  ajouterObservation(texte: string): void;
  supprimerObservation(i: number): void;
  ecrire(champ: 'hypothese' | 'conclusion' | 'reponseDefi', valeur: string): void;
  repondre(id: string, valeur: string): void;
  modeliser(): void;
  changerMode(mode: ModeExperience, defiId?: string | null): void;
  reinitialiser(): void;
  echantillonner(): void;
  annoncer(niveau: Annonce['niveau'], texte: string): void;
  fermerAnnonce(id: number): void;
}

export type Session<M, R, D> = EtatSession<M, R, D> & ActionsSession<M, R, D>;

export interface DefinitionExperience<M, R, D> extends Experience<EtatSession<M, R, D>> {
  /** Montage posé sur la paillasse au début d'un mode ; `graine` rend un défi reproductible. */
  montageInitial(mode: ModeExperience, defiId: string | null, graine: number): M;
  /** Matériel que l'élève peut ajouter dans ce mode, et restrictions (ex. « sans-ohmmetre »). */
  boite?(mode: ModeExperience, defiId: string | null): { ajoutables: string[]; restrictions: string[] };
}

const cleMode = (mode: ModeExperience, defiId: string | null) => (mode === 'defi' ? `defi:${defiId}` : mode);

const CHAMPS_TRAVAIL = ['montage', 'vus', 'mesures', 'observations', 'hypothese', 'reponses', 'reponseDefi', 'conclusion', 'modelisation'] as const;

function travailDe<M, D>(s: Travail<M, D>): Travail<M, D> {
  const t = {} as Record<string, unknown>;
  for (const k of CHAMPS_TRAVAIL) t[k] = s[k];
  return t as unknown as Travail<M, D>;
}

/** Données enregistrées sur l'appareil (le résultat calculé n'est pas enregistré : il se recalcule). */
type Sauvegarde<M, D> = Travail<M, D> & {
  experienceId: string;
  versionExperience: string;
  versionModele: string;
  mode: ModeExperience;
  defiId: string | null;
  autres: Record<string, Travail<M, D>>;
  creeLe: number;
  majLe: number;
};

export function creerSession<M, R, D>(
  exp: DefinitionExperience<M, R, D>,
  moteur: MoteurSimulation<M, R, D>,
  stockage: AdaptateurStockage = stockageMemoire(),
  maintenant: () => number = () => Date.now(),
): StoreApi<Session<M, R, D>> {
  const cle = cleSession(exp.id);
  const ancienne = lireJSON<Sauvegarde<M, D>>(stockage, cle);
  const reprise = ancienne && compatible(ancienne.versionExperience, exp.version) && compatible(ancienne.versionModele, moteur.version) ? ancienne : null;
  const creeLe = reprise?.creeLe ?? maintenant();
  const modeDepart: ModeExperience = reprise?.mode ?? 'guide';
  const defiDepart = reprise?.defiId ?? null;

  const travailNeuf = (mode: ModeExperience, defiId: string | null): Travail<M, D> => ({
    montage: exp.montageInitial(mode, defiId, creeLe),
    vus: [],
    mesures: [],
    observations: [],
    hypothese: '',
    reponses: {},
    reponseDefi: '',
    conclusion: '',
    modelisation: false,
  });

  const depart = reprise ? travailDe(reprise) : travailNeuf(modeDepart, defiDepart);
  const resolu = moteur.resoudre(depart.montage);
  let compteurAnnonces = 0;

  const store = createStore<Session<M, R, D>>()((set, get) => {
    const appliquerResolution = (montage: M) => {
      const r = moteur.resoudre(montage);
      const annonces = r.evenements.map((e) => ({ id: (compteurAnnonces += 1), niveau: 'danger' as const, texte: moteur.annonce(e, r.montage) }));
      set((s) => ({ montage: r.montage, resultat: r.resultat, annonces: [...s.annonces, ...annonces].slice(-4), majLe: maintenant() }));
    };
    return {
      ...depart,
      montage: resolu.montage,
      resultat: resolu.resultat,
      experienceId: exp.id,
      versionExperience: exp.version,
      versionModele: moteur.version,
      mode: modeDepart,
      defiId: defiDepart,
      selection: null,
      outil: 'deplacer',
      vue: '3d',
      extra: {},
      historique: [],
      annonces: [],
      autres: reprise?.autres ?? {},
      creeLe,
      majLe: reprise?.majLe ?? creeLe,

      modifier: (fn, options) => {
        const montage = fn(get().montage);
        if (options?.resoudre === false) set({ montage, majLe: maintenant() });
        else appliquerResolution(montage);
      },
      ui: (patch) => set(patch),
      voir: (id) => {
        if (!get().vus.includes(id)) set((s) => ({ vus: [...s.vus, id] }));
      },
      enregistrerMesure: (note = '') => {
        const s = get();
        const m: Mesure<D> = { n: (s.mesures.at(-1)?.n ?? 0) + 1, t: maintenant(), donnees: moteur.mesurer(s.montage, s.resultat), note };
        set({ mesures: [...s.mesures, m], majLe: maintenant() });
        return m;
      },
      supprimerMesure: (n) => set((s) => ({ mesures: s.mesures.filter((m) => m.n !== n), majLe: maintenant() })),
      ajouterObservation: (texte) => {
        const t = texte.trim();
        if (t) set((s) => ({ observations: [...s.observations, t], majLe: maintenant() }));
      },
      supprimerObservation: (i) => set((s) => ({ observations: s.observations.filter((_, k) => k !== i), majLe: maintenant() })),
      ecrire: (champ, valeur) => set({ [champ]: valeur, majLe: maintenant() } as Partial<Session<M, R, D>>),
      repondre: (id, valeur) => set((s) => ({ reponses: { ...s.reponses, [id]: valeur }, majLe: maintenant() })),
      modeliser: () => set({ modelisation: true, majLe: maintenant() }),
      changerMode: (mode, defiId = null) => {
        const s = get();
        const avant = cleMode(s.mode, s.defiId);
        const apres = cleMode(mode, mode === 'defi' ? defiId : null);
        if (avant === apres) return;
        const autres = { ...s.autres, [avant]: travailDe(s) };
        const suivant = autres[apres] ?? travailNeuf(mode, mode === 'defi' ? defiId : null);
        delete autres[apres];
        const r = moteur.resoudre(suivant.montage);
        set({ ...suivant, montage: r.montage, resultat: r.resultat, mode, defiId: mode === 'defi' ? defiId : null, autres, selection: null, historique: [], extra: {}, majLe: maintenant() });
      },
      reinitialiser: () => {
        const s = get();
        const t = travailNeuf(s.mode, s.defiId);
        const r = moteur.resoudre(t.montage);
        set({ ...t, montage: r.montage, resultat: r.resultat, selection: null, historique: [], extra: {}, annonces: [], majLe: maintenant() });
      },
      echantillonner: () => {
        const s = get();
        const point = { t: maintenant(), v: moteur.echantillon(s.montage, s.resultat) };
        set({ historique: [...s.historique, point].slice(-120) });
      },
      annoncer: (niveau, texte) => set((s) => ({ annonces: [...s.annonces, { id: (compteurAnnonces += 1), niveau, texte }].slice(-4) })),
      fermerAnnonce: (id) => set((s) => ({ annonces: s.annonces.filter((a) => a.id !== id) })),
    };
  });

  // Offline Laboratory Engine : enregistrement local, au plus toutes les 400 ms.
  let minuteur: ReturnType<typeof setTimeout> | null = null;
  const sauver = () => {
    minuteur = null;
    const s = store.getState();
    const donnees: Sauvegarde<M, D> = {
      ...travailDe(s),
      experienceId: s.experienceId,
      versionExperience: s.versionExperience,
      versionModele: s.versionModele,
      mode: s.mode,
      defiId: s.defiId,
      autres: s.autres,
      creeLe: s.creeLe,
      majLe: s.majLe,
    };
    stockage.ecrire(cle, JSON.stringify(donnees));
  };
  store.subscribe((s, avant) => {
    if (s.majLe !== avant.majLe && !minuteur) minuteur = setTimeout(sauver, 400);
  });
  return store;
}
