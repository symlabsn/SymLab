// Données du cahier de labo : années scolaires, passage de classe, fusion de deux cahiers.
// Fonctions pures (sans React), testées dans tests/unit/cahier.test.js.
//
// Au Sénégal, l'année scolaire va d'octobre à juillet. Le cahier change d'année le
// 1er août : les travaux de l'année écoulée sont rangés dans les archives (jamais
// effacés : ils restent consultables, imprimables et exportables) et l'élève confirme
// sa nouvelle classe. Il garde ainsi son historique scientifique de la 6e au bac, et après.

// Niveaux, classes et années scolaires appartiennent au module « academic » ;
// le cahier les reprend tels quels (voir docs/ARCHITECTURE.md).
import {
  AFTER_BAC, LEVELS, LEVEL_CYCLE, levelFromClasse, nextClasse, schoolYearOf,
} from '../../modules/academic/niveaux.js';

export { AFTER_BAC, LEVELS, LEVEL_CYCLE, levelFromClasse, nextClasse, schoolYearOf };

const isObj = (x) => !!x && typeof x === 'object' && !Array.isArray(x);
const recent = (a, b) => (!a ? b : !b ? a : (b.updatedAt || 0) > (a.updatedAt || 0) ? b : a);
const yearOfItem = (it, fallback) => it.year || schoolYearOf(it.createdAt || it.updatedAt || fallback);

/**
 * Range les travaux des années passées dans `archives` et met le cahier à l'année en cours.
 * Quand l'année change, `promotion` invite l'élève à confirmer sa nouvelle classe.
 * Renvoie le même objet si rien ne change.
 */
export function rollover(store, now = Date.now()) {
  const year = schoolYearOf(now);
  if (store.year === year) return store;

  const archives = { ...(store.archives || {}) };
  let archived = 0;
  const sort = (kind) => {
    const keep = {};
    Object.entries(store[kind] || {}).forEach(([id, item]) => {
      if (!isObj(item)) return;
      const y = yearOfItem(item, now);
      if (y >= year) {
        keep[id] = item;
        return;
      }
      const box = archives[y] ? { ...archives[y] } : { inv: {}, free: {} };
      box[kind] = { ...(box[kind] || {}), [id]: recent(box[kind]?.[id], { ...item, year: y }) };
      if (!box.profile) box.profile = { ...(store.profile || {}) };
      archives[y] = box;
      archived += 1;
    });
    return keep;
  };
  const inv = sort('inv');
  const free = sort('free');

  const classe = store.profile?.classe || '';
  const yearChanged = !!store.year && store.year < year;
  const promotion = classe && (yearChanged || archived > 0) ? { year, from: classe } : store.promotion || null;
  return { ...store, year, inv, free, archives, promotion };
}

/** L'élève confirme sa classe pour la nouvelle année (ou garde la même s'il redouble). */
export function confirmPromotion(store, classe) {
  const value = String(classe || '').trim().slice(0, 30);
  return { ...store, profile: { ...store.profile, classe: value || store.profile?.classe || '' }, promotion: null };
}

/** Vrai si l'objet ressemble à un cahier exporté par SymLab. */
export function isNotebookFile(data) {
  return isObj(data) && data.app === 'symlab-labo' && isObj(data.inv);
}

/**
 * Fusionne un cahier importé avec celui de l'appareil : pour chaque travail présent des
 * deux côtés, la version la plus récemment modifiée gagne ; les archives sont réunies.
 * `knownIds` limite les investigations guidées à celles qui existent encore.
 */
export function mergeNotebooks(cur, imp, knownIds, now = Date.now()) {
  const keepKnown = (id) => !knownIds || knownIds.includes(id);
  const mergeMap = (a = {}, b = {}, filter = () => true) => {
    const out = { ...a };
    Object.entries(b || {}).forEach(([k, v]) => {
      if (isObj(v) && filter(k)) out[k] = recent(out[k], v);
    });
    return out;
  };
  const archives = { ...(cur.archives || {}) };
  Object.entries(isObj(imp.archives) ? imp.archives : {}).forEach(([y, box]) => {
    if (!/^\d{4}-\d{4}$/.test(y) || !isObj(box)) return;
    const mine = archives[y] || { inv: {}, free: {} };
    archives[y] = {
      ...mine,
      inv: mergeMap(mine.inv, box.inv, keepKnown),
      free: mergeMap(mine.free, box.free),
      profile: mine.profile || (isObj(box.profile) ? box.profile : undefined),
    };
  });
  const merged = {
    ...cur,
    inv: mergeMap(cur.inv, imp.inv, keepKnown),
    free: mergeMap(cur.free, imp.free),
    archives,
    profile: {
      name: cur.profile?.name || imp.profile?.name || '',
      classe: cur.profile?.classe || imp.profile?.classe || '',
    },
  };
  // Les travaux importés d'une année passée rejoignent les archives de cette année.
  const rolled = rollover({ ...merged, year: undefined, promotion: cur.promotion || null }, now);
  // Une classe déjà confirmée cette année sur cet appareil ne se redemande pas.
  const confirmed = cur.year === rolled.year && !cur.promotion && !!cur.profile?.classe;
  return confirmed ? { ...rolled, promotion: null } : rolled;
}

/** Années archivées, de la plus récente à la plus ancienne, avec leur contenu. */
export function archivedYears(store) {
  return Object.entries(store.archives || {})
    .filter(([, box]) => isObj(box) && (Object.keys(box.inv || {}).length || Object.keys(box.free || {}).length))
    .sort(([a], [b]) => (a < b ? 1 : -1))
    .map(([year, box]) => ({ year, ...box }));
}
