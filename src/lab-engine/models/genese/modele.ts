/**
 * Genèse d'un sol (SVT 5e, L10). Cinq postes : la roche s'altère, la litière devient humus, le sol se forme
 * au fil des siècles, deux blocs comparés (pluie, végétation, pente), protéger un champ en pente.
 * Règles, valeurs et sources : voir docs/lab/modeles/genese-sol.md. Fonctions pures.
 */
export const VERSION_MODELE_GENESE = '1.0.0';

export type Poste = 'roche' | 'litiere' | 'temps' | 'facteurs' | 'proteger';
export const POSTES: Poste[] = ['roche', 'litiere', 'temps', 'facteurs', 'proteger'];
const borne = (x: number, a: number, b: number) => Math.min(b, Math.max(a, x));

// ——— La roche s'altère ————————————————————————————————————————————————————————————————————————————

export type Agent = 'chaleur' | 'eau' | 'racines';
export const AGENTS: { id: Agent; nom: string; texte: string; force: number }[] = [
  { id: 'chaleur', nom: 'Chaud et froid', texte: 'Le jour, la roche chauffe et se dilate. La nuit, elle se contracte. Peu à peu, elle se fissure.', force: 1 },
  { id: 'eau', nom: 'Eau de pluie', texte: 'L’eau entre dans les fissures. Elle attaque lentement certains minéraux et les transforme en argile.', force: 1.6 },
  { id: 'racines', nom: 'Racines', texte: 'Les racines s’enfoncent dans les fissures, grossissent et écartent les blocs.', force: 1.2 },
];
export const ANS_ROCHE_MAX = 2000;
export interface Roche {
  /** Part de la roche encore en blocs, réduite en sable, changée en argile (%). */
  blocs: number;
  sable: number;
  argile: number;
  /** Ouverture des fissures (0 à 1). */
  fissures: number;
}
export function alteration(agents: Agent[], ans: number): Roche {
  const a = agents.reduce((t, id) => t + AGENTS.find((x) => x.id === id)!.force, 0);
  // Plusieurs agents réunis s'entraident : les fissures laissent entrer l'eau et les racines.
  const force = a * (1 + 0.35 * Math.max(0, agents.length - 1));
  const perdu = 100 * (1 - Math.exp((-force * ans) / 4200));
  const argile = agents.includes('eau') ? perdu * 0.45 * (1 - Math.exp(-ans / 900)) : 0;
  return { blocs: 100 - perdu, sable: perdu - argile, argile, fissures: 1 - Math.exp((-force * ans) / 900) };
}

// ——— La litière devient humus —————————————————————————————————————————————————————————————————————

export type IdSac = 'large' | 'fin' | 'sterile';
export interface Sac {
  id: IdSac;
  nom: string;
  texte: string;
  /** Vitesse de décomposition en terre bien humide (par semaine). */
  k: number;
}
export const SACS: Sac[] = [
  { id: 'large', nom: 'Grosses mailles', texte: 'Les vers, les cloportes, les champignons et les bactéries peuvent entrer.', k: 0.115 },
  { id: 'fin', nom: 'Mailles très fines', texte: 'Seuls les champignons et les bactéries peuvent entrer.', k: 0.052 },
  { id: 'sterile', nom: 'Terre stérilisée', texte: 'La terre a été chauffée et le sac fermé : aucun être vivant.', k: 0.004 },
];
export const SEMAINES_MAX = 24;
export const MASSE_FEUILLES = 20; // g de feuilles sèches au départ
/** Effet de l'humidité de la terre (%) : nul à sec, maximal vers 60 %, plus faible en terre noyée. */
export const effetHumidite = (h: number) => (h <= 5 ? 0.04 : h <= 60 ? 0.04 + (0.96 * (h - 5)) / 55 : 1 - (0.55 * (h - 60)) / 40);
/** Masse de feuilles encore reconnaissables (g). */
export const masseRestante = (sac: Sac, semaines: number, humidite: number) => MASSE_FEUILLES * Math.exp(-sac.k * effetHumidite(humidite) * semaines);

// ——— Le sol se forme ——————————————————————————————————————————————————————————————————————————————

export interface Milieu {
  /** Pluie (mm par an), végétation (% du sol couvert), pente (%). */
  pluie: number;
  vegetation: number;
  pente: number;
}
export const TEMOIN: Milieu = { pluie: 800, vegetation: 80, pente: 2 };
export const BORNES = { pluie: [100, 1600], vegetation: [0, 100], pente: [0, 30] } as const;
export const INSTANTS = [0, 100, 300, 600, 1000, 1500, 2000, 3000, 4000, 5000, 7500, 10000, 15000, 20000];
export const PROFONDEUR = 150;

export type IdHorizon = 'litiere' | 'humifere' | 'mineral' | 'accumulation' | 'alteree' | 'mere';
export const HORIZONS: Record<IdHorizon, { nom: string; texte: string }> = {
  litiere: { nom: 'Litière', texte: 'Des feuilles mortes et des débris, encore peu décomposés.' },
  humifere: { nom: 'Horizon humifère', texte: 'Sombre : l’humus y est mélangé aux grains minéraux par les vers et les termites.' },
  mineral: { nom: 'Débris fins', texte: 'Des sables et des argiles sortis de la roche, avec très peu d’humus.' },
  accumulation: { nom: 'Horizon d’accumulation', texte: 'L’eau de pluie y dépose l’argile et le fer entraînés depuis la surface. Il devient rouge-ocre.' },
  alteree: { nom: 'Roche mère altérée', texte: 'Des morceaux de roche fissurés, qui s’effritent.' },
  mere: { nom: 'Roche mère', texte: 'La roche intacte. Le sol se forme à partir d’elle.' },
};
export interface Couche {
  id: IdHorizon;
  de: number;
  a: number;
}
export interface Sol {
  /** Épaisseur du sol au-dessus de la roche altérée (cm), litière comprise. */
  epaisseur: number;
  /** Teneur en humus de la couche sombre (%). */
  humus: number;
  /** Rougissement de l'horizon d'accumulation (0 à 1). */
  accumulation: number;
  /** Terre emportée depuis le début (cm). */
  erode: number;
  couches: Couche[];
}
const effetPluie = (p: number) => p / (p + 550);
/** Terre produite par la roche (cm par an) sous `S` cm de sol : la roche enfouie s'altère moins vite. */
export const production = (m: Milieu, S: number) => 0.021 * effetPluie(m.pluie) * (0.5 + 0.5 * (m.vegetation / 100)) * Math.exp(-S / 60);
/** Terre emportée par le ruissellement (cm par an). */
export const erosion = (m: Milieu) => 0.014 * (m.pente / 30) * (1 - 0.94 * (m.vegetation / 100)) * (m.pluie / 800);

export function former(m: Milieu, ans: number): Sol {
  let S = 0;
  let erode = 0;
  const pas = 50;
  for (let t = 0; t < ans; t += pas) {
    const dt = Math.min(pas, ans - t);
    const p = production(m, S) * dt;
    const e = Math.min(S + p, erosion(m) * dt);
    S += p - e;
    erode += e;
  }
  const v = m.vegetation / 100;
  const fp = effetPluie(m.pluie) / effetPluie(800);
  // Sans terre, presque pas de plantes ; sans plantes, pas d'humus.
  const vie = v * (1 - Math.exp(-S / 6));
  const litiere = Math.min(S * 0.25, 4 * vie * Math.min(1, fp));
  const humus = Math.min(8, 6 * vie * fp * (1 - Math.exp(-ans / 1200)));
  const sombre = Math.min((S - litiere) * 0.55, 30 * vie * (1 - Math.exp(-ans / 2500)));
  const infiltre = (m.pluie / 800) * (1 - 0.7 * (m.pente / 30) * (1 - 0.6 * v));
  const accumulation = borne((1 - Math.exp(-Math.max(0, ans - 1200) / 6000)) * infiltre * 1.15, 0, 1);
  const reste = S - litiere - sombre;
  const rouge = reste * accumulation;
  const alteree = Math.min(42, 10 * effetPluie(m.pluie) * 2 * (1 - Math.exp(-ans / 400)) + 0.42 * S);
  const l: [IdHorizon, number][] = [
    ['litiere', litiere],
    ['humifere', sombre],
    ['mineral', reste - rouge],
    ['accumulation', rouge],
    ['alteree', alteree],
  ];
  const couches: Couche[] = [];
  let y = 0;
  for (const [id, e] of l) {
    if (e < 0.4) continue;
    couches.push({ id, de: y, a: Math.min(PROFONDEUR - 8, y + e) });
    y = couches.at(-1)!.a;
  }
  couches.push({ id: 'mere', de: y, a: PROFONDEUR });
  return { epaisseur: S, humus, accumulation, erode, couches };
}

// ——— Protéger un champ ————————————————————————————————————————————————————————————————————————————

export type Pratique = 'paille' | 'cordons' | 'arbres' | 'compost';
export const PRATIQUES: { id: Pratique; nom: string; texte: string; perte: number; humus: number }[] = [
  { id: 'paille', nom: 'Paille sur le sol', texte: 'Elle amortit les gouttes de pluie et freine l’eau.', perte: 0.35, humus: 0.12 },
  { id: 'cordons', nom: 'Cordons de pierres', texte: 'Posés en travers de la pente, ils arrêtent la terre et laissent passer l’eau.', perte: 0.45, humus: 0 },
  { id: 'arbres', nom: 'Arbres gardés (kad)', texte: 'Leurs racines tiennent la terre et leurs feuilles la nourrissent.', perte: 0.6, humus: 0.1 },
  { id: 'compost', nom: 'Compost et fumier', texte: 'Ils remplacent l’humus que les récoltes épuisent.', perte: 0.85, humus: 0.3 },
];
export const ANNEES_MAX = 100;
/** Le champ : un sol de 15 000 ans défriché, sur une pente de 8 %. */
export const CHAMP = { epaisseur: 60, sombre: 24, humus: 4 };
export interface Champ {
  /** Terre restante (cm), humus de la couche sombre (%), terre perdue (cm). */
  epaisseur: number;
  humus: number;
  perdu: number;
  siecles: number;
}
export function cultiver(pratiques: Pratique[], ans: number): Champ {
  const p = PRATIQUES.filter((x) => pratiques.includes(x.id));
  const perte = 0.3 * p.reduce((t, x) => t * x.perte, 1);
  const perdu = Math.min(CHAMP.epaisseur, perte * ans);
  const apport = p.reduce((t, x) => t + x.humus, 0);
  // L'humus tend vers un équilibre fixé par les apports.
  const cible = Math.min(6, 0.5 + 9 * apport);
  const humus = cible + (CHAMP.humus - cible) * Math.exp(-ans / 22);
  return { epaisseur: CHAMP.epaisseur - perdu, humus, perdu, siecles: perdu * SIECLES_PAR_CM };
}
/** Temps qu'il faut à la roche pour refaire 1 cm de sol, dans le milieu témoin (siècles). */
export const SIECLES_PAR_CM = 2;

// ——— Tableau des facteurs —————————————————————————————————————————————————————————————————————————

export type Facteur = 'pluie' | 'vegetation' | 'pente' | 'duree';
export const FACTEURS: Record<Facteur, { question: string; options: string[]; reponse: number }> = {
  pluie: { question: 'Moins de pluie : le sol est', options: ['plus épais', 'moins épais', 'identique'], reponse: 1 },
  vegetation: { question: 'Sans plantes, il manque', options: ['l’horizon humifère', 'la roche mère'], reponse: 0 },
  pente: { question: 'Forte pente et peu de plantes : la terre', options: ['reste en place', 'est emportée'], reponse: 1 },
  duree: { question: 'Avec le temps, le sol', options: ['s’épaissit et ses couches se distinguent', 'devient de la roche'], reponse: 0 },
};
export const LIGNES = Object.keys(FACTEURS) as Facteur[];

// ——— Montage ——————————————————————————————————————————————————————————————————————————————————————

export interface Genese {
  poste: Poste;
  agents: Agent[];
  ansRoche: number;
  semaines: number;
  humidite: number;
  sac: IdSac;
  /** Indice dans INSTANTS, commun aux postes « temps » et « facteurs ». */
  temps: number;
  milieu: Milieu;
  vus: IdHorizon[];
  pratiques: Pratique[];
  annees: number;
  tableau: Record<string, number>;
}
export const geneseInitiale = (): Genese => ({ poste: 'roche', agents: [], ansRoche: 0, semaines: 0, humidite: 60, sac: 'large', temps: 0, milieu: { ...TEMOIN }, vus: [], pratiques: [], annees: 0, tableau: {} });
export const ans = (g: Pick<Genese, 'temps'>) => INSTANTS[g.temps];
export const milieuActif = (g: Genese): Milieu => (g.poste === 'facteurs' ? g.milieu : TEMOIN);

export const changerPoste = (g: Genese, poste: Poste): Genese => ({ ...g, poste });
export const basculerAgent = (g: Genese, a: Agent): Genese => ({ ...g, agents: g.agents.includes(a) ? g.agents.filter((x) => x !== a) : AGENTS.map((x) => x.id).filter((x) => x === a || g.agents.includes(x)) });
export const changerAnsRoche = (g: Genese, n: number): Genese => ({ ...g, ansRoche: borne(Math.round(n), 0, ANS_ROCHE_MAX) });
export const changerSemaines = (g: Genese, n: number): Genese => ({ ...g, semaines: borne(Math.round(n), 0, SEMAINES_MAX) });
/** Changer l'humidité recommence l'essai. */
export const changerHumidite = (g: Genese, h: number): Genese => ({ ...g, humidite: borne(Math.round(h), 0, 100), semaines: 0 });
export const choisirSac = (g: Genese, sac: IdSac): Genese => ({ ...g, sac });
export const changerTemps = (g: Genese, i: number): Genese => ({ ...g, temps: borne(Math.round(i), 0, INSTANTS.length - 1) });
export const changerMilieu = (g: Genese, x: Partial<Milieu>): Genese => {
  const m = { ...g.milieu, ...x };
  for (const k of ['pluie', 'vegetation', 'pente'] as const) m[k] = borne(Math.round(m[k]), BORNES[k][0], BORNES[k][1]);
  return { ...g, milieu: m };
};
export const memeQueTemoin = (g: Genese): Genese => ({ ...g, milieu: { ...TEMOIN } });
export const toucherHorizon = (g: Genese, id: IdHorizon): Genese => (g.poste === 'temps' && former(TEMOIN, ans(g)).couches.some((c) => c.id === id) && !g.vus.includes(id) ? { ...g, vus: [...g.vus, id] } : g);
export const basculerPratique = (g: Genese, p: Pratique): Genese => ({ ...g, pratiques: g.pratiques.includes(p) ? g.pratiques.filter((x) => x !== p) : PRATIQUES.map((x) => x.id).filter((x) => x === p || g.pratiques.includes(x)), annees: 0 });
export const changerAnnees = (g: Genese, n: number): Genese => ({ ...g, annees: borne(Math.round(n), 0, ANNEES_MAX) });
export const noterTableau = (g: Genese, f: Facteur, v: number): Genese => ({ ...g, tableau: { ...g.tableau, [f]: v } });
export const tableauJuste = (g: Genese) => LIGNES.every((f) => g.tableau[f] === FACTEURS[f].reponse);
/** Facteurs qui diffèrent du témoin. */
export const ecarts = (m: Milieu) => (['pluie', 'vegetation', 'pente'] as const).filter((k) => m[k] !== TEMOIN[k]);
