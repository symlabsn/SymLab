import { describe, expect, it } from 'vitest';
import * as B from '../../src/lab-engine/models/bassin/modele';
import { moteurBassin } from '../../src/lab-engine/models/bassin/moteur';
import { kmDe, niveauEau, pointKm, hauteur } from '../../src/lab-engine/web/bassin/terrains.js';

const km = (s: B.Station) => B.INFO_STATION[s].km;
const avec = (t: B.Temps, l: B.Source[], h: number, protege = false) => {
  let b = B.bassinDepart(t);
  for (const s of l) {
    b = B.basculerSource(b, s);
    if (protege) b = B.basculerProtection(b, s);
  }
  return B.attendre(b, h);
};

describe('bassin versant', () => {
  it('sans source, toute la rivière respecte les limites', () => {
    const b = avec('sec', [], 24);
    for (const s of B.STATIONS) for (const a of B.ANALYSES) expect(B.depasse(a, B.valeurA(b, a, km(s)))).toBe(false);
  });
  it('la pollution met le temps du trajet pour arriver, jamais vers l’amont', () => {
    expect(B.duree('quartier', 'lagune', 'sec')).toBe(13);
    expect(B.duree('quartier', 'lagune', 'pluie')).toBe(6.5);
    expect(B.valeurA(avec('sec', ['quartier'], 12), 'microbes', 20)).toBe(40);
    expect(B.valeurA(avec('sec', ['quartier'], 16), 'microbes', 20)).toBe(2700);
    expect(B.valeurA(avec('sec', ['quartier'], 48), 'microbes', km('puisage'))).toBe(40);
  });
  it('témoins : eaux usées au pont, engrais sous la pluie', () => {
    const q = avec('sec', ['quartier'], 4);
    expect(B.valeurA(q, 'microbes', 11)).toBe(23000);
    expect(B.valeurA(q, 'dioxygene', 11)).toBe(4.2);
    expect(B.valeurA(avec('sec', ['champ'], 4), 'nitrates', 5)).toBe(12);
    expect(B.valeurA(avec('pluie', ['champ'], 4), 'nitrates', 5)).toBe(70);
  });
  it('après l’arrêt du rejet, l’eau polluée continue de descendre', () => {
    let b = B.basculerSource(avec('sec', ['quartier'], 16), 'quartier');
    b = B.attendre(b, 12);
    expect(B.valeurA(b, 'microbes', 20)).toBeGreaterThan(1000);
    expect(B.valeurA(b, 'microbes', 11)).toBe(40);
    expect(B.valeurA(B.attendre(b, 4), 'microbes', 20)).toBe(40);
  });
  it('les quatre protections ramènent la lagune sous les limites', () => {
    for (const t of ['sec', 'pluie'] as const) {
      const b = avec(t, [...B.SOURCES], 20, true);
      for (const a of B.ANALYSES) expect(B.depasse(a, B.valeurA(b, a, 20))).toBe(false);
      expect(B.fumees(b)).toBeLessThanOrEqual(B.FUMEE_LIMITE);
    }
    expect(B.fumees(avec('sec', ['usine'], 0))).toBeGreaterThan(B.FUMEE_LIMITE);
  });
  it('défi : deux protections suffisent pour se baigner en saison sèche', () => {
    let b = avec('sec', [...B.SOURCES], 0);
    b = B.attendre(B.basculerProtection(B.basculerProtection(b, 'quartier'), 'usine'), 20);
    expect(B.impact(B.valeurs(b, 20))).toMatchObject({ baignade: true, poissons: 'nombreux' });
    expect(B.valeurA(avec('pluie', ['usine'], 4), 'plomb', 11)).toBe(24);
  });
  it('un échantillon garde l’heure, les sources et ne montre que les analyses faites', () => {
    let b = B.prelever(B.allerStation(avec('sec', ['quartier', 'usine'], 8), 'pont'));
    const mesure = (x: B.Bassin) => moteurBassin.mesurer(x, moteurBassin.resoudre(x).resultat);
    expect(mesure(b)).toMatchObject({ station: 'pont', heure: 8, completes: false, impact: null, valeurs: {} });
    for (const a of B.ANALYSES) b = B.juger(B.analyser(b, a), a, B.depasse(a, b.echantillon!.valeurs[a]));
    b = B.nettoyer(b);
    const d = mesure(b);
    expect(d).toMatchObject({ completes: true, avis: 5, actives: ['quartier', 'usine'] });
    expect(d.impact).toMatchObject({ poissons: 'morts', baignade: false, boisson: 'dangereuse' });
  });
  it('changer le temps repart de l’heure 0 avec une rivière propre', () => {
    const b = B.changerTemps(avec('sec', ['champ'], 12), 'pluie');
    expect(b.heure).toBe(0);
    expect(b.sources.champ.active).toBe(true);
    expect(B.valeurA(b, 'nitrates', 5)).toBe(4);
  });
  it('la rivière dessinée descend toujours et reste dans son lit', () => {
    let y = Infinity;
    for (let k = 0; k <= 20; k++) {
      const p = pointKm(k);
      expect(kmDe(p.x)).toBeCloseTo(k, 1);
      expect(niveauEau(p.x)).toBeLessThanOrEqual(y);
      y = niveauEau(p.x);
      expect(hauteur(p.x, p.z)).toBeLessThan(p.y);
    }
  });
});
