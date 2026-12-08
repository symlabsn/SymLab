// Simulations 6e : modèles scientifiques recalculés indépendamment, fiches du
// catalogue rattachées au programme, missions réalisables avec les curseurs.
import { describe, expect, it } from 'vitest';
import {
  SIMULATIONS_6E, ficheProblems, lienSimulation, simulationsDuChapitre,
  solides, sphere, photosynthese, cellule,
} from '@/modules/simulations';
import { programmeById } from '@/modules/academic';

describe('solides de l’espace', () => {
  it('cube d’arête 3 : V = 27, aire latérale 36, aire totale 54', () => {
    expect(solides.mesurerSolide('cube', { a: 3 })).toMatchObject({ volume: 27, aireLaterale: 36, aireTotale: 54, faces: 6, aretes: 12, sommets: 8 });
  });
  it('pavé 4 × 3 × 2 : V = 24, aire totale 2(12 + 8 + 6) = 52, latérale 2 × 7 × 2 = 28', () => {
    expect(solides.mesurerSolide('pave', { L: 4, l: 3, h: 2 })).toMatchObject({ volume: 24, aireTotale: 52, aireLaterale: 28 });
  });
  it('cylindre r = 2, h = 8 : V = 32π ≈ 100,53 ; h = 7,5 donne 30π ≈ 94,25', () => {
    expect(solides.mesurerSolide('cylindre', { r: 2, h: 8 }).volume).toBeCloseTo(100.531, 3);
    expect(solides.mesurerSolide('cylindre', { r: 2, h: 7.5 }).volume).toBeLessThan(100);
    expect(solides.mesurerSolide('cylindre', { r: 1, h: 1 }).aireTotale).toBeCloseTo(4 * Math.PI, 9);
  });
  it('dimensions manquantes ou nulles : pas de mesure', () => {
    expect(solides.mesurerSolide('pave', { L: 4, l: 0, h: 2 })).toBeNull();
    expect(solides.mesurerSolide('tetraedre', { a: 1 })).toBeNull();
  });
  it('le patron du pavé a six faces dont l’aire totale est celle du pavé, sans chevauchement', () => {
    const [L, l, h] = [5, 3, 2];
    const p = solides.patronPave(L, l, h);
    expect(p).toHaveLength(6);
    expect(p.reduce((s, r) => s + r.w * r.h, 0)).toBe(solides.mesurerSolide('pave', { L, l, h }).aireTotale);
    for (let i = 0; i < p.length; i += 1) {
      for (let j = i + 1; j < p.length; j += 1) {
        const a = p[i]; const b = p[j];
        const ox = Math.min(a.x + a.w, b.x + b.w) - Math.max(a.x, b.x);
        const oy = Math.min(a.y + a.h, b.y + b.h) - Math.max(a.y, b.y);
        expect(ox > 0 && oy > 0, `${a.nom} / ${b.nom}`).toBe(false);
      }
    }
  });
  it('patron du cylindre : rectangle de largeur le périmètre de la base', () => {
    expect(solides.patronCylindre(2, 5).rectangle.w).toBeCloseTo(4 * Math.PI, 9);
  });
  it('relation d’Euler F + S − A = 2 pour cube et pavé', () => {
    expect(solides.euler(solides.mesurerSolide('cube', { a: 1 }))).toBe(2);
    expect(solides.euler(solides.mesurerSolide('pave', { L: 1, l: 2, h: 3 }))).toBe(2);
  });
  it('affichage à la française', () => {
    expect(solides.nombreFr(100.5309)).toBe('100,53');
    expect(solides.nombreFr(24)).toBe('24');
  });
});

describe('repérage sur la sphère', () => {
  it('coordonnées cartésiennes : équateur/Greenwich devant, pôle Nord en haut, 90° E à droite', () => {
    const g = sphere.versCartesien(0, 0, 1);
    expect([g.x, g.y, g.z].map((v) => +v.toFixed(9))).toEqual([0, 0, 1]);
    expect(sphere.versCartesien(90, 45, 2).y).toBeCloseTo(2, 9);
    expect(sphere.versCartesien(0, 90, 1).x).toBeCloseTo(1, 9);
  });
  it('tout point est à la distance R du centre', () => {
    for (const [lat, lon] of [[14.69, -17.45], [-33, 151], [60, 179]]) {
      const p = sphere.versCartesien(lat, lon, 3);
      expect(Math.hypot(p.x, p.y, p.z)).toBeCloseTo(3, 9);
    }
  });
  it('normalisation des longitudes', () => {
    expect(sphere.normaliserLongitude(190)).toBe(-170);
    expect(sphere.normaliserLongitude(-180)).toBe(180);
    expect(sphere.normaliserLongitude(360)).toBe(0);
  });
  it('format degrés-minutes, N/S et E/O', () => {
    expect(sphere.formaterCoordonnees(14.69, -17.45)).toBe('14° 41′ N ; 17° 27′ O');
    expect(sphere.formaterCoordonnees(0, 0)).toBe('0° ; 0°');
    expect(sphere.formaterCoordonnees(-22.5, 43)).toBe('22° 30′ S ; 43° E');
  });
  it('hémisphères', () => {
    expect(sphere.hemispheres(14, -17)).toEqual({ ns: 'Nord', eo: 'Ouest' });
    expect(sphere.hemispheres(-1, 30).ns).toBe('Sud');
  });
  it('Dakar – Paris ≈ 4 200 km, Dakar – Saint-Louis ≈ 210 km à vol d’oiseau', () => {
    const by = Object.fromEntries(sphere.LIEUX.map((l) => [l.id, l]));
    expect(sphere.distanceKm(by.dakar, by.paris)).toBeGreaterThan(4150);
    expect(sphere.distanceKm(by.dakar, by.paris)).toBeLessThan(4260);
    expect(sphere.distanceKm(by.dakar, by['saint-louis'])).toBeGreaterThan(180);
    expect(sphere.distanceKm(by.dakar, by['saint-louis'])).toBeLessThan(240);
  });
  it('les parallèles rétrécissent vers les pôles ; l’équateur mesure ≈ 40 030 km', () => {
    expect(sphere.longueurParallele(0)).toBeCloseTo(40030, -1);
    expect(sphere.longueurParallele(60)).toBeCloseTo(sphere.longueurParallele(0) / 2, 6);
    expect(sphere.longueurParallele(90)).toBeLessThan(1e-9);
  });
  it('lieu repère le plus proche', () => {
    expect(sphere.lieuProche(15, -17)?.id).toBe('dakar');
    expect(sphere.lieuProche(0, -150)).toBeNull();
  });
});

describe('photosynthèse : facteur limitant', () => {
  it('tous les facteurs suffisants : taux 1, aucun facteur limitant', () => {
    expect(photosynthese.tauxPhotosynthese({ lumiere: 80, co2: 100, eau: 70 })).toEqual({ taux: 1, facteurLimitant: null });
  });
  it('le facteur le plus faible limite la production', () => {
    const r = photosynthese.tauxPhotosynthese({ lumiere: 100, co2: 35, eau: 90 });
    expect(r.facteurLimitant).toBe('co2');
    expect(r.taux).toBeCloseTo(0.5, 9);
  });
  it('à l’obscurité ou sans chlorophylle, rien n’est produit', () => {
    expect(photosynthese.tauxPhotosynthese({ lumiere: 0, co2: 100, eau: 100 }).taux).toBe(0);
    expect(photosynthese.tauxPhotosynthese({ lumiere: 100, co2: 100, eau: 100, chlorophylle: false })).toEqual({ taux: 0, facteurLimitant: 'chlorophylle' });
  });
  it('bulles d’O₂ proportionnelles au taux', () => {
    expect(photosynthese.bullesParMinute(1)).toBe(40);
    expect(photosynthese.bullesParMinute(0.5)).toBe(20);
    expect(photosynthese.bullesParMinute(2)).toBe(40);
  });
  it('l’amidon s’accumule à la lumière et diminue à l’obscurité, borné à [0 ; 100]', () => {
    let a = 0;
    for (let t = 0; t < 10; t += 1) a = photosynthese.evoluerAmidon(a, 1, 1);
    expect(a).toBeCloseTo(65, 9);
    expect(photosynthese.evoluerAmidon(a, 0, 10)).toBeCloseTo(50, 9);
    expect(photosynthese.evoluerAmidon(99, 1, 10)).toBe(100);
    expect(photosynthese.evoluerAmidon(1, 0, 10)).toBe(0);
  });
  it('test à l’eau iodée', () => {
    expect(photosynthese.testEauIodee(50).couleur).toBe('bleu-noir');
    expect(photosynthese.testEauIodee(20).couleur).toBe('bleu léger');
    expect(photosynthese.testEauIodee(0).couleur).toBe('jaune-orangé');
  });
});

describe('cellule et division', () => {
  it('paroi, vacuole et chloroplastes distinguent la cellule végétale', () => {
    expect(cellule.differences().sort()).toEqual(['chloroplaste', 'paroi', 'vacuole']);
    expect(cellule.organitesDe('animale').map((o) => o.id)).toEqual(['membrane', 'cytoplasme', 'noyau']);
  });
  it('les étapes de la division se suivent dans l’ordre', () => {
    const idx = [0, 0.1, 0.3, 0.6, 0.95, 1].map((p) => cellule.etapeDivision(p).index);
    expect(idx).toEqual([0, 0, 1, 2, 3, 3]);
    expect(cellule.etapeDivision(0).noyaux).toBe(1);
    expect(cellule.etapeDivision(1).noyaux).toBe(2);
  });
  it('2ⁿ cellules après n divisions ; 10 divisions pour dépasser 1 000', () => {
    expect(cellule.cellulesApres(10)).toBe(1024);
    expect(cellule.divisionsPour(1000)).toBe(10);
    expect(cellule.divisionsPour(1024)).toBe(10);
    expect(cellule.divisionsPour(1)).toBe(0);
  });
});

describe('catalogue 6e', () => {
  it('chaque fiche est complète et rattachée à un vrai chapitre de 6e de sa matière', () => {
    for (const f of SIMULATIONS_6E) expect(ficheProblems(f), f.id).toEqual([]);
  });
  it('la fiche fautive est repérée', () => {
    const bad = { ...SIMULATIONS_6E[0], refs: ['svt-6e:L4', 'maths-5e:G1', 'maths-6e:Z9'], missions: [] };
    const p = ficheProblems(bad);
    expect(p.some((x) => x.includes('svt-6e:L4 n’est pas en maths'))).toBe(true);
    expect(p.some((x) => x.includes('n’est pas au niveau 6e'))).toBe(true);
    expect(p.some((x) => x.includes('introuvable'))).toBe(true);
    expect(p).toContain('labo 3D sans mission');
  });
  it('pas de physique-chimie en 6e (elle commence en 4e)', () => {
    expect(SIMULATIONS_6E.every((s) => s.subject !== 'pc')).toBe(true);
  });
  it('identifiants uniques et liens', () => {
    const ids = SIMULATIONS_6E.map((s) => s.id);
    expect(new Set(ids).size).toBe(ids.length);
    expect(lienSimulation(SIMULATIONS_6E[0])).toBe('/college/6e/solides-espace');
    expect(lienSimulation(SIMULATIONS_6E.find((s) => s.kind === 'classique'))).toMatch(/^\/simulations\//);
  });
  it('labos 3D d’abord dans un chapitre', () => {
    const l4 = simulationsDuChapitre('svt-6e:L4');
    expect(l4.map((s) => s.id)).toEqual(['photosynthese-3d', 'Photosynthesis']);
  });
  it('chaque chapitre de SVT 6e a au moins une simulation', () => {
    for (const part of programmeById('svt-6e').parts) {
      for (const item of part.items) expect(simulationsDuChapitre(item.ref).length, item.ref).toBeGreaterThan(0);
    }
  });
});

// Chaque mission doit pouvoir être réussie avec les valeurs que permettent les
// curseurs (pas et bornes de src/components/sim3d), et ne pas l'être au départ.
describe('missions réalisables', () => {
  const m = (sim, id) => SIMULATIONS_6E.find((s) => s.id === sim).missions.find((x) => x.id === id).reussie;
  it('solides', () => {
    expect(m('solides-espace', 'pave-24')({ type: 'pave', dims: { L: 4, l: 3, h: 2 }, patron: 0 })).toBe(true);
    expect(m('solides-espace', 'pave-24')({ type: 'pave', dims: { L: 5, l: 3, h: 2 }, patron: 0 })).toBe(false);
    expect(m('solides-espace', 'cube-54')({ type: 'cube', dims: { a: 3 } })).toBe(true);
    expect(m('solides-espace', 'patron')({ type: 'pave', dims: {}, patron: 1 })).toBe(true);
    expect(m('solides-espace', 'cylindre-100')({ type: 'cylindre', dims: { r: 2, h: 8 } })).toBe(true);
    expect(m('solides-espace', 'cylindre-100')({ type: 'cylindre', dims: { r: 2, h: 7.5 } })).toBe(false);
  });
  it('sphère', () => {
    expect(m('reperage-sphere', 'dakar')({ lat: 15, lon: -17 })).toBe(true);
    expect(m('reperage-sphere', 'dakar')({ lat: 0, lon: 0 })).toBe(false);
    expect(m('reperage-sphere', 'equateur-est')({ lat: 0, lon: 30 })).toBe(true);
    expect(m('reperage-sphere', 'sud-ouest')({ lat: -10, lon: -40 })).toBe(true);
    expect(m('reperage-sphere', 'pole-nord')({ lat: 90, lon: 0 })).toBe(true);
  });
  it('cellule', () => {
    expect(m('cellule-3d', 'vegetale')({ type: 'vegetale', selection: 'paroi' })).toBe(true);
    expect(m('cellule-3d', 'vegetale')({ type: 'animale', selection: 'noyau' })).toBe(false);
    expect(m('cellule-3d', 'division')({ division: 1 })).toBe(true);
    expect(m('cellule-3d', 'mille')({ divisions: 10 })).toBe(true);
  });
  it('photosynthèse', () => {
    expect(m('photosynthese-3d', 'max')({ lumiere: 100, co2: 100, eau: 100, chlorophylle: true })).toBe(true);
    expect(m('photosynthese-3d', 'co2')({ lumiere: 100, co2: 30, eau: 100, chlorophylle: true })).toBe(true);
    expect(m('photosynthese-3d', 'co2')({ lumiere: 100, co2: 30, eau: 10, chlorophylle: true })).toBe(false);
  });
});
