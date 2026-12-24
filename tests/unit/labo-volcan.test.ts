import { describe, expect, it } from 'vitest';
import { PARTIES, PRODUITS, STYLES, VOLCANS, activite, explosif, gonflement, hauteurProjections, maquette, seismes, style, temperatureMagma, vitesseLave } from '../../src/lab-engine/models/volcan/modele';
import { jouer } from './outils-4e';

describe('modèle du volcanisme', () => {
  it('type d’éruption', () => {
    expect([style(50, 2), style(50, 6), style(70, 1), style(60, 4), style(70, 4)]).toEqual(Object.keys(STYLES));
    expect(explosif(50, 6)).toBe(false);
    for (let s = 48; s <= 72; s += 2) for (let g = 1; g <= 6; g++) { expect(hauteurProjections(s, g)).toBeGreaterThanOrEqual(0); expect(hauteurProjections(s, g)).toBeLessThan(40000); }
    expect(temperatureMagma(50)).toBe(1150);
    expect(vitesseLave(50)).toBeCloseTo(10);
  });
  it('signes avant l’éruption', () => {
    expect(seismes(0)).toBe(2);
    expect(seismes(12)).toBe(80);
    expect(gonflement(12, 4)).toBeCloseTo(42);
    expect(activite(50, 2, 11.9)).toBe(0);
    expect(activite(70, 4, 14)).toBe(0);
    expect(activite(70, 4, 18)).toBe(1);
  });
  it('maquettes', () => {
    expect(maquette('fluide', 3)).toEqual({ distance: 33, hauteur: 6, explosive: false });
    expect(maquette('epaisse', 3)).toEqual({ distance: 4, hauteur: 27, explosive: true });
  });
});
describe('atelier volcanisme-4e', () => {
  it('protocole guidé et défis', async () => {
    const j = await jouer('volcanisme-4e');
    j.voirTout();
    j.a.lancerMaquette(); for (let i = 0; i < 40; i++) j.a.passer(0.25);
    j.a.comprimer(); j.a.finMaquette(); j.a.pate('epaisse'); j.a.finMaquette(); j.a.comprimer(); j.a.comprimer(); j.a.comprimer(); j.a.finMaquette(); j.mesurer();
    j.a.silice(50); j.a.gaz(2); j.a.prevoir('effusif'); j.a.lancer(); for (let i = 0; i < 90; i++) j.a.passer(0.25); j.mesurer();
    j.a.silice(70); j.a.gaz(4); j.a.jours(30); expect(j.r().genre).toBe('explosif'); j.mesurer();
    expect(j.a.toucherPartie('cone')).toBe(false);
    for (const p of PARTIES) expect(j.a.toucherPartie(p.id)).toBe(true);
    j.mesurer();
    for (const p of PRODUITS) { j.a.produit(p.id); expect(j.a.ranger(p.etat)).toBe(true); }
    j.mesurer();
    for (const v of VOLCANS) { j.a.volcan(v.id); expect(j.a.genre(v.genre)).toBe(true); }
    j.a.plaques(); j.mesurer();
    expect(j.reste()).toEqual([]);
    const e = j.defi('evacuer');
    j.a.jours(3); j.a.jours(3); j.a.jours(3); j.a.evacuer(); j.a.jours(30); j.mesurer();
    expect(e()).toMatchObject({ ok: true });
    const d = j.defi('dome');
    j.a.silice(70); j.a.gaz(1); j.a.jours(30); j.mesurer();
    expect(d()).toMatchObject({ ok: true });
    const c = j.defi('cinq');
    for (const [s, g] of [[50, 2], [50, 6], [70, 1], [60, 4], [70, 4]]) { j.a.silice(s); j.a.gaz(g); j.a.jours(30); }
    j.mesurer();
    expect(c()).toMatchObject({ ok: true });
    for (const p of ['maquette', 'eruption', 'coupe', 'produits', 'monde']) { j.a.poste(p); expect(JSON.stringify(j.affichage())).not.toMatch(/NaN|undefined|Infinity/); }
  });
});
