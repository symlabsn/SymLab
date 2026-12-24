import { describe, expect, it } from 'vitest';
import { CORPS, PHENOMENES, changerCorps, corpsDe, enthalpie, etatsDepart, masseBecher, passer, phaseDe, regler, temperature } from '../../src/lab-engine/models/etats/modele';
import { jouer } from './outils-4e';

describe('modèle changements d’état', () => {
  it('température et enthalpie se correspondent, avec un palier à la fusion', () => {
    for (const c of CORPS) {
      for (const T of [c.depart, c.fusion - 5, c.fusion + 12]) expect(temperature(c, enthalpie(c, T))).toBeCloseTo(T, 9);
      for (const k of [0, 0.3, 0.8, 1]) expect(temperature(c, k * c.Lf)).toBe(c.fusion);
    }
  });
  it('durées attendues pour 100 g de glace à 200 W', () => {
    const eau = corpsDe('eau');
    // (20 × 2,1 + 334 + 418) × 100 / 200 = 397 s jusqu’à l’ébullition
    let m = passer(regler(etatsDepart(), 'chauffe'), 396);
    expect(phaseDe(eau, m.h, m.mode)).toBe('liquide');
    m = passer(m, 3);
    expect(phaseDe(eau, m.h, m.mode)).toBe('ebullition');
    expect(temperature(eau, m.h)).toBe(100);
  });
  it('la masse se conserve : bécher + vapeur, et la plaque se coupe avant la fin de l’eau', () => {
    let m = passer(regler({ ...etatsDepart(), couvercle: true }, 'chauffe'), 700);
    expect(masseBecher(m) + m.vapeur).toBeCloseTo(100, 9);
    expect(m.recueilli).toBeCloseTo(m.vapeur, 9);
    m = passer(m, 1200);
    expect(m.mode).toBe('arret');
    expect(masseBecher(m)).toBeCloseTo(35, 6);
  });
  it('le bain froid redonne du solide ; les cires s’arrêtent à 110 °C', () => {
    let m = passer(regler(etatsDepart(), 'chauffe'), 240);
    m = passer(regler(m, 'froid'), 900);
    expect(temperature(corpsDe('eau'), m.h)).toBeCloseTo(-20, 6);
    m = passer(regler(changerCorps(m, 'stearique'), 'chauffe'), 1200);
    expect(m.mode).toBe('arret');
    expect(temperature(corpsDe('stearique'), m.h)).toBeCloseTo(110, 6);
  });
  it('quatre phénomènes physiques et quatre chimiques', () => {
    expect(PHENOMENES.filter((p) => p.type === 'physique')).toHaveLength(4);
    expect(new Set(PHENOMENES.map((p) => p.id)).size).toBe(8);
  });
});

describe('atelier changements-etat-4e', () => {
  it('protocole guidé complet', async () => {
    const j = await jouer('changements-etat-4e');
    j.voirTout();
    expect(j.m().poste).toBe('phenomenes');
    j.a.minute();
    expect(j.message()).toContain('Allume');
    j.a.mode('chauffe');
    expect(j.m().poste).toBe('chauffe');
    j.a.minute();
    j.mesurer();
    expect(j.a.palier('fusion', '12')).toBe(false);
    expect(j.a.palier('fusion', '0')).toBe(true);
    j.a.minute();
    j.a.minute();
    j.a.minute();
    j.mesurer();
    j.a.couvercle();
    for (let i = 0; i < 4; i++) j.a.minute();
    expect(j.a.palier('ebullition', '100')).toBe(true);
    j.mesurer();
    j.affichage();
    j.a.minute();
    j.a.mode('froid');
    for (let i = 0; i < 4; i++) j.a.minute();
    expect(j.r().changement).toBe('solidification');
    j.mesurer();
    for (const p of PHENOMENES) {
      j.a.phenomene(p.id);
      j.a.classer(p.type);
      expect(j.message()).toContain('Déclenche');
      j.a.lancer();
      j.a.prouver();
      j.a.classer(p.type);
    }
    j.mesurer();
    expect(j.reste()).toEqual([]);
    j.affichage();
  });
  it('défis', async () => {
    const j = await jouer('changements-etat-4e');
    let juge = j.defi('solide-x');
    j.a.mode('chauffe');
    j.a.passer(100);
    expect(j.a.palier('fusion', '80')).toBe(true);
    j.a.nommer(1);
    j.mesurer();
    expect(juge().ok).toBe(false);
    j.a.nommer(2);
    j.mesurer();
    expect(juge().ok).toBe(true);
    juge = j.defi('distillat');
    j.a.couvercle();
    j.a.mode('chauffe');
    while (j.m().recueilli < 49.9) j.a.passer(5);
    j.mesurer();
    expect(juge().ok).toBe(true);
    juge = j.defi('sans-erreur');
    for (const id of ['charbon', 'clou', 'lait', 'craie']) {
      j.a.phenomene(id);
      j.a.lancer();
      j.a.prouver();
      j.a.classer('chimique');
    }
    j.mesurer();
    expect(juge().ok).toBe(true);
  });
});
