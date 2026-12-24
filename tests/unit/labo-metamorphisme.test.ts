import { describe, expect, it } from 'vitest';
import { COFFRET, ROCHES, carotte, essayer, metamorphismeDepart, lancer, temperatureContact, terminer, tic, transformer, zoneA } from '@/lab-engine/models/metamorphisme/modele';
import { jouer } from './outils-4e';

describe('roches métamorphiques (SVT 3e, L13)', () => {
  it('chaque roche de départ donne sa série', () => {
    expect([100, 300, 500, 700, 780].map((T) => transformer('argile', T, 300))).toEqual(['argile', 'ardoise', 'micaschiste', 'gneiss', 'migmatite']);
    expect([100, 300, 500].map((T) => transformer('argile', T, 50))).toEqual(['argile', 'schiste-tachete', 'corneenne']);
    expect([200, 400].map((T) => transformer('gres', T, 300))).toEqual(['gres', 'quartzite']);
    expect([200, 400, 800].map((T) => transformer('calcaire', T, 300))).toEqual(['calcaire', 'marbre', 'marbre']);
    expect([transformer('granite', 500, 50), transformer('granite', 500, 300), transformer('granite', 700, 300)]).toEqual(['granite', 'gneiss-oeille', 'gneiss']);
    for (const r of COFFRET) expect(ROCHES[r].acide).toBe(r === 'calcaire' || r === 'marbre');
  });
  it('une roche garde la marque de ses conditions les plus fortes', () => {
    let m = metamorphismeDepart('presse', { T: 500, P: 300 });
    m = lancer(m);
    for (let i = 0; i < 400 && m.marche; i++) m = tic(m, 0.05);
    expect([m.marche, m.tMax, m.pMax]).toEqual([false, 500, 300]);
    expect(m.duree).toBeCloseTo(480 / 25, 0);
    const froid = terminer({ ...m, T: 100, P: 0 });
    expect([froid.tMax, froid.pMax, froid.geste]).toEqual([500, 300, 'inutile']);
  });
  it('terrain : profondeur, érosion, contact', () => {
    const m = metamorphismeDepart('terrain');
    expect(carotte({ ...m, profondeur: 15 })).toMatchObject({ T: 465, P: 405, roche: 'micaschiste', zone: 'mesozone' });
    expect(carotte({ ...m, profondeur: 0, erosion: 22 })).toMatchObject({ roche: 'gneiss', Tactuelle: 15 });
    expect([100, 300, 500, 700, 760].map(zoneA)).toEqual(['aucune', 'epizone', 'mesozone', 'catazone', 'fusion']);
    expect(temperatureContact(0)).toBe(700);
    let avant = 701;
    for (let d = 0.1; d <= 3; d += 0.1) { expect(temperatureContact(d)).toBeLessThan(avant); avant = temperatureContact(d); }
    const lit = (d: number) => carotte({ ...m, terrain: 'intrusion', distance: d }).roche;
    expect([lit(0.2), lit(1), lit(2.5)]).toEqual(['corneenne', 'schiste-tachete', 'argile']);
  });
  it('un essai se note une seule fois', () => {
    let m = metamorphismeDepart();
    m = essayer(essayer(m, 'acide'), 'acide');
    expect(m.faits.argile).toEqual(['acide']);
  });
  it('protocole et défis', async () => {
    const j = await jouer('metamorphisme-3e');
    j.voirTout();
    for (const r of ['argile', 'ardoise', 'micaschiste', 'gneiss']) { j.a.roche(r); j.a.essai('lame'); j.mesurer(); }
    for (const r of ['granite', 'gneiss']) { j.a.roche(r); j.a.essai('marteau'); j.mesurer(); }
    for (const r of ['marbre', 'quartzite']) { j.a.roche(r); j.a.essai('acide'); j.a.essai('verre'); j.mesurer(); }
    expect(j.r().message).toContain('rayure nette');
    j.a.poste('presse');
    j.a.P(300);
    for (const T of [300, 500, 700]) { j.a.T(T); j.a.terminer(); j.mesurer(); }
    expect(j.r().message).toContain('gneiss');
    j.a.terminer();
    expect(j.r().message).toContain('Rien ne change');
    j.a.poste('terrain');
    for (const z of [8, 16, 21]) { j.a.profondeur(z); j.mesurer(); }
    j.a.terrain('intrusion');
    for (const d of [0.2, 3]) { j.a.distance(d); j.mesurer(); }
    expect(j.reste()).toEqual([]);
    const l = j.defi('limite');
    j.a.depart('argile'); j.a.T(760); j.a.P(300); j.a.terminer(); j.mesurer();
    expect(l().ok).toBe(false);
    j.a.vider(); j.a.T(740); j.a.terminer(); j.mesurer();
    expect(l().ok).toBe(true);
    const k = j.defi('mystere');
    j.a.essai('acide'); j.a.essai('verre'); j.a.avis('gres'); j.mesurer();
    expect(k().ok).toBe(false);
    j.a.avis('calcaire'); j.mesurer();
    expect(k().ok).toBe(true);
    const g = j.defi('affleure');
    j.a.erosion(18); j.a.profondeur(0); j.mesurer();
    expect(g().ok).toBe(false);
    j.a.erosion(21); j.mesurer();
    expect(g().ok).toBe(true);
  });
});
