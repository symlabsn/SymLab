/**
 * Modèle « travail et puissance » : wagonnet sans frottement poussé dans quatre directions, charrette à
 * cheval à vitesse constante, eau remontée d'un puits à vitesse constante. Unités SI, g arrondi à 10 N/kg.
 */
export const VERSION_MODELE_TRAVAIL = '1.0.0';
export const G = 10;
export type Poste = 'wagonnet' | 'charrette' | 'puits';
export type SensForce = 'avant' | 'oblique' | 'cote' | 'arriere';
export type Piste = 'goudron' | 'laterite' | 'sable';
export type Moyen = 'main' | 'treuil' | 'pompe';
export type Mouvement = 'monter' | 'descendre';

/** Angle entre la force et le déplacement (degrés). */
export const ANGLES: Record<SensForce, number> = { avant: 0, oblique: 60, cote: 90, arriere: 180 };
export const WAGONNET = { masse: 200, v0: 2 };
export const FORCE_MAX = 100;
/** Résistance au roulement : force de traction / poids total. */
export const ROULEMENT: Record<Piste, number> = { goudron: 0.02, laterite: 0.04, sable: 0.15 };
export const CHARRETTE = 200;
/** Limites du cheval pendant un effort court : force de traction (N) et puissance (W). */
export const CHEVAL = { force: 900, puissance: 1500 };
export const VITESSES = [1, 1.5, 2, 3, 4];
export const MOYENS: Record<Moyen, { nom: string; puissance: number }> = {
  main: { nom: 'À la main', puissance: 120 },
  treuil: { nom: 'Treuil électrique', puissance: 800 },
  pompe: { nom: 'Pompe solaire', puissance: 3000 },
};
export interface Travail {
  poste: Poste;
  force: number;
  sens: SensForce;
  longueur: number;
  charge: number;
  piste: Piste;
  distance: number;
  vitesse: number;
  eau: number;
  profondeur: number;
  moyen: Moyen;
  mouvement: Mouvement;
  /** Vitesse de montée ou de descente (m/s). */
  allure: number;
  /** L'essai a été lancé avec ces réglages. */
  lance: boolean;
  /** Numéro de l'essai : relance l'animation. */
  essai: number;
  resolues: string[];
}
export const travailDepart = (poste: Poste = 'wagonnet', patch: Partial<Travail> = {}): Travail => ({
  poste, force: 50, sens: 'avant', longueur: 10, charge: 300, piste: 'laterite', distance: 100, vitesse: 1, eau: 20, profondeur: 15, moyen: 'main', mouvement: 'monter', allure: 0.4, lance: false, essai: 0, resolues: [], ...patch,
});
const arr = (x: number, d = 2) => Math.round(x * 10 ** d) / 10 ** d;
const borner = (x: number, a: number, b: number) => Math.min(b, Math.max(a, x));

export interface Bilan {
  /** Valeur de la force étudiée (N). */
  F: number;
  /** Déplacement effectué (m) et durée (s). */
  l: number;
  t: number;
  /** Travail de la force étudiée, et de la force opposée (frottement ou poids), en joules. */
  W: number;
  W2: number;
  /** Puissance moyenne (W), sans signe. */
  P: number;
  /** Vitesses au départ et à l'arrivée (m/s), accélération (m/s²). */
  v1: number;
  v2: number;
  a: number;
  /** Le wagonnet s'est arrêté avant la fin. */
  arret: boolean;
  /** null si l'essai est possible, sinon la limite dépassée. */
  limite: null | 'force' | 'puissance';
}
export function wagonnet(m: Pick<Travail, 'force' | 'sens' | 'longueur'>): Bilan {
  const { masse, v0 } = WAGONNET;
  const cos = Math.round(Math.cos((ANGLES[m.sens] * Math.PI) / 180) * 1e6) / 1e6;
  const Fx = m.force * cos;
  const stop = Fx < 0 ? (0.5 * masse * v0 * v0) / -Fx : Infinity;
  const l = Math.min(m.longueur, stop);
  const W = Fx * l;
  const v2 = Math.sqrt(Math.max(0, v0 * v0 + (2 * W) / masse));
  const a = Fx / masse;
  const t = a === 0 ? l / v0 : (v2 - v0) / a;
  return { F: m.force, l: arr(l), t: arr(t), W: arr(W, 1), W2: 0, P: arr(Math.abs(W) / t, 1), v1: v0, v2: arr(v2), a, arret: stop <= m.longueur + 1e-9, limite: null };
}
export function charrette(m: Pick<Travail, 'charge' | 'piste' | 'distance' | 'vitesse'>): Bilan {
  const F = arr(ROULEMENT[m.piste] * (CHARRETTE + m.charge) * G);
  const P = F * m.vitesse;
  const limite = F > CHEVAL.force ? 'force' : P > CHEVAL.puissance ? 'puissance' : null;
  const l = limite ? 0 : m.distance;
  return { F, l, t: limite ? 0 : arr(l / m.vitesse), W: arr(F * l), W2: -arr(F * l), P: limite ? 0 : arr(P), v1: m.vitesse, v2: m.vitesse, a: 0, arret: false, limite };
}
export function puits(m: Pick<Travail, 'eau' | 'profondeur' | 'moyen' | 'mouvement' | 'allure'>): Bilan {
  const F = m.eau * G;
  const s = m.mouvement === 'monter' ? 1 : -1;
  const P = F * m.allure;
  const limite = s > 0 && P > MOYENS[m.moyen].puissance + 1e-9 ? 'puissance' : null;
  const l = limite ? 0 : m.profondeur;
  return { F, l, t: limite ? 0 : arr(l / m.allure), W: s * F * l, W2: -s * F * l, P: limite ? 0 : arr(P), v1: m.allure, v2: m.allure, a: 0, arret: false, limite };
}
export const bilan = (m: Travail): Bilan => (m.poste === 'wagonnet' ? wagonnet(m) : m.poste === 'charrette' ? charrette(m) : puits(m));
export const nature = (W: number) => (W > 0 ? 'moteur' : W < 0 ? 'résistant' : 'nul');
/** Distance parcourue à l'instant t (m). */
export const position = (b: Bilan, t: number) => {
  const u = borner(t, 0, b.t);
  return Math.min(b.l, b.v1 * u + 0.5 * b.a * u * u);
};

/* ---------- Gestes ---------- */
export const changerPoste = (m: Travail, poste: Poste): Travail => ({ ...m, poste, lance: false });
export function regler(m: Travail, r: Partial<Travail>): Travail {
  const n = { ...m, ...r, lance: false };
  if (n.moyen === 'pompe') n.mouvement = 'monter';
  return {
    ...n,
    force: borner(Math.round(n.force / 5) * 5, 5, FORCE_MAX), longueur: borner(Math.round(n.longueur), 2, 10), charge: borner(Math.round(n.charge / 100) * 100, 0, 1000), distance: borner(Math.round(n.distance / 50) * 50, 50, 500),
    vitesse: VITESSES.includes(n.vitesse) ? n.vitesse : 1, eau: borner(Math.round(n.eau / 5) * 5, 5, 40), profondeur: borner(Math.round(n.profondeur / 5) * 5, 5, 30), allure: arr(borner(Math.round(n.allure * 5) / 5, 0.2, 2), 1),
  };
}
export const lancer = (m: Travail): Travail => ({ ...m, lance: true, essai: m.essai + 1 });
