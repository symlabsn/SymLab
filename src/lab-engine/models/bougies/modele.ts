/**
 * Cônes et pyramides régulières : longueurs, aires, volumes, patron et section par un plan
 * parallèle à la base. Longueurs en centimètres, angles en degrés.
 */
export const VERSION_MODELE_BOUGIES = '1.0.0';
export type SolideId = 'cone' | 'carree' | 'hexa';
export type Mode = 'verser' | 'mesurer' | 'patron' | 'couper';
export const SOLIDES: Record<SolideId, { nom: string; cotes: number; base: string; laterale: string; base0: number; h0: number }> = {
  cone: { nom: 'cône', cotes: 0, base: 'rayon', laterale: 'génératrice', base0: 6, h0: 8 },
  carree: { nom: 'pyramide à base carrée', cotes: 4, base: 'côté', laterale: 'hauteur d’une face', base0: 12, h0: 8 },
  hexa: { nom: 'pyramide à base hexagonale', cotes: 6, base: 'côté', laterale: 'hauteur d’une face', base0: 6, h0: 9 },
};
export interface Bougie {
  mode: Mode;
  solide: SolideId;
  /** rayon du cône ou côté de la base, en cm */
  base: number;
  h: number;
  versees: number;
  /** rapport de réduction SO' ÷ SO */
  k: number;
  coupee: boolean;
  deplie: boolean;
  vusCoupe: number[];
  resolues: string[];
}
export const bougieDepart = (mode: Mode = 'verser', solide: SolideId = 'cone', m?: Partial<Bougie>): Bougie => ({ mode, solide, base: SOLIDES[solide].base0, h: SOLIDES[solide].h0, versees: 0, k: 0.5, coupee: false, deplie: false, vusCoupe: [], ...m, resolues: m?.resolues ?? [] });
const rad = (d: number) => (d * Math.PI) / 180;

export interface Grandeurs {
  /** rayon du cercle qui passe par les sommets de la base, et du cercle qui touche ses côtés */
  R: number;
  r: number;
  aireBase: number;
  perimetre: number;
  /** génératrice (cône) ou hauteur d'une face (pyramide) */
  laterale: number;
  arete: number;
  aireLaterale: number;
  volume: number;
  /** angle du secteur du patron (cône) */
  angle: number;
}
export function grandeurs(solide: SolideId, base: number, h: number): Grandeurs {
  const n = SOLIDES[solide].cotes;
  if (!n) {
    const g = Math.hypot(base, h);
    return { R: base, r: base, aireBase: Math.PI * base ** 2, perimetre: 2 * Math.PI * base, laterale: g, arete: g, aireLaterale: Math.PI * base * g, volume: (Math.PI * base ** 2 * h) / 3, angle: (360 * base) / g };
  }
  const R = base / (2 * Math.sin(Math.PI / n));
  const r = base / (2 * Math.tan(Math.PI / n));
  const l = Math.hypot(r, h);
  const aireBase = (n * base * r) / 2;
  return { R, r, aireBase, perimetre: n * base, laterale: l, arete: Math.hypot(R, h), aireLaterale: (n * base * l) / 2, volume: (aireBase * h) / 3, angle: (2 * Math.asin(base / 2 / Math.hypot(R, h)) * 180) / Math.PI };
}
export const petit = (m: Bougie) => grandeurs(m.solide, m.base * m.k, m.h * m.k);
const borne = (v: number, a: number, b: number) => Math.min(b, Math.max(a, v));
const ajoute = (m: Bougie, ...k: string[]) => [...m.resolues, ...k.filter((x) => !m.resolues.includes(x))];
export const changerMode = (m: Bougie, mode: Mode): Bougie => ({ ...m, mode });
export const changerSolide = (m: Bougie, solide: SolideId): Bougie => bougieDepart(m.mode, solide, { resolues: m.resolues, k: m.k });
export const dimensionner = (m: Bougie, d: Partial<Pick<Bougie, 'base' | 'h'>>): Bougie => ({ ...m, base: Math.round(borne(d.base ?? m.base, 4, 12)), h: Math.round(borne(d.h ?? m.h, 6, 20) * 2) / 2, versees: 0, coupee: false });
/** Verse un moule plein dans le moule droit de même base et de même hauteur. */
export const verser = (m: Bougie): Bougie => (m.versees >= 3 ? m : { ...m, versees: m.versees + 1, resolues: m.versees === 2 ? ajoute(m, 'tiers') : m.resolues });
export const vider = (m: Bougie): Bougie => ({ ...m, versees: 0 });
export const deplier = (m: Bougie, deplie: boolean): Bougie => ({ ...m, deplie, resolues: deplie ? ajoute(m, 'deplie') : m.resolues });
export const placerFil = (m: Bougie, k: number): Bougie => ({ ...m, k: Math.round(borne(k, 0.1, 0.95) * 100) / 100, coupee: false });
export const couper = (m: Bougie): Bougie => ({ ...m, coupee: !m.coupee, resolues: m.coupee ? m.resolues : ajoute(m, 'coupe') });

export type Question = 'laterale' | 'aire' | 'volume' | 'angle' | 'petit' | 'tronc';
export function attendu(m: Bougie, q: Question) {
  const g = grandeurs(m.solide, m.base, m.h);
  return { laterale: g.laterale, aire: g.aireLaterale, volume: g.volume, angle: g.angle, petit: petit(m).volume, tronc: g.volume - petit(m).volume }[q];
}
/** Réponse acceptée à 0,4 % près : π arrondi à 3,14 et résultats arrondis au dixième conviennent. */
export const juste = (m: Bougie, q: Question, v: number) => Math.abs(v - attendu(m, q)) <= Math.max(0.051, attendu(m, q) * 0.004);
export const repondre = (m: Bougie, q: Question, v: number): Bougie => (juste(m, q, v) ? { ...m, resolues: ajoute(m, q) } : m);
export { rad };
