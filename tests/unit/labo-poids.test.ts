import { describe, expect, it } from 'vitest';
import { LIEUX, basculer, dynamoDe, jugerLecture, noter, poidsDe, poidsDepart, regler, surcharge, suspendue, verifierFleche } from '../../src/lab-engine/models/poids/modele';
import { jouer } from './outils-4e';

describe('modèle poids et masse', () => {
  it('P = m × g dans chaque lieu', () => {
    for (const l of LIEUX) expect(poidsDe(500, l.id)).toBeCloseTo(0.5 * l.g, 12);
    expect(poidsDe(1000, 'lune') / poidsDe(1000, 'dakar')).toBeCloseTo(1 / 6, 2);
  });
  it('calibre dépassé : compté une fois par dépassement, aucune lecture possible', () => {
    let m = basculer(basculer(poidsDepart({ dynamo: 'd2' }), 100), 200);
    expect([suspendue(m), surcharge(m), m.surcharges]).toEqual([300, true, 1]);
    expect(jugerLecture(m, 2.9)).toBe('surcharge');
    m = regler(m, { dynamo: 'd10' });
    expect(jugerLecture(m, 3)).toBe('juste');
    expect(jugerLecture(m, 3.4)).toBe('valeur');
    m = noter(noter(m, 5), 3);
    expect(m.lectures).toHaveLength(1);
    expect(jugerLecture(poidsDepart(), 0)).toBe('vide');
  });
  it('la lecture reste possible pour une graduation voisine, sur chaque dynamomètre', () => {
    for (const [lieu, dyn, masses] of [['dakar', 'd10', [500]], ['lune', 'd2', [500, 200]], ['jupiter', 'd30', [1000]]] as const) {
      const m = poidsDepart({ lieu, dynamo: dyn, masses: [...masses] });
      const p = dynamoDe(dyn).pas;
      const v = Math.round(poidsDe(suspendue(m), lieu) / p) * p;
      expect(jugerLecture(m, v)).toBe('juste');
    }
  });
  it('l’équilibre de la balance ne dépend pas du lieu ; la flèche suit l’échelle', () => {
    let m = poidsDepart({ poste: 'balance' });
    for (const g of [500, 100, 50]) m = basculer(m, g);
    expect(m.equilibres).toEqual(['dakar']);
    m = regler(m, { lieu: 'lune' });
    expect(m.equilibres).toEqual(['dakar', 'lune']);
    const s = poidsDepart({ masses: [1000], fleche: 5 });
    expect(verifierFleche(s).flecheJuste).toBe(true);
    expect(verifierFleche({ ...s, fleche: 9.5 }).flecheJuste).toBe(false);
  });
});
const f = (x: number) => String(Number(x.toFixed(2))).replace('.', ',');
/** Lit le poids comme un élève : à la graduation la plus proche. */
const lireA = (j: any) => {
  const p = j.r().dynamo.pas;
  expect(j.a.lirePoids(f(Math.round(j.r().P / p) * p))).toBe(true);
};
describe('atelier poids-dynamometre-4e', () => {
  it('protocole guidé complet', async () => {
    const j = await jouer('poids-dynamometre-4e');
    j.voirTout();
    j.a.dynamo('d2');
    expect(j.a.lirePoids('2')).toBe(false);
    j.a.masse(200);
    lireA(j);
    j.mesurer();
    j.a.masse(100);
    expect(j.message()).toContain('Calibre');
    j.a.dynamo('d10');
    lireA(j);
    j.a.masse(500);
    lireA(j);
    j.a.masse(200);
    lireA(j);
    j.mesurer();
    expect(j.a.noterG('98')).toBe(false);
    expect(j.a.noterG('9,8')).toBe(true);
    j.mesurer();
    j.a.incliner();
    j.a.fleche(3);
    j.a.verifierFleche();
    expect(j.m().flecheJuste).toBe(true);
    j.a.pres();
    j.mesurer();
    j.affichage();
    j.a.lieu('lune');
    j.a.dynamo('d2');
    for (const g of [100, 200, 50]) {
      lireA(j);
      j.a.masse(g);
    }
    expect(j.a.noterG('1,6')).toBe(true);
    j.mesurer();
    j.a.lieu('dakar');
    j.a.balance();
    for (const g of [...j.m().masses]) j.a.masse(g);
    for (const g of [500, 100, 50]) j.a.masse(g);
    expect(j.message()).toContain('Équilibre');
    j.a.lieu('mars');
    j.mesurer();
    j.affichage();
    j.a.balance();
    j.a.dynamo('d10');
    lireA(j);
    j.a.lieu('jupiter');
    j.a.dynamo('d30');
    lireA(j);
    j.mesurer();
    expect(j.reste()).toEqual([]);
    j.affichage();
  });
  it('défis', async () => {
    const j = await jouer('poids-dynamometre-4e');
    let juge = j.defi('pierre');
    j.a.balance();
    expect(j.message()).toContain('panne');
    j.a.pierre();
    lireA(j);
    j.mesurer();
    expect(juge().ok).toBe(false);
    expect(j.a.massePierre(f((3.2 / 3.7) * 1000))).toBe(true);
    j.mesurer();
    expect(juge().ok).toBe(true);
    juge = j.defi('cabine');
    j.a.nommerLieu('mars');
    expect(j.m().nomLieu).toBe(null);
    j.a.masse(1000);
    lireA(j);
    expect(j.a.noterG('3,7')).toBe(true);
    j.a.nommerLieu('lune');
    j.mesurer();
    expect(juge().ok).toBe(false);
    j.a.nommerLieu('mars');
    j.mesurer();
    expect(juge().ok).toBe(true);
    juge = j.defi('ressorts');
    j.a.dynamo('d30');
    j.a.masse(1000);
    lireA(j);
    expect(j.a.noterG('24,8')).toBe(true);
    j.a.masse(100);
    lireA(j);
    j.a.masse(1000);
    j.a.masse(500);
    lireA(j);
    j.mesurer();
    expect(juge().ok).toBe(true);
  });
});
