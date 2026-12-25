// Mise en page des sujets : espaces insécables et formules chimiques en caractères droits.
import { describe, expect, it } from 'vitest';
import { EXERCISES, MOCK_EXAMS, coefficientsOf, exerciceAAfficher, miseEnPage } from '@/modules/assessments';

const chimie = (t) => miseEnPage(t, { chimie: true });

describe('mise en page des sujets', () => {
  it('place des espaces insécables devant la ponctuation double et les unités', () => {
    expect(miseEnPage('Pourquoi ? Le « tas » pèse 12 kg : 5 % de 1 200 F.')).toBe('Pourquoi\u00a0? Le «\u00a0tas\u00a0» pèse 12\u00a0kg\u00a0: 5\u00a0% de 1\u00a0200\u00a0F.');
    expect(miseEnPage('On a $L = 0{,}30$ H et $x$ élèves.')).toBe('On a $L = 0{,}30$\u00a0H et $x$ élèves.');
    expect(miseEnPage('La solution $S$. Le point ($M$).')).toBe('La solution $S$\u2060. Le point ($M$\u2060).');
    expect(miseEnPage('| a | b |\n|---|:--|\n- un : deux')).toBe('| a | b |\n|---|:--|\n- un\u00a0: deux');
  });

  it('écrit les molécules et le pH en caractères droits, pas les grandeurs', () => {
    expect(chimie('$CH_3-COOH + H_2O$')).toBe('$\\mathrm{CH_3{-}COOH} + \\mathrm{H_2O}$');
    expect(chimie('$pH = pK_a$ et $[H_3O^+]$')).toBe('$\\mathrm{pH} = \\mathrm{p}K_a$ et $[\\mathrm{H_3O^+}]$');
    expect(chimie('$C_nH_{2n+2}O$ et $H_{2(g)}$')).toContain('\\mathrm{C_nH_{2n+2}O}');
    for (const f of ['$C_0 = 10\\,C_A$', '$C_AV_A = C_BV_{BE}$', '$N_0$', '$\\overrightarrow{OH}$', '$n(\\text{CO})$', '$LC\\,\\ddot u_C$']) expect(chimie(f)).toBe(f);
    expect(miseEnPage('$CH_3$')).toBe('$CH_3$');
  });

  it('laisse une longue molécule passer à la ligne après la liaison peptidique', () => {
    expect(chimie('$H_2N-CH_2-CO-NH-CH_2-COOH$')).toContain('CO{-}}\\allowbreak\\mathrm{NH');
  });

  it('ne change ni les nombres ni les barèmes', () => {
    for (const ex of EXERCISES) {
      const vu = exerciceAAfficher(ex);
      expect(vu.questions.map((q) => [q.id, q.points, q.answer])).toEqual(ex.questions.map((q) => [q.id, q.points, q.answer]));
      const lisse = (t) => t.replaceAll('\\allowbreak', '').replace(/\u00a0/g, ' ').replace(/\u2060/g, '').replace(/\\mathrm\{((?:[^{}]|\{[^{}]*\})*)\}/g, '$1').replace(/\{-\}/g, '-');
      ex.questions.forEach((q, i) => expect(lisse(vu.questions[i].solution), `${ex.id} ${q.id}`).toBe(lisse(q.solution)));
    }
  });

  it('donne le coefficient de chaque série', () => {
    const de = (id) => coefficientsOf(MOCK_EXAMS.find((m) => m.id === id));
    expect(de('bac-pc-blanc-3')).toBe('8 en S1, 6 en S2');
    expect(de('bac-s2-maths-blanc-3')).toBe('5');
    expect(de('bfem-svt-blanc-1')).toBe('2');
  });
});
