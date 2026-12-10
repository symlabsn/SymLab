/**
 * Modèle « boîte à choix » (SVT 6e, L2 : répartition des êtres vivants).
 * 20 cloportes dans une boîte à deux compartiments ; l'élève règle chaque compartiment (sec ou
 * humide, éclairé ou sombre), puis laisse le temps passer minute par minute. Chaque minute, chaque
 * cloporte peut changer de côté ; il quitte plus volontiers un côté moins favorable. Les cloportes
 * préfèrent l'humidité et l'obscurité (fait d'observation classique) ; les poids de préférence et
 * les probabilités sont des hypothèses du modèle, à vérifier. Les déplacements sont tirés au hasard
 * (graine fixe par essai) : deux essais ne donnent pas exactement les mêmes nombres.
 */
export const VERSION_MODELE_CHOIX = '1.0.0';
export const NOMBRE = 20;
export const POIDS = { humide: 1.2, sombre: 0.8 };

export interface Compartiment {
  humide: boolean;
  sombre: boolean;
}
export interface Cloporte {
  /** x de 0 (bord gauche, compartiment A) à 1 (bord droit, B) ; z de 0 à 1. */
  x: number;
  z: number;
}
export interface Boite {
  A: Compartiment;
  B: Compartiment;
  cloportes: Cloporte[];
  /** Minutes écoulées depuis que les cloportes ont été posés au milieu. */
  t: number;
  graine: number;
}

/** Générateur pseudo-aléatoire reproductible (mulberry32). */
export function alea(graine: number) {
  let a = graine >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export const confort = (c: Compartiment) => (c.humide ? POIDS.humide : 0) + (c.sombre ? POIDS.sombre : 0);
/** Probabilité, par minute, qu'un cloporte quitte son côté pour l'autre. */
export const probaDepart = (ici: Compartiment, la: Compartiment) => Math.min(0.6, Math.max(0.03, 0.3 * Math.exp(confort(la) - confort(ici))));

export const cote = (c: Cloporte): 'A' | 'B' => (c.x < 0.5 ? 'A' : 'B');

function poser(graine: number): Cloporte[] {
  const r = alea(graine);
  return Array.from({ length: NOMBRE }, () => ({ x: 0.44 + r() * 0.12, z: 0.1 + r() * 0.8 }));
}

export const boiteDepart = (graine = 1): Boite => ({ A: { humide: false, sombre: false }, B: { humide: false, sombre: false }, cloportes: poser(graine), t: 0, graine });

/** Changer un réglage remet les cloportes au milieu (nouvel essai). */
export function regler(b: Boite, cote: 'A' | 'B', c: Partial<Compartiment>): Boite {
  return { ...b, [cote]: { ...b[cote], ...c }, cloportes: poser(b.graine + 1), t: 0, graine: b.graine + 1 };
}
export const recommencer = (b: Boite): Boite => ({ ...b, cloportes: poser(b.graine + 1), t: 0, graine: b.graine + 1 });

function minute(b: Boite): Boite {
  const r = alea(b.graine * 1000 + b.t + 1);
  const cloportes = b.cloportes.map((c) => {
    const ici = cote(c) === 'A' ? b.A : b.B;
    const la = cote(c) === 'A' ? b.B : b.A;
    // À t = 0 ils sont au milieu : premier choix au hasard, pondéré par le confort.
    const part = b.t === 0 ? (r() < probaDepart(b.A, b.B) / (probaDepart(b.A, b.B) + probaDepart(b.B, b.A)) ? 'B' : 'A') : r() < probaDepart(ici, la) ? (cote(c) === 'A' ? 'B' : 'A') : cote(c);
    const x = part === 'A' ? 0.04 + r() * 0.4 : 0.56 + r() * 0.4;
    return { x, z: Math.min(0.95, Math.max(0.05, c.z + (r() - 0.5) * 0.3)) };
  });
  return { ...b, cloportes, t: b.t + 1 };
}

export function attendre(b: Boite, minutes: number): Boite {
  let x = b;
  for (let i = 0; i < Math.min(60, Math.max(0, Math.round(minutes))); i++) x = minute(x);
  return x;
}

export const compter = (b: Boite) => {
  const a = b.cloportes.filter((c) => cote(c) === 'A').length;
  return b.t === 0 ? { A: 0, B: 0, milieu: NOMBRE } : { A: a, B: NOMBRE - a, milieu: 0 };
};

export const texteCompartiment = (c: Compartiment) => `${c.humide ? 'humide' : 'sec'} et ${c.sombre ? 'sombre' : 'éclairé'}`;
