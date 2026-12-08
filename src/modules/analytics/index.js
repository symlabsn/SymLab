// Statistiques et rapports. Un rapport agrégé (classe, établissement, académie) ne
// montre jamais un groupe de moins de MIN_GROUP_SIZE élèves : au-dessous, on
// pourrait reconnaître un élève.

export const MIN_GROUP_SIZE = 5;

/**
 * Agrège des lignes { student, key, value } par clé : nombre d'élèves distincts et
 * moyenne des valeurs. Les groupes trop petits sont masqués et comptés à part.
 */
export function aggregate(rows, { min = MIN_GROUP_SIZE } = {}) {
  const groups = new Map();
  for (const { student, key, value } of rows) {
    const g = groups.get(key) || { students: new Set(), sum: 0, n: 0 };
    g.students.add(student);
    if (Number.isFinite(value)) {
      g.sum += value;
      g.n += 1;
    }
    groups.set(key, g);
  }
  const shown = [];
  let hidden = 0;
  for (const [key, g] of groups) {
    if (g.students.size < min) hidden += 1;
    else shown.push({ key, students: g.students.size, mean: g.n ? g.sum / g.n : null });
  }
  return { groups: shown, hidden };
}
