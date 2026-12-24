import { describe, expect, it } from 'vitest';
import { dist, milieu, plus } from '../../src/lab-engine/models/commun/plan';
import { ARRIVEE, CIBLES, COURANT, DEPARTS, FLECHES, QUAI, TRIANGLE, ZONE_T, arrivee, changer, deplacer, imagesJustes, lancer, origine, pareil, quatrieme, reussi, sens, total, translationDepart, vecteur } from '../../src/lab-engine/models/translation/modele';
import { jouer } from './outils-4e';

const dedans = (p: { x: number; y: number }) => p.x >= ZONE_T[0] && p.x <= ZONE_T[2] && p.y >= ZONE_T[1] && p.y <= ZONE_T[3];
describe('modèle translations', () => {
  it('les solutions sont atteignables et uniques', () => {
    for (const p of ['grue', 'retour'] as const) {
      const v = { x: CIBLES[p].x - DEPARTS[p].x, y: CIBLES[p].y - DEPARTS[p].y };
      expect(dist({ x: 0, y: 0 }, v)).toBe(10);
      const b = plus(origine({ poste: p }), v);
      expect(dedans(b)).toBe(true);
      const m = lancer(deplacer(translationDepart(p), 'B', b.x, b.y));
      expect(reussi(m)).toBe(true);
      expect(m.resolues).toContain(p);
      expect(reussi(lancer(deplacer(m, 'B', b.x - 0.5, b.y)))).toBe(false);
    }
    expect(dedans(quatrieme)).toBe(true);
    expect(dedans({ x: QUAI.x - COURANT.x, y: QUAI.y - COURANT.y })).toBe(true);
  });
  it('Chasles : la somme ne dépend pas de B', () => {
    let m = translationDepart('chasles');
    for (const [x, y] of [[0, 0], [5, -6], [-9, 7]]) {
      m = deplacer(m, 'B', x, y);
      expect(pareil(plus(origine(m), total(m)), ARRIVEE)).toBe(true);
    }
  });
  it('flèches égales et images', () => {
    const v = vecteur(translationDepart('egaux'));
    for (const [, w, egale] of FLECHES) expect(pareil(w, v)).toBe(egale);
    let m = translationDepart('image');
    expect(imagesJustes(m)).toEqual([]);
    for (const k of ['E', 'F', 'G'] as const) {
      const p = plus(TRIANGLE[k], vecteur(m));
      expect(dedans(p)).toBe(true);
      m = deplacer(m, `${k}′`, p.x, p.y);
    }
    expect(imagesJustes(m)).toHaveLength(3);
    expect(sens({ x: 8, y: 6 })).toBe('vers la droite et vers le fond');
    expect(changer(m, 'grue').poste).toBe('grue');
    expect(arrivee(translationDepart('grue')).x).toBeCloseTo(DEPARTS.grue.x + 5, 9);
  });
});

describe('atelier translations-vecteurs-4e', () => {
  it('protocole guidé complet', async () => {
    const j = await jouer('translations-vecteurs-4e');
    j.voirTout();
    j.a.poste('grue');
    j.a.lancer();
    expect(j.message()).toContain('pas sur la place');
    j.a.deplacer('B', 9, -0.5);
    j.a.lancer();
    expect(j.message()).toContain('Bien posé');
    j.mesurer();
    j.affichage();
    j.a.poste('retour');
    j.a.deplacer('B', 1, 0);
    j.a.lancer();
    expect(j.message()).toContain('opposé');
    j.a.poste('image');
    j.a.verifier();
    expect(j.message()).toContain('0 image sur 3');
    for (const [k, p] of Object.entries(TRIANGLE)) j.a.deplacer(`${k}′`, p.x + 7, p.y + 2.5);
    j.a.verifier();
    expect(j.message()).toContain('vecteurs égaux');
    j.affichage();
    j.a.poste('chasles');
    j.a.verifier();
    j.a.deplacer('B', 3, -6);
    j.a.verifier();
    expect(j.message()).toContain('Chasles');
    j.mesurer();
    j.affichage();
    j.a.poste('egaux');
    j.a.choisir(1);
    j.a.verifier();
    expect(j.message()).toContain('trois choses');
    j.a.choisir(1);
    j.a.choisir(0);
    j.a.choisir(2);
    j.a.verifier();
    j.affichage();
    expect(j.reste()).toEqual([]);
  });
  it('défis', async () => {
    const j = await jouer('translations-vecteurs-4e');
    let juge = j.defi('courant');
    j.a.lancer();
    j.mesurer();
    expect(juge().ok).toBe(false);
    j.a.deplacer('B', 7, 3);
    j.a.lancer();
    j.mesurer();
    expect(juge().ok).toBe(true);
    j.affichage();
    juge = j.defi('quatrieme');
    j.a.verifier();
    expect(j.message()).toContain('sens');
    j.a.deplacer('D', quatrieme.x, quatrieme.y);
    j.a.verifier();
    j.mesurer();
    expect(juge().ok).toBe(true);
    j.affichage();
    juge = j.defi('relais');
    const c = milieu(origine({ poste: 'chasles' }), ARRIVEE);
    j.a.deplacer('B', c.x, c.y);
    j.a.verifier();
    j.mesurer();
    expect(juge().ok).toBe(true);
  });
});
