// Tableau de mesures : en-têtes de colonnes et valeurs affichées, partagés par
// le tableau à l'écran (components/labo/DataTable.jsx) et le compte rendu texte.

import { fmt, isNum } from './stats';

/** En-tête de colonne : « Longueur L (cm) ». */
export function colHeader(col) {
  const sym = col.sym ? ` ${col.sym}` : '';
  const unit = col.unit ? ` (${col.unit})` : '';
  return `${col.label}${sym}${unit}`;
}

/** Valeur affichée d'une cellule (nombre à la française, libellé d'option, texte). */
export function cellText(col, row) {
  const v = row[col.key];
  if (v === null || v === undefined || v === '') return '—';
  if (col.options) {
    const opt = col.options.find((o) => o.id === v);
    return opt ? opt.label : String(v);
  }
  if (isNum(v)) return fmt(v, col.decimals ?? 2);
  return String(v);
}
