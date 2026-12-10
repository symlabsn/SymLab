/**
 * Graph and Visualization Engine — calculs (sans rendu) : séries de points, modélisation
 * par une droite, tendance. Le rendu (ECharts) est dans web/Graphique.jsx.
 */

export interface Point {
  x: number;
  y: number;
}

export interface Ajustement {
  /** y = a·x + b (b = 0 pour une droite passant par l'origine). */
  a: number;
  b: number;
  /** Coefficient de détermination de la droite affine (1 = points parfaitement alignés). */
  r2: number;
  n: number;
}

/** Droite passant par l'origine, au sens des moindres carrés : a = Σxy / Σx². */
export function droiteOrigine(points: Point[]): Ajustement | null {
  const pts = points.filter((p) => Number.isFinite(p.x) && Number.isFinite(p.y));
  if (pts.length < 2) return null;
  const sxx = pts.reduce((s, p) => s + p.x * p.x, 0);
  if (sxx === 0) return null;
  const a = pts.reduce((s, p) => s + p.x * p.y, 0) / sxx;
  return { a, b: 0, r2: determination(pts), n: pts.length };
}

/** Droite affine des moindres carrés. */
export function droiteAffine(points: Point[]): Ajustement | null {
  const pts = points.filter((p) => Number.isFinite(p.x) && Number.isFinite(p.y));
  const n = pts.length;
  if (n < 2) return null;
  const mx = pts.reduce((s, p) => s + p.x, 0) / n;
  const my = pts.reduce((s, p) => s + p.y, 0) / n;
  const sxx = pts.reduce((s, p) => s + (p.x - mx) ** 2, 0);
  if (sxx === 0) return null;
  const a = pts.reduce((s, p) => s + (p.x - mx) * (p.y - my), 0) / sxx;
  return { a, b: my - a * mx, r2: determination(pts), n };
}

function determination(pts: Point[]): number {
  const n = pts.length;
  const mx = pts.reduce((s, p) => s + p.x, 0) / n;
  const my = pts.reduce((s, p) => s + p.y, 0) / n;
  const sxx = pts.reduce((s, p) => s + (p.x - mx) ** 2, 0);
  const syy = pts.reduce((s, p) => s + (p.y - my) ** 2, 0);
  const sxy = pts.reduce((s, p) => s + (p.x - mx) * (p.y - my), 0);
  if (sxx === 0 || syy === 0) return 1;
  return (sxy * sxy) / (sxx * syy);
}

export type Tendance = 'proportionnelle' | 'affine' | 'non-lineaire' | 'insuffisant';

/**
 * Lecture de la tendance, comme un élève le ferait sur le graphique : points alignés avec
 * l'origine (proportionnalité), alignés sans passer par l'origine, ou courbe.
 */
export function tendance(points: Point[]): { tendance: Tendance; ajustement: Ajustement | null } {
  const affine = droiteAffine(points);
  if (!affine || points.length < 3) return { tendance: 'insuffisant', ajustement: affine };
  const ymax = Math.max(...points.map((p) => Math.abs(p.y)));
  if (affine.r2 < 0.995) return { tendance: 'non-lineaire', ajustement: affine };
  if (Math.abs(affine.b) <= 0.03 * ymax) return { tendance: 'proportionnelle', ajustement: droiteOrigine(points) };
  return { tendance: 'affine', ajustement: affine };
}

/** Export CSV (séparateur « ; » et virgule décimale, lisible par un tableur réglé en français). */
export function versCSV(colonnes: string[], lignes: (string | number | null)[][]): string {
  const cell = (v: string | number | null) =>
    v === null ? '' : typeof v === 'number' ? String(v).replace('.', ',') : /[;"\n]/.test(v) ? `"${v.replace(/"/g, '""')}"` : v;
  return [colonnes.map(cell).join(';'), ...lignes.map((l) => l.map(cell).join(';'))].join('\n');
}
