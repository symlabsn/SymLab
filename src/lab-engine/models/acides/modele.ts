/**
 * Modèle « acides et bases » : reconnaître la nature d'une solution, doser un acide fort par une base forte, faire
 * réagir un acide sur du calcaire. Volumes en mL, concentrations en mol/L, masses en g, durées en minutes.
 */
export const VERSION_MODELE_ACIDES = '1.0.0';
export type Poste = 'classer' | 'doser' | 'calcaire';
export type Nature = 'acide' | 'neutre' | 'basique';
export type IdSolution = 'citron' | 'bissap' | 'vinaigre' | 'pluie' | 'pure' | 'salee' | 'savon' | 'cendre' | 'chaux';
/** `masque` : la couleur propre du liquide cache celle de l'indicateur. */
export const SOLUTIONS: Record<IdSolution, { nom: string; pH: number; couleur: string; opacite: number; masque?: boolean }> = {
  citron: { nom: 'Jus de citron', pH: 2.3, couleur: '#efe9a6', opacite: 0.62 },
  bissap: { nom: 'Jus de bissap', pH: 2.6, couleur: '#8a0f2c', opacite: 0.88, masque: true },
  vinaigre: { nom: 'Vinaigre', pH: 2.8, couleur: '#ead7a6', opacite: 0.5 },
  pluie: { nom: 'Eau de pluie', pH: 5.6, couleur: '#d6ebf5', opacite: 0.4 },
  pure: { nom: 'Eau pure', pH: 7, couleur: '#d6ebf5', opacite: 0.4 },
  salee: { nom: 'Eau salée', pH: 7, couleur: '#d9eaf0', opacite: 0.42 },
  savon: { nom: 'Eau savonneuse', pH: 9.8, couleur: '#e6ecee', opacite: 0.66 },
  cendre: { nom: 'Eau de cendre', pH: 11.2, couleur: '#c9c3b0', opacite: 0.6 },
  chaux: { nom: 'Eau de chaux', pH: 12.4, couleur: '#e8f0f2', opacite: 0.45 },
};
export const IDS = Object.keys(SOLUTIONS) as IdSolution[];
export type Test = 'bbt' | 'papier' | 'phmetre';
export const nature = (pH: number): Nature => (pH < 6.95 ? 'acide' : pH > 7.05 ? 'basique' : 'neutre');

/** Bleu de bromothymol : jaune sous 6,0, vert de 6,0 à 7,6, bleu au-dessus. */
export type Teinte = 'jaune' | 'vert' | 'bleu';
export const bbt = (pH: number): Teinte => (pH < 6 ? 'jaune' : pH <= 7.6 ? 'vert' : 'bleu');
export const COULEURS_BBT: Record<Teinte, string> = { jaune: '#f4c81a', vert: '#2f9e44', bleu: '#1b55c8' };
/** Papier pH : une couleur par unité, de 1 à 14. */
export const PAPIER = ['#d7263d', '#e2432d', '#ee6a24', '#f58f20', '#f8b31f', '#f3d42b', '#a9c938', '#5cae4a', '#2f9a72', '#25839b', '#2767b4', '#3a4fae', '#4b3a9c', '#5a2b85'];
export const papier = (pH: number): number => Math.min(14, Math.max(1, Math.round(pH)));

/** Dosage : burette de 25 mL à 0,1 mol/L. */
export const BURETTE = { V: 25, C: 0.1 };
export const CONCENTRATIONS = [0.05, 0.08, 0.1] as const;
export const VOLUMES = [10, 20] as const;
export const INCONNUE = 0.06;
/** Température de départ (°C) et chaleur de la réaction H⁺ + OH⁻ (J par mole). */
export const T0 = 25;
const CHALEUR = 57000;

/** Calcaire : bloc de 10 g dans un acide. */
export type Acide = 'pluie' | 'vinaigre' | 'chlorhydrique';
export const ACIDES: Record<Acide, { nom: string; couleur: string; opacite: number }> = {
  pluie: { nom: 'Pluie acide (pH 4)', couleur: '#bfe0ef', opacite: 0.5 },
  vinaigre: { nom: 'Vinaigre (1 mol/L)', couleur: '#ead7a6', opacite: 0.5 },
  chlorhydrique: { nom: 'Acide chlorhydrique', couleur: '#b4d9ea', opacite: 0.55 },
};
export const BLOC = 10;
export const C_HCL = [0.1, 0.5, 1] as const;
export const V_ACIDE = [50, 100, 200] as const;
export const DUREE = 30;

export interface Acides {
  poste: Poste;
  solution: IdSolution;
  tests: Partial<Record<IdSolution, Test[]>>;
  classement: Partial<Record<IdSolution, Nature>>;
  /** Contenu du bécher : l'autre solution est dans la burette. */
  becher: 'acide' | 'base';
  C: number;
  V: number;
  /** Volume versé par la burette (mL) ; points relevés pour la courbe. */
  v: number;
  courbe: [number, number][];
  inconnue: boolean;
  reponse: number;
  acide: Acide;
  Ca: number;
  Va: number;
  plonge: boolean;
  t: number;
  /** Dernier geste et son numéro : la scène joue le mouvement une fois. */
  geste: string;
  n: number;
  resolues: string[];
}
const arr = (x: number, d = 2) => Math.round(x * 10 ** d) / 10 ** d;
export function acidesDepart(poste: Poste = 'classer', patch: Partial<Acides> = {}): Acides {
  const m: Acides = {
    poste, solution: 'citron', tests: {}, classement: {}, becher: 'acide', C: 0.1, V: 20, v: 0, courbe: [], inconnue: false, reponse: 0.1,
    acide: 'chlorhydrique', Ca: 0.5, Va: 100, plonge: false, t: 0, geste: '', n: 0, resolues: [], ...patch,
  };
  return { ...m, courbe: [[0, dosage(m).pH]] };
}

/** Poste « classer » : ce que montrent les tests déjà faits sur une solution. */
export function essai(m: Acides, id: IdSolution = m.solution) {
  const s = SOLUTIONS[id];
  const faits = m.tests[id] ?? [];
  const teinte = faits.includes('bbt') ? (s.masque ? 'masquee' : bbt(s.pH)) : null;
  return {
    faits, teinte, papier: faits.includes('papier') ? papier(s.pH) : null, phmetre: faits.includes('phmetre') ? s.pH : null,
    nature: nature(s.pH), classe: m.classement[id] ?? null, juste: m.classement[id] === nature(s.pH),
  };
}
export const bilanClassement = (m: Acides) => ({
  testees: IDS.filter((id) => (m.tests[id] ?? []).length).length,
  classees: IDS.filter((id) => m.classement[id]).length,
  justes: IDS.filter((id) => (m.tests[id] ?? []).length && m.classement[id] === nature(SOLUTIONS[id].pH)).length,
});

/** Poste « doser » : acide fort et base forte. H⁺ et OH⁻ se détruisent un pour un. */
export function dosage(m: Pick<Acides, 'becher' | 'C' | 'V' | 'v'>, v = m.v) {
  const signe = m.becher === 'acide' ? 1 : -1;
  // Quantités en millimoles.
  const n0 = m.C * m.V;
  const nv = BURETTE.C * v;
  const total = m.V + v;
  const exces = (signe * (n0 - nv)) / total;
  const h = exces >= 0 ? exces / 2 + Math.sqrt((exces / 2) ** 2 + 1e-14) : 1e-14 / (-exces / 2 + Math.sqrt((exces / 2) ** 2 + 1e-14));
  const pH = arr(-Math.log10(h), 1);
  const veq = arr(n0 / BURETTE.C, 1);
  const reagi = Math.min(n0, nv);
  const etat: 'avant' | 'equivalence' | 'apres' = Math.abs(v - veq) < 0.05 ? 'equivalence' : v < veq ? 'avant' : 'apres';
  return {
    pH, teinte: bbt(pH), nature: nature(pH), veq, etat, total: arr(total, 1),
    H: arr(Math.max(0, signe * (n0 - nv)), 3), OH: arr(Math.max(0, -signe * (n0 - nv)), 3),
    Cl: arr(signe > 0 ? n0 : nv, 3), Na: arr(signe > 0 ? nv : n0, 3), eau: arr(reagi, 3),
    T: arr(T0 + ((reagi / 1000) * CHALEUR) / (total * 4.18), 1),
  };
}

/** Poste « calcaire » : CaCO₃ + 2 H⁺ → Ca²⁺ + H₂O + CO₂. */
export function attaque(m: Acides) {
  const Ca = m.acide === 'pluie' ? 1e-4 : m.acide === 'vinaigre' ? 1 : m.Ca;
  const nH = (Ca * m.Va) / 1000;
  const max = Math.min(BLOC / 100, nH / 2);
  const tau = m.acide === 'vinaigre' ? 9 : m.acide === 'pluie' ? 3 : 2 / Math.sqrt(Ca);
  const n = m.plonge ? max * (1 - Math.exp(-m.t / tau)) : 0;
  const vitesse = m.plonge ? (max / tau) * Math.exp(-m.t / tau) : 0;
  return {
    nH: arr(nH, 5), dissous: arr(n * 100, 3), reste: arr(BLOC - n * 100, 2), co2: arr(n * 24, 3), acideReste: arr(nH ? 1 - (2 * n) / nH : 0, 2),
    /** Bulles par rapport à la réaction la plus vive, et trouble de l'eau de chaux (0 à 1). */
    bulles: Math.min(1, vitesse / 0.012), trouble: Math.min(1, (n * 24) / 0.06), fini: m.plonge && m.t >= 5 * tau, max: arr(max * 100, 3),
  };
}

/* ---------- Gestes ---------- */
const geste = (m: Acides, g: string, p: Partial<Acides>): Acides => ({ ...m, ...p, geste: g, n: m.n + 1 });
export const changerPoste = (m: Acides, poste: Poste): Acides => ({ ...m, poste, geste: '' });
export const choisir = (m: Acides, solution: IdSolution): Acides => ({ ...m, solution, geste: '' });
export function tester(m: Acides, t: Test): Acides {
  const deja = m.tests[m.solution] ?? [];
  return geste(m, t, { tests: { ...m.tests, [m.solution]: deja.includes(t) ? deja : [...deja, t] } });
}
export const classer = (m: Acides, n: Nature): Acides => ({ ...m, classement: { ...m.classement, [m.solution]: n }, geste: '' });
const vide = (m: Acides): Acides => ({ ...m, v: 0, courbe: [[0, dosage(m, 0).pH]] });
export function regler(m: Acides, r: Partial<Acides>): Acides {
  let n: Acides = { ...m, ...r, geste: '' };
  if ('becher' in r || 'C' in r || 'V' in r) n = vide(n);
  if ('acide' in r || 'Ca' in r || 'Va' in r) Object.assign(n, { plonge: false, t: 0 });
  return n;
}
/** Ouvre le robinet de la burette : `dv` mL, jusqu'à la burette vide. */
export function couler(m: Acides, dv: number): Acides {
  const v = arr(Math.min(BURETTE.V, m.v + dv), 1);
  if (v === m.v) return m;
  const pts: [number, number][] = [];
  for (let x = m.v + 0.5; x < v; x += 0.5) pts.push([arr(x, 1), dosage(m, x).pH]);
  return geste(m, dv < 0.5 ? 'goutte' : 'couler', { v, courbe: [...m.courbe, ...pts, [v, dosage(m, v).pH]] });
}
export const plonger = (m: Acides): Acides => (m.plonge ? m : geste(m, 'plonger', { plonge: true, t: 0 }));
export const attendre = (m: Acides, dt: number): Acides => (m.plonge && m.t < DUREE ? geste(m, 'attendre', { t: Math.min(DUREE, m.t + dt) }) : m);
export const recommencer = (m: Acides): Acides => (m.poste === 'classer' ? geste(m, 'rincer', { tests: {}, classement: {} }) : m.poste === 'doser' ? geste(vide(m), 'rincer', {}) : geste(m, 'rincer', { plonge: false, t: 0 }));
