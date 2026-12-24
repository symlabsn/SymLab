/**
 * Modèle « métaux usuels » : cinq métaux à l'air humide, dans la flamme et dans un acide dilué.
 * Masses en g, volumes de gaz en mL, durées en années (air) ou en minutes (flamme, acide), épaisseurs en µm.
 */
export const VERSION_MODELE_METAUX = '1.0.0';
export type Poste = 'lames' | 'chauffer' | 'tubes' | 'volume';
export type Metal = 'aluminium' | 'zinc' | 'fer' | 'plomb' | 'cuivre';
export type Lame = Metal | 'X';
export interface FicheMetal {
  nom: string;
  symbole: string;
  ion: string;
  /** Électrons perdus par atome, masse molaire (g/mol), masse volumique (g/cm³). */
  z: number;
  M: number;
  rho: number;
  aimant: boolean;
  aspect: string;
  couleur: string;
}
export const METAUX: Record<Metal, FicheMetal> = {
  aluminium: { nom: 'Aluminium', symbole: 'Al', ion: 'Al³⁺', z: 3, M: 27, rho: 2.7, aimant: false, aspect: 'blanc argenté', couleur: '#dfe3e8' },
  zinc: { nom: 'Zinc', symbole: 'Zn', ion: 'Zn²⁺', z: 2, M: 65, rho: 7.1, aimant: false, aspect: 'gris bleuté', couleur: '#a9b8c9' },
  fer: { nom: 'Fer', symbole: 'Fe', ion: 'Fe²⁺', z: 2, M: 56, rho: 7.9, aimant: true, aspect: 'gris', couleur: '#8f9399' },
  plomb: { nom: 'Plomb', symbole: 'Pb', ion: 'Pb²⁺', z: 2, M: 207, rho: 11.3, aimant: false, aspect: 'gris sombre, mou', couleur: '#6d7280' },
  cuivre: { nom: 'Cuivre', symbole: 'Cu', ion: 'Cu²⁺', z: 2, M: 63.5, rho: 8.9, aimant: false, aspect: 'rouge orangé', couleur: '#d9793f' },
};
export const IDS = Object.keys(METAUX) as Metal[];
const arr = (x: number, d = 2) => Math.round(x * 10 ** d) / 10 ** d;

/* ---------- Lames à l'air ---------- */
/** Lame de 10 cm × 20 cm × 1 mm. */
export const LAME = { volume: 20, epaisseur: 1000 };
export const MYSTERE: Metal = 'zinc';
export type Essai = 'aimant' | 'peser' | 'gratter';
export type Climat = 'sec' | 'mer';
export const CLIMATS: Record<Climat, string> = { sec: 'Air sec de l’intérieur', mer: 'Air humide et salé de la côte' };
/** Perte d'épaisseur par face et par an (µm). */
const VITESSE: Record<Metal, Record<Climat, number>> = {
  aluminium: { sec: 0.05, mer: 0.5 },
  zinc: { sec: 0.4, mer: 5 },
  fer: { sec: 10, mer: 100 },
  plomb: { sec: 0.3, mer: 1 },
  cuivre: { sec: 0.3, mer: 3 },
};
export const DUREES: [number, string][] = [[0, 'lame neuve'], [1 / 52, '1 semaine'], [1 / 12, '1 mois'], [0.5, '6 mois'], [1, '1 an'], [5, '5 ans'], [10, '10 ans'], [20, '20 ans']];
export const vraie = (l: Lame): Metal => (l === 'X' ? MYSTERE : l);
export const masseLame = (l: Lame) => arr(METAUX[vraie(l)].rho * LAME.volume, 1);

/** État d'une lame après `ans` années : épaisseur perdue sur les deux faces, couche formée. */
export function corrosion(metal: Metal, climat: Climat, ans: number) {
  const v = VITESSE[metal][climat];
  const perte = Math.min(LAME.epaisseur, 2 * v * ans);
  const mer = climat === 'mer';
  // Part de la surface couverte (0 à 1) et, pour le cuivre, part devenue verte.
  const couvre = { fer: 1 - Math.exp((-ans * v) / 8), zinc: 1 - Math.exp(-ans * (mer ? 3 : 0.5)), plomb: 1 - Math.exp(-ans * (mer ? 6 : 2)), aluminium: 1 - Math.exp(-ans * 4), cuivre: 1 - Math.exp(-ans * (mer ? 5 : 0.9)) }[metal];
  const vert = metal === 'cuivre' ? Math.max(0, Math.min(1, mer ? (ans - 0.6) / 9 : (ans - 12) / 60)) : 0;
  const percee = perte >= LAME.epaisseur;
  const couche = ans === 0 ? 'aucune' : metal === 'fer' ? 'rouille' : metal === 'aluminium' ? 'alumine' : metal === 'zinc' ? 'oxyde et carbonate de zinc' : metal === 'plomb' ? 'oxyde et carbonate de plomb' : vert > 0.1 ? 'vert-de-gris' : 'oxyde de cuivre';
  const aspect =
    ans === 0 ? 'brillante'
    : percee ? 'percée par la rouille'
    : metal === 'fer' ? (couvre < 0.35 ? 'tachée de rouille' : 'couverte de rouille')
    : metal === 'aluminium' ? 'presque inchangée'
    : metal === 'cuivre' ? (vert > 0.6 ? 'verte' : vert > 0.1 ? 'brune et verte' : couvre > 0.3 ? 'brune' : 'à peine ternie')
    : couvre > 0.3 ? 'grise et mate' : 'à peine ternie';
  return { perte: arr(perte, 2), reste: arr((100 * (LAME.epaisseur - perte)) / LAME.epaisseur, 1), couvre, vert, percee, couche, aspect, protege: metal !== 'fer' };
}

/* ---------- Oxydation à chaud ---------- */
export type Gaz = 'air' | 'o2';
/** `k` : masse de dioxygène fixée par gramme de métal ; durées de réaction complète (min). */
export const OXYDES: Record<Metal, { formule: string; nom: string; couleur: string; teinte: string; equation: string; k: number; air: number; o2: number; vu: string }> = {
  fer: { formule: 'Fe₃O₄', nom: 'oxyde magnétique de fer', couleur: '#26262b', teinte: 'gris-noir', equation: '3 Fe + 2 O₂ → Fe₃O₄', k: 64 / 168, air: 3, o2: 1, vu: 'La paille de fer devient incandescente et lance des étincelles.' },
  aluminium: { formule: 'Al₂O₃', nom: 'oxyde d’aluminium, ou alumine', couleur: '#f7f7f5', teinte: 'blanc', equation: '4 Al + 3 O₂ → 2 Al₂O₃', k: 96 / 108, air: 4, o2: 1, vu: 'La poudre brûle avec une lumière blanche éblouissante.' },
  zinc: { formule: 'ZnO', nom: 'oxyde de zinc', couleur: '#f3f3ea', teinte: 'blanc', equation: '2 Zn + O₂ → 2 ZnO', k: 32 / 130, air: 3, o2: 1, vu: 'Le zinc fond, puis brûle avec une flamme bleu-vert.' },
  cuivre: { formule: 'CuO', nom: 'oxyde de cuivre', couleur: '#1b191a', teinte: 'noir', equation: '2 Cu + O₂ → 2 CuO', k: 32 / 127, air: 12, o2: 4, vu: 'Le cuivre noircit lentement, sans flamme.' },
  plomb: { formule: 'PbO', nom: 'oxyde de plomb', couleur: '#e2b93b', teinte: 'jaune', equation: '2 Pb + O₂ → 2 PbO', k: 32 / 414, air: 8, o2: 3, vu: 'Le plomb fond, puis se couvre d’une poudre jaune.' },
};
export function oxydation(m: Pick<Metaux, 'metal' | 'mC' | 'gaz' | 'tC'>) {
  const o = OXYDES[m.metal];
  const x = Math.min(1, m.tC / o[m.gaz]);
  const mO2 = m.mC * o.k * x;
  return { x: arr(x, 3), mO2: arr(mO2, 2), reste: arr(m.mC * (1 - x), 2), oxyde: arr(m.mC * x * (1 + o.k), 2), total: arr(m.mC + mO2, 2), fini: x >= 1 };
}

/* ---------- Action des acides dilués ---------- */
export type AcideT = 'chlorhydrique' | 'sulfurique' | 'citron';
export const ACIDES: Record<AcideT, { nom: string; couleur: string; lenteur: number }> = {
  chlorhydrique: { nom: 'Acide chlorhydrique dilué', couleur: '#cfe6f0', lenteur: 1 },
  sulfurique: { nom: 'Acide sulfurique dilué', couleur: '#d9e3ec', lenteur: 1 },
  citron: { nom: 'Jus de citron', couleur: '#efe7a4', lenteur: 25 },
};
export const EQUATIONS: Partial<Record<Metal, string>> = { aluminium: '2 Al + 6 H⁺ → 2 Al³⁺ + 3 H₂', zinc: 'Zn + 2 H⁺ → Zn²⁺ + H₂', fer: 'Fe + 2 H⁺ → Fe²⁺ + H₂' };
/** Durée caractéristique et retard (min) : la couche d'alumine doit d'abord disparaître. */
const CINETIQUE: Partial<Record<Metal, [number, number]>> = { aluminium: [2.5, 2], zinc: [4, 0], fer: [11, 0] };
export const VM = 24000;
/** Un petit ruban de 0,1 g dans 15 mL d'acide à 1 mol/L. */
export const TUBE = { m: 0.1, V: 15, C: 1 };
export function attaque(metal: Metal, masse: number, C: number, V: number, t: number, lenteur = 1) {
  const f = METAUX[metal];
  const c = CINETIQUE[metal];
  const nM = masse / f.M;
  const nH = (C * V) / 1000;
  if (!c) return { reagit: false, x: 0, h2: 0, reste: arr(masse, 3), bulles: 0, fini: false, nM, nH, h2max: 0, limitant: '' as '' | 'metal' | 'acide' | 'les deux' };
  const max = Math.min((nM * f.z) / 2, nH / 2);
  const [tau, d] = [(c[0] * lenteur) / Math.sqrt(C), c[1] * lenteur];
  const u = Math.max(0, t - d) / tau;
  const x = u >= 5 ? 1 : 1 - Math.exp(-u);
  const n = max * x;
  const ecart = (nM * f.z - nH) / Math.max(nM * f.z, nH);
  return {
    reagit: true, x: arr(x, 3), h2: arr(n * VM, 1), reste: arr(masse - ((2 * n) / f.z) * f.M, 3),
    bulles: t < d || x >= 1 || !t ? 0 : Math.min(1, (Math.exp(-u) * 4) / tau), fini: x >= 1, nM, nH, h2max: arr(max * VM, 1),
    limitant: (Math.abs(ecart) < 0.01 ? 'les deux' : ecart < 0 ? 'metal' : 'acide') as '' | 'metal' | 'acide' | 'les deux',
  };
}
export const C_ACIDE = [0.1, 0.5, 1] as const;
export const V_ACIDE = [20, 50, 100] as const;
export const EPROUVETTE = 250;
export const DUREE = 60;

/* ---------- État et gestes ---------- */
export interface Metaux {
  poste: Poste;
  metal: Metal;
  /** Lame choisie : un métal ou la lame peinte X ; essais faits ; lame posée sur la balance. */
  lame: Lame;
  essais: Partial<Record<Lame, Essai[]>>;
  pesee: Lame | null;
  climat: Climat;
  duree: number;
  mystere: boolean;
  reponse: Metal | '';
  mC: number;
  gaz: Gaz;
  tC: number;
  acide: AcideT;
  verse: boolean;
  tT: number;
  /** Tubes déjà présentés à la flamme : true si le gaz a « aboyé ». */
  flamme: Partial<Record<Metal, boolean>>;
  mV: number;
  C: number;
  V: number;
  plonge: boolean;
  tV: number;
  geste: string;
  n: number;
  resolues: string[];
}
export function metauxDepart(poste: Poste = 'lames', patch: Partial<Metaux> = {}): Metaux {
  return {
    poste, metal: poste === 'volume' || poste === 'tubes' ? 'zinc' : 'fer', lame: 'fer', essais: {}, pesee: null, climat: 'mer', duree: 0, mystere: false, reponse: '',
    mC: 3, gaz: 'air', tC: 0, acide: 'chlorhydrique', verse: false, tT: 0, flamme: {}, mV: 0.65, C: 1, V: 50, plonge: false, tV: 0, geste: '', n: 0, resolues: [], ...patch,
  };
}
export const lames = (m: Metaux): Lame[] => (m.mystere ? [...IDS, 'X'] : IDS);
export const etatLame = (m: Metaux, l: Lame = m.lame) => ({ ...corrosion(vraie(l), m.climat, l === 'X' ? 0 : DUREES[m.duree][0]), essais: m.essais[l] ?? [] });
export const tube = (m: Metaux, id: Metal = m.metal) => attaque(id, TUBE.m, TUBE.C, TUBE.V, m.verse ? m.tT : 0, ACIDES[m.acide].lenteur);
export const flacon = (m: Metaux) => attaque(m.metal, m.mV, m.C, m.V, m.plonge ? m.tV : 0);

const geste = (m: Metaux, g: string, p: Partial<Metaux>): Metaux => ({ ...m, ...p, geste: g, n: m.n + 1 });
export const changerPoste = (m: Metaux, poste: Poste): Metaux => ({ ...m, poste, geste: '' });
export const choisir = (m: Metaux, l: Lame): Metaux => (l === 'X' ? { ...m, lame: 'X', geste: '' } : { ...m, lame: l, metal: l, geste: '', ...(l === m.metal ? {} : { tC: 0, plonge: false, tV: 0 }) });
export function essayer(m: Metaux, e: Essai): Metaux {
  const deja = m.essais[m.lame] ?? [];
  return geste(m, e, { essais: { ...m.essais, [m.lame]: deja.includes(e) ? deja : [...deja, e] }, pesee: e === 'peser' ? m.lame : m.pesee });
}
export function regler(m: Metaux, r: Partial<Metaux>): Metaux {
  const n: Metaux = { ...m, ...r, geste: '' };
  if ('mC' in r || 'gaz' in r) n.tC = 0;
  if ('acide' in r) Object.assign(n, { verse: false, tT: 0, flamme: {} });
  if ('mV' in r || 'C' in r || 'V' in r) Object.assign(n, { plonge: false, tV: 0 });
  // Une lame plus ancienne n'est plus la lame neuve essayée.
  if ('duree' in r || 'climat' in r) Object.assign(n, { essais: {}, pesee: null });
  return n;
}
export const vieillir = (m: Metaux): Metaux => (m.duree < DUREES.length - 1 ? geste(regler(m, { duree: m.duree + 1 }), 'vieillir', {}) : m);
export const chauffer = (m: Metaux, dt: number): Metaux => (oxydation(m).fini ? m : geste(m, 'chauffer', { tC: arr(Math.min(OXYDES[m.metal][m.gaz], m.tC + dt), 2) }));
export const verser = (m: Metaux): Metaux => (m.verse ? m : geste(m, 'verser', { verse: true, tT: 0, flamme: {} }));
export function attendre(m: Metaux, dt: number): Metaux {
  if (m.poste === 'tubes') return m.verse && m.tT < DUREE ? geste(m, 'attendre', { tT: Math.min(DUREE, m.tT + dt) }) : m;
  return m.plonge && m.tV < DUREE ? geste(m, 'attendre', { tV: Math.min(DUREE, m.tV + dt) }) : m;
}
/** Il faut au moins 4 mL de gaz dans le tube pour entendre la petite détonation. */
export const enflammer = (m: Metaux): Metaux => geste(m, 'flamme', { flamme: { ...m.flamme, [m.metal]: tube(m).h2 >= 4 } });
export const plonger = (m: Metaux): Metaux => (m.plonge ? m : geste(m, 'plonger', { plonge: true, tV: 0 }));
export const recommencer = (m: Metaux): Metaux =>
  geste(m, 'rincer', { lames: { essais: {}, pesee: null, duree: 0 }, chauffer: { tC: 0 }, tubes: { verse: false, tT: 0, flamme: {} }, volume: { plonge: false, tV: 0 } }[m.poste]);
