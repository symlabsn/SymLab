// Référentiel des programmes officiels du Sénégal et format des examens (BFEM, BAC S1 et S2).
import { describe, expect, it } from 'vitest';
import { LEVELS as CAHIER_LEVELS, schoolYearOf as cahierYear } from '@/components/labo/cahier';
import { LEVELS, SERIES, SERIES_BY_LEVEL, isCovered, schoolYearOf, seriesFromClasse } from '@/modules/academic/niveaux';
import {
  CONFIDENCE, PROGRAMMES, SOURCES, SUBJECTS, findItem, hoursOf, itemsOf, levelsOf, programmeById, programmeOf, programmesFor,
} from '@/modules/academic/referentiel';
import { BAC, BFEM, bacPapersFor, pointsOf } from '@/modules/assessments/examens';

const COLLEGE = ['6e', '5e', '4e', '3e'];
const LYCEE = ['2nde', '1ère', 'Tle'];
const NOT_COVERED = ['S3', 'S4', 'S5', 'S1A', 'S2A', 'L', 'L1', 'L2', 'L1A'];
const sum = (arr) => arr.reduce((s, x) => s + x, 0);

describe('Niveaux et séries', () => {
  it('le cahier de labo utilise les niveaux et l’année scolaire du module academic', () => {
    expect(CAHIER_LEVELS).toBe(LEVELS);
    expect(cahierYear).toBe(schoolYearOf);
  });

  it('au lycée, SymLab couvre la seconde S puis les séries S1 et S2, et rien d’autre', () => {
    expect(SERIES_BY_LEVEL).toEqual({ '2nde': ['S'], '1ère': ['S1', 'S2'], Tle: ['S1', 'S2'] });
    expect(SERIES).toEqual(['S', 'S1', 'S2']);
    expect(isCovered('3e')).toBe(true);
    expect(isCovered('2nde', 'S')).toBe(true);
    expect(isCovered('Tle', 'S2')).toBe(true);
    expect(isCovered('Tle')).toBe(false);
    expect(isCovered('3e', 'S1')).toBe(false);
    for (const series of NOT_COVERED) for (const level of LYCEE) expect(isCovered(level, series), `${level} ${series}`).toBe(false);
  });

  it('chaque programme est au collège (sans série) ou dans une série couverte', () => {
    for (const p of PROGRAMMES) {
      if (COLLEGE.includes(p.level)) expect(p.series, p.id).toBeNull();
      else for (const s of p.series) expect(isCovered(p.level, s), `${p.id} ${s}`).toBe(true);
    }
  });

  it('reconnaît la série d’une classe saisie librement, y compris les abréviations courantes', () => {
    const cases = {
      'Tle S2': 'S2', 'terminale s 1': 'S1', TS2: 'S2', 'TS2 B': 'S2', 'T S1': 'S1',
      '1ère S1': 'S1', 'Première S2': 'S2', '1S1': 'S1', '1ère S1 A': 'S1',
      '2nde S': 'S', 'Seconde S': 'S', '2S': 'S',
    };
    for (const [classe, series] of Object.entries(cases)) expect(seriesFromClasse(classe), classe).toBe(series);
  });

  it('ignore les séries non couvertes et les classes sans série', () => {
    for (const classe of ['Tle S4', 'TS3', '1ère S1A', 'TS2A', 'Tle S12', '1ère L2', 'Tle L', '3e B', 'Seconde', 'Classe', '', null]) {
      expect(seriesFromClasse(classe), String(classe)).toBeNull();
    }
  });
});

describe('Couverture du référentiel, de la 6e à la Terminale', () => {
  it('maths et SVT ont un programme à chaque niveau', () => {
    for (const subject of ['maths', 'svt']) {
      for (const level of LEVELS) {
        expect(programmesFor({ level, subject }).length, `${subject} ${level}`).toBeGreaterThan(0);
      }
    }
  });

  it('les sciences physiques commencent en 4e : aucun programme en 6e ni en 5e', () => {
    expect(levelsOf('pc')).toEqual(['4e', '3e', '2nde', '1ère', 'Tle']);
    expect(programmesFor({ subject: 'pc', level: '6e' })).toEqual([]);
    expect(programmesFor({ subject: 'pc', level: '5e' })).toEqual([]);
    for (const level of levelsOf('pc')) expect(programmeOf(level, 'pc'), level).not.toBeNull();
  });

  it('chaque programme a une source connue, un niveau de confiance et des codes uniques', () => {
    for (const p of PROGRAMMES) {
      expect(SOURCES[p.source], p.id).toBeTruthy();
      expect(CONFIDENCE).toContain(p.confidence);
      expect(SUBJECTS[p.subject]).toBeTruthy();
      const codes = itemsOf(p).map((it) => it.code);
      expect(codes.length, p.id).toBeGreaterThan(0);
      expect(new Set(codes).size, p.id).toBe(codes.length);
      for (const it of itemsOf(p)) expect(it.title.trim().length, it.ref).toBeGreaterThan(2);
    }
  });

  it('les identifiants de programme sont uniques', () => {
    const ids = PROGRAMMES.map((p) => p.id);
    expect(new Set(ids).size).toBe(ids.length);
    for (const id of ids) expect(programmeById(id).id).toBe(id);
  });

  it('le collège et la Terminale reposent sur des documents officiels', () => {
    for (const p of PROGRAMMES.filter((x) => COLLEGE.includes(x.level) || x.level === 'Tle')) {
      expect(p.confidence, p.id).toBe('officiel');
    }
  });

  it('chaque classe couverte du lycée a son programme dans les trois matières', () => {
    for (const [level, seriesList] of Object.entries(SERIES_BY_LEVEL)) {
      for (const series of seriesList) {
        for (const subject of Object.keys(SUBJECTS)) {
          expect(programmeOf(level, subject, series), `${subject} ${level} ${series}`).not.toBeNull();
        }
      }
    }
    expect(programmeOf('Tle', 'maths', 'S1').id).toBe('maths-tle-s1');
    expect(programmeOf('Tle', 'maths', 'S2').id).toBe('maths-tle-s2');
    expect(programmeOf('Tle', 'pc', 'S1').id).toBe('pc-tle-s');
    expect(programmeOf('Tle', 'pc', 'S2').id).toBe('pc-tle-s');
    expect(programmeOf('Tle', 'svt', 'S1').id).toBe('svt-tle-s1');
    expect(programmeOf('Tle', 'svt', 'S2').id).toBe('svt-tle-s2');
  });

  it('une série non couverte ne retient aucun programme de lycée', () => {
    for (const series of NOT_COVERED) {
      for (const level of LYCEE) expect(programmesFor({ level, series }), `${level} ${series}`).toEqual([]);
    }
  });

  it('une référence « programme:code » retrouve son chapitre', () => {
    const found = findItem('pc-3e:P6');
    expect(found.item.title).toBe('Résistance électrique');
    expect(found.programme.level).toBe('3e');
    expect(findItem('pc-3e:P99')).toBeNull();
    expect(findItem('inconnu')).toBeNull();
  });
});

describe('Horaires officiels', () => {
  const hoursOfPart = (programme, title) => sum(programme.parts.find((p) => p.title === title).items.map((i) => i.hours));

  it('PC 3e : 24 h de physique et 18 h de chimie (manuel IREMPT)', () => {
    const pc3e = programmeOf('3e', 'pc');
    expect(hoursOfPart(pc3e, 'Physique')).toBe(24);
    expect(hoursOfPart(pc3e, 'Chimie')).toBe(18);
    expect(hoursOf(pc3e).complete).toBe(true);
  });

  it('PC Terminale S1 et S2 : 90 h de physique et 53 h de chimie (programme d’août 2008)', () => {
    const tle = programmeOf('Tle', 'pc', 'S1');
    expect(hoursOf(tle)).toEqual({ total: 143, complete: true });
    expect(hoursOfPart(tle, 'Chimie')).toBe(53);
  });

  it('SVT Terminale S2 : 30 leçons, 122 h, et chaque partie fait l’horaire annoncé', () => {
    const s2 = programmeOf('Tle', 'svt', 'S2');
    expect(itemsOf(s2)).toHaveLength(30);
    expect(hoursOf(s2)).toEqual({ total: 122, complete: true });
    expect(s2.announcedHours).toBe(122);
    const groups = {};
    for (const p of s2.parts) {
      groups[p.group] ||= { announced: p.announcedHours, total: 0 };
      groups[p.group].total += sum(p.items.map((i) => i.hours));
    }
    for (const [g, { announced, total }] of Object.entries(groups)) expect(total, g).toBe(announced);
  });

  it('SVT Terminale S1 : 19 leçons ; l’écart du texte officiel (74 h annoncées) est documenté', () => {
    const s1 = programmeOf('Tle', 'svt', 'S1');
    expect(itemsOf(s1)).toHaveLength(19);
    expect(hoursOf(s1)).toEqual({ total: 64, complete: true });
    expect(s1.announcedHours).toBe(74);
    expect(s1.note).toMatch(/64 h/);
  });
});

describe('Examens : BFEM (3e) et BAC (Terminales S1 et S2)', () => {
  it('le BFEM évalue les programmes de 3e avec les coefficients de l’arrêté de 2021', () => {
    expect(BFEM.level).toBe('3e');
    const coef = Object.fromEntries(BFEM.papers.map((p) => [p.subject, p.coefficient]));
    expect(coef).toEqual({ maths: 3, pc: 2, svt: 2 });
    for (const p of BFEM.papers) expect(programmeOf('3e', p.subject).id).toBe(p.programme);
    expect(BFEM.admission).toMatchObject({ firstGroup: 10, specialDeliberation: 9.5, secondGroupFrom: 8 });
  });

  it('chaque sujet du BAC est noté sur 20 et renvoie au programme de Terminale de sa série', () => {
    for (const p of BAC.papers) {
      expect(pointsOf(p), `${p.subject} ${Object.keys(p.coefficients)}`).toBeCloseTo(20, 9);
      const prog = programmeById(p.programme);
      expect(prog.level).toBe('Tle');
      for (const s of Object.keys(p.coefficients)) {
        expect(BAC.series).toContain(s);
        expect(prog.series).toContain(s);
      }
      for (const [, , refs = []] of p.sections) {
        for (const ref of refs) expect(findItem(ref)?.programme.id, ref).toBe(p.programme);
      }
    }
  });

  it('S1 et S2 passent maths, sciences physiques et SVT ; les autres séries ne sont pas préparées', () => {
    expect(BAC.series).toEqual(SERIES_BY_LEVEL.Tle);
    const coef = (series) => Object.fromEntries(bacPapersFor(series).map((p) => [p.subject, p.coefficient]));
    expect(coef('S1')).toEqual({ maths: 8, pc: 8, svt: 2 });
    expect(coef('S2')).toEqual({ maths: 5, pc: 6, svt: 6 });
    for (const series of NOT_COVERED) expect(bacPapersFor(series), series).toEqual([]);
  });
});
