import { describe, expect, it } from 'vitest';
import { agiter, ajouter, dilution, dissolution, eau, peser, prelever, regler, saturation, solutionsDepart, tarer, teinte, troisQuarts, verser, vider } from '@/lab-engine/models/solutions/modele';
import { jouer } from './outils-4e';

type Montage = ReturnType<typeof solutionsDepart>;
/** Prépare une solution dans les règles : tare, pesée, eau, agitation, trait de jauge. */
const preparer = (m: Montage, g: number) => {
  let x = agiter(troisQuarts(verser(peser(tarer(m), g))));
  x = eau(x, x.fiole - x.eau);
  return agiter(x);
};

describe('solutions aqueuses (PC 3e, C1)', () => {
  it('dissolution : 2,5 g de sulfate de cuivre dans 100 mL donnent 25 g/L et 0,1 mol/L', () => {
    const m = preparer(solutionsDepart('dissoudre'), 2.5);
    expect(dissolution(m)).toMatchObject({ etat: 'juste', pret: true, Cm: 25, reste: 0 });
    expect(dissolution(m).C).toBeCloseTo(0.1002, 4);
    expect(dissolution(preparer(solutionsDepart('dissoudre', { fiole: 250 }), 2.5)).Cm).toBe(10);
  });
  it('la balance pèse la coupelle sans tare ; dépasser le trait fausse la solution', () => {
    const m = peser(solutionsDepart('dissoudre'), 1);
    expect(dissolution(m).affichee).toBe(13.4);
    expect(dissolution(tarer(m)).affichee).toBe(1);
    const trop = agiter(eau(preparer(solutionsDepart('dissoudre'), 2.5), 2));
    expect(dissolution(trop)).toMatchObject({ etat: 'dessus', pret: false });
    expect(dissolution(trop).Cm).toBeCloseTo(24.51, 1);
  });
  it('dilution : la quantité de matière prélevée est conservée', () => {
    for (const pipette of [5, 10, 20])
      for (const fille of [50, 100, 250]) {
        let m = vider(prelever(solutionsDepart('diluer', { pipette, fille })));
        m = agiter(eau(m, fille - m.niveau));
        const d = dilution(m);
        expect(d.pret).toBe(true);
        expect(d.C * fille).toBeCloseTo(0.5 * pipette, 1);
        expect(d.facteur).toBe(fille / pipette);
      }
  });
  it('saturation : 100 mL d’eau dissolvent 36 g de sel, le reste est au fond', () => {
    let m = agiter(ajouter(solutionsDepart('saturer', { solute: 'sel' }), 20));
    expect(saturation(m)).toMatchObject({ dissous: 20, depot: 0, sature: false });
    m = agiter(ajouter(m, 20));
    expect(saturation(m)).toMatchObject({ dissous: 36, depot: 4, sature: true, Cm: 360 });
    expect(saturation(regler(m, { becher: 200 })).dissous).toBe(0);
  });
  it('la teinte fonce avec la concentration', () => {
    const clair = (c: string) => parseInt(c.slice(1, 3), 16);
    expect(clair(teinte(0.02))).toBeGreaterThan(clair(teinte(0.1)));
    expect(clair(teinte(0.1))).toBeGreaterThan(clair(teinte(0.5)));
  });
  it('protocole et défis', async () => {
    const j = await jouer('solutions-aqueuses-3e');
    const solution = (g: number) => {
      j.a.recommencer();
      if (!j.m().tare) j.a.tare();
      j.a.peser(g);
      j.a.verser();
      j.a.troisQuarts();
      j.a.agiter();
      j.a.eau(j.m().fiole - j.m().eau);
      j.a.agiter();
      j.mesurer();
    };
    const diluee = () => {
      j.a.prelever();
      j.a.vider();
      j.a.troisQuarts();
      j.a.eau(j.m().fille - j.m().niveau);
      j.a.agiter();
      j.mesurer();
    };
    j.voirTout();
    solution(2.5);
    expect(j.message()).toContain('Solution prête');
    j.a.regler({ fiole: 250 });
    solution(2.5);
    j.a.regler({ fiole: 100 });
    j.a.soluteChoisi('sel');
    solution(0.9);
    j.a.poste('diluer');
    diluee();
    j.a.regler({ pipette: 20 });
    diluee();
    j.a.poste('saturer');
    j.a.ajouter(20);
    j.a.ajouter(20);
    j.a.agiter();
    j.mesurer();
    expect(j.reste()).toEqual([]);
    j.affichage();
    const mole = j.defi('mole');
    solution(2);
    expect(mole().ok).toBe(false);
    solution(1.5);
    expect(mole().ok).toBe(true);
    const t = j.defi('teinte');
    j.a.regler({ pipette: 20 });
    diluee();
    expect(t().ok).toBe(false);
    j.a.regler({ pipette: 5, fille: 50 });
    diluee();
    expect(t().ok).toBe(true);
    const s = j.defi('saturation');
    j.a.ajouter(20);
    j.a.ajouter(20);
    j.a.agiter();
    j.mesurer();
    expect(s().ok).toBe(false);
    j.a.recommencer();
    j.a.ajouter(20);
    for (let i = 0; i < 3; i++) j.a.ajouter(5);
    j.a.ajouter(1);
    j.a.ajouter(1);
    j.a.agiter();
    j.mesurer();
    expect(s().ok).toBe(true);
  });
});
