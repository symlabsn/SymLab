/**
 * Séparer les constituants d'un mélange : décantation et filtration d'une eau boueuse et salée, ampoule
 * à décanter, distillation, électrolyse de l'eau, tests. Durées accélérées, débits choisis.
 */
export const VERSION_MODELE_SEPARATION = '1.0.0';
export type Poste = 'filtre' | 'ampoule' | 'distillation' | 'electrolyse' | 'tests';
export type Echantillon = 'depart' | 'filtrat' | 'distillat' | 'huile';
export type Test = 'sulfate' | 'coupelle';
export const ECHANTILLONS: { id: Echantillon; nom: string; eau: boolean; residu: string | null }[] = [
  { id: 'depart', nom: 'eau de départ', eau: true, residu: 'terre et sel' },
  { id: 'filtrat', nom: 'filtrat', eau: true, residu: 'cristaux de sel' },
  { id: 'distillat', nom: 'distillat', eau: true, residu: null },
  { id: 'huile', nom: 'huile', eau: false, residu: 'huile, qui ne s’évapore pas' },
];
export const echantillonDe = (id: Echantillon) => ECHANTILLONS.find((e) => e.id === id) as (typeof ECHANTILLONS)[number];

/** Eau boueuse et salée : 200 mL, 35 g de sel par litre ; la boue reste au fond après repos. */
export const V_BOUE = 200;
export const FOND_BOUE = 20;
export const SEL_G_L = 35;
export const T_REPOS = 300;
export const T_FILTRE = 180;
/** Ampoule : 60 mL d'eau colorée, 40 mL d'huile. */
export const AMPOULE = { eau: 60, huile: 40, debit: [0, 0.8, 4], repos: 12 };
/** Ballon : 100 mL de filtrat ; on arrête de chauffer avant qu'il soit sec. */
export const BALLON = { V: 100, reste: 20, chauffe: 300, debit: 10 / 60 };
export const TUBE = 20;

export type Gaz = 'h2' | 'o2';
export type Outil = 'flamme' | 'buchette';
export const GAZ: Record<Gaz, { nom: string; borne: string; outil: Outil }> = {
  h2: { nom: 'dihydrogène', borne: '−', outil: 'flamme' },
  o2: { nom: 'dioxygène', borne: '+', outil: 'buchette' },
};
/** Volume de gaz nécessaire pour un test (mL). */
export const V_TEST = 5;

export interface Separation {
  poste: Poste;
  /** 0 : trouble ; 1 : décanté */
  repos: number;
  verse: boolean;
  colmate: boolean;
  aFiltrer: number;
  filtrat: number;
  /** ampoule : part du mélange encore agitée, volumes restants et reçus (mL) */
  agite: number;
  robinet: 0 | 1 | 2;
  haut: number;
  bas: number;
  recuEau: number;
  recuHuile: number;
  contenu: 'salee' | 'pure';
  /** durée de l'expérience (s) et courbe [t, T] du liquide */
  t: number;
  courbe: [number, number][];
  chauffe: boolean;
  froid: boolean;
  T: number;
  ballon: number;
  distillat: number;
  perdu: number;
  courant: boolean;
  h2: number;
  o2: number;
  essaisGaz: { tube: Gaz; outil: Outil; resultat: string }[];
  echantillon: Echantillon;
  essais: { ech: Echantillon; test: Test; resultat: string }[];
  pur: Echantillon | null;
}
export const separationDepart = (p: Partial<Separation> = {}): Separation => ({
  poste: 'filtre',
  repos: 0,
  verse: false,
  colmate: false,
  aFiltrer: 0,
  filtrat: 0,
  agite: 1,
  robinet: 0,
  haut: AMPOULE.huile,
  bas: AMPOULE.eau,
  recuEau: 0,
  recuHuile: 0,
  contenu: 'salee',
  t: 0,
  courbe: [[0, 25]],
  chauffe: false,
  froid: false,
  T: 25,
  ballon: BALLON.V,
  distillat: 0,
  perdu: 0,
  courant: false,
  h2: 0,
  o2: 0,
  essaisGaz: [],
  echantillon: 'depart',
  essais: [],
  pur: null,
  ...p,
});

/** Accélération du temps de chaque poste (secondes simulées par seconde). */
export const RYTHMES: Record<Poste, number> = { filtre: 18, ampoule: 1, distillation: 30, electrolyse: 1, tests: 1 };

/** Température d'ébullition de l'eau salée (°C) : environ 1 °C de plus pour 58 g de sel par litre, au plus 108,7 °C. */
export function ebullition(volume: number, contenu: 'salee' | 'pure' = 'salee'): number {
  if (contenu === 'pure') return 100;
  const c = (SEL_G_L * BALLON.V) / Math.max(1, volume);
  return Math.min(108.7, 100 + c / 57.5);
}
function distiller(m: Separation, dt: number): Separation {
  if (!m.chauffe) return { ...m, T: Math.max(25, m.T - (m.T - 24) * (1 - Math.exp(-dt / 400))) };
  const Tb = ebullition(m.ballon, m.contenu);
  const monte = (Tb - 25) / BALLON.chauffe;
  const T = Math.min(Tb, m.T + monte * dt);
  const reste = dt - (T - m.T) / monte;
  if (reste < 1e-9) return { ...m, T };
  const q = Math.min(m.ballon - BALLON.reste, BALLON.debit * reste);
  const ballon = m.ballon - q;
  return { ...m, ballon, T: ebullition(ballon, m.contenu), distillat: m.distillat + (m.froid ? q : 0), perdu: m.perdu + (m.froid ? 0 : q), chauffe: ballon > BALLON.reste + 1e-9 };
}
function suivre(m: Separation, dt: number): Separation {
  const t = m.t + dt;
  const dernier = m.courbe[m.courbe.length - 1][0];
  return { ...m, t, courbe: t - dernier >= 7 && m.courbe.length < 400 ? [...m.courbe, [t, m.T]] : m.courbe };
}
export function remplirBallon(m: Separation, contenu: 'salee' | 'pure'): Separation {
  return { ...m, contenu, ballon: BALLON.V, T: 25, chauffe: false, distillat: 0, perdu: 0, t: 0, courbe: [[0, 25]] };
}
export function testerGaz(m: Separation, tube: Gaz, outil: Outil): Separation {
  if (m[tube] < V_TEST) return m;
  const resultat = tube === 'h2' ? (outil === 'flamme' ? 'petite détonation' : 'la bûchette ne se rallume pas') : outil === 'flamme' ? 'pas de détonation, la flamme devient plus vive' : 'la bûchette se rallume';
  return { ...m, essaisGaz: [...m.essaisGaz.filter((e) => e.tube !== tube || e.outil !== outil), { tube, outil, resultat }] };
}
export const reconnus = (m: Pick<Separation, 'essaisGaz'>): Gaz[] => (['h2', 'o2'] as Gaz[]).filter((g) => m.essaisGaz.some((e) => e.tube === g && e.outil === GAZ[g].outil));
export function passer(m: Separation, dt: number): Separation {
  if (m.poste === 'filtre') {
    if (!m.verse) return { ...m, repos: Math.min(1, m.repos + dt / T_REPOS) };
    const q = Math.min(m.aFiltrer, ((V_BOUE - FOND_BOUE) / T_FILTRE / (m.colmate ? 6 : 1)) * dt);
    return { ...m, aFiltrer: m.aFiltrer - q, filtrat: m.filtrat + q };
  }
  if (m.poste === 'ampoule') {
    const agite = Math.max(0, m.agite - dt / AMPOULE.repos);
    let q = AMPOULE.debit[m.robinet] * dt;
    let { haut, bas, recuEau, recuHuile } = m;
    // mélange agité : l'huile part avec l'eau ; après repos, l'eau coule d'abord
    const part = m.agite > 0.1 ? m.agite * 0.4 : 0;
    const e = Math.min(bas, q * (1 - part));
    bas -= e;
    recuEau += e;
    q -= e;
    const h = Math.min(haut, q);
    haut -= h;
    recuHuile += h;
    return { ...m, agite, haut, bas, recuEau, recuHuile, robinet: haut + bas <= 1e-6 ? 0 : m.robinet };
  }
  if (m.poste === 'distillation') return suivre(distiller(m, dt), dt);
  if (m.poste === 'electrolyse' && m.courant) {
    const h2 = Math.min(TUBE, m.h2 + dt);
    return { ...m, h2, o2: h2 / 2, courant: h2 < TUBE };
  }
  return m;
}
export const enMarche = (m: Separation): boolean =>
  ({
    filtre: m.verse ? m.aFiltrer > 0 : m.repos < 1,
    ampoule: m.agite > 0 || m.robinet > 0,
    distillation: m.chauffe || m.T > 26,
    electrolyse: m.courant,
    tests: false,
  })[m.poste];

export function verser(m: Separation): Separation {
  if (m.verse) return m;
  const clair = m.repos >= 0.9;
  return { ...m, verse: true, colmate: !clair, aFiltrer: clair ? V_BOUE - FOND_BOUE : V_BOUE };
}
/** L'échantillon a-t-il été préparé ? */
export function dispo(m: Separation, e: Echantillon): boolean {
  return { depart: true, filtrat: m.filtrat >= 20, distillat: m.distillat >= 10, huile: m.bas < 1 && m.haut >= 5 && m.agite === 0 }[e];
}
export function resultatTest(ech: Echantillon, test: Test): string {
  const e = echantillonDe(ech);
  return test === 'sulfate' ? (e.eau ? 'devient bleu' : 'reste blanc') : e.residu ?? 'rien ne reste';
}
export function tester(m: Separation, test: Test): Separation {
  const ech = m.echantillon;
  return { ...m, essais: [...m.essais.filter((x) => x.ech !== ech || x.test !== test), { ech, test, resultat: resultatTest(ech, test) }] };
}
export const ampouleReussie = (m: Pick<Separation, 'robinet' | 'recuEau' | 'recuHuile'>) => m.robinet === 0 && m.recuEau >= 55 && m.recuHuile <= 1;
