// Repérage sur la sphère (6e) : écriture des coordonnées, globe, planisphère.
import { describe, expect, it } from 'vitest';
import {
  accrocherLatLon, decrireLatLon, ecrireLatLon, ecrireLatitude, ecrireLongitude, graticule, inverserEquirectangulaire,
  inverserOrthographique, ligneLatLon, normaliserLongitude, projeterEquirectangulaire, projeterOrthographique, tournerVue,
  troncons, vueInitiale,
} from '@/lib/maths/sphere';

describe('Coordonnées géographiques', () => {
  it('écrit latitude et longitude à la française', () => {
    expect(ecrireLatLon(15, -17)).toBe('15° N ; 17° O');
    expect(ecrireLatLon(-33.9, 18.4)).toBe('33,9° S ; 18,4° E');
    expect(ecrireLatLon(0, 0)).toBe('0° ; 0°');
    expect(ecrireLatLon(0, 30)).toBe('0° ; 30° E');
    expect(ecrireLatLon(45, 180)).toBe('45° N ; 180°');
    expect(ecrireLatLon(90, 25)).toBe('90° N');
    expect(ecrireLatLon(-90, 0)).toBe('90° S');
    expect(ecrireLatitude(-0.01)).toBe('0°');
    expect(ecrireLongitude(-0.02)).toBe('0°');
  });

  it('ramène les longitudes entre −180 et 180', () => {
    expect(normaliserLongitude(190)).toBe(-170);
    expect(normaliserLongitude(-190)).toBe(170);
    expect(normaliserLongitude(-180)).toBe(180);
    expect(normaliserLongitude(180)).toBe(180);
    expect(normaliserLongitude(540)).toBe(180);
    expect(normaliserLongitude(-17)).toBe(-17);
    expect(normaliserLongitude(-360)).toBe(0);
    expect(Object.is(normaliserLongitude(-0), 0)).toBe(true);
    expect(ecrireLongitude(343)).toBe('17° O');
    expect(ecrireLongitude(-200)).toBe('160° E');
  });

  it('décrit l’hémisphère et la position par rapport à Greenwich', () => {
    expect(decrireLatLon(15, -17)).toBe('dans l’hémisphère Nord, à l’ouest du méridien de Greenwich');
    expect(decrireLatLon(-20, 40)).toBe('dans l’hémisphère Sud, à l’est du méridien de Greenwich');
    expect(decrireLatLon(0, 0)).toBe('sur l’équateur, sur le méridien de Greenwich');
    expect(decrireLatLon(90, 10)).toBe('au pôle Nord');
  });

  it('accroche une position au degré ou aux 5 degrés', () => {
    expect(accrocherLatLon(14.6, -17.4)).toEqual({ lat: 15, lon: -17 });
    expect(accrocherLatLon(13, 178, 5)).toEqual({ lat: 15, lon: 180 });
    expect(accrocherLatLon(95, -182)).toEqual({ lat: 90, lon: 178 });
  });
});

describe('Globe en projection orthographique', () => {
  it('le point face à l’observateur est au centre, le point opposé est caché', () => {
    const c = projeterOrthographique(0, 0);
    expect(c).toMatchObject({ x: 0, y: 0, z: 1, visible: true });
    expect(projeterOrthographique(0, 180).visible).toBe(false);
    expect(projeterOrthographique(10, 120).visible).toBe(false);
    expect(projeterOrthographique(10, 60).visible).toBe(true);
    const bord = projeterOrthographique(0, 90);
    expect(bord.x).toBeCloseTo(1, 12);
    expect(bord.visible).toBe(true);
  });

  it('le pôle Nord est en haut ; l’est est à droite', () => {
    const n = projeterOrthographique(90, 0);
    expect(n.x).toBeCloseTo(0, 12);
    expect(n.y).toBeCloseTo(1, 12);
    expect(projeterOrthographique(0, 30).x).toBeGreaterThan(0);
    expect(projeterOrthographique(0, -30).x).toBeLessThan(0);
  });

  it('la face visible dépend de la rotation du globe', () => {
    const vue = { lat0: 15, lon0: -17 };
    const p = projeterOrthographique(15, -17, vue);
    expect(p.x).toBeCloseTo(0, 12);
    expect(p.y).toBeCloseTo(0, 12);
    expect(p.visible).toBe(true);
    expect(projeterOrthographique(-15, 163, vue).visible).toBe(false);
    // Vu d'au-dessus du pôle Nord, tout l'hémisphère Sud est caché.
    const pole = { lat0: 80, lon0: 0 };
    expect(projeterOrthographique(-30, 0, pole).visible).toBe(false);
    expect(projeterOrthographique(30, 150, pole).visible).toBe(true);
  });

  it('retrouve la position d’un point du disque', () => {
    const vue = { lat0: 20, lon0: -30 };
    for (const [lat, lon] of [[15, -17], [-40, 10], [60, -80], [0, -30]]) {
      const p = projeterOrthographique(lat, lon, vue);
      const q = inverserOrthographique(p.x, p.y, vue);
      expect(q.lat).toBeCloseTo(lat, 9);
      expect(q.lon).toBeCloseTo(lon, 9);
    }
    expect(inverserOrthographique(0.9, 0.9, vue)).toBeNull();
  });

  it('fait tourner la vue sans dépasser 80° de latitude', () => {
    expect(tournerVue({ lat0: 70, lon0: 170 }, 20, 30)).toEqual({ lat0: 80, lon0: -160 });
    expect(vueInitiale([{ nom: 'P', lat: 15, lon: -17 }])).toEqual({ lat0: 15, lon0: -17 });
    expect(vueInitiale([{ nom: 'Q', lat: 70, lon: 200 }])).toEqual({ lat0: 30, lon0: -160 });
    expect(vueInitiale()).toEqual({ lat0: 20, lon0: 0 });
  });
});

describe('Quadrillage', () => {
  it('trace les parallèles et les méridiens tous les 15°', () => {
    const g = graticule();
    expect(g.paralleles.map((p) => p.lat)).toEqual([-75, -60, -45, -30, -15, 0, 15, 30, 45, 60, 75]);
    expect(g.meridiens).toHaveLength(24);
    expect(g.paralleles.filter((p) => p.equateur)).toHaveLength(1);
    expect(g.meridiens.filter((m) => m.greenwich).map((m) => m.lon)).toEqual([0]);
    expect(g.meridiens.at(-1).lon).toBe(180);
  });

  it('ne garde que la partie visible d’une ligne et la coupe sur le bord du disque', () => {
    const equateur = ligneLatLon([0, -180], [0, 180], 5);
    const t = troncons(equateur, { lat0: 0, lon0: 0 });
    expect(t).toHaveLength(1);
    const xs = t[0].map((p) => p[0]);
    expect(Math.min(...xs)).toBeCloseTo(-1, 9);
    expect(Math.max(...xs)).toBeCloseTo(1, 9);
    for (const [x, y] of t[0]) expect(Math.hypot(x, y)).toBeLessThanOrEqual(1 + 1e-9);
    // Un méridien du côté caché n'a aucune partie visible.
    expect(troncons(ligneLatLon([-80, 180], [80, 180], 5), { lat0: 0, lon0: 0 })).toEqual([]);
  });
});

describe('Planisphère', () => {
  it('projette en équirectangulaire et revient', () => {
    const cadre = { largeur: 720, hauteur: 360 };
    expect(projeterEquirectangulaire(0, 0, cadre)).toEqual({ x: 360, y: 180 });
    expect(projeterEquirectangulaire(90, -180, cadre)).toEqual({ x: 720, y: 0 });
    expect(projeterEquirectangulaire(-90, -179, cadre).y).toBe(360);
    expect(projeterEquirectangulaire(15, -17, cadre)).toEqual({ x: 326, y: 150 });
    expect(projeterEquirectangulaire(15, 343, cadre)).toEqual({ x: 326, y: 150 });
    expect(inverserEquirectangulaire(326, 150, cadre)).toEqual({ lat: 15, lon: -17 });
  });
});
