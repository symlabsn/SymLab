// Cohérence du catalogue des investigations : ce qu'un relecteur pédagogique
// vérifierait à la main, vérifié à chaque modification.
import { describe, expect, it } from 'vitest';
import {
  INVESTIGATIONS,
  STATUSES,
  STEPS,
  SUBJECTS,
  changesSince,
  columnsFor,
  compareVersions,
  enrichRows,
  getInvestigation,
  investigationsForLevel,
  isPublished,
  publishedInvestigations,
} from '@/components/labo/investigations';
import { BENCH_LOADERS } from '@/components/labo/benches/loaders';
import { LABO_ICON_NAMES } from '@/components/labo/LaboIcon';

const COLLEGE = ['6e', '5e', '4e', '3e'];
const LYCEE = ['2nde', '1ère', 'Tle'];
const KINDS = ['factor', 'measure', 'derived'];
const nonEmpty = (s) => typeof s === 'string' && s.trim().length > 0;

describe('Catalogue des investigations', () => {
  it('a des identifiants uniques, utilisables dans une adresse', () => {
    const ids = INVESTIGATIONS.map((d) => d.id);
    expect(new Set(ids).size).toBe(ids.length);
    ids.forEach((id) => expect(id).toMatch(/^[a-z][a-z0-9-]*$/));
  });

  it('chaque investigation a une paillasse virtuelle', () => {
    expect(Object.keys(BENCH_LOADERS).sort()).toEqual(INVESTIGATIONS.map((d) => d.id).sort());
  });

  it('suit les six étapes de la démarche scientifique', () => {
    expect(STEPS.map((s) => s.id)).toEqual(['question', 'hypothese', 'experience', 'analyse', 'conclusion', 'rapport']);
  });

  it('retrouve une investigation par son identifiant', () => {
    expect(getInvestigation('pendule')?.id).toBe('pendule');
    expect(getInvestigation('inconnue')).toBeNull();
  });
});

describe.each(INVESTIGATIONS.map((d) => [d.id, d]))('Investigation « %s »', (_, def) => {
  it('présente la situation : titre, matière, classes, durée, accroche et question', () => {
    expect(nonEmpty(def.title)).toBe(true);
    expect(Object.keys(SUBJECTS)).toContain(def.subj);
    expect(LABO_ICON_NAMES).toContain(def.icon);
    expect(def.duration).toBeGreaterThan(0);
    expect(def.duration).toBeLessThanOrEqual(60);
    expect(nonEmpty(def.summary) && nonEmpty(def.hook)).toBe(true);
    expect(def.question.trim()).toMatch(/\?$/);
  });

  it('indique des classes existantes, cohérentes avec le cycle', () => {
    expect(def.levels.length).toBeGreaterThan(0);
    def.levels.forEach((l) => expect([...COLLEGE, ...LYCEE]).toContain(l));
    const college = def.levels.some((l) => COLLEGE.includes(l));
    const lycee = def.levels.some((l) => LYCEE.includes(l));
    expect(def.cycle).toBe(college && lycee ? 'both' : college ? 'college' : 'lycee');
    def.levels.forEach((l) => expect(investigationsForLevel(l)).toContain(def));
  });

  it('respecte le programme sénégalais : la physique-chimie commence en 4e', () => {
    if (def.subj === 'pc') def.levels.forEach((l) => expect(['6e', '5e']).not.toContain(l));
  });

  it('suit le circuit éditorial : statut connu, version datée et historique à jour', () => {
    expect(STATUSES).toContain(def.status);
    expect(def.version).toMatch(/^\d+(\.\d+)*$/);
    expect(def.changelog.length).toBeGreaterThan(0);
    const versions = def.changelog.map((c) => c.version);
    expect(new Set(versions).size).toBe(versions.length);
    expect(versions).toContain(def.version);
    versions.forEach((v) => expect(compareVersions(v, def.version)).toBeLessThanOrEqual(0));
    def.changelog.forEach((c) => {
      expect(c.date).toMatch(/^\d{4}-\d{2}-\d{2}$/);
      expect(Number.isNaN(Date.parse(c.date))).toBe(false);
      expect(nonEmpty(c.note)).toBe(true);
    });
    // Une investigation retirée explique pourquoi aux élèves.
    if (def.status === 'retiree') expect(nonEmpty(def.statusNote)).toBe(true);
  });

  it('peut se faire sur la paillasse virtuelle et pour de vrai, consignes de sécurité comprises', () => {
    expect(nonEmpty(def.modes.virtual.label)).toBe(true);
    const real = def.modes.real;
    expect(nonEmpty(real.label)).toBe(true);
    expect(real.materials.length).toBeGreaterThan(0);
    expect(real.steps.length).toBeGreaterThan(1);
    expect(Array.isArray(real.safety)).toBe(true);
  });

  it('a un tableau de mesures cohérent', () => {
    const keys = def.columns.map((c) => c.key);
    expect(new Set(keys).size).toBe(keys.length);
    def.columns.forEach((c) => {
      expect(KINDS).toContain(c.kind);
      if (c.kind === 'derived') expect(typeof c.fn).toBe('function');
    });
    // Un facteur est une grandeur que l'élève fait varier ; il peut être lu sur un appareil (U pour la loi d'Ohm).
    def.factors.forEach((f) => expect(['factor', 'measure']).toContain(def.columns.find((c) => c.key === f)?.kind));
    expect(keys).toContain(def.response);
    expect(def.minRows).toBeGreaterThanOrEqual(3);
    for (const mode of ['virtual', 'real']) {
      expect(columnsFor(def, mode).length).toBeGreaterThan(1);
    }
  });

  it('propose des prédictions à choix, chacune vérifiable sur les mesures', () => {
    const ids = def.predictions.map((p) => p.id);
    expect(new Set(ids).size).toBe(ids.length);
    def.predictions.forEach((p) => {
      expect(nonEmpty(p.text)).toBe(true);
      expect(p.options.length).toBeGreaterThanOrEqual(2);
      expect(new Set(p.options.map((o) => o.id)).size).toBe(p.options.length);
      expect(typeof p.evaluate).toBe('function');
    });
  });

  it('sans mesure, ne conclut rien à la place de l’élève', () => {
    const ctx = { def, rows: [], state: {}, mode: 'virtual', effects: {} };
    def.predictions.forEach((p) => expect(p.evaluate(ctx).status).toBe('untested'));
    def.results.forEach((r) => {
      const expected = r.expected({ ...ctx, rows: enrichRows(def, []) });
      expect(expected === null || expected === undefined).toBe(true);
    });
  });

  it('a une analyse et des résultats bien définis', () => {
    expect(['xy', 'custom']).toContain(def.analysis.type);
    if (def.analysis.type === 'xy') {
      const keys = def.columns.map((c) => c.key);
      def.analysis.axes.forEach((a) => expect(keys).toContain(a));
      expect(def.analysis.axes).toContain(def.analysis.suggested.x);
      expect(def.analysis.axes).toContain(def.analysis.suggested.y);
    }
    def.results.forEach((r) => {
      expect(nonEmpty(r.label)).toBe(true);
      expect(typeof r.expected).toBe('function');
      if (r.type !== 'choice') {
        expect(r.tol).toBeGreaterThan(0);
        expect(r.tol).toBeLessThanOrEqual(0.1);
      }
    });
  });

  it('explique la science, les sources d’erreur et propose d’aller plus loin', () => {
    expect(def.science.length).toBeGreaterThan(0);
    def.science.forEach((s) => expect(nonEmpty(s.title) && nonEmpty(s.text)).toBe(true));
    expect(def.errors.length).toBeGreaterThan(0);
    expect(nonEmpty(def.further)).toBe(true);
  });

  it('écrit en typographie française (apostrophe courbe dans les textes affichés)', () => {
    const texts = [def.title, def.summary, def.hook, def.question, def.further, ...def.science.map((s) => s.text)];
    texts.forEach((t) => expect(t, t).not.toMatch(/[A-Za-zÀ-ÿ]'[A-Za-zÀ-ÿ]/));
  });
});

describe('Grandeurs calculées', () => {
  it('le pendule calcule la période et son carré à partir de la durée mesurée', () => {
    const def = getInvestigation('pendule');
    const [r] = enrichRows(def, [{ L: 50, m: 50, theta: 10, n: 10, t: 14.2 }]);
    expect(r.T).toBeCloseTo(1.42, 12);
    expect(r.T2).toBeCloseTo(1.42 ** 2, 12);
  });

  it('une mesure incomplète ne produit pas de valeur calculée', () => {
    const def = getInvestigation('pendule');
    const [r] = enrichRows(def, [{ L: 50, n: 10 }]);
    expect(r.T).toBeNull();
  });

  it('le ressort calcule l’allongement par rapport à la longueur à vide', () => {
    const def = getInvestigation('ressort');
    const rows = enrichRows(def, [
      { ressort: 'A', m: 0, l: 10 },
      { ressort: 'A', m: 100, l: 19.8 },
      { ressort: 'B', m: 100, l: 12 },
    ]);
    expect(rows[1].dl).toBeCloseTo(9.8, 9);
    expect(rows[2].dl).toBeNull(); // pas encore de longueur à vide mesurée pour B
  });
});

describe('Circuit éditorial', () => {
  it('compare les numéros de version comme des nombres', () => {
    expect(compareVersions('1.2', '1.10')).toBe(-1);
    expect(compareVersions('1.10', '1.2')).toBe(1);
    expect(compareVersions('2.0', '2')).toBe(0);
    expect(compareVersions('1.0.1', '1.0')).toBe(1);
  });

  const def = {
    version: '1.2',
    changelog: [
      { version: '1.0', date: '2026-10-01', note: 'Première version.' },
      { version: '1.2', date: '2026-12-01', note: 'Valeur de g corrigée.' },
      { version: '1.1', date: '2026-11-01', note: 'Consigne reformulée.' },
    ],
  };

  it('liste les corrections publiées depuis la version suivie par l’élève, la plus récente d’abord', () => {
    expect(changesSince(def, '1.0').map((c) => c.version)).toEqual(['1.2', '1.1']);
    expect(changesSince(def, '1.2')).toEqual([]);
    expect(changesSince(def, undefined)).toEqual([]);
  });

  it('retire immédiatement une investigation dépubliée de la liste des élèves', () => {
    expect(isPublished({ id: 'x' })).toBe(true);
    expect(isPublished({ id: 'x', status: 'publiee' })).toBe(true);
    expect(isPublished({ id: 'x', status: 'retiree' })).toBe(false);
    expect(isPublished(null)).toBe(false);
    expect(publishedInvestigations()).toEqual(INVESTIGATIONS.filter(isPublished));
  });
});
