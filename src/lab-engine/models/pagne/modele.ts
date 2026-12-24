/**
 * Transformations du plan sur un pagne quadrillé (−7 à 7, −5 à 5 ; une case = 15 cm).
 * Une figure est repérée par sa position, son orientation et son côté (retournée ou non).
 */
export const VERSION_MODELE_PAGNE = '1.0.0';
export type V2 = [number, number];
export const DEMI: V2 = [7, 5];
/** Rayon du cercle qui contient le motif. */
export const RAYON_MOTIF = 1.3;
export interface Pose {
  p: V2;
  /** orientation en degrés, sens contraire des aiguilles d'une montre */
  a: number;
  /** 1 : endroit ; −1 : retournée */
  m: 1 | -1;
}
export type Type = 'translation' | 'symetrie' | 'rotation' | 'centrale';
export type Transfo = { type: 'translation'; u: V2 } | { type: 'symetrie'; c: V2; phi: number } | { type: 'rotation'; c: V2; angle: number } | { type: 'centrale'; c: V2 };
const rad = (d: number) => (d * Math.PI) / 180;
const mod = (d: number) => ((((d + 180) % 360) + 360) % 360) - 180;
export function image([x, y]: V2, t: Transfo): V2 {
  if (t.type === 'translation') return [x + t.u[0], y + t.u[1]];
  const [dx, dy] = [x - t.c[0], y - t.c[1]];
  if (t.type === 'symetrie') {
    const [c, s] = [Math.cos(rad(2 * t.phi)), Math.sin(rad(2 * t.phi))];
    return [t.c[0] + c * dx + s * dy, t.c[1] + s * dx - c * dy];
  }
  const a = rad(t.type === 'centrale' ? 180 : t.angle);
  return [t.c[0] + Math.cos(a) * dx - Math.sin(a) * dy, t.c[1] + Math.sin(a) * dx + Math.cos(a) * dy];
}
export function transformer(f: Pose, t: Transfo): Pose {
  const p = image(f.p, t);
  if (t.type === 'translation') return { ...f, p };
  if (t.type === 'symetrie') return { p, a: mod(2 * t.phi - f.a + 180), m: f.m === 1 ? -1 : 1 };
  return { ...f, p, a: mod(f.a + (t.type === 'centrale' ? 180 : t.angle)) };
}
/** Image d'un point du motif, donné dans son propre repère. */
export function pointMotif(f: Pose, [x, y]: V2): V2 {
  const [c, s] = [Math.cos(rad(f.a)), Math.sin(rad(f.a))];
  return [f.p[0] + c * f.m * x - s * y, f.p[1] + s * f.m * x + c * y];
}
/** Pointe du bec, marquée A sur la figure de départ. */
export const BEC: V2 = [1.22, 0.36];
export const memePose = (f: Pose, g: Pose) => f.m === g.m && Math.hypot(f.p[0] - g.p[0], f.p[1] - g.p[1]) < 1e-6 && Math.abs(mod(f.a - g.a)) < 1e-6;

export type Mode = 'trouver' | 'deux' | 'rosace';
export type Config = 'paralleles' | 'secants' | 'centres';
export const ENIGMES: { nom: string; depart: Pose; t: Transfo }[] = [
  { nom: 'Pagne bleu', depart: { p: [-3.5, 2], a: 0, m: 1 }, t: { type: 'translation', u: [6, -3] } },
  { nom: 'Pagne orange', depart: { p: [-3, 1], a: 30, m: 1 }, t: { type: 'symetrie', c: [1, 0], phi: 90 } },
  { nom: 'Pagne vert', depart: { p: [-4, 0], a: 0, m: 1 }, t: { type: 'rotation', c: [-1, -1], angle: -90 } },
  { nom: 'Pagne violet', depart: { p: [4, 2], a: 15, m: 1 }, t: { type: 'centrale', c: [0.5, -0.5] } },
  { nom: 'Pagne en biais', depart: { p: [-3.5, 2], a: 0, m: 1 }, t: { type: 'symetrie', c: [0, 0], phi: 45 } },
];
const DEPART_DEUX: Record<Config, Pose> = { paralleles: { p: [-4.4, 0], a: 20, m: 1 }, secants: { p: [-2.77, 1.6], a: 60, m: 1 }, centres: { p: [-4.5, 1.6], a: 0, m: 1 } };
export interface Pagne {
  mode: Mode;
  config: Config;
  /** écart des axes parallèles, ou distance PR des deux centres */
  ecart: number;
  /** angle entre les deux axes sécants */
  theta: number;
  etapes: number;
  trouve: boolean;
  enigme: number;
  type: Type;
  u: V2;
  c: V2;
  angle: number;
  phi: number;
  essai: Transfo | null;
  alpha: number;
  copies: number;
  /** compteur : change à chaque geste pour lancer l'animation du pochoir */
  n: number;
  resolues: string[];
}
export const pagneDepart = (mode: Mode = 'trouver', m?: Partial<Pagne>): Pagne => ({ mode, config: 'paralleles', ecart: 4, theta: 45, etapes: 0, trouve: false, enigme: 0, type: 'translation', u: [0, 0], c: [0, 0], angle: 90, phi: 90, essai: null, alpha: 90, copies: 1, n: 0, ...m, resolues: m?.resolues ?? [] });

/** Direction du premier axe sécant (degrés). */
export const PHI1 = 180;
/** Les deux symétries du mode « deux », dans l'ordre. */
export function paire(m: Pagne): [Transfo, Transfo] {
  if (m.config === 'paralleles') return [{ type: 'symetrie', c: [-2, 0], phi: 90 }, { type: 'symetrie', c: [-2 + m.ecart, 0], phi: 90 }];
  if (m.config === 'secants') return [{ type: 'symetrie', c: [0, 0], phi: PHI1 }, { type: 'symetrie', c: [0, 0], phi: PHI1 - m.theta }];
  return [{ type: 'centrale', c: [-2, 0] }, { type: 'centrale', c: [-2 + m.ecart, 0] }];
}
/** Transformation unique qui remplace les deux symétries. */
export function composee(m: Pagne): Transfo {
  if (m.config === 'secants') return m.theta === 90 ? { type: 'centrale', c: [0, 0] } : { type: 'rotation', c: [0, 0], angle: -2 * m.theta };
  return { type: 'translation', u: [2 * m.ecart, 0] };
}
export const departDe = (m: Pagne): Pose => (m.mode === 'trouver' ? ENIGMES[m.enigme].depart : m.mode === 'deux' ? DEPART_DEUX[m.config] : { p: [3.3, 0], a: 90, m: 1 });
/** Transformation choisie par l'élève. */
export const choisie = (m: Pagne): Transfo => (m.type === 'translation' ? { type: 'translation', u: m.u } : m.type === 'symetrie' ? { type: 'symetrie', c: m.c, phi: m.phi } : m.type === 'rotation' ? { type: 'rotation', c: m.c, angle: m.angle } : { type: 'centrale', c: m.c });
export interface Figure {
  pose: Pose;
  genre: 'depart' | 'cible' | 'essai' | 'etape' | 'image';
}
export function figures(m: Pagne): Figure[] {
  const f = departDe(m);
  if (m.mode === 'trouver') return [{ pose: f, genre: 'depart' }, { pose: transformer(f, ENIGMES[m.enigme].t), genre: 'cible' }, ...(m.essai ? [{ pose: transformer(f, m.essai), genre: 'essai' as const }] : [])];
  if (m.mode === 'deux') {
    const [a, b] = paire(m);
    const f1 = transformer(f, a);
    return [{ pose: f, genre: 'depart' }, ...(m.etapes > 0 ? [{ pose: f1, genre: 'etape' as const }] : []), ...(m.etapes > 1 ? [{ pose: transformer(f1, b), genre: 'image' as const }] : [])];
  }
  return Array.from({ length: m.copies }, (_, i) => ({ pose: transformer(f, { type: 'rotation', c: [0, 0], angle: i * m.alpha }), genre: i ? 'image' : 'depart' }));
}
/** Dernier mouvement du pochoir : figure de départ et transformation à animer. */
export function mouvement(m: Pagne): { de: Pose; t: Transfo } | null {
  const f = figures(m);
  if (m.mode === 'trouver') return m.essai && { de: f[0].pose, t: m.essai };
  if (m.mode === 'deux') return m.etapes ? { de: f[m.etapes - 1].pose, t: paire(m)[m.etapes - 1] } : null;
  return m.copies > 1 ? { de: f[f.length - 2].pose, t: { type: 'rotation', c: [0, 0], angle: m.alpha } } : null;
}
export const reussi = (m: Pagne) => m.mode === 'trouver' && m.essai !== null && memePose(transformer(departDe(m), m.essai), transformer(departDe(m), ENIGMES[m.enigme].t));
/** La rosace se referme quand la figure suivante retombe exactement sur la première. */
export const fermee = (m: Pagne) => m.mode === 'rosace' && m.copies >= 3 && (m.copies * m.alpha) % 360 === 0;

const ajoute = (m: Pagne, ...k: string[]) => [...m.resolues, ...k.filter((x) => !m.resolues.includes(x))];
const arr = (v: number, pas: number, a: number, b: number) => Math.min(b, Math.max(a, Math.round(v / pas) * pas)) || 0;
export const changerMode = (m: Pagne, mode: Mode): Pagne => pagneDepart(mode, { resolues: m.resolues, n: m.n + 1 });
export const choisirEnigme = (m: Pagne, enigme: number): Pagne => ({ ...pagneDepart('trouver', { resolues: m.resolues, n: m.n + 1 }), enigme });
export function regler(m: Pagne, r: Partial<Pick<Pagne, 'type' | 'u' | 'c' | 'angle' | 'phi'>>): Pagne {
  const borne = (p: V2): V2 => [arr(p[0], 0.5, -7, 7), arr(p[1], 0.5, -5, 5)];
  return { ...m, ...r, ...(r.u ? { u: [arr(r.u[0], 0.5, -10, 10), arr(r.u[1], 0.5, -7, 7)] as V2 } : {}), ...(r.c ? { c: borne(r.c) } : {}), essai: null };
}
export function appliquer(m: Pagne): Pagne {
  if (m.mode !== 'trouver') return m;
  const r = { ...m, essai: choisie(m), n: m.n + 1 };
  return { ...r, resolues: reussi(r) ? ajoute(m, `enigme:${m.enigme}`) : m.resolues };
}
export const choisirConfig = (m: Pagne, config: Config): Pagne => ({ ...m, config, etapes: 0, trouve: false, n: m.n + 1 });
export const reglerDeux = (m: Pagne, r: { ecart?: number; theta?: number }): Pagne => ({ ...m, ecart: arr(r.ecart ?? m.ecart, 0.5, 1.5, 5), theta: arr(r.theta ?? m.theta, 15, 15, 90), etapes: 0, trouve: false, n: m.n + 1 });
export const symetrie = (m: Pagne): Pagne => (m.mode === 'deux' && m.etapes < 2 ? { ...m, etapes: m.etapes + 1, n: m.n + 1 } : m);
export const effacer = (m: Pagne): Pagne => ({ ...m, etapes: 0, trouve: false, essai: null, copies: 1, n: m.n + 1 });
/** Réponse de l'élève : nature de la composée et valeur (longueur en cases ou angle en degrés). */
export function juste(m: Pagne, type: Type, valeur: number): boolean {
  const t = composee(m);
  if (m.config === 'secants') return type === 'rotation' ? Math.abs(Math.abs(valeur) - 2 * m.theta) < 1e-9 : type === 'centrale' && m.theta === 90;
  return type === t.type && Math.abs(valeur - 2 * m.ecart) < 1e-9;
}
export function repondre(m: Pagne, type: Type, valeur: number): Pagne {
  if (m.etapes < 2 || !juste(m, type, valeur)) return m;
  const cle = m.config === 'secants' ? (m.theta === 90 ? 'perpendiculaires' : 'secants') : m.config;
  return { ...m, trouve: true, resolues: ajoute(m, cle, ...(cle === 'secants' && m.theta === 75 ? ['angle150'] : [])) };
}
export const reglerAlpha = (m: Pagne, alpha: number): Pagne => ({ ...m, alpha: arr(alpha, 15, 15, 180), copies: 1, n: m.n + 1 });
export function tourner(m: Pagne): Pagne {
  if (m.mode !== 'rosace' || m.copies >= 12 || fermee(m)) return m;
  const r = { ...m, copies: m.copies + 1, n: m.n + 1 };
  return { ...r, resolues: fermee(r) && r.copies >= 6 && r.copies * r.alpha === 360 ? ajoute(m, 'rosace') : m.resolues };
}
