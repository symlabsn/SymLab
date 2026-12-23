/**
 * Jardin expérimental (SVT 6e, L8) : trois bacs à vitre où l'élève plante une graine de niébé ou une
 * bouture de tige de manioc, choisit le substrat, l'arrosage et l'éclairement, puis suit la plante
 * jusqu'au 70e jour (racines visibles derrière la vitre, hauteur, feuilles, fleurs, gousses).
 *
 * Repères publiés (docs/curriculum/validation-log.md) : variété de niébé Mélakh, semi-érigée,
 * floraison vers 45 jours, cycle de 52 à 61 jours ; Yacine, maturité vers 62 jours ; manioc, racines
 * et pousses entre 5 et 15 jours après la plantation, feuilles et racines de 18 à 40 jours.
 * Les hauteurs, le nombre de feuilles et l'effet chiffré du substrat ou de l'ombre sont des ordres de
 * grandeur choisis pour l'atelier, à vérifier par une vraie culture.
 */
export const BACS = ['1', '2', '3'] as const;
export type NomBac = (typeof BACS)[number];
export const JOURS_JARDIN = 70;

export type Depart = 'graine' | 'bouture';
export type Substrat = 'sable' | 'terre' | 'terreau';
export type Arrosage = 'aucun' | 'regulier' | 'exces';
export type Eclairement = 'soleil' | 'ombre' | 'obscurite';
export interface Bac {
  depart: Depart;
  substrat: Substrat;
  arrosage: Arrosage;
  eclairement: Eclairement;
}

type Fiche = { nom: string; court: string };
export const DEPART: Record<Depart, Fiche> = {
  graine: { nom: 'graine de niébé', court: 'graine' },
  bouture: { nom: 'bouture de tige de manioc', court: 'bouture' },
};
export const SUBSTRAT: Record<Substrat, Fiche & { effet: number }> = {
  sable: { nom: 'sable', court: 'sable', effet: 0.55 },
  terre: { nom: 'terre de jardin', court: 'terre', effet: 1 },
  terreau: { nom: 'terre mélangée à du compost', court: 'compost', effet: 1.2 },
};
export const ARROSAGE: Record<Arrosage, Fiche> = {
  aucun: { nom: 'jamais arrosé', court: 'sans eau' },
  regulier: { nom: 'arrosé régulièrement', court: 'régulier' },
  exces: { nom: 'noyé (eau stagnante)', court: 'noyé' },
};
export const ECLAIREMENT: Record<Eclairement, Fiche & { effet: number }> = {
  soleil: { nom: 'au soleil', court: 'soleil', effet: 1 },
  ombre: { nom: 'sous un filet d’ombrage', court: 'ombre', effet: 0.6 },
  obscurite: { nom: 'sous un carton opaque', court: 'obscurité', effet: 0 },
};

export interface Releve {
  jour: number;
  bac: NomBac;
  depart: Depart;
  conditions: string;
  cond: Bac;
  stade: string;
  hauteur: number;
  feuilles: number;
  racines: number;
}
export interface Jardin {
  jour: number;
  essai: number;
  bacs: Record<NomBac, Bac>;
  journal: (Releve & { essai: number })[];
  /** Graines récoltées dans chaque bac (gousses mûres). */
  recolte: Partial<Record<NomBac, number>>;
}

const BON: Omit<Bac, 'depart'> = { substrat: 'terre', arrosage: 'regulier', eclairement: 'soleil' };
export const jardinDepart = (): Jardin => ({
  jour: 0,
  essai: 1,
  bacs: { 1: { depart: 'graine', ...BON }, 2: { depart: 'bouture', ...BON }, 3: { depart: 'graine', ...BON, substrat: 'sable' } },
  journal: [],
  recolte: {},
});

export interface Plante {
  depart: Depart;
  stade: string;
  /** 0 : en forme ; 1 : morte. */
  fane: number;
  morte: boolean;
  /** Hauteur au-dessus du sol pour le niébé, longueur de la plus grande pousse pour la bouture (cm). */
  hauteur: number;
  feuilles: number;
  /** Profondeur atteinte par les racines sous le point de départ (cm). */
  racines: number;
  /** Tige pâle et trop longue, faute de lumière. */
  etiolee: boolean;
  fleurs: number;
  gousses: number;
  /** 0 à 1 : gousses vertes, puis sèches et mûres. */
  maturite: number;
  /** Avancement continu des feuilles et des gousses (pour l'animation de la croissance). */
  rangs: number;
  nouees: number;
}

const borne = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const pente = (a: number, b: number, x: number) => {
  const t = borne((x - a) / (b - a));
  return t * t * (3 - 2 * t);
};
const dixieme = (x: number) => Math.round(x * 10) / 10;
/** Courbe en S de 0 (jour a) vers 1, moitié atteinte au jour m. */
const essor = (x: number, a: number, m: number, k: number) => {
  if (x <= a) return 0;
  const s = (t: number) => 1 / (1 + Math.exp(-(t - m) / k));
  return (s(x) - s(a)) / (1 - s(a));
};

export const vigueur = (b: Bac) => SUBSTRAT[b.substrat].effet * ECLAIREMENT[b.eclairement].effet;

/** Niébé : gonflement, radicule, levée, feuilles, fleurs vers 45 jours, gousses mûres vers 60 jours. */
function planteGraine(b: Bac, j: number): Plante {
  const p: Plante = { depart: 'graine', stade: 'graine semée', fane: 0, morte: false, hauteur: 0, feuilles: 0, racines: 0, etiolee: false, fleurs: 0, gousses: 0, maturite: 0, rangs: 0, nouees: 0 };
  if (b.arrosage === 'aucun') return j ? { ...p, stade: 'graine sèche, au repos' } : p;
  if (b.arrosage === 'exces') {
    if (j >= 8) return { ...p, stade: 'graine pourrie', fane: 1, morte: true };
    return j ? { ...p, stade: 'graine gonflée, sans air' } : p;
  }
  if (j < 2) return j ? { ...p, stade: 'graine gonflée' } : p;
  const v = vigueur(b);
  if (b.eclairement === 'obscurite') {
    // La plantule vit sur les réserves des cotylédons, puis meurt sans lumière.
    const fane = pente(13, 20, j);
    const hauteur = j < 4 ? 0 : dixieme(26 * pente(3, 13, j));
    return { ...p, stade: j < 4 ? 'radicule sortie' : fane >= 1 ? 'plante morte, réserves épuisées' : fane > 0 ? 'plante étiolée qui se fane' : 'levée, plante étiolée', fane, morte: fane >= 1, hauteur, feuilles: j >= 6 ? 2 : 0, racines: dixieme(9 * pente(1.5, 12, j)), etiolee: j >= 4 };
  }
  // Tant que les réserves des cotylédons nourrissent la plantule (dix premiers jours), le substrat
  // compte peu ; ensuite, il commande la croissance.
  const eff = 1 + (v - 1) * pente(6, 16, j);
  const hauteur = j < 4 ? 0 : 8 * pente(3, 9, j) + 44 * eff * essor(j, 9, 30, 6.5);
  const simples = j >= 6 ? 2 : 0;
  const rangs = Math.min(16, Math.max(0, (j - 9) / 3.4) * Math.min(1.15, eff));
  const feuilles = simples + Math.floor(rangs);
  const f0 = v >= 0.5 ? 45 : 50;
  const nb = Math.round(9 * v * v);
  const nouees = nb * borne((j - f0 - 3) / 7);
  const gousses = Math.floor(nouees);
  const fleurs = j >= f0 && j < f0 + 12 ? Math.max(1, Math.round(6 * v * (1 - Math.abs(j - f0 - 5) / 8))) : 0;
  const maturite = pente(f0 + 9, f0 + 17, j);
  const stade = j < 4 ? 'radicule sortie' : j < 7 ? 'levée' : j < 12 ? 'premières feuilles vertes' : j < f0 ? 'croissance' : gousses < 1 ? 'floraison' : maturite < 0.95 ? 'gousses vertes' : 'gousses mûres';
  return { ...p, stade, hauteur: dixieme(hauteur), feuilles, racines: dixieme(j < 2 ? 0 : 7 * pente(1.5, 8, j) + 20 * Math.min(1.1, eff) * essor(j, 6, 22, 7)), fleurs, gousses, maturite, rangs, nouees };
}

/** Manioc : racines puis pousses entre 5 et 15 jours, feuillage de 18 à 40 jours et au-delà. */
function planteBouture(b: Bac, j: number): Plante {
  const p: Plante = { depart: 'bouture', stade: 'bouture plantée', fane: 0, morte: false, hauteur: 0, feuilles: 0, racines: 0, etiolee: false, fleurs: 0, gousses: 0, maturite: 0, rangs: 0, nouees: 0 };
  if (b.arrosage === 'aucun') {
    const fane = pente(4, 16, j);
    return { ...p, stade: fane >= 1 ? 'bouture desséchée' : j ? 'bouture qui se dessèche' : p.stade, fane, morte: fane >= 1 };
  }
  if (b.arrosage === 'exces') {
    const fane = pente(6, 16, j);
    return { ...p, stade: fane >= 1 ? 'bouture pourrie' : j ? 'bouture gorgée d’eau, sans air' : p.stade, fane, morte: fane >= 1 };
  }
  const v = vigueur(b);
  const noir = b.eclairement === 'obscurite';
  const eff = noir ? 0.5 : 1 + (v - 1) * pente(12, 26, j);
  const racines = dixieme(j < 5 ? 0 : 8 * pente(5, 16, j) + 14 * Math.min(1.1, eff) * essor(j, 12, 34, 9));
  if (noir) {
    const fane = pente(26, 38, j);
    return { ...p, stade: j < 5 ? 'bouture plantée' : j < 9 ? 'racines sur la bouture' : fane >= 1 ? 'pousses mortes, réserves épuisées' : fane > 0 ? 'pousses étiolées qui se fanent' : 'pousses étiolées', fane, morte: fane >= 1, hauteur: dixieme(24 * pente(8, 26, j)), feuilles: j >= 14 ? 2 : 0, racines, etiolee: j >= 9 };
  }
  const hauteur = dixieme(j < 8 ? 0 : 5 * pente(7, 18, j) + 40 * eff * essor(j, 14, 46, 9));
  const rangs = j < 12 ? 0 : Math.min(18, 1 + ((j - 12) / 3.6) * Math.min(1.15, eff));
  const feuilles = Math.floor(rangs);
  const stade = j < 5 ? 'bouture plantée' : j < 8 ? 'racines sur la bouture' : j < 12 ? 'bourgeons qui s’ouvrent' : j < 24 ? 'jeunes pousses' : j < 45 ? 'croissance' : 'plante bien installée';
  return { ...p, stade, hauteur, feuilles, racines, rangs };
}

export const plante = (b: Bac, jour: number): Plante => (b.depart === 'graine' ? planteGraine(b, jour) : planteBouture(b, jour));
export const planteBac = (g: Jardin, n: NomBac) => plante(g.bacs[n], g.jour);
export const FACTEURS = ['depart', 'substrat', 'arrosage', 'eclairement'] as const;
export const differences = (a: Bac, b: Bac) => FACTEURS.filter((k) => a[k] !== b[k]);
export const texteBac = (b: Bac) => [DEPART[b.depart].court, SUBSTRAT[b.substrat].court, b.arrosage === 'regulier' ? null : ARROSAGE[b.arrosage].court, b.eclairement === 'soleil' ? null : ECLAIREMENT[b.eclairement].court].filter(Boolean).join(', ');

export const reglerBac = (g: Jardin, n: NomBac, r: Partial<Bac>): Jardin => (g.jour > 0 ? g : { ...g, bacs: { ...g.bacs, [n]: { ...g.bacs[n], ...r } } });
export const avancerJardin = (g: Jardin, n: number): Jardin => ({ ...g, jour: Math.min(JOURS_JARDIN, g.jour + n) });
/** Une page du journal : l'état des trois bacs, une seule fois par jour d'observation. */
export function noter(g: Jardin): Jardin {
  const reste = g.journal.filter((x) => x.essai !== g.essai || x.jour !== g.jour);
  const pages = BACS.map((n) => {
    const p = planteBac(g, n);
    return { essai: g.essai, jour: g.jour, bac: n, depart: p.depart, conditions: texteBac(g.bacs[n]), cond: g.bacs[n], stade: p.stade, hauteur: p.hauteur, feuilles: p.feuilles, racines: p.racines };
  });
  return { ...g, journal: [...reste, ...pages].slice(-60) };
}
export const joursNotes = (g: Jardin, essai = g.essai) => [...new Set(g.journal.filter((x) => x.essai === essai).map((x) => x.jour))].sort((a, b) => a - b);
/** Graines tirées des gousses mûres : environ 10 par gousse. */
export const grainesMures = (g: Jardin, n: NomBac) => {
  const p = planteBac(g, n);
  return p.maturite >= 0.95 ? p.gousses * 10 : 0;
};
export const recolter = (g: Jardin): Jardin => ({ ...g, recolte: Object.fromEntries(BACS.map((n) => [n, grainesMures(g, n)]).filter(([, q]) => q)) });
export const replanter = (g: Jardin): Jardin => ({ ...g, jour: 0, essai: g.essai + 1, recolte: {} });
