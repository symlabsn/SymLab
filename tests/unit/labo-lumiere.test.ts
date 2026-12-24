import { describe, expect, it } from 'vitest';
import { OBJETS, RECEPTEURS, balleVue, classer, eclairement, lumiereDepart, noter, objetVisible, regler, reponse } from '../../src/lab-engine/models/lumiere/modele';
import { jouer } from './outils-4e';

describe('modèle sources et récepteurs de lumière', () => {
  it('dans le noir complet, seules les sources primaires allumées sont visibles', () => {
    for (const o of OBJETS) {
      const m = lumiereDepart({ plafond: false, objet: o.id, allume: true });
      expect(objetVisible(m), o.id).toBe(o.classe !== 'secondaire');
      expect(objetVisible({ ...m, plafond: true })).toBe(true);
      if (o.commande) expect(objetVisible({ ...m, allume: false })).toBe(false);
    }
    expect(objetVisible(lumiereDepart())).toBe(false);
  });
  it('l’œil voit la balle si elle est éclairée et si le chemin est libre', () => {
    const vu = (visee: any, carton: any, plafond = false) => balleVue({ visee, carton, plafond });
    expect([vu('balle', 'aucun'), vu('balle', 'avant'), vu('balle', 'apres')]).toEqual([true, false, false]);
    expect([vu('mur', 'aucun'), vu('mur', 'avant'), vu('mur', 'apres')]).toEqual([true, true, false]);
    expect([vu('eteinte', 'aucun'), vu('eteinte', 'aucun', true), vu('eteinte', 'apres', true)]).toEqual([false, true, false]);
  });
  it('éclairement en 1/d², réponses des récepteurs', () => {
    const E = (d: number) => eclairement({ lampe: true, d, plafond: false });
    expect(E(10)).toBeCloseTo(4000, 6);
    expect(E(20) / E(40)).toBeCloseTo(4, 9);
    expect(E(85)).toBeGreaterThan(50);
    expect(E(90)).toBeLessThan(50);
    expect(E(90)).toBeGreaterThan(45);
    expect(reponse('panneau', 1000)).toBeCloseTo(1.5, 9);
    expect(reponse('elodee', 0)).toBe(0);
    expect(reponse('oeil', 4000)).toBeLessThan(3);
    expect(reponse('oeil', 0)).toBeGreaterThan(7);
    expect([reponse('lampadaire', 10), reponse('lampadaire', 200)]).toEqual([1, 0]);
  });
  it('relevés : pas de doublon, erreurs comptées, objet testé seulement dans le noir', () => {
    const m = lumiereDepart({ poste: 'recepteurs', plafond: false });
    expect(noter(noter(m)).notes).toHaveLength(1);
    expect(classer(m, 'lune', 'naturelle').erreurs).toBe(1);
    const n = regler(lumiereDepart(), { objet: 'telephone' });
    expect(n.testes).toEqual([]);
    expect(regler(n, { plafond: false }).testes).toEqual([]);
    expect(regler(regler(n, { plafond: false }), { allume: true }).testes).toEqual(['telephone']);
  });
});

describe('atelier sources-lumiere-4e', () => {
  const classerTout = (j: any) => {
    if (j.m().plafond) j.a.plafonnier();
    for (const o of OBJETS) {
      if (j.m().objet !== o.id) j.a.objet(o.id);
      if (o.commande && !j.m().allume) j.a.allumer();
      j.a.classer(o.classe);
    }
  };
  it('protocole guidé complet', async () => {
    const j = await jouer('sources-lumiere-4e');
    j.voirTout();
    j.a.poste('noir');
    j.a.objet('bougie');
    j.a.classer('artificielle');
    expect(j.message()).toContain('noir complet');
    classerTout(j);
    j.mesurer();
    j.a.poste('oeil');
    for (const [v, c, vu] of [['balle', 'aucun', true], ['balle', 'avant', false], ['balle', 'apres', false], ['mur', 'aucun', true]] as const) {
      j.a.viser(v);
      j.a.carton(c);
      j.a.prevoir(vu);
      expect(j.message()).toContain('Bien prévu');
    }
    j.a.sens('source');
    j.mesurer();
    j.a.poste('recepteurs');
    for (const r of RECEPTEURS) {
      j.a.recepteur(r.id);
      j.a.effet(r.effet);
    }
    j.a.recepteur('panneau');
    for (const d of [10, 20, 40, 80]) {
      j.a.distance(d);
      j.a.noter();
    }
    j.a.recepteur('lampadaire');
    j.a.noter();
    j.a.distance(100);
    j.a.noter();
    j.mesurer();
    expect(j.reste()).toEqual([]);
    expect(JSON.stringify(j.affichage())).not.toMatch(/undefined|NaN/);
  });
  it('les trois défis', async () => {
    const j = await jouer('sources-lumiere-4e');
    let ok = j.defi('sans-faute');
    classerTout(j);
    j.mesurer();
    expect(ok().ok).toBe(true);
    ok = j.defi('detour');
    j.mesurer();
    expect(ok().ok).toBe(false);
    j.a.toucherTorche();
    j.mesurer();
    expect(ok().ok).toBe(true);
    ok = j.defi('veilleur');
    j.a.distance(85);
    j.mesurer();
    expect(ok().ok).toBe(false);
    j.a.distance(90);
    j.mesurer();
    expect(ok().ok).toBe(true);
  });
});
