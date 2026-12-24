import { describe, expect, it } from 'vitest';
import { PLAQUES, eclipse, faisceau, lunePosition, nomPhase, ombrePortee, ombresDepart, reglerBanc } from '../../src/lab-engine/models/ombres/modele';
import { jouer } from './outils-4e';

describe('modèle propagation rectiligne', () => {
  it('la lumière passe si les trois trous et la lampe sont alignés', () => {
    expect(faisceau([0, 0, 0]).atteint).toBe(4);
    expect(faisceau([1, 2, 3]).atteint).toBe(4);
    expect(faisceau([1, 2, 3]).hauteurs[3]).toBeCloseTo(4, 9);
    expect(faisceau([0, 2, -1]).atteint).toBe(2);
    expect(faisceau([0, 0, 1]).atteint).toBe(3);
  });
  it('ombre et pénombre par les triangles semblables', () => {
    expect(ombrePortee({ source: 'ponctuelle', d: 8, D1: 20, D2: 80 })).toEqual({ ombre: 32, penombre: 32 });
    const e = ombrePortee({ source: 'etendue', d: 8, D1: 40, D2: 80 });
    expect(e.ombre).toBeCloseTo(10, 9);
    expect(e.penombre).toBeCloseTo(22, 9);
    expect(ombrePortee({ source: 'etendue', d: 4, D1: 30, D2: 90 }).ombre).toBe(0);
    const b = reglerBanc(ombresDepart(), { D1: 200, D2: 500 });
    expect([b.D1, b.D2]).toEqual([80, 90]);
  });
  it('éclipses seulement à la nouvelle ou à la pleine lune, et seulement si l’orbite est alignée', () => {
    expect(eclipse(0, 'noeud')).toEqual({ type: 'soleil', totale: true });
    expect(eclipse(180, 'noeud')).toEqual({ type: 'lune', totale: true });
    expect(eclipse(15, 'noeud')).toEqual({ type: 'soleil', totale: false });
    for (let p = 0; p < 360; p += 5) {
      expect(eclipse(p, 'hors').type).toBe('aucune');
      const { type } = eclipse(p, 'noeud');
      if (type === 'soleil') expect(Math.min(p, 360 - p)).toBeLessThanOrEqual(20);
      if (type === 'lune') expect(Math.abs(p - 180)).toBeLessThanOrEqual(15);
      expect(Math.hypot(...lunePosition(p, 'noeud'))).toBeCloseTo(1.85, 9);
    }
    expect([nomPhase(0), nomPhase(90), nomPhase(180), nomPhase(270)]).toEqual(['nouvelle lune', 'premier quartier', 'pleine lune', 'dernier quartier']);
  });
});

describe('atelier propagation-ombres-4e', () => {
  it('protocole guidé complet', async () => {
    const j = await jouer('propagation-ombres-4e');
    j.voirTout();
    j.a.poste('milieux');
    j.a.classer('opaque');
    expect(j.message()).toContain('Place d’abord');
    for (const p of PLAQUES) {
      j.a.plaque(p.id);
      j.a.classer(p.type);
      expect(j.message()).toContain('Oui');
    }
    j.mesurer();
    j.a.poste('trous');
    j.a.noter();
    [0, 1, 2].forEach((i) => j.a.hauteur(i, 0));
    j.a.fil();
    expect(j.message()).toContain('droite');
    j.a.noter();
    j.a.trajet('droite');
    j.mesurer();
    j.a.poste('ombre');
    for (const D1 of [40, 20]) {
      j.a.placer({ D1 });
      j.a.noter();
    }
    j.a.placer({ D1: 60 });
    j.a.noter();
    j.mesurer();
    j.a.placer({ D2: 90 });
    j.a.placer({ D1: 30 });
    j.mesurer();
    j.a.source();
    j.a.noter();
    j.a.poste('eclipse');
    j.a.phase(0);
    j.a.nommer('soleil');
    j.a.phase(180);
    j.a.nommer('lune');
    j.mesurer();
    expect(j.reste()).toEqual([]);
    expect(JSON.stringify(j.affichage())).not.toMatch(/undefined|NaN/);
  });
  it('les trois défis', async () => {
    const j = await jouer('propagation-ombres-4e');
    let ok = j.defi('oblique');
    j.a.hauteur(1, 2);
    j.mesurer();
    expect(ok().ok).toBe(false);
    j.a.hauteur(2, 3);
    j.mesurer();
    expect(ok().ok).toBe(true);
    ok = j.defi('annulaire');
    j.a.disque(4);
    j.a.placer({ D2: 90 });
    j.mesurer();
    expect(ok().ok).toBe(false);
    j.a.placer({ D1: 30 });
    j.mesurer();
    expect(ok().ok).toBe(true);
    ok = j.defi('sans-eclipse');
    j.a.phase(180);
    j.a.nommer('lune');
    j.mesurer();
    expect(ok().ok).toBe(false);
    j.a.orbite();
    j.a.nommer('aucune');
    j.mesurer();
    expect(ok().ok).toBe(true);
  });
});
