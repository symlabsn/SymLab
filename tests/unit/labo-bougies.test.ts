import { describe, expect, it } from 'vitest';
import * as M from '../../src/lab-engine/models/bougies/modele';
import { jouer } from './outils-4e';

describe('modèle « cônes et pyramides »', () => {
  it('le volume est le tiers de celui du solide droit et la section est une réduction', () => {
    for (const s of Object.keys(M.SOLIDES) as M.SolideId[]) for (const base of [4, 7, 12]) for (const h of [6, 9.5, 20]) {
      const g = M.grandeurs(s, base, h);
      expect(g.volume * 3).toBeCloseTo(g.aireBase * h, 9);
      const m = { ...M.bougieDepart('couper', s), base, h, k: 0.4 };
      expect(M.petit(m).volume / g.volume).toBeCloseTo(0.064, 9);
      expect(M.petit(m).aireBase / g.aireBase).toBeCloseTo(0.16, 9);
      expect(g.laterale ** 2).toBeCloseTo(g.r ** 2 + h ** 2, 9);
    }
  });
  it('l’aire latérale d’une pyramide à beaucoup de côtés tend vers celle du cône ; l’angle du patron est exact', () => {
    const c = M.grandeurs('cone', 6, 8);
    expect(c.laterale).toBe(10);
    expect(c.angle).toBeCloseTo(216, 9);
    expect((c.angle / 360) * Math.PI * c.laterale ** 2).toBeCloseTo(c.aireLaterale, 9);
    expect(M.grandeurs('carree', 12, 8).laterale).toBe(10);
    expect(M.grandeurs('carree', 12, 8).volume).toBeCloseTo(384, 9);
  });
  it('accepte une réponse calculée avec 3,14', () => {
    const m = M.bougieDepart('mesurer');
    expect(M.juste(m, 'volume', (3.14 * 36 * 8) / 3)).toBe(true);
    expect(M.juste(m, 'volume', 3.14 * 36 * 8)).toBe(false);
  });
});

describe('atelier « La fabrique de bougies »', () => {
  it('joue le protocole en entier', async () => {
    const j = await jouer('bougies-3e');
    expect(j.reste().length).toBe(7);
    j.voirTout();
    j.a.verser();
    j.a.verser();
    j.a.verser();
    expect(j.message()).toContain('Trois moules');
    j.a.verser();
    expect(j.message()).toContain('vide-le');
    j.a.mode('mesurer');
    expect(j.a.repondre('laterale', 14)).toBe(false);
    expect(j.a.repondre('laterale', 10)).toBe(true);
    expect(j.a.repondre('volume', 301.6)).toBe(true);
    j.mesurer();
    j.a.mode('patron');
    j.a.deplier(true);
    expect(j.a.repondre('aire', 188.5)).toBe(true);
    j.a.mode('couper');
    expect(j.a.repondre('petit', 37.7)).toBe(false);
    j.a.couper();
    expect(j.a.repondre('petit', 37.7)).toBe(true);
    expect(j.a.repondre('tronc', 263.9)).toBe(true);
    expect(j.reste()).toEqual([]);
  });
  it('les trois défis sont réalisables', async () => {
    const j = await jouer('bougies-3e');
    const partage = j.defi('partage');
    j.a.regler(0.79);
    j.a.couper();
    j.mesurer();
    expect(partage().ok).toBe(true);
    const k = await jouer('bougies-3e');
    const demi = k.defi('demi-disque');
    k.a.dim({ base: 4 });
    k.a.dim({ h: 7 });
    k.mesurer();
    expect(demi().ok).toBe(true);
    const l = await jouer('bougies-3e');
    const commande = l.defi('commande');
    expect(l.m().solide).toBe('carree');
    l.a.dim({ base: 10 });
    l.a.dim({ h: 12 });
    l.mesurer();
    expect(commande().ok).toBe(true);
  });
});
