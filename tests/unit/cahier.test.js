// Cahier de labo : années scolaires, passage de classe, archives et fusion de deux cahiers.
// L'élève ne doit jamais perdre son historique scientifique, de la 6e au bac et après.
import { describe, expect, it } from 'vitest';
import {
  AFTER_BAC,
  archivedYears,
  confirmPromotion,
  isNotebookFile,
  levelFromClasse,
  mergeNotebooks,
  nextClasse,
  rollover,
  schoolYearOf,
} from '@/components/labo/cahier';

// Dates locales à midi : le résultat ne dépend pas du fuseau horaire de la machine.
const at = (y, m, d) => new Date(y, m - 1, d, 12).getTime();
const MARS_2026 = at(2026, 3, 10);
const JUIN_2026 = at(2026, 6, 20);
const RENTREE_2026 = at(2026, 8, 1);
const DEC_2026 = at(2026, 12, 8);

const countItems = (s) =>
  Object.keys(s.inv || {}).length +
  Object.keys(s.free || {}).length +
  Object.values(s.archives || {}).reduce((n, b) => n + Object.keys(b.inv || {}).length + Object.keys(b.free || {}).length, 0);

/** Cahier d'un élève de 4e B qui a travaillé en 2025-2026. */
const cahier4e = () => ({
  year: '2025-2026',
  profile: { name: 'Awa', classe: '4e B' },
  inv: {
    pendule: { createdAt: MARS_2026, updatedAt: JUIN_2026, step: 5, completedAt: JUIN_2026, rows: [{ L: 20 }] },
    coeur: { createdAt: JUIN_2026, updatedAt: JUIN_2026, step: 2, rows: [] },
  },
  free: { f1: { id: 'f1', title: 'Germination', createdAt: MARS_2026, updatedAt: MARS_2026 } },
  archives: {},
  promotion: null,
});

describe('Année scolaire', () => {
  it('change le 1er août (année scolaire sénégalaise d’octobre à juillet)', () => {
    expect(schoolYearOf(at(2026, 7, 31))).toBe('2025-2026');
    expect(schoolYearOf(RENTREE_2026)).toBe('2026-2027');
    expect(schoolYearOf(DEC_2026)).toBe('2026-2027');
    expect(schoolYearOf(at(2027, 6, 15))).toBe('2026-2027');
  });

  it('reconnaît la classe saisie librement par l’élève', () => {
    expect(levelFromClasse('6e A')).toBe('6e');
    expect(levelFromClasse('3e B')).toBe('3e');
    expect(levelFromClasse('Seconde S')).toBe('2nde');
    expect(levelFromClasse('2nde L')).toBe('2nde');
    expect(levelFromClasse('Première S1')).toBe('1ère');
    expect(levelFromClasse('1ère S2')).toBe('1ère');
    expect(levelFromClasse('Tle S2')).toBe('Tle');
    expect(levelFromClasse('Terminale L2')).toBe('Tle');
    expect(levelFromClasse('')).toBeNull();
    expect(levelFromClasse('CM2')).toBeNull();
  });

  it('propose la classe suivante, jusqu’aux études supérieures', () => {
    expect(nextClasse('6e A')).toBe('5e');
    expect(nextClasse('4e B')).toBe('3e');
    expect(nextClasse('3e')).toBe('2nde');
    expect(nextClasse('1ère S1')).toBe('Tle');
    expect(nextClasse('Tle S1')).toBe(AFTER_BAC);
    expect(nextClasse('classe inconnue')).toBeNull();
  });
});

describe('Passage à la nouvelle année', () => {
  it('ne touche à rien pendant l’année en cours', () => {
    const s = { ...cahier4e(), year: '2026-2027' };
    expect(rollover(s, DEC_2026)).toBe(s);
  });

  it('archive l’année écoulée sans rien perdre et propose la classe suivante (4e → 3e)', () => {
    const before = cahier4e();
    const after = rollover(before, RENTREE_2026);
    expect(after.year).toBe('2026-2027');
    expect(after.inv).toEqual({});
    expect(after.free).toEqual({});
    expect(Object.keys(after.archives)).toEqual(['2025-2026']);
    expect(after.archives['2025-2026'].inv.pendule.rows).toEqual([{ L: 20 }]);
    expect(after.archives['2025-2026'].inv.pendule.year).toBe('2025-2026');
    expect(after.archives['2025-2026'].free.f1.title).toBe('Germination');
    // La classe de l'année archivée est conservée avec ses travaux.
    expect(after.archives['2025-2026'].profile.classe).toBe('4e B');
    expect(countItems(after)).toBe(countItems(before));
    expect(after.promotion).toEqual({ year: '2026-2027', from: '4e B' });

    const confirmed = confirmPromotion(after, nextClasse('4e B'));
    expect(confirmed.profile).toEqual({ name: 'Awa', classe: '3e' });
    expect(confirmed.promotion).toBeNull();
    expect(confirmed.archives).toEqual(after.archives);
  });

  it('garde l’historique après le bac', () => {
    const tle = { ...cahier4e(), profile: { name: 'Moussa', classe: 'Tle S2' } };
    const after = confirmPromotion(rollover(tle, RENTREE_2026), nextClasse('Tle S2'));
    expect(after.profile.classe).toBe(AFTER_BAC);
    const years = archivedYears(after);
    expect(years.map((y) => y.year)).toEqual(['2025-2026']);
    expect(Object.keys(years[0].inv)).toEqual(['pendule', 'coeur']);
  });

  it('est idempotent : un second passage ne change plus rien', () => {
    const once = rollover(cahier4e(), RENTREE_2026);
    expect(rollover(once, DEC_2026)).toBe(once);
  });

  it('ne range que les travaux des années passées', () => {
    const s = cahier4e();
    s.inv.ohm = { createdAt: at(2026, 9, 15), updatedAt: at(2026, 9, 15), rows: [] };
    s.inv.bissap = { year: '2025-2026', createdAt: at(2026, 9, 20), rows: [] }; // l'année notée prime
    const after = rollover(s, DEC_2026);
    expect(Object.keys(after.inv)).toEqual(['ohm']);
    expect(Object.keys(after.archives['2025-2026'].inv).sort()).toEqual(['bissap', 'coeur', 'pendule']);
  });

  it('ne demande pas de classe à qui n’en a pas indiqué', () => {
    const s = { ...cahier4e(), profile: { name: '', classe: '' } };
    expect(rollover(s, RENTREE_2026).promotion).toBeNull();
  });

  it('garde la version la plus récente quand un travail est déjà archivé', () => {
    const s = cahier4e();
    s.archives = { '2025-2026': { inv: { pendule: { updatedAt: JUIN_2026 + 1000, rows: [{ L: 99 }] } }, free: {} } };
    const after = rollover(s, RENTREE_2026);
    expect(after.archives['2025-2026'].inv.pendule.rows).toEqual([{ L: 99 }]);
  });

  it('accepte de garder la même classe (redoublement) et ignore une saisie vide', () => {
    const after = rollover(cahier4e(), RENTREE_2026);
    expect(confirmPromotion(after, '  ').profile.classe).toBe('4e B');
    expect(confirmPromotion(after, 'x'.repeat(50)).profile.classe).toHaveLength(30);
  });
});

describe('Sauvegarde et restauration du cahier', () => {
  it('reconnaît un fichier de cahier SymLab', () => {
    expect(isNotebookFile({ app: 'symlab-labo', inv: {} })).toBe(true);
    expect(isNotebookFile({ app: 'autre', inv: {} })).toBe(false);
    expect(isNotebookFile({ app: 'symlab-labo', inv: [] })).toBe(false);
    expect(isNotebookFile(null)).toBe(false);
    expect(isNotebookFile([])).toBe(false);
  });

  const cur = () => ({
    year: '2026-2027',
    profile: { name: 'Awa', classe: '3e B' },
    inv: { ohm: { createdAt: DEC_2026, updatedAt: DEC_2026, rows: [{ U: 1 }] } },
    free: {},
    archives: {},
    promotion: null,
  });

  it('garde, pour chaque travail, la version la plus récente', () => {
    const imp = {
      app: 'symlab-labo',
      inv: { ohm: { createdAt: DEC_2026, updatedAt: DEC_2026 + 5000, rows: [{ U: 2 }] } },
      free: {},
    };
    expect(mergeNotebooks(cur(), imp, ['ohm'], DEC_2026).inv.ohm.rows).toEqual([{ U: 2 }]);
    const older = { ...imp, inv: { ohm: { ...imp.inv.ohm, updatedAt: DEC_2026 - 5000 } } };
    expect(mergeNotebooks(cur(), older, ['ohm'], DEC_2026).inv.ohm.rows).toEqual([{ U: 1 }]);
  });

  it('ignore les investigations qui n’existent plus et les années mal formées', () => {
    const imp = {
      app: 'symlab-labo',
      inv: { disparue: { updatedAt: DEC_2026 } },
      archives: { '../x': { inv: { a: {} } }, 'abcd-efgh': { inv: {} }, '2024-2025': { inv: { disparue: {} }, free: {} } },
    };
    const merged = mergeNotebooks(cur(), imp, ['ohm'], DEC_2026);
    expect(merged.inv.disparue).toBeUndefined();
    expect(Object.keys(merged.archives)).toEqual(['2024-2025']);
    expect(merged.archives['2024-2025'].inv).toEqual({});
  });

  it('range dans les archives les travaux importés d’une année passée, sans redemander la classe', () => {
    const imp = { app: 'symlab-labo', inv: { pendule: cahier4e().inv.pendule }, free: {}, profile: { classe: '4e B' } };
    const merged = mergeNotebooks(cur(), imp, ['ohm', 'pendule'], DEC_2026);
    expect(merged.inv.pendule).toBeUndefined();
    expect(merged.archives['2025-2026'].inv.pendule.rows).toEqual([{ L: 20 }]);
    expect(merged.profile.classe).toBe('3e B'); // la classe de l'appareil prime
    expect(merged.promotion).toBeNull();
  });

  it('réunit les archives des deux cahiers', () => {
    const mine = { ...cur(), archives: { '2024-2025': { inv: {}, free: { a: { updatedAt: 1 } } } } };
    const imp = { app: 'symlab-labo', inv: {}, archives: { '2025-2026': { inv: { pendule: { updatedAt: 2 } }, free: {} } } };
    const merged = mergeNotebooks(mine, imp, ['pendule'], DEC_2026);
    expect(archivedYears(merged).map((y) => y.year)).toEqual(['2025-2026', '2024-2025']);
  });

  it('ne liste pas une année archivée vide', () => {
    expect(archivedYears({ archives: { '2023-2024': { inv: {}, free: {} } } })).toEqual([]);
  });
});
