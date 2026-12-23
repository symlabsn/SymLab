import { describe, expect, it } from 'vitest';
import { allerScene, arrive, avancer, choisirProduit, concentration, distanceReelle, doser, gout, longueurPlan, parcourue, pourcentage, prix, prixCourse, regler, tableau, tempsArrivee, trajetDepart, verdict } from '../../src/lab-engine/models/trajet/modele';
import { moteurTrajet, resoudreTrajet } from '../../src/lab-engine/models/trajet/moteur';
import { trajet5e } from '../../src/lab-engine/experiences/trajet-5e';

describe('modèle plan à l’échelle et moto', () => {
  it('échelle', () => {
    const p = trajetDepart();
    expect(longueurPlan(p)).toBe(12);
    expect(distanceReelle(p)).toBe(1200);
    expect(distanceReelle(regler(regler(p, 'arrivee', 'dispensaire'), 'echelle', 20000))).toBe(3000);
    expect(distanceReelle(regler(regler(p, 'depart', 'marche'), 'arrivee', 'puits'))).toBe(1000);
    expect(regler(p, 'echelle', 7)).toBe(p);
  });
  it('vitesse constante : distance proportionnelle au temps, arrivée, pourcentage', () => {
    let p = regler(trajetDepart(), 'arrivee', 'dispensaire');
    expect(distanceReelle(p)).toBe(1500);
    const d = [1, 2, 3].map(() => {
      p = avancer(p, 1);
      return parcourue(p);
    });
    expect(d).toEqual([500, 1000, 1500]);
    expect(arrive(p)).toBe(true);
    expect(avancer(p, 1)).toBe(p);
    p = regler(p, 'vitesse', 45);
    expect(p.t).toBe(0);
    expect(tempsArrivee(p)).toBe(2);
    p = avancer(p, 1);
    expect(pourcentage(p)).toBe(50);
    p = regler(p, 'vitesse', 33);
    expect(p.vitesse).toBe(35);
  });
  it('mesure et série proportionnelle', () => {
    let p = regler(trajetDepart(), 'arrivee', 'dispensaire');
    const mesures = [1, 2, 3].map((n) => {
      p = avancer(p, 1);
      return { n, donnees: moteurTrajet.mesurer(p, resoudreTrajet(p)) };
    });
    expect(mesures[0].donnees.texte).toBe('École → Dispensaire, plan 15 cm à 1/10000 = 1500 m ; à 30 km/h, 1 min : 500 m (33,3 %)');
    const a = trajet5e.analyse({ mesures, montage: p } as never);
    expect(a.series[0].modele?.pente).toBeCloseTo(500, 6);
  });
  it('marché : le prix est proportionnel à la masse', () => {
    let p = choisirProduit(allerScene(trajetDepart(), 'marche'), 'mangue');
    const mesures = [1, 2.5, 5].map((m, i) => {
      p = doser(p, 'masse', m);
      return { n: i + 1, donnees: moteurTrajet.mesurer(p, resoudreTrajet(p)) };
    });
    expect(mesures.map((m) => m.donnees.prix)).toEqual([600, 1500, 3000]);
    expect(mesures[1].donnees.texte).toBe('Mangues : 2,5 kg, prix 1500 F');
    expect(doser(p, 'masse', 9)).toBe(p);
    expect(doser(p, 'masse', 1.3).masse).toBe(1.5);
    expect(prix(p)).toBe(3000);
    const t = tableau(p, mesures.map((m) => m.donnees));
    expect(verdict(t.series[0].points)).toBe('proportionnel');
    const a = trajet5e.analyse({ mesures, montage: p } as never);
    expect(a.axes.x.unite).toBe('kg');
    expect(a.series[0].modele?.pente).toBeCloseTo(600, 6);
  });
  it('livraison : A n’est pas proportionnel, B l’est, même prix à 5 km', () => {
    expect([0, 5, 10].map((k) => [prixCourse('A', k), prixCourse('B', k)])).toEqual([[500, 0], [1000, 1000], [1500, 2000]]);
    let p = allerScene(trajetDepart(), 'livraison');
    const mesures = [2, 4, 8].map((k, i) => {
      p = doser(p, 'km', k);
      return { n: i + 1, donnees: moteurTrajet.mesurer(p, resoudreTrajet(p)) };
    });
    const t = tableau(p, mesures.map((m) => m.donnees));
    expect(t.series.map((s) => verdict(s.points))).toEqual(['non proportionnel', 'proportionnel']);
    const a = trajet5e.analyse({ mesures, montage: p } as never);
    expect(a.series[0].modele?.pente).toBeCloseTo(100, 6);
    expect(a.series[0].modele?.ordonnee).toBeCloseTo(500, 6);
    expect(a.interpretation[0]).toContain('ne passe pas par l’origine');
    expect(verdict([{ x: 0, y: 500 }])).toBe('non proportionnel');
    expect(verdict([{ x: 1, y: 2 }])).toBe('à compléter');
  });
  it('bissap : même goût si les fleurs suivent l’eau', () => {
    let p = doser(allerScene(trajetDepart(), 'bissap'), 'eau', 2.5);
    expect(gout(p)).toBe('plus fade');
    p = doser(p, 'fleurs', 100);
    expect([gout(p), concentration(p)]).toEqual(['même goût', 40]);
    expect(gout(doser(p, 'fleurs', 110))).toBe('plus fort');
  });
});
