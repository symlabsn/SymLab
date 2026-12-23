import { describe, expect, it } from 'vitest';
import { creerSession } from '../../src/lab-engine/core/session';
import { nutrition5e } from '../../src/lab-engine/experiences/nutrition-5e';
import * as N from '../../src/lab-engine/models/nutrition/modele';
import { moteurNutrition, resoudreNutrition } from '../../src/lab-engine/models/nutrition/moteur';

const J = (x: Partial<N.Journee>): N.Journee => ({ matin: {}, midi: {}, gouter: {}, soir: {}, ...x });
export const AWA = J({ matin: { pain: 1, lait: 1, orange: 1, eau: 1 }, midi: { riz: 2, poisson: 1, carotte: 1, huile: 1, nebeday: 1, eau: 1 }, gouter: { arachide: 1, lait: 1, eau: 1 }, soir: { mil: 2, niebe: 1, lait: 1, eau: 1 } });
const bilanDe = (j: N.Journee, p: N.Personne, a: N.Activite) => N.bilan(N.apportsJour(j), N.besoins(p, a));
const ajout = (j: N.Journee, r: N.Repas, x: N.Plateau): N.Journee => ({ ...j, [r]: { ...j[r], ...x } });

describe('nutrition : apports et besoins', () => {
  it('l’énergie suit la règle 17, 38, 17 kJ par gramme', () => {
    const a = N.apportsPortion('pain');
    expect(a.energie).toBe(Math.round(44 * 17 + 1.04 * 38 + 6.8 * 17));
    expect(N.apportsPortion('huile').energie).toBe(15 * 38);
    expect(N.apportsPortion('eau').energie).toBe(0);
  });
  it('les compositions sont possibles : au plus 100 g de constituants pour 100 g', () => {
    for (const a of N.ALIMENTS) {
      const i = N.INFO_ALIMENT[a];
      expect(i.g + i.l + i.p + i.eau, a).toBeLessThanOrEqual(101);
      expect(i.sucre, a).toBeLessThanOrEqual(i.g);
    }
  });
  it('le besoin d’énergie dépend de la personne et de l’activité', () => {
    expect(N.besoins('awa', 'moyenne').energie).toBe(9900);
    expect(N.besoins('ibra', 'forte').energie).toBe(14700);
    expect(N.besoins('mame', 'calme').energie).toBe(7500);
    expect(N.besoins('ibra', 'forte').eau).toBeGreaterThan(N.besoins('ibra', 'moyenne').eau);
  });
  it('le sucre est une limite, l’énergie a un maximum, le reste un minimum', () => {
    expect(N.niveau('sucre', 0, 60)).toBe('juste');
    expect(N.niveau('sucre', 70, 60)).toBe('trop');
    expect(N.niveau('energie', 120, 100)).toBe('trop');
    expect(N.niveau('calcium', 300, 100)).toBe('juste');
    expect(N.niveau('calcium', 89, 100)).toBe('manque');
  });
  it('une ration équilibrée de Modou existe ; elle ne suffit pas à Ibra', () => {
    const b = bilanDe(AWA, 'awa', 'moyenne');
    expect(N.JAUGES.filter((j) => b[j].niveau !== 'juste')).toEqual([]);
    expect(N.equilibree(b, AWA)).toBe(true);
    expect(bilanDe(AWA, 'ibra', 'forte').energie.niveau).toBe('manque');
    let i = ajout(AWA, 'matin', { pain: 2, eau: 2, arachide: 1 });
    i = ajout(i, 'midi', { riz: 3, eau: 2 });
    i = ajout(i, 'soir', { mil: 3, huile: 1, eau: 2 });
    const k = bilanDe(i, 'ibra', 'forte');
    expect([k.energie.niveau, k.eau.niveau]).toEqual(['juste', 'juste']);
  });
  it('les trois défis ont une solution', () => {
    const sans = J({ matin: { pain: 1, lait: 1, orange: 1, eau: 1 }, midi: { riz: 2, oeuf: 1, niebe: 1, nebeday: 1, huile: 1, carotte: 1, eau: 1 }, gouter: { arachide: 1, lait: 1, eau: 1 }, soir: { mil: 2, niebe: 1, lait: 1, eau: 1 } });
    expect(N.equilibree(bilanDe(sans, 'awa', 'moyenne'), sans)).toBe(true);
    const mame = J({ matin: { pain: 1, lait: 1, eau: 1 }, midi: { riz: 1, poisson: 1, carotte: 1, nebeday: 2, eau: 1 }, gouter: { orange: 1, lait: 1, eau: 1 }, soir: { mil: 1, niebe: 1, nebeday: 1, lait: 1, eau: 1 } });
    const bm = bilanDe(mame, 'mame', 'calme');
    expect(N.JAUGES.filter((j) => bm[j].niveau !== 'juste')).toEqual([]);
    const pain = J({ matin: { pain: 4 }, midi: { pain: 4 }, soir: { pain: 3 } });
    const bp = bilanDe(pain, 'awa', 'moyenne');
    expect(bp.energie.niveau).toBe('juste');
    expect(N.JAUGES.filter((j) => bp[j].niveau === 'manque').length).toBeGreaterThanOrEqual(3);
  });
});

describe('nutrition : tests et effets', () => {
  it('le témoin est négatif partout ; niébé et arachide se distinguent', () => {
    for (const r of N.REACTIFS) expect(N.positif('eau', r)).toBe(false);
    const p = (e: N.Echantillon) => N.REACTIFS.filter((r) => N.positif(e, r));
    expect(p('niebe')).toEqual(['eau-iodee', 'biuret']);
    expect(p('arachide')).toEqual(['biuret', 'papier']);
    expect(p('lait')).toEqual(['fehling', 'biuret', 'nitrate-argent', 'papier']);
  });
  it('une note fausse ne valide pas l’échantillon ; changer d’échantillon garde le tableau', () => {
    let n = N.depart();
    for (const r of N.REACTIFS) n = N.noter(N.verser(n, r), r === 'biuret');
    expect(N.completJuste(n, 'eau')).toBe(false);
    n = N.noter(N.verser(n, 'biuret'), false);
    expect(N.completJuste(n, 'eau')).toBe(true);
    n = N.choisirEchantillon(n, 'lait');
    expect(n.reactif).toBeNull();
    expect(N.completJuste(n, 'eau')).toBe(true);
    expect(N.noter(n, true)).toBe(n);
  });
  it('un seul choix corrige chaque effet ; une dent creusée ne redevient pas neuve', () => {
    for (const e of N.EFFETS) {
      const i = N.INFO_EFFET[e];
      expect(i.choix.filter((c) => c.id === i.remede)).toHaveLength(1);
      let n = N.changerStade(N.choisirEffet(N.depart(), e), 9);
      expect(n.stade).toBe(N.STADES);
      expect(n.suivis).toContain(e);
      const faux = i.choix.find((c) => c.id !== i.remede)!;
      expect(N.corriger(n, faux.id)).toBe(n);
      n = N.corriger(n, i.remede);
      expect(n.corriges).toContain(e);
      expect(n.stade).toBe(e === 'sucre' || e === 'graisses' ? 1 : 0);
    }
  });
  it('les portions restent entre 0 et 4', () => {
    let n = N.depart();
    for (let i = 0; i < 6; i++) n = N.changerPortion(n, 'riz', 1);
    expect(n.journee.matin.riz).toBe(4);
    for (let i = 0; i < 6; i++) n = N.changerPortion(n, 'riz', -1);
    expect(n.journee.matin).toEqual({});
  });
});

describe('nutrition : expérience', () => {
  it('mesure et questions : le résultat vient du modèle', () => {
    const n: N.Nutrition = { ...N.depart(), poste: 'table', journee: AWA };
    const d = moteurNutrition.mesurer(n, resoudreNutrition(n));
    expect(d.equilibree).toBe(true);
    expect(d.texte).toContain('ration équilibrée');
    const q = nutrition5e.questions.find((x) => x.type === 'nombre') as { attendu?: () => number };
    expect(q.attendu?.()).toBe(44 * 17 + 38 + 7 * 17);
    expect(typeof creerSession).toBe('function');
  });
});
