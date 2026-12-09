import { describe, expect, it } from 'vitest';
import { deplacer, groupesDe, melanger, parcourir, verifierOrdre, verifierTri } from '@/lib/svt/activites';
import { barreEchelle, cellulesOignon, champMicrometres, flou, grossissement, infusoires, levures } from '@/lib/svt/microscope';
import { amidonDansZone, couleurEauIodee, couleurPlantule, differences, germe, stadeGermination } from '@/lib/svt/experiences';

describe('Activités sans matériel', () => {
  it('mélange sans jamais rendre l’ordre attendu, de façon reproductible', () => {
    const l = ['a', 'b', 'c', 'd'];
    expect(melanger(l, 5)).toEqual(melanger(l, 5));
    expect(melanger(l, 5)).not.toEqual(l);
    expect([...melanger(l, 5)].sort()).toEqual(l);
  });
  it('vérifie un tri et une mise en ordre', () => {
    const e = [{ id: 'arbre', categorie: 'vivant' }, { id: 'roche', categorie: 'non-vivant' }];
    expect(verifierTri(e, { arbre: 'vivant' })).toEqual({ justes: 1, total: 2, faux: ['roche'] });
    expect(verifierOrdre(['b', 'a'], ['a', 'b']).reussi).toBe(false);
    expect(verifierOrdre(deplacer(['b', 'a'], 0, 1), ['a', 'b']).reussi).toBe(true);
    expect(deplacer(['a'], 0, -1)).toEqual(['a']);
  });
  it('suit une clé de détermination', () => {
    const cle = { question: 'Plumes ?', oui: { groupe: 'Oiseaux' }, non: { question: 'Poils ?', oui: { groupe: 'Mammifères' }, non: { groupe: 'Autres' } } };
    expect(parcourir(cle, [false, true]).noeud.groupe).toBe('Mammifères');
    expect(parcourir(cle, [false, true]).chemin).toHaveLength(2);
    expect(groupesDe(cle)).toEqual(['Oiseaux', 'Mammifères', 'Autres']);
  });
});

describe('Microscope', () => {
  it('grossit de 40 à 400 fois avec un oculaire ×10', () => {
    expect([4, 10, 40].map(grossissement)).toEqual([40, 100, 400]);
    expect(champMicrometres(4)).toBe(4500);
    expect(champMicrometres(40)).toBe(450);
  });
  it('est net à la bonne mise au point, et plus sensible au fort grossissement', () => {
    expect(flou(50, 10)).toBe(0);
    expect(flou(56, 40)).toBeGreaterThan(flou(56, 4));
    expect(flou(100, 40)).toBe(10);
  });
  it('choisit une barre d’échelle ronde', () => {
    expect(barreEchelle(4)).toBe(1000);
    expect(barreEchelle(40)).toBe(100);
  });
  it('prépare des lames reproductibles aux bonnes tailles', () => {
    const c = cellulesOignon();
    expect(c.length).toBeGreaterThan(100);
    expect(c.every((x) => x.l >= 200 && x.l <= 400 && x.h >= 50 && x.h <= 80)).toBe(true);
    expect(cellulesOignon()).toEqual(c);
    expect(infusoires().some((p) => p.division)).toBe(true);
    expect(levures().every((l) => l.d >= 5 && l.d <= 8)).toBe(true);
  });
});

describe('Expériences', () => {
  const montage = { obscuritePrealable: true, heuresLumiere: 6 };
  it('l’amidon n’apparaît qu’à la lumière, dans les parties vertes', () => {
    expect(amidonDansZone({ verte: true, cachee: false }, montage)).toBe(true);
    expect(amidonDansZone({ verte: true, cachee: true }, montage)).toBe(false);
    expect(amidonDansZone({ verte: false, cachee: false }, montage)).toBe(false);
    expect(amidonDansZone({ verte: true, cachee: true }, { ...montage, obscuritePrealable: false })).toBe(true);
    expect(amidonDansZone({ verte: true, cachee: false }, { ...montage, heuresLumiere: 0 })).toBe(false);
    expect(amidonDansZone({ verte: true, cachee: false }, { ...montage, heuresLumiere: 2 })).toBe(false);
    expect(amidonDansZone({ verte: true, cachee: false }, { ...montage, heuresLumiere: 4 })).toBe(true);
    expect(couleurEauIodee(true)).toBe('bleu-noir');
  });
  it('la graine germe avec eau, air et chaleur ; la lumière n’est pas nécessaire', () => {
    const temoin = { eau: true, air: true, chaleur: true, lumiere: true };
    expect(germe(temoin, 7)).toBe(true);
    expect(stadeGermination({ ...temoin, eau: false }, 7)).toBe('seche');
    expect(stadeGermination({ ...temoin, air: false }, 7)).toBe('gonflee');
    expect(stadeGermination({ ...temoin, chaleur: false }, 7)).toBe('gonflee');
    expect(germe({ ...temoin, lumiere: false }, 7)).toBe(true);
    expect(couleurPlantule({ ...temoin, lumiere: false })).toBe('jaune pâle');
    expect(['seche', 'gonflee', 'radicule', 'tigelle', 'plantule'].map((s, i) => s === stadeGermination(temoin, [0, 1, 2, 4, 6][i]))).toEqual([true, true, true, true, true]);
    expect(differences(temoin, { ...temoin, eau: false })).toEqual(['eau']);
  });
});
