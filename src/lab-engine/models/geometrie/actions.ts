/**
 * Gestes de construction sur la feuille : placer un point, tracer à la règle, à l'équerre
 * (perpendiculaire), à la règle et à l'équerre (parallèle), au compas ; poser un instrument de
 * mesure ; gommer. Fonctions pures : elles renvoient une nouvelle figure.
 */
import {
  FEUILLE,
  NOMS_POINTS,
  intersection,
  intersectionCercles,
  intersectionDroiteCercle,
  norme,
  projete,
  unitaire,
  type Cercle,
  type Droite,
  type Figure,
  type Instrument,
  type OutilConstruction,
  type Point,
} from './modele';

/** Distance (cm) sous laquelle un point posé « s'accroche » à une intersection ou une ligne. */
export const AIMANT = 0.35;

const utiliser = (f: Figure, o: OutilConstruction): OutilConstruction[] => (f.outilsUtilises.includes(o) ? f.outilsUtilises : [...f.outilsUtilises, o]);

export function prochainNomPoint(f: Figure): string {
  const pris = new Set(f.points.map((p) => p.nom));
  return NOMS_POINTS.find((n) => !pris.has(n)) ?? `P${f.compteur + 1}`;
}

export function prochainNomDroite(f: Figure): string {
  const pris = new Set(f.droites.map((d) => d.nom));
  for (let k = 1; k < 100; k += 1) if (!pris.has(`(d${k})`)) return `(d${k})`;
  return `(d${f.compteur + 1})`;
}

/** Intersections des droites et cercles de la figure (points où l'on peut piquer un point). */
export function pointsRemarquables(f: Figure): { x: number; y: number }[] {
  const res: { x: number; y: number }[] = [];
  const dedans = (p: { x: number; y: number }) => p.x >= -0.5 && p.y >= -0.5 && p.x <= FEUILLE.largeur + 0.5 && p.y <= FEUILLE.hauteur + 0.5;
  for (let i = 0; i < f.droites.length; i += 1) {
    for (let j = i + 1; j < f.droites.length; j += 1) {
      const p = intersection(f.droites[i], f.droites[j]);
      if (p && dedans(p)) res.push(p);
    }
    for (const c of f.cercles) res.push(...intersectionDroiteCercle(f.droites[i], c).filter(dedans));
  }
  for (let i = 0; i < f.cercles.length; i += 1) for (let j = i + 1; j < f.cercles.length; j += 1) res.push(...intersectionCercles(f.cercles[i], f.cercles[j]).filter(dedans));
  return res;
}

/** Position aimantée : intersection proche, sinon point de la droite ou du cercle le plus proche. */
export function aimanter(f: Figure, x: number, y: number): { x: number; y: number; sur: string | null } {
  let best: { x: number; y: number; sur: string | null } | null = null;
  let dmin = AIMANT;
  for (const p of pointsRemarquables(f)) {
    const d = norme(p.x - x, p.y - y);
    if (d < dmin) {
      dmin = d;
      best = { x: p.x, y: p.y, sur: 'intersection' };
    }
  }
  if (best) return best;
  dmin = AIMANT;
  for (const d of f.droites) {
    const h = projete({ x, y }, d);
    const e = norme(h.x - x, h.y - y);
    if (e < dmin) {
      dmin = e;
      best = { x: h.x, y: h.y, sur: d.id };
    }
  }
  for (const c of f.cercles) {
    const e = Math.abs(norme(x - c.cx, y - c.cy) - c.r);
    if (e < dmin) {
      dmin = e;
      const [ux, uy] = unitaire(x - c.cx, y - c.cy);
      best = { x: c.cx + c.r * ux, y: c.cy + c.r * uy, sur: c.id };
    }
  }
  return best ?? { x, y, sur: null };
}

export function ajouterPoint(f: Figure, x: number, y: number, nom?: string): { figure: Figure; id: string | null } {
  const a = aimanter(f, x, y);
  // Pas deux points au même endroit.
  const deja = f.points.find((p) => norme(p.x - a.x, p.y - a.y) < 0.05);
  if (deja) return { figure: f, id: deja.id };
  const id = `p${f.compteur + 1}`;
  const p: Point = { id, nom: nom ?? prochainNomPoint(f), x: a.x, y: a.y };
  return { figure: { ...f, points: [...f.points, p], compteur: f.compteur + 1 }, id };
}

function ajouterDroite(f: Figure, d: Omit<Droite, 'id' | 'nom'>, outil: OutilConstruction): { figure: Figure; id: string } {
  // Une droite déjà tracée n'est pas dupliquée.
  const deja = f.droites.find((x) => Math.abs(x.dx * d.dy - x.dy * d.dx) < 1e-9 && Math.abs((d.x - x.x) * x.dy - (d.y - x.y) * x.dx) < 1e-9);
  if (deja) return { figure: f, id: deja.id };
  const id = `d${f.compteur + 1}`;
  return { figure: { ...f, droites: [...f.droites, { ...d, id, nom: prochainNomDroite(f) }], outilsUtilises: utiliser(f, outil), compteur: f.compteur + 1 }, id };
}

const point = (f: Figure, id: string) => f.points.find((p) => p.id === id) ?? null;
const droite = (f: Figure, id: string) => f.droites.find((d) => d.id === id) ?? null;

/** Règle : la droite qui passe par deux points distincts. */
export function tracerRegle(f: Figure, a: string, b: string): { figure: Figure; id: string | null } {
  const A = point(f, a);
  const B = point(f, b);
  if (!A || !B || a === b || norme(B.x - A.x, B.y - A.y) < 1e-6) return { figure: f, id: null };
  const [dx, dy] = unitaire(B.x - A.x, B.y - A.y);
  return ajouterDroite(f, { x: A.x, y: A.y, dx, dy, outil: 'regle', appuis: [a, b] }, 'regle');
}

/** Équerre : la perpendiculaire à une droite passant par un point. */
export function tracerPerpendiculaire(f: Figure, d: string, p: string): { figure: Figure; id: string | null } {
  const D = droite(f, d);
  const P = point(f, p);
  if (!D || !P) return { figure: f, id: null };
  return ajouterDroite(f, { x: P.x, y: P.y, dx: -D.dy, dy: D.dx, outil: 'equerre', appuis: [d, p] }, 'equerre');
}

/** Règle et équerre : la parallèle à une droite passant par un point. */
export function tracerParallele(f: Figure, d: string, p: string): { figure: Figure; id: string | null } {
  const D = droite(f, d);
  const P = point(f, p);
  if (!D || !P) return { figure: f, id: null };
  return ajouterDroite(f, { x: P.x, y: P.y, dx: D.dx, dy: D.dy, outil: 'parallele', appuis: [d, p] }, 'parallele');
}

/** Compas : cercle de centre un point, d'ouverture la distance à un second point. */
export function tracerCercle(f: Figure, centre: string, ouverture: string): { figure: Figure; id: string | null } {
  const C = point(f, centre);
  const O = point(f, ouverture);
  if (!C || !O || centre === ouverture) return { figure: f, id: null };
  return tracerCercleRayon(f, centre, norme(O.x - C.x, O.y - C.y));
}

/** Compas dont on garde l'ouverture : cercle de centre un point et de rayon donné. */
export function tracerCercleRayon(f: Figure, centre: string, r: number): { figure: Figure; id: string | null } {
  const C = point(f, centre);
  if (!C || r < 1e-6) return { figure: f, id: null };
  const id = `c${f.compteur + 1}`;
  const c: Cercle = { id, nom: `cercle de centre ${C.nom}`, cx: C.x, cy: C.y, r, centre };
  return { figure: { ...f, cercles: [...f.cercles, c], outilsUtilises: utiliser(f, 'compas'), compteur: f.compteur + 1 }, id };
}

/**
 * Rapporteur : depuis le sommet O et un point A du premier côté, trace le second côté [OB) qui fait
 * l'angle donné (en degrés, de 0 à 180) avec [OA), en tournant dans le sens inverse des aiguilles
 * d'une montre sur la feuille. B est placé à la même distance de O que A.
 */
export function tracerAngle(f: Figure, o: string, a: string, degres: number): { figure: Figure; id: string | null } {
  const O = point(f, o);
  const A = point(f, a);
  if (!O || !A || o === a || !(degres > 0 && degres <= 180)) return { figure: f, id: null };
  const t = (degres * Math.PI) / 180;
  const vx = A.x - O.x;
  const vy = A.y - O.y;
  // Repère de la feuille : y vers le bas, donc la rotation « directe » à l'écran est d'angle −t.
  const bx = O.x + vx * Math.cos(t) + vy * Math.sin(t);
  const by = O.y - vx * Math.sin(t) + vy * Math.cos(t);
  // Point posé exactement (sans aimant) : c'est le rapporteur qui le place.
  const id = `p${f.compteur + 1}`;
  const B: Point = { id, nom: prochainNomPoint(f), x: bx, y: by };
  const r = { figure: { ...f, points: [...f.points, B], compteur: f.compteur + 1 }, id };
  const [dx, dy] = unitaire(B.x - O.x, B.y - O.y);
  const d = ajouterDroite(r.figure, { x: O.x, y: O.y, dx, dy, outil: 'rapporteur', appuis: [o, r.id], demi: true }, 'rapporteur');
  return { figure: d.figure, id: r.id };
}

export function poserInstrument(f: Figure, instrument: Instrument): Figure {
  return { ...f, instrument };
}

/** Gomme : efface un objet non donné par l'énoncé ; l'instrument qui le visait est retiré. */
export function gommer(f: Figure, id: string): Figure {
  const estFixe = f.points.find((p) => p.id === id)?.fixe || f.droites.find((d) => d.id === id)?.fixe || f.cercles.find((c) => c.id === id)?.fixe;
  if (estFixe) return f;
  const i = f.instrument;
  const vise = i && Object.values(i).includes(id);
  return {
    ...f,
    points: f.points.filter((p) => p.id !== id),
    droites: f.droites.filter((d) => d.id !== id),
    cercles: f.cercles.filter((c) => c.id !== id),
    instrument: vise ? null : i,
  };
}
