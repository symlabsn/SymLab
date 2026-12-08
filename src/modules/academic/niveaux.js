// Niveaux, séries et années scolaires du système éducatif sénégalais.
// Source unique : le cahier de labo, le référentiel des programmes et les
// examens s'appuient tous sur ces définitions.

export const LEVELS = ['6e', '5e', '4e', '3e', '2nde', '1ère', 'Tle'];
export const LEVEL_CYCLE = { '6e': 'college', '5e': 'college', '4e': 'college', '3e': 'college', '2nde': 'lycee', '1ère': 'lycee', Tle: 'lycee' };
export const AFTER_BAC = 'Études supérieures';

/**
 * Séries du lycée couvertes par SymLab (décision produit) : la seconde S, puis
 * les séries S1 et S2 en première et en terminale. Les séries L, S3, S4, S5
 * et les variantes S1A et S2A ne sont pas couvertes.
 */
export const SERIES_BY_LEVEL = { '2nde': ['S'], '1ère': ['S1', 'S2'], Tle: ['S1', 'S2'] };
export const SERIES = ['S', 'S1', 'S2'];

/** Vrai si SymLab couvre ce niveau dans cette série (toujours vrai au collège, sans série). */
export function isCovered(level, series) {
  const allowed = SERIES_BY_LEVEL[level];
  return allowed ? allowed.includes(series) : LEVELS.includes(level) && !series;
}

/** Mois (0 = janvier) où commence une nouvelle année scolaire dans SymLab : août. */
export const NEW_YEAR_MONTH = 7;

/** Année scolaire d'une date : « 2026-2027 » du 1er août 2026 au 31 juillet 2027. */
export function schoolYearOf(date) {
  const d = new Date(date);
  const y = d.getFullYear();
  return d.getMonth() >= NEW_YEAR_MONTH ? `${y}-${y + 1}` : `${y - 1}-${y}`;
}

/** Classe saisie librement par l'élève (« 3e B », « Seconde S », « Tle S2 »…) → niveau du programme. */
export function levelFromClasse(classe) {
  const t = String(classe || '').trim().toLowerCase();
  if (/^6/.test(t)) return '6e';
  if (/^5/.test(t)) return '5e';
  if (/^4/.test(t)) return '4e';
  if (/^3/.test(t)) return '3e';
  if (/^(2|sec)/.test(t)) return '2nde';
  if (/^(1|prem)/.test(t)) return '1ère';
  if (/^(t|term)/.test(t)) return 'Tle';
  return null;
}

/**
 * Série d'une classe saisie librement (« Tle S2 », « TS2 B » → « S2 » ; « 1S1 » → « S1 » ;
 * « Seconde S » → « S »), ou null si elle n'est pas indiquée ou n'est pas couverte
 * (« Tle S4 », « 1ère S1A », « 1ère L2 »). Pas de lookbehind : il casserait les vieux Safari.
 */
export function seriesFromClasse(classe) {
  const t = String(classe || '').trim().toUpperCase();
  const m = t.match(/(?:^T?|[^A-Z])S ?([1-5])(A)?(?![0-9])/);
  if (m) return !m[2] && (m[1] === '1' || m[1] === '2') ? `S${m[1]}` : null;
  return /(?:^T?|[^A-Z])S(?![A-Z0-9])/.test(t) ? 'S' : null;
}

/** Classe proposée l'année suivante (« 4e B » → « 3e », « Tle » → « Études supérieures »), ou null. */
export function nextClasse(classe) {
  const lv = levelFromClasse(classe);
  if (!lv) return null;
  const i = LEVELS.indexOf(lv);
  return i === LEVELS.length - 1 ? AFTER_BAC : LEVELS[i + 1];
}
