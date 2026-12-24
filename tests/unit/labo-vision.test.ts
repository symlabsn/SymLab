import { describe, expect, it } from 'vitest';
import { DEFAUTS, ORDRE_COUPS, ORDRE_PATIENTS, PATIENTS, corrige, couper, plusProche, pupille, reserve, visionDepart, voir } from '@/lab-engine/models/vision/modele';
import { jouer } from './outils-4e';

describe('vision (SVT 3e, L2)', () => {
  it('accommodation selon l’âge, pupille selon la lumière', () => {
    expect([10, 20, 30, 40, 50, 60].map(reserve)).toEqual([14, 10, 7, 4.5, 2, 1]);
    expect(reserve(25)).toBe(8.5);
    expect(plusProche(50)).toBe(50);
    for (let a = 12; a <= 70; a += 2) expect(reserve(a)).toBeLessThan(reserve(a - 2));
    expect([pupille(0), pupille(10)]).toEqual([8, 2]);
  });
  it('dissection : dans l’ordre seulement', () => {
    let m = visionDepart();
    expect(couper(m, 'retine')).toBe(m);
    for (const c of ORDRE_COUPS) m = couper(m, c);
    expect(m.etape).toBe(7);
  });
  it('chaque défaut a sa signature et son verre', () => {
    expect(voir('binta', 'loin', 'aucun', 1).net && voir('binta', 'pres', 'aucun', 1).net).toBe(true);
    expect(voir('awa', 'loin', 'aucun', 1)).toMatchObject({ net: false, ou: 'avant' });
    expect(voir('awa', 'pres', 'aucun', 1).net).toBe(true);
    expect(voir('ibou', 'loin', 'aucun', 1).net).toBe(true);
    expect(voir('ibou', 'pres', 'aucun', 1)).toMatchObject({ net: false, ou: 'derriere' });
    expect(voir('modou', 'pres', 'aucun', 1)).toMatchObject({ net: false, ou: 'derriere' });
    expect(voir('fatou', 'cadran', 'aucun', 1).deux).toBe(true);
    for (const p of ORDRE_PATIENTS) {
      const bons = [];
      for (const v of ['aucun', 'convergent', 'divergent', 'cylindrique'] as const) for (let f = 0.5; f <= 4; f += 0.5) if (corrige(p, v, f)) bons.push(v);
      expect(new Set(bons)).toEqual(new Set([DEFAUTS[PATIENTS[p].defaut].verre]));
    }
  });
  it('protocole et défis', async () => {
    const j = await jouer('vision-3e');
    j.voirTout();
    j.a.couper('cristallin');
    expect(j.message()).toContain('Pas encore');
    j.a.montrer('retine');
    expect(j.message()).toContain('cachée');
    for (const c of ORDRE_COUPS) j.a.couper(c);
    j.mesurer();
    for (const p of ['cristallin', 'iris', 'retine', 'nerf']) { j.a.montrer(p); j.mesurer(); }
    j.a.poste('accommodation');
    j.mesurer();
    j.a.distance(25);
    expect(j.r().ou).toBe('derriere');
    j.a.auto();
    expect(j.r().net).toBe(true);
    j.mesurer();
    j.a.age(20); j.a.distance(10); j.a.effort(10); j.mesurer();
    j.a.age(50); j.a.effort(14);
    expect(j.message()).toContain('davantage');
    j.a.distance(50); j.mesurer();
    j.a.lumiere(0); j.mesurer(); j.a.lumiere(10); j.mesurer();
    j.a.poste('consultation');
    for (const [p, v, f, d] of [['awa', 'divergent', 2.5, 'myopie'], ['ibou', 'convergent', 3, 'hypermetropie'], ['modou', 'convergent', 3, 'presbytie']] as const) {
      j.a.patient(p); j.a.test('pres'); j.a.avis('astigmatisme');
      expect(j.message()).toContain('ne correspondent pas');
      j.a.avis(d); j.a.verre(v); j.a.force(f); j.mesurer();
    }
    expect(j.reste()).toEqual([]);
    const g = j.defi('grand-mere');
    j.a.effort(1); j.a.distance(100); j.mesurer();
    expect(g().ok).toBe(true);
    const k = j.defi('mystere');
    j.a.avis('myopie'); j.a.verre('divergent'); j.a.force(1.5); j.mesurer();
    expect(k().ok).toBe(true);
    const f = j.defi('cadran');
    j.a.test('cadran'); j.a.avis('astigmatisme'); j.a.verre('cylindrique'); j.a.force(2); j.mesurer();
    expect(f().ok).toBe(true);
  });
});
