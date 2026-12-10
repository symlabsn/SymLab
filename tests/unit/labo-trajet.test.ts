import { describe, expect, it } from 'vitest';
import { arrive, avancer, distanceReelle, longueurPlan, parcourue, pourcentage, regler, tempsArrivee, trajetDepart } from '../../src/lab-engine/models/trajet/modele';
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
});
