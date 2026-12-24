import { describe, expect, it } from 'vitest';
import { PLAQUES, SEISMES, VOLCANS, depuisPoint, distanceTerre, jadis, plaqueA, versPoint } from '@/lab-engine/models/plaques/donnees';
import { REPERES3, TRAJETS, ecartContinents, ecartPlaquettes, limite, maquette, montrerRepere, plaquesDepart, vitesseMoyenne, type Trajet } from '@/lab-engine/models/plaques/modele';
import { jouer } from './outils-4e';

describe('tectonique des plaques (SVT 3e, L12)', () => {
  it('chaque ville est sur la bonne plaque', () => {
    expect(Object.keys(PLAQUES)).toHaveLength(12);
    for (const [lon, lat, p] of [[-17.4, 14.7, 'afrique'], [2.3, 48.9, 'eurasie'], [-43, -22.9, 'amerique-sud'], [-74, 40.7, 'amerique-nord'], [77, 22, 'australie'], [-155.5, 19.5, 'pacifique'], [134, -25, 'australie'], [0, -80, 'antarctique']] as const) expect(plaqueA(lon, lat)).toBe(p);
    expect(VOLCANS.length).toBeGreaterThan(30);
    expect(SEISMES.length).toBeGreaterThan(300);
  });
  it('dérive : rotations rigides, distances d’aujourd’hui exactes', () => {
    const [a, b] = [jadis('afrique', 9.7, 4, 200), jadis('afrique', -17.4, 14.7, 200)];
    expect(distanceTerre(a, b)).toBeCloseTo(distanceTerre([9.7, 4], [-17.4, 14.7]), 3);
    const [lon, lat] = depuisPoint(versPoint(-35.2, -5.8));
    expect([Math.round(lon * 10) / 10, Math.round(lat * 10) / 10]).toEqual([-35.2, -5.8]);
    expect(ecartContinents('bresil', 0)).toBeGreaterThan(4900);
    expect(ecartContinents('bresil', 0)).toBeLessThan(5300);
    for (const t of Object.keys(TRAJETS) as Trajet[]) {
      const [d0, d1] = [ecartContinents(t, 0), ecartContinents(t, TRAJETS[t].debut)];
      expect(t === 'inde' ? d1 > 2 * d0 : d1 < d0 / 5).toBe(true);
    }
    expect(vitesseMoyenne(4500, 150)).toBe(3);
  });
  it('limites, cuve et boîte', () => {
    expect(limite('ecartement', 4, 1)).toMatchObject({ km: 40, etat: 'fosse' });
    expect(limite('ecartement', 4, 5)).toMatchObject({ km: 200, etat: 'mer' });
    expect(limite('ecartement', 4, 20)).toMatchObject({ km: 800, etat: 'ocean', largeur: 740 });
    let avant = -1;
    for (let t = 0; t <= 30; t += 2) { const l = limite('subduction', 5, t); expect(l.foyer).toBeGreaterThanOrEqual(avant); expect(l.foyer).toBeLessThanOrEqual(700); avant = l.foyer; }
    expect(limite('collision', 5, 0)).toMatchObject({ altitude: 0, epaisseur: 35 });
    expect(limite('collision', 10, 9).altitude).toBe(5250);
    expect([ecartPlaquettes('centre', 5, 20), ecartPlaquettes('bords', 5, 20)]).toEqual([54, 126]);
    expect(ecartPlaquettes('bords', 10, 60)).toBe(10);
    expect(maquette('pate', -8)).toMatchObject({ longueur: 32, taux: -20, epaisseur: 7.5, structure: 'plis-serres' });
    expect(maquette('sable', -4).structure).toBe('failles-inverses');
    expect(maquette('sable', 4).structure).toBe('failles-normales');
    const m = plaquesDepart('limite');
    expect(montrerRepere(m, 'racine')).toBe(m);
    expect(REPERES3.racine.ou).toEqual(['collision']);
  });
  it('protocole et défis', async () => {
    const j = await jouer('plaques-3e');
    j.voirTout();
    for (const c of ['seismes', 'volcans', 'plaques']) j.a.calque(c);
    expect(j.r().message).toContain('bords des plaques');
    j.mesurer();
    j.a.trajet('bresil'); j.mesurer(); j.a.age(130); j.mesurer();
    for (const i of ['mesosaurus', 'glossopteris', 'montagnes']) { j.a.indice(i); j.mesurer(); }
    j.a.poste('limite');
    for (const l of ['ecartement', 'subduction', 'collision']) { j.a.limite(l); j.a.temps(20); j.mesurer(); }
    expect(j.r().message).toContain('montagnes');
    j.a.poste('convection');
    expect(j.r().message).toContain('froide');
    j.a.puissance(5); j.a.secondes(20); j.mesurer(); j.a.chauffe('bords'); j.a.secondes(20); j.mesurer();
    expect(j.r().message).toContain('se rapprochent');
    j.a.poste('maquette');
    j.a.deplacement(-6); j.mesurer(); j.a.matiere('sable'); j.a.deplacement(-6); j.mesurer(); j.a.deplacement(6); j.mesurer();
    expect(j.reste()).toEqual([]);
    const a = j.defi('atlantique');
    j.a.poste('globe'); j.a.trajet('bresil'); j.a.age(130); j.mesurer();
    expect(a().ok).toBe(false);
    j.a.age(115); j.mesurer();
    expect(a().ok).toBe(true);
    const h = j.defi('himalaya');
    j.a.poste('limite'); j.a.limite('collision'); j.a.vitesse(5); j.a.temps(10); j.mesurer();
    expect(h().ok).toBe(false);
    j.a.vitesse(10); j.a.temps(9); j.mesurer();
    expect(h().ok).toBe(true);
    const c = j.defi('contact');
    j.a.poste('convection'); j.a.chauffe('bords'); j.a.puissance(9); j.a.secondes(45); j.mesurer();
    expect(c().ok).toBe(true);
  });
});
