import { describe, expect, it } from 'vitest';
import * as M from '../../src/lab-engine/models/dispersion/modele';
import { jouer } from './outils-4e';

const D = (i: number, l: number) => M.traverser(i, l)?.D ?? null;
describe('modèle « dispersion de la lumière »', () => {
  it('dévie le violet plus que le rouge, avec un minimum de déviation', () => {
    for (let i = 60; i <= 78; i += 3) {
      const d = M.COULEURS.map((c) => D(i, c.lambda)!);
      expect(d.every((x, k) => k === 0 || x > d[k - 1]), String(i)).toBe(true);
    }
    const jaune = Array.from({ length: 27 }, (_, k) => D(52 + k, 580)!);
    const min = Math.min(...jaune);
    expect(52 + jaune.indexOf(min)).toBe(63);
    // Au minimum de déviation : n = sin((A + D) / 2) / sin(A / 2).
    expect(Math.sin(((60 + min) / 2) * (Math.PI / 180)) / 0.5).toBeCloseTo(M.indice(580), 3);
  });
  it('retient la lumière par réflexion totale quand l’incidence est faible', () => {
    expect(M.spectre(M.dispersionDepart('prisme', { i: 45 }))).toEqual([]);
    expect(M.spectre(M.dispersionDepart('prisme', { i: 62 })).length).toBe(7);
  });
  it('laisse passer seulement la lumière présente', () => {
    const s = (p: Partial<M.Dispersion>) => M.spectre(M.dispersionDepart('prisme', { i: 62, ...p }));
    expect(s({ source: 'laser' })).toEqual(['rouge']);
    expect(s({ filtre: 'vert' })).toEqual(['vert']);
    expect(s({ source: 'laser', filtre: 'vert' })).toEqual([]);
    expect(M.deviation(M.dispersionDepart('prisme', { i: 62, source: 'laser', visee: 'violet' }))).toBeNull();
  });
  it('donne la couleur vue sous chaque lampe', () => {
    const v = (objet: M.IdObjet, lumiere: M.Lumiere) => M.couleursVues({ objet, lumiere }).join(' ');
    expect([v('tomate', 'blanche'), v('tomate', 'verte'), v('citron', 'blanche'), v('citron', 'rouge'), v('boubou', 'bleue'), v('pantalon', 'blanche')]).toEqual(['rouge', 'noir', 'jaune', 'rouge', 'bleu', 'noir']);
    expect(v('drapeau', 'rouge')).toBe('noir rouge rouge');
    expect(M.absorbee({ objet: 'pantalon', lumiere: 'blanche' })).toBeGreaterThan(0.95);
    expect(M.absorbee({ objet: 'boubou', lumiere: 'blanche' })).toBeLessThan(0.1);
  });
  it('place l’arc-en-ciel à 42° de la direction opposée au Soleil', () => {
    expect(M.ARC).toEqual({ rouge: 42.4, violet: 40.5 });
    expect(M.arcVisible({ pluie: true, regard: 'oppose', soleil: 30 })).toBe(true);
    expect(M.arcVisible({ pluie: true, regard: 'oppose', soleil: 50 })).toBe(false);
    expect(M.arcVisible({ pluie: true, regard: 'soleil', soleil: 30 })).toBe(false);
  });
});

describe('atelier « L’arc-en-ciel dans le verre »', () => {
  it('joue le protocole en entier', async () => {
    const j = await jouer('prisme-couleurs-3e');
    expect(j.reste().length).toBe(7);
    j.voirTout();
    j.a.regler({ i: 62 });
    expect(j.mesurer().couleurs).toBe(7);
    j.a.viser('violet');
    j.mesurer();
    j.a.source('laser');
    j.a.viser('rouge');
    expect(j.mesurer().couleurs).toBe(1);
    j.a.poste('newton');
    j.a.regler({ vitesse: 10 });
    expect(j.mesurer().parait).not.toBe('blanc');
    j.a.regler({ vitesse: 20 });
    j.mesurer();
    j.a.poste('objets');
    j.mesurer();
    j.a.lumiere('verte');
    expect(j.mesurer().vues).toBe('noir');
    j.a.poste('arc');
    j.a.pluie();
    expect(j.mesurer().arc).toBe(false);
    j.a.regler({ soleil: 25 });
    j.mesurer();
    expect(j.reste()).toEqual([]);
    j.affichage();
  });
  it('valide chaque défi, et seulement s’il est réussi', async () => {
    const j = await jouer('prisme-couleurs-3e');
    const bande = j.defi('bande');
    j.mesurer();
    expect(bande().ok).toBe(false);
    j.a.filtre('vert');
    j.mesurer();
    expect(bande().ok).toBe(true);
    const minimum = j.defi('minimum');
    j.mesurer();
    expect(minimum().ok).toBe(false);
    j.a.regler({ i: 63 });
    j.mesurer();
    expect(minimum().ok).toBe(true);
    const drapeau = j.defi('drapeau');
    j.a.lumiere('verte');
    j.mesurer();
    expect(drapeau().ok).toBe(false);
    j.a.lumiere('rouge');
    j.mesurer();
    expect(drapeau().ok).toBe(true);
  });
});
