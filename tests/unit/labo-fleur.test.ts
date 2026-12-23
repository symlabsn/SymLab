import { describe, expect, it } from 'vitest';
import { reproductionFleurs5e } from '../../src/lab-engine/experiences/reproduction-fleurs-5e';
import * as F from '../../src/lab-engine/models/fleur/modele';
import { moteurFleur, resoudreFleur } from '../../src/lab-engine/models/fleur/moteur';
import { LEGENDES } from '../../src/lab-engine/web/fleur/affichage.js';

const debut = F.fleurInitiale;
const demonter = (f: F.FleurMontage) => (['sepale', 'petale', 'etamine'] as const).reduce((x, p) => F.detacher(x, p, true), f);
const tube = (grains: number, heures: number, etranger = false) => F.changerHeures(F.changerEtranger(F.changerGrains(F.changerPoste(debut(), 'tube'), grains), etranger), heures);

describe('fleur : démontage', () => {
  it('se démonte de l’extérieur vers l’intérieur, l’ovaire s’ouvre à la fin', () => {
    let f = debut();
    expect(F.detacher(f, 'petale')).toBe(f);
    expect(F.ouvrirOvaire(f)).toBe(f);
    for (let i = 0; i < 5; i++) f = F.detacher(f, 'sepale');
    expect(f.detachees.sepale).toBe(5);
    expect(F.tourSuivant(f)).toBe('petale');
    f = demonter(debut());
    expect(F.demontee(f)).toBe(true);
    expect(F.ouvrirOvaire(f).ouvert).toBe(true);
    expect(F.remonter(F.ouvrirOvaire(f))).toMatchObject({ ouvert: false, detachees: { sepale: 0, petale: 0, etamine: 0 } });
  });
  it('les rôles justes, et seulement eux, valident la fiche', () => {
    const f = F.PIECES.reduce((x, p) => F.noterRole(x, p, F.ROLE[p]), debut());
    expect(F.rolesJustes(f)).toBe(true);
    expect(F.rolesJustes(F.noterRole(f, 'petale', 'male'))).toBe(false);
    for (const o of F.ORGANES) expect(F.PIECES).toContain(o.piece);
  });
});

describe('fleur : transport du pollen', () => {
  it('distingue pollinisation directe, croisée et autre espèce', () => {
    const porter = (f: F.FleurMontage, de: F.Fleur, vers: F.Fleur) => F.deposerPinceau(F.chargerPinceau(f, de), vers);
    expect(F.deposerPinceau(debut(), 'A').depots).toHaveLength(0);
    let f = porter(debut(), 'A', 'A');
    expect(f.pinceau).toBeNull();
    expect(F.transports(f)).toEqual(['directe']);
    f = F.visiter(f);
    expect(F.typeDepot(f.depots[1])).toBe('croisee');
    f = porter(f, 'C', 'B');
    expect(F.transports(f)).toEqual(['directe', 'croisee', 'etrangere']);
    expect(F.typeDepot({ de: 'C', vers: 'C' })).toBe('directe');
  });
});

describe('fleur : tubes polliniques', () => {
  it('le tube traverse d’abord le style, puis féconde les ovules un par un', () => {
    expect(F.ovulesFecondes(40, 14)).toBe(0);
    expect(F.ovulesFecondes(40, 18)).toBe(18);
    expect(F.ovulesFecondes(40, 19)).toBe(24);
    expect(F.ovulesFecondes(60, F.HEURES_MAX)).toBe(40);
    expect(F.ovulesFecondes(12, F.HEURES_MAX)).toBe(12);
    expect(F.ovulesFecondes(40, F.HEURES_MAX, true)).toBe(0);
    for (let h = 0; h < 30; h++) expect(F.longueurTube(5, h + 1)).toBeGreaterThanOrEqual(F.longueurTube(5, h));
    expect(F.longueurTube(39, 30)).toBeCloseTo(F.TUBE.style + F.TUBE.ovaire, 6);
  });
});

describe('fleur : du pistil au fruit', () => {
  it('la gousse grandit, d’autant plus qu’elle porte de graines ; sans graine, la fleur tombe', () => {
    expect(F.longueurFruit(0, 40)).toBeCloseTo(1.5, 6);
    expect(F.longueurFruit(40, 40)).toBeGreaterThan(48);
    expect(F.longueurFruit(40, 40)).toBeLessThan(50.1);
    expect(F.longueurFruit(20, 10)).toBeLessThan(F.longueurFruit(20, 40));
    for (let s = 0; s < 40; s++) expect(F.longueurFruit(s + 1, 20)).toBeGreaterThanOrEqual(F.longueurFruit(s, 20));
    expect(F.stadeFruit(5, 0).id).toBe('tombee');
    expect([0, 1, 5, 12, 25, 36].map((s) => F.stadeFruit(s, 20).id)).toEqual(['fleur', 'fanee', 'jeune', 'verte', 'mure', 'plantule']);
  });
  it('le fruit suivi garde les ovules fécondés au poste « tube »', () => {
    expect(F.suivreFruit(tube(20, 3)).graines).toBe(20);
    expect(F.suivreFruit(tube(55, 3)).graines).toBe(40);
    expect(F.suivreFruit(tube(20, 30, true)).graines).toBe(0);
  });
});

describe('fleur : lots', () => {
  const l = (castre: boolean, sachet: boolean, apport: F.Apport): F.Lot => ({ castre, sachet, apport });
  it('sans pollen de la même espèce, aucun fruit', () => {
    expect(F.fruitsLot(l(true, true, 'aucun'))).toBe(0);
    expect(F.fruitsLot(l(true, true, 'autre'))).toBe(0);
    expect(F.fruitsLot(l(true, true, 'meme'))).toBe(8);
    expect(F.fruitsLot(l(false, false, 'aucun'))).toBe(6);
    expect(F.fruitsLot(l(false, true, 'aucun'))).toBe(1);
  });
  it('changer un réglage annule la récolte', () => {
    const f = F.recolter(F.reglerLot(debut(), 0, { sachet: true }));
    expect(f.recolte?.map((x) => x.fruits)).toEqual([1, 6]);
    expect(F.reglerLot(f, 1, { sachet: true }).recolte).toBeNull();
  });
});

describe('fleur : expérience', () => {
  const etat = (...m: F.FleurMontage[]) => ({ montage: m.at(-1), mesures: m.map((x, i) => ({ n: i + 1, donnees: moteurFleur.mesurer(x, resoudreFleur(x)) })) }) as never;
  const defi = (id: string) => reproductionFleurs5e.defis.find((d) => d.id === id)!;
  it('les trois défis ont une solution et refusent un essai vide', () => {
    for (const d of reproductionFleurs5e.defis) expect(d.reussi(etat(debut())).ok).toBe(false);
    expect(defi('vingt-graines').reussi(etat(F.changerSemaine(F.suivreFruit(tube(20, 0)), 25))).ok).toBe(true);
    expect(defi('moitie').reussi(etat(tube(40, 19))).ok).toBe(true);
    expect(defi('moitie').reussi(etat(tube(40, 18))).ok).toBe(false);
    const isole = { castre: true, sachet: true } as const;
    const lots = (a: Partial<F.Lot>, b: Partial<F.Lot>) => F.recolter(F.reglerLot(F.reglerLot(F.changerPoste(debut(), 'essai'), 0, a), 1, b));
    expect(defi('espece').reussi(etat(lots({ ...isole, apport: 'meme' }, { ...isole, apport: 'autre' }))).ok).toBe(true);
    expect(defi('espece').reussi(etat(lots({ ...isole, apport: 'meme' }, { apport: 'autre' }))).ok).toBe(false);
  });
  it('chaque légende a un nom et une explication', () => {
    for (const l of Object.values(LEGENDES).flat() as { nom: string; texte: string }[]) expect(l.nom.length * l.texte.length).toBeGreaterThan(50);
  });
});
