import { describe, expect, it } from 'vitest';
import { ajouter, blocsDepart, casser, comptesDe, grouper, normalise, retirer, texteNombre, valeur } from '../../src/lab-engine/models/blocs/modele';
import { moteurBlocs, resoudreBlocs } from '../../src/lab-engine/models/blocs/moteur';

describe('modèle blocs décimaux', () => {
  it('écrit les nombres décimaux sans zéro inutile', () => {
    expect(texteNombre(235)).toBe('2,35');
    expect(texteNombre(50)).toBe('0,5');
    expect(texteNombre(1207)).toBe('12,07');
    expect(texteNombre(300)).toBe('3');
    expect(comptesDe(1207)).toEqual({ dizaines: 1, unites: 2, dixiemes: 0, centiemes: 7 });
  });
  it('casser et grouper ne changent pas la valeur', () => {
    let b = blocsDepart(235);
    b = casser(b, 'dixiemes');
    expect(b.n).toEqual({ dizaines: 0, unites: 2, dixiemes: 2, centiemes: 15 });
    expect(valeur(b)).toBe(235);
    expect(normalise(b)).toBe(false);
    expect(resoudreBlocs(b).ecriture).toBeNull();
    b = grouper(b, 'centiemes');
    expect(normalise(b)).toBe(true);
    expect(b.echanges).toBe(1);
    expect(b.groupements).toBe(1);
  });
  it('addition 1,75 + 0,48 avec deux groupements', () => {
    let b = blocsDepart(175);
    b = ajouter(ajouter(b, 'dixiemes', 4), 'centiemes', 8);
    expect(valeur(b)).toBe(223);
    b = grouper(grouper(b, 'centiemes'), 'dixiemes');
    expect(b.n).toEqual({ dizaines: 0, unites: 2, dixiemes: 2, centiemes: 3 });
    expect(moteurBlocs.mesurer(b, resoudreBlocs(b)).texte).toBe('2 unités 2 dixièmes 3 centièmes = 2,23 (7 blocs)');
  });
  it('soustraction 3,2 − 1,45 : on casse avant de retirer', () => {
    let b = blocsDepart(320);
    expect(retirer(b, 'centiemes', 5)).toBe(b);
    b = casser(b, 'dixiemes');
    expect(retirer(b, 'dixiemes', 4)).toBe(b);
    b = casser(b, 'unites');
    b = retirer(retirer(retirer(b, 'centiemes', 5), 'dixiemes', 4), 'unites', 1);
    expect(valeur(b)).toBe(175);
    expect(texteNombre(valeur(b))).toBe('1,75');
  });
});
