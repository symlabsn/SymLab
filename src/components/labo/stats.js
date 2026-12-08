// Outils numériques du Labo d'investigation : format français, statistiques,
// régression linéaire et détection de l'effet d'un facteur dans des mesures.

/** Affiche un nombre à la française avec `d` décimales ("—" si absent). */
export function fmt(x, d = 2) {
  if (x === null || x === undefined || !Number.isFinite(x)) return '—';
  return x.toLocaleString('fr-FR', { minimumFractionDigits: d, maximumFractionDigits: d });
}

/** Affiche un nombre avec `sig` chiffres significatifs (pour les résultats calculés). */
export function fmtSig(x, sig = 3) {
  if (x === null || x === undefined || !Number.isFinite(x)) return '—';
  if (x === 0) return '0';
  const mag = Math.floor(Math.log10(Math.abs(x)));
  const d = Math.max(0, Math.min(6, sig - 1 - mag));
  return fmt(x, d);
}

/** Lit un nombre saisi par l'élève ("2,5", " 12 ", "1.2"). Renvoie NaN si illisible. */
export function parseNum(s) {
  if (typeof s === 'number') return s;
  if (s === null || s === undefined) return NaN;
  const t = String(s).trim().replace(/\s/g, '').replace(',', '.');
  if (t === '' || !/^[-+]?\d*\.?\d+(e[-+]?\d+)?$/i.test(t)) return NaN;
  return parseFloat(t);
}

export const isNum = (x) => typeof x === 'number' && Number.isFinite(x);

export function mean(arr) {
  const v = arr.filter(isNum);
  return v.length ? v.reduce((a, b) => a + b, 0) / v.length : NaN;
}

export function sd(arr) {
  const v = arr.filter(isNum);
  if (v.length < 2) return NaN;
  const m = mean(v);
  return Math.sqrt(v.reduce((a, b) => a + (b - m) ** 2, 0) / (v.length - 1));
}

export function minOf(arr) {
  const v = arr.filter(isNum);
  return v.length ? Math.min(...v) : NaN;
}

export function maxOf(arr) {
  const v = arr.filter(isNum);
  return v.length ? Math.max(...v) : NaN;
}

/** Écart relatif |mesure − référence| / référence, en %. */
export function relGap(value, ref) {
  if (!isNum(value) || !isNum(ref) || ref === 0) return NaN;
  return (Math.abs(value - ref) / Math.abs(ref)) * 100;
}

/**
 * Régression linéaire par moindres carrés.
 * - origin: true  → modèle y = a·x (proportionnalité)
 * - origin: false → modèle y = a·x + b (affine)
 * Renvoie { a, b, r2, n } ou null s'il n'y a pas assez de points.
 */
export function linearFit(points, { origin = false } = {}) {
  const pts = points.filter((p) => isNum(p.x) && isNum(p.y));
  const n = pts.length;
  if (n < 2) return null;
  const my = pts.reduce((s, p) => s + p.y, 0) / n;
  let a;
  let b = 0;
  if (origin) {
    const sxx = pts.reduce((s, p) => s + p.x * p.x, 0);
    if (sxx === 0) return null;
    a = pts.reduce((s, p) => s + p.x * p.y, 0) / sxx;
  } else {
    const mx = pts.reduce((s, p) => s + p.x, 0) / n;
    const sxx = pts.reduce((s, p) => s + (p.x - mx) ** 2, 0);
    if (sxx === 0) return null;
    a = pts.reduce((s, p) => s + (p.x - mx) * (p.y - my), 0) / sxx;
    b = my - a * mx;
  }
  const ssRes = pts.reduce((s, p) => s + (p.y - (a * p.x + b)) ** 2, 0);
  const ssTot = pts.reduce((s, p) => s + (p.y - my) ** 2, 0);
  const r2 = ssTot === 0 ? 1 : 1 - ssRes / ssTot;
  return { a, b, r2, n, origin };
}

/** Graduations « rondes » pour un axe allant de min à max. */
export function niceTicks(min, max, count = 5) {
  if (!isNum(min) || !isNum(max)) return [0, 1];
  if (min === max) {
    const pad = Math.abs(min) * 0.1 || 1;
    min -= pad;
    max += pad;
  }
  const span = max - min;
  const raw = span / Math.max(1, count);
  const pow = 10 ** Math.floor(Math.log10(raw));
  const step = [1, 2, 2.5, 5, 10].map((m) => m * pow).find((s) => s >= raw) || 10 * pow;
  const start = Math.floor(min / step) * step;
  const end = Math.ceil(max / step) * step;
  const ticks = [];
  for (let v = start; v <= end + step / 2; v += step) {
    ticks.push(Math.abs(v) < step / 1e6 ? 0 : Number(v.toPrecision(12)));
  }
  return ticks;
}

/** Nombre de décimales adapté à un pas de graduation. */
export function decimalsForStep(step) {
  if (!isNum(step) || step <= 0) return 0;
  return Math.max(0, Math.min(4, -Math.floor(Math.log10(step) + 1e-9)));
}

/**
 * Analyse l'effet de chaque facteur sur une grandeur mesurée.
 * On ne compare que des mesures où les AUTRES facteurs sont identiques
 * (c'est le principe du « toutes choses égales par ailleurs »).
 *
 * @param rows       mesures (objets)
 * @param factorKeys clés des facteurs que l'élève peut faire varier
 * @param yOf        fonction (row) → valeur mesurée (ou dérivée)
 * @param threshold  variation relative en dessous de laquelle on ne conclut pas à un effet
 * @returns { [factor]: { tested, effect: 'up'|'down'|'none'|null, rel, from, to, yFrom, yTo } }
 */
export function factorEffects(rows, factorKeys, yOf, threshold = 0.05) {
  const out = {};
  factorKeys.forEach((f) => {
    const others = factorKeys.filter((k) => k !== f);
    const groups = new Map();
    rows.forEach((r) => {
      const y = yOf(r);
      if (!isNum(y) || r[f] === undefined || r[f] === null) return;
      const key = others.map((k) => String(r[k])).join('|');
      if (!groups.has(key)) groups.set(key, new Map());
      const byF = groups.get(key);
      const fk = String(r[f]);
      if (!byF.has(fk)) byF.set(fk, { f: r[f], ys: [] });
      byF.get(fk).ys.push(y);
    });
    let best = null;
    groups.forEach((byF) => {
      if (byF.size < 2) return;
      const pts = [...byF.values()]
        .map((g) => ({ f: g.f, y: mean(g.ys) }))
        .sort((p, q) => (isNum(p.f) && isNum(q.f) ? p.f - q.f : String(p.f).localeCompare(String(q.f))));
      const lo = pts[0];
      const hi = pts[pts.length - 1];
      const ref = mean(pts.map((p) => Math.abs(p.y))) || 1;
      const rel = (hi.y - lo.y) / ref;
      const cand = { tested: true, rel, from: lo.f, to: hi.f, yFrom: lo.y, yTo: hi.y, n: pts.length };
      if (!best || cand.n > best.n || (cand.n === best.n && Math.abs(rel) > Math.abs(best.rel))) best = cand;
    });
    if (!best) {
      out[f] = { tested: false, effect: null };
    } else {
      out[f] = {
        ...best,
        effect: Math.abs(best.rel) < threshold ? 'none' : best.rel > 0 ? 'up' : 'down',
      };
    }
  });
  return out;
}

/**
 * Proportion des mesures successives où l'élève n'a changé qu'un seul facteur à la fois.
 * Sert à l'auto-évaluation de la compétence « contrôler les variables ».
 */
export function oneAtATimeRatio(rows, factorKeys) {
  if (rows.length < 2) return null;
  let ok = 0;
  for (let i = 1; i < rows.length; i += 1) {
    const changed = factorKeys.filter((k) => String(rows[i][k]) !== String(rows[i - 1][k])).length;
    if (changed <= 1) ok += 1;
  }
  return ok / (rows.length - 1);
}
