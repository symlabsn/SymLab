// Compte rendu et auto-évaluation des compétences de la démarche scientifique.
import { describe, expect, it } from 'vitest';
import { getInvestigation } from '@/components/labo/investigations';
import { computeSkills, evaluateReadings, reportText, savedReportText } from '@/components/labo/report';
import { analyse } from '../science/helpers';

const def = getInvestigation('pendule');
const NOON = Date.UTC(2026, 11, 8, 12); // 8 décembre 2026, midi

// Mesures d'un élève : la longueur agit, la masse non ; l'angle n'a pas été testé.
const rows = [
  { L: 20, m: 50, theta: 10, n: 10, t: 9.0 },
  { L: 40, m: 50, theta: 10, n: 10, t: 12.7 },
  { L: 60, m: 50, theta: 10, n: 10, t: 15.6 },
  { L: 60, m: 50, theta: 10, n: 10, t: 15.5 },
  { L: 60, m: 200, theta: 10, n: 10, t: 15.6 },
  { L: 80, m: 50, theta: 10, n: 10, t: 18.0 },
];
const ctx = analyse(def, rows);

const inv = {
  mode: 'virtual',
  hypo: { L: 'up', m: 'up', theta: 'none' },
  hypoWhy: 'Parce qu’un fil plus long fait un plus grand chemin.',
  concl: { checked: true, readings: { L: 'up', m: 'none', theta: 'untested' }, text: 'La période augmente avec la longueur.' },
  analysisDone: true,
  completedAt: NOON,
};

describe('Hypothèse face aux mesures', () => {
  const byId = Object.fromEntries(evaluateReadings(def, ctx, inv).map((r) => [r.p.id, r]));

  it('valide une hypothèse confirmée par les mesures', () => {
    expect(byId.L.hypoVerdict).toBe('validee');
    expect(byId.L.readingOk).toBe(true);
  });

  it('réfute une hypothèse contredite par les mesures, sans que ce soit une faute', () => {
    expect(byId.m.hypoVerdict).toBe('refutee');
    expect(byId.m.readingOk).toBe(true); // l'élève a bien lu ses mesures
  });

  it('ne tranche pas sur ce qui n’a pas été testé', () => {
    expect(byId.theta.hypoVerdict).toBe('non-testee');
    expect(byId.theta.readingOk).toBe(true);
  });

  it('signale une lecture contraire aux mesures', () => {
    const wrong = evaluateReadings(def, ctx, { ...inv, concl: { ...inv.concl, readings: { L: 'down' } } });
    expect(wrong.find((r) => r.p.id === 'L').readingOk).toBe(false);
  });
});

describe('Compétences', () => {
  const skills = Object.fromEntries(computeSkills(def, inv, ctx.rows, ctx).map((s) => [s.id, s.level]));

  it('reconnaît une démarche complète', () => {
    expect(skills).toEqual({ hypo: 'ok', vars: 'ok', mesure: 'ok', graph: 'ok', concl: 'ok', comm: 'ok' });
  });

  it('demande de justifier l’hypothèse', () => {
    const s = computeSkills(def, { ...inv, hypoWhy: '' }, ctx.rows, ctx).find((x) => x.id === 'hypo');
    expect(s.level).toBe('partial');
  });

  it('repère quand plusieurs paramètres changent à chaque mesure', () => {
    const messy = [
      { L: 20, m: 20, theta: 10, n: 10, t: 9 },
      { L: 40, m: 50, theta: 20, n: 10, t: 12.8 },
      { L: 60, m: 100, theta: 30, n: 10, t: 15.8 },
    ];
    const s = computeSkills(def, inv, messy, analyse(def, messy)).find((x) => x.id === 'vars');
    expect(s.level).toBe('todo');
  });

  it('attend le nombre minimal de mesures', () => {
    const few = rows.slice(0, 2);
    expect(computeSkills(def, inv, few, analyse(def, few)).find((x) => x.id === 'mesure').level).toBe('todo');
  });
});

describe('Compte rendu à partager', () => {
  const text = reportText({ def, inv, rows: ctx.rows, ctx, profile: { name: 'Awa Diop', classe: '3e' }, results: ['g = 9,7 m/s²'] });

  it('reprend toute la démarche, de la question à la conclusion', () => {
    expect(text).toContain(`*Compte rendu de TP — ${def.title}*`);
    expect(text).toContain('Élève : Awa Diop, 3e');
    expect(text).toContain('Date : 08/12/2026');
    expect(text).toContain(`*Question* : ${def.question}`);
    expect(text).toContain('Justification : Parce qu’un fil plus long fait un plus grand chemin.');
    expect(text).toContain('*Mes mesures* (6)');
    expect(text).toContain('- g = 9,7 m/s²');
    expect(text).toContain('La période augmente avec la longueur.');
  });

  it('donne le verdict de chaque hypothèse', () => {
    expect(text).toContain('Quand la longueur L du fil augmente, la période T… → hypothèse validée');
    expect(text).toContain('Quand la masse m accrochée augmente, la période T… → hypothèse réfutée');
    expect(text).toContain('→ hypothèse non testée');
  });

  it('présente les mesures en tableau lisible, à la française', () => {
    expect(text).toMatch(/L \(cm\) \| m \(g\)/);
    expect(text).toContain('15,60');
  });
});

describe('Compte rendu archivé', () => {
  const stored = { ...inv, version: '1.0', rows: rows.map((r) => ({ ...r, mode: 'virtual' })) };

  it('se reconstitue à partir du cahier, avec la version du protocole suivi', () => {
    const text = savedReportText(def, stored, { name: 'Awa Diop', classe: '3e' });
    expect(text).toContain(`*Compte rendu de TP — ${def.title}*`);
    expect(text).toContain('protocole version 1.0');
    expect(text).toContain('Élève : Awa Diop, 3e');
    expect(text).toContain('*Mes mesures* (6)');
    expect(text).toContain('→ hypothèse validée');
  });

  it('ne mélange pas les mesures réelles et virtuelles', () => {
    const real = { ...stored, mode: 'real', rows: [...stored.rows, { L: 30, m: 50, theta: 10, n: 10, t: 11, mode: 'real' }] };
    expect(savedReportText(def, real, {})).toContain('*Mes mesures* (1)');
  });
});
