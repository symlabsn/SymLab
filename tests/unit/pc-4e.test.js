// Matériel virtuel de physique-chimie 4e : les règles et ordres de grandeur des modèles.
import { describe, expect, it } from 'vitest';
import { ECHANTILLONS, MATIERES, densite, flotteSur, identifier, lire, mesurerLiquide, mesurerSolide, versKgParM3 } from '@/lib/pc/matiere';
import { ASTRES, lireDynamometre, masseDepuisPoids, mesure, poids } from '@/lib/pc/poids';
import { circuitDerivation, circuitSerie, eclat, testConducteur, versMilli } from '@/lib/pc/electricite';
import { imageMiroir, ombre, reflexion, refraction } from '@/lib/pc/optique';
import { separer, testSulfateCuivre } from '@/lib/pc/melanges';
import { EQUATIONS, atomicite, bilanEquation, composition, corpsSimple, densiteGaz, ecrireFormule, ferEtSoufre, masseMolaire, quantite, volumeGaz } from '@/lib/pc/chimie';

describe('Masse volumique et densité', () => {
  it('la lecture suit le pas de l’instrument', () => {
    expect(lire(51.2, 0.5)).toBe(51);
    expect(lire(78.66, 0.1)).toBe(78.7);
  });
  it('chaque échantillon est retrouvé par sa masse volumique mesurée', () => {
    for (const [id, e] of Object.entries(ECHANTILLONS)) {
      const r = mesurerSolide(id);
      expect(r.V).toBeCloseTo(e.volume, 6);
      expect(identifier(r.rho)).toBe(e.matiere);
    }
  });
  it('le bracelet « en or » n’est pas en or pur', () => {
    const r = mesurerSolide('bracelet');
    expect(r).toMatchObject({ m: 25.5, v0: 50, v1: 53, V: 3, rho: 8.5 });
    expect(Math.abs(r.rho - MATIERES.or.rho)).toBeGreaterThan(10);
  });
  it('liquides : masse de 50 mL, masse volumique et densité', () => {
    expect(mesurerLiquide('eau')).toEqual({ m: 50, V: 50, rho: 1, d: 1 });
    expect(mesurerLiquide('huile')).toMatchObject({ m: 46, rho: 0.92, d: 0.92 });
    expect(mesurerLiquide('alcool').d).toBe(0.79);
    expect(versKgParM3(2.7)).toBe(2700);
    expect(densite(MATIERES.fer.rho)).toBeCloseTo(7.87, 6);
  });
  it('flotte ou coule : on compare les masses volumiques', () => {
    expect(flotteSur(MATIERES.liege.rho, MATIERES.eau.rho)).toBe(true);
    expect(flotteSur(MATIERES.glace.rho, MATIERES.eau.rho)).toBe(true);
    expect(flotteSur(MATIERES.glace.rho, MATIERES.alcool.rho)).toBe(false);
    expect(flotteSur(MATIERES.huile.rho, MATIERES.eau.rho)).toBe(true);
  });
});

describe('Poids et masse', () => {
  it('P = m × g, et le quotient P/m vaut g', () => {
    expect(poids(0.5, ASTRES.terre.g)).toBeCloseTo(4.9, 9);
    expect(mesure(200)).toEqual({ m: 0.2, P: 2, depasse: false, quotient: 10 });
    expect(mesure(500)).toMatchObject({ P: 4.9, quotient: 9.8 });
    expect(mesure(500, 'lune')).toMatchObject({ P: 0.8, quotient: 1.6 });
    expect(masseDepuisPoids(9.8, 9.8)).toBe(1);
  });
  it('au-delà du calibre, le dynamomètre ne mesure pas', () => {
    expect(lireDynamometre(12, { calibre: 10 })).toEqual({ depasse: true, valeur: 10 });
    expect(mesure(1500).depasse).toBe(true);
    expect(mesure(1500).quotient).toBeNull();
  });
});

describe('Circuits électriques', () => {
  it('en série : même intensité partout, tensions qui s’ajoutent', () => {
    const c = circuitSerie({ E: 6, n: 2 });
    expect(c.I).toBe(0.15);
    expect(c.lampes.map((l) => l.U)).toEqual([3, 3]);
    expect(c.lampes.reduce((t, l) => t + l.U, 0)).toBeCloseTo(c.UG, 9);
    expect(c.lampes[0].eclat).toBe('faible');
    expect(circuitSerie({ E: 6, n: 1 }).lampes[0].eclat).toBe('normal');
  });
  it('en série, une lampe dévissée éteint tout et la tension du générateur est aux bornes de la coupure', () => {
    const c = circuitSerie({ E: 6, n: 3, devissee: 1 });
    expect(c.I).toBe(0);
    expect(c.lampes.every((l) => l.eclat === 'eteinte')).toBe(true);
    expect(c.Ucoupure).toBe(6);
  });
  it('en dérivation : les intensités des branches s’ajoutent, même tension partout', () => {
    const c = circuitDerivation({ E: 6, n: 3 });
    expect(c.branches.map((b) => b.U)).toEqual([6, 6, 6]);
    expect(c.I).toBeCloseTo(0.9, 9);
    expect(c.branches.every((b) => b.eclat === 'normal')).toBe(true);
    const d = circuitDerivation({ E: 6, n: 3, devissee: 0 });
    expect(d.branches[0].eclat).toBe('eteinte');
    expect(d.branches[1].eclat).toBe('normal');
    expect(d.I).toBeCloseTo(0.6, 9);
  });
  it('éclat, conducteurs et conversions', () => {
    expect(eclat(0)).toBe('eteinte');
    expect(eclat(2)).toBe('tres-faible');
    expect(testConducteur('mine')).toBe(true);
    expect(testConducteur('regle')).toBe(false);
    expect(versMilli(0.15)).toBe(150);
  });
});

describe('Lumière', () => {
  it('source ponctuelle : ombre sans pénombre, agrandie par Thalès', () => {
    expect(ombre({ s: 0, d: 4, D1: 20, D2: 60 })).toEqual({ ombre: 12, penombre: 12, sansOmbre: false });
  });
  it('source étendue : ombre plus petite et pénombre autour', () => {
    const r = ombre({ s: 2, d: 4, D1: 20, D2: 60 });
    expect(r.ombre).toBe(8);
    expect(r.penombre).toBe(16);
  });
  it('réflexion : angle de réflexion = angle d’incidence, image symétrique', () => {
    expect(reflexion(35)).toBe(35);
    expect(imageMiroir([3, 2])).toEqual([3, -2]);
  });
  it('réfraction de l’air vers l’eau : le rayon se rapproche de la normale', () => {
    expect(refraction(0)).toBe(0);
    expect(refraction(30)).toBe(22.1);
    expect(refraction(60, 1, 1.5)).toBe(35.3);
    expect(refraction(60, 1.33, 1)).toBeNull();
  });
});

describe('Mélanges', () => {
  it('le sel dissous passe à travers le filtre ; la distillation donne de l’eau pure', () => {
    expect(separer('salee', 'filtration').separe).toBe(false);
    expect(separer('salee', 'distillation').recupere).toEqual(['eau pure (distillat)']);
    expect(separer('salee', 'evaporation').recupere).toEqual(['sel (cristaux)']);
  });
  it('l’huile, moins dense, est au-dessus ; le sable est retenu par le filtre', () => {
    expect(separer('huileEau', 'ampoule').recupere).toEqual(['eau (en bas)', 'huile (en haut)']);
    expect(separer('sableEau', 'filtration').separe).toBe(true);
    expect(separer('boueuse', 'decantation').separe).toBe(false);
    expect(testSulfateCuivre(true)).toBe('bleu');
  });
});

describe('Chimie : formules, mole, équations', () => {
  it('composition, atomicité, corps simple ou composé', () => {
    expect(composition('C6H12O6')).toEqual({ C: 6, H: 12, O: 6 });
    expect(composition('Ca(OH)2')).toEqual({ Ca: 1, O: 2, H: 2 });
    expect(atomicite('H2O')).toBe(3);
    expect(atomicite('O3')).toBe(3);
    expect(corpsSimple('O2')).toBe(true);
    expect(corpsSimple('CO2')).toBe(false);
    expect(() => composition('Xy2')).toThrow();
    expect(ecrireFormule('Al2O3')).toBe('Al₂O₃');
  });
  it('masses molaires, quantité de matière, volume de gaz, densité', () => {
    expect(masseMolaire('H2O')).toBe(18);
    expect(masseMolaire('CO2')).toBe(44);
    expect(masseMolaire('NaCl')).toBe(58.5);
    expect(masseMolaire('C6H12O6')).toBe(180);
    expect(quantite(36, 'H2O')).toBe(2);
    expect(volumeGaz(0.5)).toBeCloseTo(11.2, 9);
    expect(densiteGaz('CO2')).toBe(1.52);
  });
  it('les coefficients attendus équilibrent chaque équation et conservent la masse', () => {
    for (const eq of Object.values(EQUATIONS)) {
      const c = eq.attendu;
      const r = bilanEquation(
        eq.reactifs.map((f, i) => [f, c[i]]),
        eq.produits.map((f, i) => [f, c[eq.reactifs.length + i]]),
      );
      expect(r.equilibree).toBe(true);
      expect(r.masseReactifs).toBeCloseTo(r.masseProduits, 6);
    }
    const faux = bilanEquation([['H2', 1], ['O2', 1]], [['H2O', 1]]);
    expect(faux.equilibree).toBe(false);
    expect(faux.elements.find((x) => x.element === 'O')).toEqual({ element: 'O', gauche: 2, droite: 1 });
  });
  it('fer et soufre : 7 g de fer pour 4 g de soufre', () => {
    expect(ferEtSoufre(7, 4)).toEqual({ mFeS: 11, resteFe: 0, resteS: 0, limitant: 'aucun' });
    expect(ferEtSoufre(10, 4)).toEqual({ mFeS: 11, resteFe: 3, resteS: 0, limitant: 'S' });
    expect(ferEtSoufre(14, 10).mFeS).toBe(22);
  });
});
