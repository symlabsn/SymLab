import { describe, expect, it } from 'vitest';
import { EFFORTS, ORGANES, REPARTITION, STATIONS, contractionV, debit, echange, ouvertureAV, ouvertureArt, type Effort } from '../../src/lab-engine/models/circulation/modele';
import { jouer } from './outils-4e';

describe('modèle de la circulation', () => {
  it('le débit total est la somme des débits des organes', () => {
    for (const e of Object.keys(EFFORTS) as Effort[]) expect(ORGANES.reduce((s, o) => s + REPARTITION[e][o], 0), e).toBe(debit(EFFORTS[e].bpm, EFFORTS[e].volume));
  });
  it('les valvules ne sont jamais ouvertes ensemble quand les ventricules se contractent', () => {
    for (let i = 0; i <= 100; i++) { const p = i / 100; if (contractionV(p) > 0.6) expect(ouvertureAV(p)).toBeLessThan(0.05); expect(Math.min(ouvertureAV(p), ouvertureArt(p))).toBeLessThan(0.05); }
  });
  it('échanges inverses au muscle et au poumon', () => {
    expect(echange('muscle-effort').o2).toBeLessThan(echange('muscle-repos').o2);
    expect(echange('poumon').o2).toBeGreaterThan(0);
    expect(echange('intestin').glucose).toBeGreaterThan(0);
  });
});
describe('atelier circulation-sang-4e', () => {
  it('protocole guidé et défis', async () => {
    const j = await jouer('circulation-sang-4e');
    j.voirTout();
    for (const p of ['od', 'vd', 'og', 'vg']) j.a.partie(p);
    for (let i = 0; i < 3; i++) j.a.phaseSuivante();
    j.a.guider('og');
    expect(j.message()).toContain('Pas encore');
    expect(j.m().etape).toBe(0);
    for (const s of STATIONS.slice(1)) { j.a.guider(s.id); expect(j.r().riche, s.id).toBe(s.riche); }
    j.a.guider('od');
    expect(j.message()).toContain('Tour complet');
    j.mesurer();
    j.a.tissu('muscle-effort'); j.mesurer();
    j.a.tissu('poumon'); j.mesurer();
    j.a.effort('repos'); j.a.compter(); j.mesurer();
    j.a.effort('intense'); j.a.compter();
    expect(j.message()).toContain('45 battements');
    j.mesurer();
    expect(j.reste()).toEqual([]);
    expect(JSON.stringify(j.affichage())).not.toMatch(/NaN|undefined|Infinity/);
    const parfait = j.defi('parfait');
    for (let i = 0; i < 10; i++) j.a.avancer();
    j.mesurer();
    expect(parfait()).toMatchObject({ ok: true });
    const fuite = j.defi('fuite');
    j.a.fuite(); expect(j.r().volume).toBeCloseTo(56); j.mesurer();
    expect(fuite()).toMatchObject({ ok: true });
    for (const p of ['coeur', 'circuit', 'echanges', 'effort']) { j.a.poste(p); expect(JSON.stringify(j.affichage())).not.toMatch(/NaN|undefined|Infinity/); }
  });
});
