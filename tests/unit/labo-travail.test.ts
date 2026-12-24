import { describe, expect, it } from 'vitest';
import * as M from '../../src/lab-engine/models/travail/modele';
import { jouer } from './outils-4e';

describe('modèle « travail et puissance »', () => {
  it('relie le travail de la force à la variation de vitesse du wagonnet', () => {
    for (const sens of Object.keys(M.ANGLES) as M.SensForce[]) for (const force of [10, 50, 100]) for (const longueur of [2, 6, 10]) {
      const b = M.wagonnet({ force, sens, longueur });
      const ec = 0.5 * M.WAGONNET.masse * (b.v2 ** 2 - b.v1 ** 2);
      expect(Math.abs(ec - b.W), `${sens} ${force} ${longueur}`).toBeLessThan(8);
      expect(M.position(b, b.t)).toBeCloseTo(b.l, 1);
    }
    expect(M.wagonnet({ force: 50, sens: 'cote', longueur: 10 })).toMatchObject({ W: 0, t: 5, v2: 2 });
    expect(M.nature(M.wagonnet({ force: 50, sens: 'avant', longueur: 10 }).W)).toBe('moteur');
    expect(M.wagonnet({ force: 50, sens: 'arriere', longueur: 10 })).toMatchObject({ arret: true, l: 8, W: -400, t: 8, v2: 0 });
  });
  it('donne à la charrette W = F × l et P = F × v = W ÷ t', () => {
    for (const piste of Object.keys(M.ROULEMENT) as M.Piste[]) for (const vitesse of M.VITESSES) {
      const b = M.charrette({ charge: 200, piste, distance: 200, vitesse });
      if (b.limite) continue;
      expect(b.W).toBeCloseTo(b.F * 200);
      expect(Math.abs(b.P - b.W / b.t)).toBeLessThan(0.01 * b.P);
    }
    expect(M.charrette({ charge: 1000, piste: 'sable', distance: 100, vitesse: 1 }).limite).toBe('force');
    expect(M.charrette({ charge: 400, piste: 'sable', distance: 100, vitesse: 3 }).limite).toBe('puissance');
  });
  it('remonte l’eau avec le même travail quel que soit le moyen', () => {
    const p = (moyen: M.Moyen, allure: number, mouvement: M.Mouvement = 'monter') => M.puits({ eau: 20, profondeur: 15, moyen, allure, mouvement });
    expect(p('main', 0.4)).toMatchObject({ W: 3000, W2: -3000, P: 80, t: 37.5 });
    expect(p('pompe', 2)).toMatchObject({ W: 3000, P: 400, t: 7.5 });
    expect(p('main', 1).limite).toBe('puissance');
    expect(p('main', 1, 'descendre')).toMatchObject({ limite: null, W: -3000, W2: 3000 });
  });
});

describe('atelier « Le sel, la charrette et le puits »', () => {
  it('joue le protocole en entier', async () => {
    const j = await jouer('travail-puissance-3e');
    expect(j.reste().length).toBe(7);
    j.voirTout();
    j.mesurer();
    expect(j.reste()).toContain('moteur');
    j.a.lancer();
    expect(j.mesurer()).toMatchObject({ W: 500, nature: 'moteur' });
    for (const sens of ['cote', 'arriere']) {
      j.a.regler({ sens });
      expect(j.m().lance).toBe(false);
      j.a.lancer();
      j.mesurer();
    }
    j.a.poste('charrette');
    for (const p of [{ distance: 100 }, { distance: 200 }, { vitesse: 2 }]) {
      j.a.regler(p);
      j.a.lancer();
      j.mesurer();
    }
    j.a.poste('puits');
    j.a.lancer();
    j.mesurer();
    j.a.moyen('pompe');
    j.a.regler({ allure: 1 });
    j.a.lancer();
    expect(j.mesurer()).toMatchObject({ W: 3000, P: 200 });
    expect(j.reste()).toEqual([]);
    j.affichage();
  });
  it('valide chaque défi, et seulement s’il est réussi', async () => {
    const j = await jouer('travail-puissance-3e');
    const arret = j.defi('arret');
    j.a.regler({ sens: 'arriere', force: 60 });
    j.a.lancer();
    j.mesurer();
    expect(arret().ok).toBe(false);
    j.a.regler({ force: 50 });
    j.a.lancer();
    j.mesurer();
    expect(arret().ok).toBe(true);
    const endurance = j.defi('endurance');
    j.a.regler({ charge: 800, distance: 150, vitesse: 1.5 });
    j.a.lancer();
    expect(j.mesurer().W).toBe(60000);
    expect(endurance().ok).toBe(false);
    j.a.regler({ vitesse: 1 });
    j.a.lancer();
    j.mesurer();
    expect(endurance().ok).toBe(true);
    const minuteur = j.defi('minuteur');
    j.a.regler({ allure: 1 });
    j.a.lancer();
    expect(j.mesurer().limite).toBe('puissance');
    expect(minuteur().ok).toBe(false);
    j.a.moyen('treuil');
    j.a.lancer();
    j.mesurer();
    expect(minuteur().ok).toBe(true);
  });
});
