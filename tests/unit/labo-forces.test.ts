import { describe, expect, it } from 'vitest';
import * as M from '../../src/lab-engine/models/forces/modele';
import { jouer } from './outils-4e';

describe('modèle « forces et équilibre »', () => {
  it('partage le poids entre le fil et le plateau', () => {
    for (const objet of Object.keys(M.OBJETS) as M.IdObjet[]) for (let traction = 0; traction <= 50; traction += 3) {
      const a = M.appui({ objet, traction });
      expect(a.T + a.R).toBeCloseTo(a.P, 6);
      expect(a.R).toBeGreaterThanOrEqual(0);
    }
  });
  it('aligne les deux fils quand la plaque est en équilibre, quels que soient les trous et la poulie', () => {
    for (const g of ['haut', 'milieu', 'bas'] as const) for (const d of ['haut', 'milieu', 'bas'] as const) for (const poulie of [-30, -10, 0, 25]) {
      const m = M.forcesDepart('plaque', { trous: { gauche: g, droite: d }, poulie });
      const l = { ...m, lachee: true };
      expect(M.alignees(l), `${g} ${d} ${poulie}`).toBe(true);
      expect(M.equilibre(l)).toBe(true);
      const p = M.pose({ ...l, masses: { gauche: 100, droite: 150 } });
      expect(p.x).toBeGreaterThan(20);
    }
    expect(M.alignees(M.forcesDepart('plaque'))).toBe(false);
  });
  it('fait glisser ou basculer l’armoire selon la hauteur', () => {
    const p = (r: Partial<M.Forces>) => M.pousser(M.forcesDepart('pousser', { surface: 'ciment', force: 220, ...r }));
    expect(p({ hauteur: 40 }).etat).toBe('glisse');
    expect(p({ hauteur: 40 }).f).toBe(200);
    expect(p({ hauteur: 120 }).etat).toBe('bascule');
    expect(p({ force: 100, hauteur: 40 })).toMatchObject({ etat: 'repos', f: 100, R: 400 });
    // Basculement : F × h = P × l / 2.
    expect(p({ hauteur: 90 }).bascule).toBeCloseTo((400 * 0.45) / 0.9);
    expect(p({ sens: 'haut' }).glisse).toBeLessThan(p({}).glisse);
    expect(p({ sens: 'bas' }).glisse).toBeGreaterThan(p({}).glisse);
  });
  it('diminue l’interaction avec la distance', () => {
    for (const couple of Object.keys(M.COUPLES) as M.Couple[]) {
      const F = [1, 2, 4, 7, 10].map((distance) => M.interaction({ couple, distance }));
      expect(F.every((x, i) => i === 0 || x < F[i - 1] || x === 0)).toBe(true);
    }
  });
});

describe('atelier « Tirer, pousser, équilibrer »', () => {
  it('joue le protocole en entier', async () => {
    const j = await jouer('forces-equilibre-3e');
    expect(j.reste().length).toBe(7);
    j.voirTout();
    j.a.suspendre();
    expect(j.mesurer()).toMatchObject({ T: 30, R: 0 });
    j.a.regler({ traction: 20 });
    j.mesurer();
    j.a.poser();
    expect(j.mesurer().R).toBe(30);
    j.a.poste('plaque');
    expect(j.mesurer().equilibre).toBe(false);
    j.a.lacher();
    expect(j.mesurer()).toMatchObject({ equilibre: true, alignees: true });
    j.a.masse('droite', 200);
    expect(j.mesurer().equilibre).toBe(false);
    j.a.poste('pousser');
    j.a.surface('ciment');
    j.a.regler({ hauteur: 40 });
    j.a.force(220);
    expect(j.mesurer().etat).toBe('glisse');
    j.a.regler({ hauteur: 140 });
    expect(j.mesurer().etat).toBe('bascule');
    j.a.poste('aimants');
    j.mesurer();
    j.a.regler({ distance: 2 });
    j.mesurer();
    expect(j.reste()).toEqual([]);
    j.affichage();
  });
  it('valide chaque défi, et seulement s’il est réussi', async () => {
    const j = await jouer('forces-equilibre-3e');
    const soulager = j.defi('soulager');
    j.a.regler({ traction: 27 });
    j.mesurer();
    expect(soulager().ok).toBe(false);
    j.a.regler({ traction: 28 });
    j.mesurer();
    expect(soulager().ok).toBe(true);
    const oblique = j.defi('oblique');
    j.a.lacher();
    j.mesurer();
    expect(oblique().ok).toBe(false);
    j.a.regler({ poulie: 25 });
    j.a.lacher();
    j.mesurer();
    expect(oblique().ok).toBe(true);
    const sable = j.defi('sable');
    j.a.force(450);
    expect(j.mesurer().etat).toBe('bascule');
    expect(sable().ok).toBe(false);
    j.a.regler({ hauteur: 40 });
    j.mesurer();
    expect(sable().ok).toBe(true);
  });
});
