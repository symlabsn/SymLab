/**
 * Modèle « réseau alimentaire » (SVT 6e, L3 : les relations dans l'environnement).
 * Des êtres vivants d'une savane sénégalaise simplifiée ; l'élève relie un être vivant à celui qui
 * le mange (flèche « est mangé par »), les restes des êtres vivants aux décomposeurs, et les
 * décomposeurs aux végétaux (sels minéraux). Le modèle n'accepte que les relations de son tableau
 * (régimes simplifiés, à relire par un professeur) et explique les refus.
 *
 * Populations (v2) : l'élève fait disparaître, diminuer ou augmenter une population, puis fait
 * passer les saisons. Chaque population suit sa nourriture et ses prédateurs (modèle discret très
 * simplifié, effectifs fictifs mais d'ordre de grandeur plausible pour 1 km² de savane) : on voit
 * la cascade d'effets se propager dans le réseau, saison après saison.
 */
export const VERSION_MODELE_RESEAU = '2.0.0';

export type Role = 'producteur' | 'herbivore' | 'omnivore' | 'carnivore' | 'decomposeur';
export interface Etre {
  id: string;
  nom: string;
  role: Role;
  /** Ce qu'il mange (ids). Les décomposeurs utilisent les restes de tous les êtres vivants. */
  mange: string[];
}

export const ETRES: Etre[] = [
  { id: 'herbe', nom: 'Herbe', role: 'producteur', mange: [] },
  { id: 'mil', nom: 'Mil', role: 'producteur', mange: [] },
  { id: 'criquet', nom: 'Criquet', role: 'herbivore', mange: ['herbe', 'mil'] },
  { id: 'souris', nom: 'Souris', role: 'herbivore', mange: ['mil'] },
  { id: 'poule', nom: 'Poule', role: 'omnivore', mange: ['mil', 'criquet'] },
  { id: 'margouillat', nom: 'Margouillat', role: 'carnivore', mange: ['criquet'] },
  { id: 'serpent', nom: 'Serpent', role: 'carnivore', mange: ['souris', 'margouillat'] },
  { id: 'epervier', nom: 'Épervier', role: 'carnivore', mange: ['poule', 'serpent', 'souris'] },
  { id: 'decomposeurs', nom: 'Décomposeurs', role: 'decomposeur', mange: [] },
];
export const etre = (id: string) => ETRES.find((e) => e.id === id) ?? null;
export const nom = (id: string) => etre(id)?.nom ?? id;
const estDecomposeur = (id: string) => etre(id)?.role === 'decomposeur';
const estProducteur = (id: string) => etre(id)?.role === 'producteur';

export type TypeAction = 'disparition' | 'diminution' | 'augmentation';
export interface Action {
  cible: string;
  type: TypeAction;
}
export const NOM_ACTION: Record<TypeAction, string> = { disparition: 'disparition', diminution: 'diminution (moitié prélevée chaque saison)', augmentation: 'augmentation (apports chaque saison)' };

/** Situations réelles de la savane, chacune traduite en action sur une population. */
export const PERTURBATIONS = {
  insecticide: { titre: 'Insecticide sur les criquets', action: { cible: 'criquet', type: 'disparition' } as Action },
  feu: { titre: 'Feu de brousse (l’herbe brûle)', action: { cible: 'herbe', type: 'disparition' } as Action },
  recolte: { titre: 'Récolte de tout le mil', action: { cible: 'mil', type: 'disparition' } as Action },
  chasse: { titre: 'Chasse aux serpents', action: { cible: 'serpent', type: 'diminution' } as Action },
  elevage: { titre: 'Plus de poules en liberté', action: { cible: 'poule', type: 'augmentation' } as Action },
  sol: { titre: 'Sans décomposeurs (expérience de pensée)', action: { cible: 'decomposeurs', type: 'disparition' } as Action },
} as const;
export type Perturbation = keyof typeof PERTURBATIONS;

export interface Fleche {
  de: string;
  vers: string;
}
export interface Reseau {
  fleches: Fleche[];
  /** Premier être vivant touché (le « mangé ») en attente du second. */
  selection: string | null;
  /** Situation choisie (raccourci vers une action). */
  perturbation: Perturbation | null;
  /** Action en cours sur une population (situation ou choix libre de l'élève). */
  action: Action | null;
  /** Saisons écoulées depuis l'action. */
  saison: number;
  refus: string | null;
  erreurs: number;
}

export const SAISONS_MAX = 12;

export const reseauDepart = (): Reseau => ({ fleches: [], selection: null, perturbation: null, action: null, saison: 0, refus: null, erreurs: 0 });

export type TypeRelation = 'alimentaire' | 'decomposition' | 'mineraux';
/** Nature de la relation « de → vers », ou null si elle n'existe pas dans cette savane. */
export function relation(de: string, vers: string): TypeRelation | null {
  if (!etre(de) || !etre(vers) || de === vers) return null;
  if (estDecomposeur(vers)) return 'decomposition';
  if (estDecomposeur(de)) return estProducteur(vers) ? 'mineraux' : null;
  return etre(vers)!.mange.includes(de) ? 'alimentaire' : null;
}
export const existe = (de: string, vers: string) => relation(de, vers) !== null;
export const alimentaires = (fl: Fleche[]) => fl.filter((f) => relation(f.de, f.vers) === 'alimentaire');
export const recyclage = (fl: Fleche[]) => fl.filter((f) => relation(f.de, f.vers) !== 'alimentaire');

function raisonRefus(de: string, vers: string): string {
  if (estDecomposeur(de)) return `Les décomposeurs ne sont pas mangés : ils transforment les restes des êtres vivants en sels minéraux, utilisés par les végétaux. Relie-les à un végétal.`;
  if (existe(vers, de)) return `Flèche à l’envers : c’est ${nom(de)} qui mange ${nom(vers)}. La flèche va du mangé vers le mangeur.`;
  if (estProducteur(de) && estProducteur(vers)) return 'Un végétal ne mange pas un autre végétal : il fabrique sa propre matière.';
  if (estProducteur(vers)) return `Un végétal ne mange pas d’animal : ${nom(vers)} fabrique sa matière avec la lumière, l’eau, le dioxyde de carbone et les sels minéraux.`;
  return `${nom(vers)} ne mange pas ${nom(de)} dans cette savane.`;
}

/** Toucher un être vivant : le premier est le mangé (ou les restes), le second le mangeur. */
export function toucher(r: Reseau, id: string): Reseau {
  if (!etre(id)) return r;
  if (!r.selection || r.selection === id) return { ...r, selection: r.selection === id ? null : id, refus: null };
  const de = r.selection;
  if (r.fleches.some((f) => f.de === de && f.vers === id)) return { ...r, selection: null, refus: null };
  if (existe(de, id)) return { ...r, fleches: [...r.fleches, { de, vers: id }], selection: null, refus: null };
  return { ...r, selection: null, refus: raisonRefus(de, id), erreurs: r.erreurs + 1 };
}

export const effacerFleches = (r: Reseau): Reseau => ({ ...r, fleches: [], selection: null, refus: null });
export const perturber = (r: Reseau, p: Perturbation | null): Reseau => ({ ...r, perturbation: p, action: p ? { ...PERTURBATIONS[p].action } : null, saison: 0, selection: null, refus: null });
/** Action libre de l'élève sur une population. */
export const agir = (r: Reseau, action: Action | null): Reseau => (action && !etre(action.cible) ? r : { ...r, perturbation: null, action, saison: 0, selection: null, refus: null });
export const avancer = (r: Reseau, n = 1): Reseau => ({ ...r, saison: Math.max(0, Math.min(SAISONS_MAX, r.saison + n)) });

/** Êtres vivants retirés, puis ceux qui n'ont plus rien à manger (de proche en proche, selon le vrai réseau). */
export function effetsAction(action: Action | null) {
  const retires = action?.type === 'disparition' ? [action.cible] : [];
  const disparus = new Set<string>(retires);
  const prives: string[] = [];
  let change = true;
  while (change) {
    change = false;
    for (const e of ETRES) {
      if (e.role === 'producteur' || e.role === 'decomposeur' || disparus.has(e.id)) continue;
      if (e.mange.every((x) => disparus.has(x))) {
        disparus.add(e.id);
        prives.push(e.id);
        change = true;
      }
    }
  }
  return { retires, prives };
}
export const effets = (p: Perturbation | null) => effetsAction(p ? PERTURBATIONS[p].action : null);

/** Plus longue chaîne alimentaire construite par l'élève, en partant d'un producteur. */
export function chaineMax(fleches: Fleche[]): string[] {
  const fl = alimentaires(fleches);
  let meilleure: string[] = [];
  const suite = (ch: string[]) => {
    if (ch.length > meilleure.length) meilleure = ch;
    for (const f of fl) if (f.de === ch[ch.length - 1] && !ch.includes(f.vers)) suite([...ch, f.vers]);
  };
  for (const e of ETRES) if (e.role === 'producteur') suite([e.id]);
  return meilleure.length > 1 ? meilleure : [];
}

export const texteChaine = (ch: string[]) => ch.map(nom).join(' → ');
export const NOM_ROLE: Record<Role, string> = { producteur: 'producteur', herbivore: 'consommateur herbivore', omnivore: 'consommateur omnivore', carnivore: 'consommateur carnivore', decomposeur: 'décomposeur' };
/** Relations « est mangé par » de cette savane. */
export const RELATIONS_TOTALES = ETRES.reduce((n, e) => n + e.mange.length, 0);
/** Relations de recyclage : restes de chaque être vivant → décomposeurs, décomposeurs → chaque végétal. */
export const RELATIONS_RECYCLAGE = ETRES.filter((e) => e.role !== 'decomposeur').length + ETRES.filter((e) => e.role === 'producteur').length;

// ——— Populations ———————————————————————————————————————————————————————————————————————————

/** Effectif de départ (1 km² de savane, ordres de grandeur fictifs) et son unité. */
export const EFFECTIF: Record<string, { depart: number; unite: string; decimales?: number }> = {
  herbe: { depart: 300, unite: 't' },
  mil: { depart: 60, unite: 't' },
  criquet: { depart: 200000, unite: 'individus' },
  souris: { depart: 3000, unite: 'individus' },
  poule: { depart: 400, unite: 'individus' },
  margouillat: { depart: 2000, unite: 'individus' },
  serpent: { depart: 120, unite: 'individus' },
  epervier: { depart: 6, unite: 'individus' },
  decomposeurs: { depart: 80, unite: 't' },
};

/**
 * Part de chaque nourriture dans le régime (somme 1). Pour les décomposeurs : part des restes
 * venant de chaque être vivant (surtout des végétaux morts).
 */
const REGIME: Record<string, Record<string, number>> = {
  criquet: { herbe: 0.6, mil: 0.4 },
  souris: { mil: 1 },
  poule: { mil: 0.6, criquet: 0.4 },
  margouillat: { criquet: 1 },
  serpent: { souris: 0.6, margouillat: 0.4 },
  epervier: { souris: 0.5, poule: 0.3, serpent: 0.2 },
  decomposeurs: { herbe: 0.32, mil: 0.14, criquet: 0.04, souris: 0.02, poule: 0.02, margouillat: 0.02, serpent: 0.01, epervier: 0.005 },
};
/** Part des restes venant d'ailleurs (feuilles des arbres, bouses du bétail) : stable dans ce modèle. */
const RESTES_AUTRES = 0.425;
/** Part de la mortalité de chaque population due à chaque prédateur (le reste : autres causes). */
const PREDATION: Record<string, Record<string, number>> = {
  herbe: { criquet: 0.35 },
  mil: { criquet: 0.15, souris: 0.2, poule: 0.15 },
  criquet: { poule: 0.3, margouillat: 0.45 },
  souris: { serpent: 0.4, epervier: 0.3 },
  poule: { epervier: 0.3 },
  margouillat: { serpent: 0.5 },
  serpent: { epervier: 0.4 },
};
/** Vitesse de réaction de chaque population (les petits animaux réagissent plus vite). */
const REACTIVITE: Record<string, number> = { herbe: 0.6, mil: 0.6, criquet: 0.9, souris: 0.8, poule: 0.5, margouillat: 0.6, serpent: 0.45, epervier: 0.35, decomposeurs: 0.6 };
const PRESSION_ACTION = 0.7;
const SEUIL_DISPARITION = 0.03;

/** Une saison : chaque population (relative, 1 = départ) suit sa nourriture et ses prédateurs. */
function saisonSuivante(x: Record<string, number>, action: Action | null): Record<string, number> {
  const y: Record<string, number> = {};
  for (const e of ETRES) {
    const i = e.id;
    if (action?.type === 'disparition' && action.cible === i) {
      y[i] = 0;
      continue;
    }
    if (x[i] <= 0) {
      y[i] = 0;
      continue;
    }
    // Nourriture : moyenne pondérée des proies (végétaux : sels minéraux rendus par les décomposeurs).
    // Décomposeurs : restes des êtres vivants du réseau + restes venus d'ailleurs.
    const nourriture =
      e.role === 'producteur'
        ? 0.4 + 0.6 * Math.min(x.decomposeurs, 1.15)
        : Object.entries(REGIME[i]).reduce((s, [j, w]) => s + w * x[j], e.role === 'decomposeur' ? RESTES_AUTRES : 0);
    const pred = PREDATION[i] ?? {};
    const pression = 1 + Object.entries(pred).reduce((s, [k, q]) => s + q * (x[k] - 1), 0);
    // Nourriture par individu (1 au départ) : sans nourriture, la population s'éteint ; avec plus
    // de nourriture par individu, elle grandit. Les prédateurs plus nombreux la font baisser.
    let g = 1.2 * (Math.min(nourriture / x[i], 3) - 1) - 0.9 * (pression - 1);
    if (action?.cible === i) g += action.type === 'augmentation' ? PRESSION_ACTION : action.type === 'diminution' ? -PRESSION_ACTION : 0;
    const v = x[i] * Math.exp(REACTIVITE[i] * g);
    y[i] = v < SEUIL_DISPARITION ? 0 : Math.min(v, 6);
  }
  return y;
}

/**
 * Populations relatives saison par saison, de 0 à `saisons`. Index 0 : juste après l'action (une
 * disparition est immédiate ; une diminution ou une augmentation agit saison après saison).
 */
export function trajectoire(action: Action | null, saisons: number): Record<string, number>[] {
  const t: Record<string, number>[] = [Object.fromEntries(ETRES.map((e) => [e.id, action?.type === 'disparition' && action.cible === e.id ? 0 : 1]))];
  for (let s = 0; s < saisons; s++) t.push(saisonSuivante(t[t.length - 1], action));
  return t;
}

/** Effectif (dans l'unité de l'espèce) pour une population relative. */
export const effectif = (id: string, relatif: number) => {
  const v = EFFECTIF[id].depart * relatif;
  return v >= 100 ? Math.round(v / 10) * 10 : v >= 10 ? Math.round(v) : Math.round(v * 10) / 10;
};

/** Variation en % depuis le départ, arrondie. */
export const variation = (relatif: number) => Math.round((relatif - 1) * 100);

/** Tendance lisible pour le tableau. */
export function tendance(relatif: number): 'disparu' | 'baisse' | 'stable' | 'hausse' {
  if (relatif <= 0) return 'disparu';
  if (relatif < 0.9) return 'baisse';
  if (relatif > 1.1) return 'hausse';
  return 'stable';
}
