/**
 * Modèle « bassin versant » (SVT 5e, L2) : une rivière de 20 km descend des collines jusqu'à une
 * lagune. Quatre sources rejettent des polluants ; l'eau les emporte à vitesse constante. À une
 * station, à une heure donnée, on mesure ce que la source rejetait quand l'eau est passée devant.
 * Chaque source peut être arrêtée ou équipée d'une protection. Valeurs d'exemple, plausibles.
 */
export const VERSION_MODELE_BASSIN = '1.0.0';

export const SOURCES = ['champ', 'quartier', 'usine', 'decharge'] as const;
export type Source = (typeof SOURCES)[number];
export const INFO_SOURCE: Record<Source, { nom: string; km: number; rejet: string; protection: string; effet: string }> = {
  champ: { nom: 'Engrais au champ', km: 3, rejet: 'des engrais (nitrates), entraînés par la pluie', protection: 'Bande de roseaux', effet: 'les racines retiennent la plus grande partie des engrais' },
  quartier: { nom: 'Eaux usées du quartier', km: 7, rejet: 'des eaux usées : microbes et matières qui consomment le dioxygène', protection: 'Station d’épuration', effet: 'les eaux usées sont nettoyées avant de rejoindre la rivière' },
  usine: { nom: 'Atelier de batteries', km: 9, rejet: 'du plomb dans l’eau et des fumées dans l’air', protection: 'Bassin et filtre', effet: 'le plomb est retenu et les fumées sont filtrées' },
  decharge: { nom: 'Dépôt sauvage', km: 13, rejet: 'des sachets, emportés par le vent et la pluie, et la fumée des ordures brûlées', protection: 'Collecte et tri', effet: 'les ordures ne vont plus ni dans l’eau ni dans le feu' },
};

export const STATIONS = ['source', 'puisage', 'pont', 'aval', 'lagune'] as const;
export type Station = (typeof STATIONS)[number];
export const INFO_STATION: Record<Station, { nom: string; km: number }> = {
  source: { nom: 'Amont, près de la source', km: 1 },
  puisage: { nom: 'Point de puisage du village', km: 5 },
  pont: { nom: 'Pont, après le quartier et l’atelier', km: 11 },
  aval: { nom: 'Aval, après le dépôt', km: 15 },
  lagune: { nom: 'Lagune des pêcheurs', km: 20 },
};
export const LONGUEUR = 20;

export type Temps = 'sec' | 'pluie';
/** Vitesse de l'eau, en km par heure. */
export const VITESSE: Record<Temps, number> = { sec: 1, pluie: 2 };
export const HEURES_MAX = 48;
export const PAS_HEURES = 4;

// ——— Polluants ———————————————————————————————————————————————————————————————————————————————
export const ANALYSES = ['nitrates', 'microbes', 'dioxygene', 'plomb', 'plastiques'] as const;
export type Analyse = (typeof ANALYSES)[number];
interface InfoAnalyse {
  nom: string;
  unite: string;
  /** Valeur de l'eau propre. */
  base: number;
  /** Limite d'alerte, et sens : 1 si dépasser est mauvais, -1 si descendre dessous est mauvais. */
  limite: number;
  sens: 1 | -1;
  regle: string;
  /** Distance (km) au bout de laquelle la moitié a disparu ; null : ne disparaît pas. */
  demi: number | null;
}
export const INFO_ANALYSE: Record<Analyse, InfoAnalyse> = {
  nitrates: { nom: 'Nitrates', unite: 'mg/L', base: 4, limite: 50, sens: 1, regle: 'au plus 50 mg/L pour l’eau de boisson', demi: null },
  microbes: { nom: 'Microbes des excréments', unite: 'pour 100 mL', base: 40, limite: 1000, sens: 1, regle: 'au plus 1 000 pour se baigner, 0 pour boire', demi: 5 },
  dioxygene: { nom: 'Dioxygène dissous', unite: 'mg/L', base: 7.5, limite: 5, sens: -1, regle: 'au moins 5 mg/L pour que les poissons vivent bien', demi: 8 },
  plomb: { nom: 'Plomb', unite: 'µg/L', base: 0, limite: 10, sens: 1, regle: 'au plus 10 µg/L pour l’eau de boisson', demi: null },
  plastiques: { nom: 'Plastiques', unite: 'pour 100 m de berge', base: 0, limite: 5, sens: 1, regle: 'au plus 5 déchets pour 100 m de berge', demi: null },
};
/** Ce que chaque source ajoute (ou enlève, pour le dioxygène) juste après son rejet. */
export const APPORT: Record<Source, Partial<Record<Analyse, Record<Temps, number>>>> = {
  champ: { nitrates: { sec: 8, pluie: 66 } },
  quartier: { nitrates: { sec: 16, pluie: 6 }, microbes: { sec: 40000, pluie: 16000 }, dioxygene: { sec: -4.6, pluie: -1.8 }, plastiques: { sec: 2, pluie: 4 } },
  usine: { plomb: { sec: 60, pluie: 24 }, dioxygene: { sec: -1, pluie: -0.4 } },
  decharge: { plastiques: { sec: 4, pluie: 26 }, plomb: { sec: 0, pluie: 6 } },
};
/** Part qui passe encore malgré la protection. */
export const PASSE: Record<Source, number> = { champ: 0.25, quartier: 0.02, usine: 0.1, decharge: 0 };
/** La lagune est grande : ce qui est dissous s'y dilue ; les plastiques s'y accumulent. */
const LAGUNE: Record<Analyse, number> = { nitrates: 0.7, microbes: 0.4, dioxygene: 0.7, plomb: 0.6, plastiques: 1.4 };
/** Fumées respirées à l'école, sous le vent (indice sur 100). */
export const FUMEES: Record<Source, number> = { champ: 0, quartier: 0, usine: 45, decharge: 30 };
export const FUMEE_BASE = 10;
export const FUMEE_LIMITE = 40;

// ——— État ————————————————————————————————————————————————————————————————————————————————————
/** Rejet d'une source à partir d'une heure : 0 arrêtée, 1 sans protection, entre les deux protégée. */
export interface Changement {
  h: number;
  rejet: number;
}
export type Vue = 'bassin' | 'berge' | 'analyses';
export interface Bassin {
  temps: Temps;
  heure: number;
  sources: Record<Source, { active: boolean; protegee: boolean }>;
  histoire: Record<Source, Changement[]>;
  station: Station;
  /** Échantillon posé sur la table d'analyse. */
  echantillon: { station: Station; heure: number; temps: Temps; valeurs: Record<Analyse, number>; actives: Source[]; protegees: Source[]; fumees: number } | null;
  faites: Analyse[];
  /** Avis de l'élève sur chaque analyse : au-delà de la limite (vrai) ou non. */
  avis: Partial<Record<Analyse, boolean>>;
  vue: Vue;
}
const parSource = <T>(f: (s: Source) => T) => Object.fromEntries(SOURCES.map((s) => [s, f(s)])) as Record<Source, T>;
export const bassinDepart = (temps: Temps = 'sec'): Bassin => ({ temps, heure: 0, sources: parSource(() => ({ active: false, protegee: false })), histoire: parSource(() => [{ h: -1000, rejet: 0 }]), station: 'puisage', echantillon: null, faites: [], avis: {}, vue: 'bassin' });

const rejetDe = (s: Source, e: { active: boolean; protegee: boolean }) => (!e.active ? 0 : e.protegee ? PASSE[s] : 1);
/** Rejet d'une source à l'heure h (part de l'apport sans protection). */
export function rejetA(b: Bassin, s: Source, h: number) {
  let r = 0;
  for (const c of b.histoire[s]) if (c.h <= h + 1e-9) r = c.rejet;
  return r;
}
/** Rejet encore présent dans l'eau au km `km` : ce que la source versait quand cette eau passait devant. */
export function rejetPresent(b: Bassin, s: Source, km: number) {
  const d = km - INFO_SOURCE[s].km;
  return d < 0 ? 0 : rejetA(b, s, b.heure - d / VITESSE[b.temps]);
}
/** Valeur d'une analyse au km `km`, à l'heure courante. */
export function valeurA(b: Bassin, a: Analyse, km: number) {
  const i = INFO_ANALYSE[a];
  let v = i.base;
  for (const s of SOURCES) {
    const ap = APPORT[s][a]?.[b.temps] ?? 0;
    if (!ap) continue;
    const d = km - INFO_SOURCE[s].km;
    v += ap * rejetPresent(b, s, km) * (i.demi ? 0.5 ** (Math.max(0, d) / i.demi) : 1);
  }
  if (km >= LONGUEUR) v = i.base + (v - i.base) * LAGUNE[a];
  if (a === 'dioxygene') return Math.round(Math.max(0.5, v) * 10) / 10;
  if (a === 'microbes') return v < 100 ? Math.round(v) : Number(v.toPrecision(2));
  return Math.round(v);
}
export const valeurs = (b: Bassin, km: number) => Object.fromEntries(ANALYSES.map((a) => [a, valeurA(b, a, km)])) as Record<Analyse, number>;
export const depasse = (a: Analyse, v: number) => (v - INFO_ANALYSE[a].limite) * INFO_ANALYSE[a].sens > 0;
export const fumees = (b: Bassin) => Math.min(100, FUMEE_BASE + SOURCES.reduce((t, s) => t + FUMEES[s] * rejetA(b, s, b.heure), 0));

/** Conséquences lues sur les valeurs d'un lieu. */
export interface Impact {
  poissons: 'nombreux' | 'rares' | 'morts';
  baignade: boolean;
  /** Une eau de rivière contient toujours des microbes : on la traite avant de la boire. */
  boisson: 'à traiter' | 'dangereuse';
  algues: boolean;
}
export function impact(v: Record<Analyse, number>): Impact {
  return {
    poissons: v.dioxygene < 3.5 ? 'morts' : v.dioxygene < 5 || v.plomb > 10 || v.plastiques > 15 ? 'rares' : 'nombreux',
    baignade: v.microbes <= 1000 && v.plomb <= 10,
    boisson: v.nitrates > 50 || v.plomb > 10 || v.microbes > 1000 ? 'dangereuse' : 'à traiter',
    algues: v.nitrates > 30,
  };
}

// ——— Gestes ——————————————————————————————————————————————————————————————————————————————————
function regler(b: Bassin, s: Source, e: Partial<{ active: boolean; protegee: boolean }>): Bassin {
  const n = { ...b.sources[s], ...e };
  const h = [...b.histoire[s].filter((c) => c.h < b.heure), { h: b.heure, rejet: rejetDe(s, n) }];
  return { ...b, sources: { ...b.sources, [s]: n }, histoire: { ...b.histoire, [s]: h } };
}
export const basculerSource = (b: Bassin, s: Source) => regler(b, s, { active: !b.sources[s].active });
export const basculerProtection = (b: Bassin, s: Source) => regler(b, s, { protegee: !b.sources[s].protegee });
export const attendre = (b: Bassin, h = PAS_HEURES): Bassin => ({ ...b, heure: Math.min(HEURES_MAX, b.heure + h) });
/** Changer le temps vide la rivière : on recommence à l'heure 0 avec les mêmes sources. */
export function changerTemps(b: Bassin, temps: Temps): Bassin {
  if (b.temps === temps) return b;
  return { ...b, temps, heure: 0, histoire: parSource((s) => [{ h: -1000, rejet: 0 }, { h: 0, rejet: rejetDe(s, b.sources[s]) }]) };
}
export const nettoyer = (b: Bassin): Bassin => ({ ...bassinDepart(b.temps), station: b.station, echantillon: b.echantillon, faites: b.faites, avis: b.avis });
export const allerStation = (b: Bassin, station: Station): Bassin => ({ ...b, station });
export const changerVue = (b: Bassin, vue: Vue): Bassin => ({ ...b, vue });
export const prelever = (b: Bassin): Bassin => ({ ...b, echantillon: { station: b.station, heure: b.heure, temps: b.temps, valeurs: valeurs(b, INFO_STATION[b.station].km), actives: SOURCES.filter((s) => b.sources[s].active), protegees: SOURCES.filter((s) => b.sources[s].active && b.sources[s].protegee), fumees: fumees(b) }, faites: [], avis: {}, vue: 'analyses' });
export const analyser = (b: Bassin, a: Analyse): Bassin => (!b.echantillon || b.faites.includes(a) ? b : { ...b, faites: [...b.faites, a] });
export const juger = (b: Bassin, a: Analyse, auDela: boolean): Bassin => (b.faites.includes(a) ? { ...b, avis: { ...b.avis, [a]: auDela } } : b);
/** L'avis donné sur une analyse est-il juste ? */
export const avisJuste = (b: Bassin, a: Analyse) => a in b.avis && b.avis[a] === depasse(a, b.echantillon!.valeurs[a]);
/** Heures mises par l'eau pour aller d'une source à une station. */
export const duree = (s: Source, st: Station, t: Temps) => Math.max(0, INFO_STATION[st].km - INFO_SOURCE[s].km) / VITESSE[t];
