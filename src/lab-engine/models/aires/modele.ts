/**
 * Modèle « aires sur plaque quadrillée » (Maths 6e, G7 : aires).
 * Une forme en carton (rectangle, triangle, losange, trapèze rectangle, disque) est posée sur une
 * plaque quadrillée en centimètres. Le quadrillage compte les carreaux de 1 cm² entièrement
 * recouverts et ceux qui ne le sont qu'en partie : l'aire est encadrée par ces deux nombres.
 * On peut aussi doubler la forme (copie retournée d'un demi-tour) pour obtenir un rectangle ou un
 * parallélogramme. Longueurs en centimètres entiers.
 */
export const VERSION_MODELE_AIRES = '1.0.0';

export type Forme = 'rectangle' | 'triangle' | 'losange' | 'trapeze' | 'disque';
export const FORMES: Forme[] = ['rectangle', 'triangle', 'losange', 'trapeze', 'disque'];
export const PLAQUE = { largeur: 14, hauteur: 10 };
/** Coin bas-gauche de la forme sur la plaque. */
export const ORIGINE = { x: 1, y: 1 };

/** Dimensions de chaque forme : nom, minimum, maximum, valeur de départ. */
export const DIMENSIONS: Record<Forme, [string, number, number, number][]> = {
  rectangle: [['L', 1, 12, 6], ['l', 1, 8, 4]],
  triangle: [['b', 1, 12, 6], ['h', 1, 8, 4], ['d', 0, 12, 0]],
  losange: [['D', 2, 12, 6], ['d', 2, 8, 4]],
  trapeze: [['B', 1, 12, 6], ['b', 1, 12, 3], ['h', 1, 8, 4]],
  disque: [['r', 1, 4, 3]],
};

export interface Aires {
  forme: Forme;
  dims: Record<string, number>;
  quadrillage: boolean;
  double: boolean;
  perimetreVu: boolean;
  formesVues: Forme[];
}

export type Pt = { x: number; y: number };

const depart = (f: Forme) => Object.fromEntries(DIMENSIONS[f].map(([k, , , v]) => [k, v]));
export const airesDepart = (forme: Forme = 'rectangle'): Aires => ({ forme, dims: depart(forme), quadrillage: false, double: false, perimetreVu: false, formesVues: [forme] });

export const peutDoubler = (a: Aires) => a.forme === 'triangle' || a.forme === 'trapeze';

/** La forme doublée doit tenir sur la plaque. */
function contraindre(forme: Forme, dims: Record<string, number>): Record<string, number> {
  const d = { ...dims };
  for (const [k, min, max] of DIMENSIONS[forme]) d[k] = Math.max(min, Math.min(max, Math.round(Number(d[k]) || 0)));
  if (forme === 'triangle') d.d = Math.min(d.d, 12 - d.b, d.b);
  if (forme === 'trapeze') d.b = Math.min(d.b, 12 - d.B);
  return d;
}

export function choisirForme(a: Aires, f: Forme): Aires {
  return { ...a, forme: f, dims: contraindre(f, depart(f)), double: false, formesVues: a.formesVues.includes(f) ? a.formesVues : [...a.formesVues, f] };
}
export function regler(a: Aires, k: string, v: number): Aires {
  if (!DIMENSIONS[a.forme].some(([n]) => n === k)) return a;
  return { ...a, dims: contraindre(a.forme, { ...a.dims, [k]: v }) };
}
export const basculer = (a: Aires, quoi: 'quadrillage' | 'double' | 'perimetreVu'): Aires => (quoi === 'double' && !peutDoubler(a) ? a : { ...a, [quoi]: !a[quoi] });

/** Sommets de la forme (en cm, sur la plaque), dans le sens direct. Vide pour le disque. */
export function sommets(a: Aires): Pt[] {
  const { x: X, y: Y } = ORIGINE;
  const d = a.dims;
  const p = (x: number, y: number) => ({ x: X + x, y: Y + y });
  switch (a.forme) {
    case 'rectangle':
      return [p(0, 0), p(d.L, 0), p(d.L, d.l), p(0, d.l)];
    case 'triangle':
      return [p(0, 0), p(d.b, 0), p(d.d, d.h)];
    case 'losange':
      return [p(0, d.d / 2), p(d.D / 2, 0), p(d.D, d.d / 2), p(d.D / 2, d.d)];
    case 'trapeze':
      return [p(0, 0), p(d.B, 0), p(d.b, d.h), p(0, d.h)];
    default:
      return [];
  }
}
export const centreDisque = (a: Aires): Pt => ({ x: ORIGINE.x + a.dims.r, y: ORIGINE.y + a.dims.r });

/** Copie retournée d'un demi-tour autour du milieu du côté « oblique » (triangle : [B C], trapèze : [B C]). */
export function copie(a: Aires): Pt[] {
  if (!a.double || !peutDoubler(a)) return [];
  const s = sommets(a);
  const m = { x: (s[1].x + s[2].x) / 2, y: (s[1].y + s[2].y) / 2 };
  return s.map((q) => ({ x: 2 * m.x - q.x, y: 2 * m.y - q.y }));
}

const EPS = 1e-9;
function dansPolygone(poly: Pt[], q: Pt): boolean {
  // Polygone convexe, sens direct : q est à gauche (ou sur) chaque côté.
  for (let i = 0; i < poly.length; i++) {
    const a = poly[i];
    const b = poly[(i + 1) % poly.length];
    if ((b.x - a.x) * (q.y - a.y) - (b.y - a.y) * (q.x - a.x) < -EPS) return false;
  }
  return true;
}
export function contient(a: Aires, q: Pt): boolean {
  if (a.forme === 'disque') {
    const c = centreDisque(a);
    return Math.hypot(q.x - c.x, q.y - c.y) <= a.dims.r + EPS;
  }
  const s = sommets(a);
  if (dansPolygone(s, q)) return true;
  const c = copie(a);
  return c.length > 0 && dansPolygone(c, q);
}

export type EtatCarreau = 'plein' | 'partiel';
/** Carreaux de 1 cm² de la plaque recouverts entièrement ou en partie (échantillonnage 9 × 9 par carreau). */
export function carreaux(a: Aires): { x: number; y: number; etat: EtatCarreau }[] {
  const res: { x: number; y: number; etat: EtatCarreau }[] = [];
  const N = 8;
  for (let x = 0; x < PLAQUE.largeur; x++)
    for (let y = 0; y < PLAQUE.hauteur; y++) {
      let dedans = 0;
      let total = 0;
      for (let i = 0; i <= N; i++)
        for (let j = 0; j <= N; j++) {
          total++;
          if (contient(a, { x: x + i / N, y: y + j / N })) dedans++;
        }
      if (dedans === total) res.push({ x, y, etat: 'plein' });
      else if (dedans > 0) {
        // Un carreau qui ne touche la forme que par un bord ou un coin n'est pas recouvert.
        let interieur = false;
        for (let i = 1; i < N && !interieur; i++) for (let j = 1; j < N && !interieur; j++) interieur = contient(a, { x: x + i / N, y: y + j / N });
        if (interieur) res.push({ x, y, etat: 'partiel' });
      }
    }
  return res;
}

const dist = (p: Pt, q: Pt) => Math.hypot(p.x - q.x, p.y - q.y);
/** Périmètre de la forme (pas de la copie), en cm. */
export function perimetre(a: Aires): number {
  if (a.forme === 'disque') return 2 * Math.PI * a.dims.r;
  const s = sommets(a);
  return s.reduce((t, p, i) => t + dist(p, s[(i + 1) % s.length]), 0);
}
/** Aire exacte de la forme seule (cm²). Sert à corriger les réponses, jamais affichée comme mesure. */
export function aireExacte(a: Aires): number {
  if (a.forme === 'disque') return Math.PI * a.dims.r ** 2;
  const s = sommets(a);
  let t = 0;
  for (let i = 0; i < s.length; i++) t += s[i].x * s[(i + 1) % s.length].y - s[(i + 1) % s.length].x * s[i].y;
  return Math.abs(t) / 2;
}

export const NOMS: Record<Forme, string> = { rectangle: 'rectangle', triangle: 'triangle', losange: 'losange', trapeze: 'trapèze rectangle', disque: 'disque' };
export function texteDims(a: Aires): string {
  const d = a.dims;
  switch (a.forme) {
    case 'rectangle':
      return `${d.L} cm × ${d.l} cm`;
    case 'triangle':
      return `base ${d.b} cm, hauteur ${d.h} cm`;
    case 'losange':
      return `diagonales ${d.D} cm et ${d.d} cm`;
    case 'trapeze':
      return `bases ${d.B} cm et ${d.b} cm, hauteur ${d.h} cm`;
    default:
      return `rayon ${d.r} cm`;
  }
}
