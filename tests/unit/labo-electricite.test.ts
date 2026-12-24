import { describe, expect, it } from 'vitest';
import { CABLAGES, OBJETS, bienClasses, cabler, deviation, elecDepart, lireAmpere, natureDe, noter, placeDuFil, regler, relier, resoudre } from '../../src/lab-engine/models/electricite/modele';
import { jouer } from './outils-4e';

const deux = (type: 'serie' | 'derivation', p = {}) => cabler(elecDepart({ banc: 'deux', ferme: true, ...p }), CABLAGES[type]);
describe('modèle circuit simple', () => {
  it('série : même intensité partout, les tensions s’ajoutent', () => {
    for (const [l2, I, U1] of [['identique', 0.15, 2.25], ['autre', 0.1, 1.5]] as const) {
      const m = deux('serie', { lampe2: l2 });
      const s = resoudre(m);
      for (const i of Object.values(s.fils)) expect(Math.abs(i)).toBeCloseTo(I, 3);
      expect(s.Ipile).toBeCloseTo(I, 3);
      expect(Math.abs(s.U.L1)).toBeCloseTo(U1, 2);
      expect(Math.abs(s.U.L1) + Math.abs(s.U.L2)).toBeCloseTo(4.5, 2);
      expect(natureDe(m)).toBe('serie');
    }
  });
  it('dérivation : loi des nœuds, même tension, branches reconnues', () => {
    const m = deux('derivation', { lampe2: 'autre' });
    const s = resoudre(m);
    expect(s.I.L1).toBeCloseTo(0.3, 3);
    expect(s.I.L2).toBeCloseTo(0.15, 3);
    expect(s.Ipile).toBeCloseTo(0.45, 3);
    expect(s.U.L1).toBeCloseTo(s.U.L2, 2);
    expect(natureDe(m)).toBe('derivation');
    const places = CABLAGES.derivation.map((f) => placeDuFil(m, f.id));
    expect(places).toEqual(['principale', 'principale', 'L2', 'L1', 'principale']);
    // le fil L1b-L2b porte bien le courant de L1 seulement
    expect(Math.abs(s.fils.f4)).toBeCloseTo(0.3, 3);
  });
  it('dévisser coupe tout en série, une seule branche en dérivation', () => {
    expect(resoudre(deux('serie', { devisse: ['L1'] })).Ipile).toBe(0);
    const s = resoudre(deux('derivation', { devisse: ['L1'] }));
    expect(s.I.L2).toBeCloseTo(0.3, 3);
    expect(s.I.L1).toBe(0);
  });
  it('court-circuit : direct sur la pile, ou autour d’une seule lampe', () => {
    let m = relier(deux('serie'), 'Pg', 'Pd');
    expect(resoudre(m).court).toBe(true);
    expect(resoudre(m).Ipile).toBeGreaterThan(4);
    expect(m.courts).toBe(1);
    m = relier(deux('serie'), 'L1a', 'L1b');
    expect(resoudre(m).court).toBe(false);
    expect(Math.abs(resoudre(m).I.L1)).toBeLessThan(1e-3);
    expect(Math.abs(resoudre(m).U.L2)).toBeCloseTo(4.5, 2);
  });
  it('sens : le moteur s’inverse, la DEL s’éteint, la boussole change de côté', () => {
    const m = elecDepart({ banc: 'sens', ferme: true });
    const [a, b] = [resoudre(m), resoudre({ ...m, inverse: true })];
    expect(a.I.M).toBeCloseTo(0.225, 3);
    expect(b.I.M).toBeCloseTo(-0.225, 3);
    expect(a.I.D).toBeGreaterThan(0.02);
    expect(b.I.D).toBe(0);
    expect(deviation(0.25)).toBeGreaterThan(15);
    expect(deviation(-0.25)).toBeCloseTo(-deviation(0.25), 9);
    expect(regler(regler(elecDepart({ banc: 'sens' }), { ferme: true }), { inverse: true }).sens).toEqual(['normal', 'inverse']);
  });
  it('calibres : dépassement signalé, signe selon les cordons, carnet sans doublon', () => {
    const m = { ...elecDepart({ banc: 'deux', ferme: true }), amp: { fil: 'f1', croise: false, calibre: '200mA' } };
    expect(lireAmpere(m, resoudre(m))).toMatchObject({ texte: '150,0', unite: 'mA', depasse: false });
    const c = { ...m, amp: { ...m.amp, croise: true } };
    expect(lireAmpere(c, resoudre(c))?.texte).toBe('−150,0');
    const d = { ...cabler(m, CABLAGES.derivation), amp: m.amp };
    expect(lireAmpere(d, resoudre(d))?.depasse).toBe(true);
    expect(noter(noter(m)).carnet).toHaveLength(1);
  });
  it('chaque objet : la lampe distingue conducteurs et isolants', () => {
    for (const o of OBJETS) {
      const I = resoudre(elecDepart({ banc: 'essai', ferme: true, objet: o.id })).Ipile;
      expect(I > 0.01, o.id).toBe(o.conducteur);
    }
    expect(bienClasses({ clou: 'conducteur', regle: 'conducteur' })).toEqual(['clou']);
  });
});

describe('atelier circuit-courant-4e', () => {
  it('protocole guidé complet', async () => {
    const j = await jouer('circuit-courant-4e');
    j.voirTout();
    j.a.banc('simple');
    for (const [a, b] of [['Pg', 'Ka'], ['Kb', 'L1a'], ['L1b', 'Pd']]) {
      j.a.borne(a);
      j.a.borne(b);
    }
    j.a.basculer();
    expect(j.message()).toContain('Une lampe brille');
    j.mesurer();
    j.a.banc('essai');
    j.a.objet('clou');
    j.a.classer('conducteur');
    expect(j.message()).toContain('Ferme');
    j.a.basculer();
    for (const o of OBJETS) {
      if (j.m().objet !== o.id) j.a.objet(o.id);
      j.a.classer(o.conducteur ? 'conducteur' : 'isolant');
    }
    j.mesurer();
    j.a.banc('sens');
    j.a.basculer();
    j.a.inverser();
    j.mesurer();
    j.a.banc('deux');
    j.a.monter('serie');
    j.a.basculer();
    j.a.devisser('L1');
    expect(j.message()).toContain('Tout s’éteint');
    j.mesurer();
    j.a.devisser('L1');
    for (let i = 0; i < 3; i++) {
      j.a.ampere();
      j.a.noter();
    }
    j.mesurer();
    for (const d of ['P', 'L1', 'L2']) {
      j.a.voltSur(d);
      if (j.r().volt.v < 0) j.a.croiser();
      j.a.noter();
    }
    j.mesurer();
    j.a.monter('derivation');
    j.a.lampe2('autre');
    for (let i = 0; i < 6; i++) {
      j.a.ampere();
      j.a.voltSur(i % 2 ? 'L1' : 'L2');
      j.a.noter();
    }
    j.mesurer();
    expect(j.reste()).toEqual([]);
    expect(JSON.stringify(j.affichage())).not.toMatch(/undefined|NaN/);
  });
  it('gestes refusés et alertes', async () => {
    const j = await jouer('circuit-courant-4e');
    j.a.noter();
    expect(j.message()).toContain('Branche');
    j.a.ampere();
    expect(j.message()).toContain('Pose d’abord des fils');
    j.a.basculer();
    expect(j.message()).toContain('ne brille pas');
    j.a.borne('Pg');
    j.a.borne('Pg');
    expect(j.m().cables.simple).toHaveLength(0);
    j.a.borne('Pg');
    j.a.borne('Pd');
    expect(j.message()).toContain('Court-circuit');
    j.a.pince();
    j.a.toucherFil(j.m().cables.simple[0].id);
    expect(j.r().court).toBe(false);
  });
  it('les trois défis', async () => {
    const j = await jouer('circuit-courant-4e');
    let ok = j.defi('maison');
    for (const [a, b] of [['Pg', 'Ka'], ['Kb', 'L1a'], ['L1b', 'Pd'], ['L1a', 'L2b'], ['L2a', 'Pd']]) {
      j.a.borne(a);
      j.a.borne(b);
    }
    j.a.basculer();
    expect(j.r().nature).toBe('derivation');
    j.a.devisser('L1');
    j.mesurer();
    expect(ok().ok).toBe(true);
    ok = j.defi('panne');
    j.a.voltSur('L1');
    expect(j.r().volt.v).toBe(0);
    j.a.voltSur('L2');
    expect(Math.abs(j.r().volt.v)).toBeCloseTo(4.5, 2);
    j.a.diagnostiquer('L1');
    j.mesurer();
    expect(ok().ok).toBe(false);
    j.a.diagnostiquer('L2');
    j.mesurer();
    expect(ok().ok).toBe(true);
    ok = j.defi('effacee');
    j.a.basculer();
    j.a.ampere();
    expect(Math.abs(j.r().ampere.v)).toBeCloseTo(0.5, 2);
    j.a.ampereSur('f3');
    expect(j.message()).toContain('inaccessible');
    j.a.ampereSur('f4');
    expect(Math.abs(j.r().ampere.v)).toBeCloseTo(0.3, 2);
    expect(j.a.branche2('0,8')).toBe(false);
    expect(j.a.branche2('0,2')).toBe(true);
    j.mesurer();
    expect(ok().ok).toBe(true);
  });
});
