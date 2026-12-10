import { describe, expect, it } from 'vitest';
import { antipode, depuisVecteur, effacer, globeDepart, lire, normaliserLon, placer, texteCoord, versVecteur } from '../../src/lab-engine/models/globe/modele';
import { moteurGlobe, resoudreGlobe } from '../../src/lab-engine/models/globe/moteur';

const A = { id: 'A', lat: 45, lon: 60, fixe: true };

describe('modèle globe terrestre', () => {
  it('écrit les coordonnées avec N/S et E/O', () => {
    expect(texteCoord(45, 60)).toBe('latitude 45° N ; longitude 60° E');
    expect(texteCoord(-30, -75)).toBe('latitude 30° S ; longitude 75° O');
    expect(texteCoord(0, 180)).toBe('latitude 0° ; longitude 180°');
  });
  it('vecteur et coordonnées sont réciproques', () => {
    for (const [la, lo] of [[45, 60], [-30, -75], [0, 120], [10, -170]]) {
      const v = versVecteur(la, lo);
      const c = depuisVecteur(...v);
      expect(c.lat).toBeCloseTo(la, 6);
      expect(c.lon).toBeCloseTo(lo, 6);
    }
    expect(versVecteur(90, 0)[1]).toBeCloseTo(1, 9);
  });
  it('place des points arrondis, normalise la longitude, protège les points fixes', () => {
    let g = placer(globeDepart([A]), -30.4, 405);
    expect(g.points[1]).toMatchObject({ id: 'P', lat: -30, lon: 45 });
    expect(g.lu).toBe('P');
    g = placer(g, 95, 77);
    expect(g.points[2]).toMatchObject({ id: 'Q', lat: 90, lon: 0 });
    expect(effacer(g, 'A').points).toHaveLength(3);
    expect(effacer(g, 'P').points.map((p) => p.id)).toEqual(['A', 'Q']);
    expect(normaliserLon(-180)).toBe(180);
  });
  it('antipode', () => {
    expect(antipode(45, 60)).toEqual({ lat: -45, lon: -120 });
    expect(antipode(-30, -75)).toEqual({ lat: 30, lon: 105 });
  });
  it('le moteur ne lit que le point visé', () => {
    const g = globeDepart([A]);
    expect(resoudreGlobe(g).lecture).toBeNull();
    const r = resoudreGlobe(lire(g, 'A'));
    expect(r.lecture).toMatchObject({ point: 'A', lat: 45, lon: 60, hemisphere: 'Nord' });
    expect(moteurGlobe.mesurer(lire(g, 'A'), r).texte).toBe('point A : latitude 45° N ; longitude 60° E');
  });
});
