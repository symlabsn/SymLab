import { describe, expect, it } from 'vitest';
import { cycleFougere5e } from '../../src/lab-engine/experiences/cycle-fougere-5e';
import * as F from '../../src/lab-engine/models/fougere/modele';
import { moteurFougere, resoudreFougere } from '../../src/lab-engine/models/fougere/moteur';
import { LEGENDES } from '../../src/lab-engine/web/fougere/affichage.js';
import { ARRETS } from '../../src/lab-engine/web/fougere/interactions.js';

const debut = F.fougereInitiale;
const semis = (jour: number, sol = 80) => F.changerJour(F.changerSol(F.changerPoste(debut(), 'prothalle'), sol), jour);
const eau = (f: F.Fougere, n: number) => F.changerGouttes(F.changerPoste(f, 'fecondation'), n);

describe('fougère : plante et sores', () => {
  it('les sores ne se voient que fronde retournée', () => {
    expect(F.toucher(debut(), 'sore').vus).toEqual([]);
    expect(F.toucher(F.retourner(debut()), 'sore').vus).toEqual(['sore']);
    expect(F.toucher(debut(), 'inconnu').vus).toEqual([]);
  });
  it('l’air sec ouvre les sporanges ; ils ne se referment pas', () => {
    expect([95, 75, 74, 65, 35, 20].map(F.sporangesOuverts)).toEqual([0, 0, 1, 10, 40, 40]);
    for (let i = 0; i < F.SPORANGES; i++) expect(F.sporangesOuverts(F.seuil(i))).toBe(i + 1);
    const f = F.changerAir(F.changerAir(debut(), 60), 95);
    expect(resoudreFougere(f)).toMatchObject({ ouverts: 15, spores: 960 });
    expect(resoudreFougere(F.nouveauSore(f)).spores).toBe(0);
  });
});

describe('fougère : semis', () => {
  it('passe de la spore au prothalle mûr en sol humide', () => {
    expect([0, 7, 8, 24, 25, 59, 60, 180].map((j) => F.stade(semis(j)).id)).toEqual(['spore', 'spore', 'filament', 'filament', 'coeur', 'coeur', 'mur', 'mur']);
    for (let a = 0; a < 180; a++) expect(F.largeurProthalle(a + 1)).toBeGreaterThanOrEqual(F.largeurProthalle(a));
    expect(F.largeurProthalle(180)).toBeLessThan(7.01);
  });
  it('le sol sec bloque la germination, le sol peu humide ralentit', () => {
    expect(F.stade(semis(180, 25)).id).toBe('spore');
    expect(F.mature(semis(119, 45))).toBe(false);
    expect(F.mature(semis(120, 45))).toBe(true);
  });
  it('sans fécondation, aucune fougère ; avec, elle grandit', () => {
    expect(F.hauteurFougere(semis(180))).toBe(0);
    const f = eau(semis(60), 2);
    expect(f.fecondeLe).toBe(60);
    expect([70, 80, 130].map((j) => F.stade(F.changerJour(f, j)).id)).toEqual(['oeuf', 'jeune', 'fougere']);
    expect(F.hauteurFougere(F.changerJour(f, 115))).toBe(20);
    // Revenir avant la fécondation montre de nouveau le prothalle.
    expect(F.stade(F.changerJour(f, 40)).id).toBe('coeur');
    expect(F.changerSol(f, 70).fecondeLe).toBeNull();
  });
});

describe('fougère : eau et cycle', () => {
  it('il faut un prothalle mûr et un film d’eau continu', () => {
    expect(F.feconde(eau(semis(60), 0))).toBe(false);
    expect(F.feconde(eau(semis(60), 1))).toBe(false);
    expect(F.feconde(eau(semis(60), 2))).toBe(true);
    expect(F.feconde(eau(semis(50), 3))).toBe(false);
    expect(F.feconde(F.nouveauProthalle(eau(semis(60), 3)))).toBe(false);
  });
  it('le cycle se range dans l’ordre et compte les erreurs', () => {
    let f = F.poserEtape(debut(), 'spores');
    expect(f).toMatchObject({ ordre: 0, erreurs: 1 });
    f = F.CYCLE.reduce((x, c) => F.poserEtape(x, c.id), F.melanger(f));
    expect(F.cycleComplet(f)).toBe(true);
    expect(f.erreurs).toBe(0);
    expect([...F.MELANGE].sort()).toEqual([0, 1, 2, 3, 4, 5]);
  });
  it('le tableau spore ou graine', () => {
    const juste = F.LIGNES.reduce((x, l) => F.noterTableau(F.noterTableau(x, l, 'spore', F.COMPARAISON[l].spore), l, 'graine', F.COMPARAISON[l].graine), debut());
    expect(F.tableauJuste(debut())).toBe(false);
    expect(F.tableauJuste(juste)).toBe(true);
    expect(F.tableauJuste(F.noterTableau(juste, 'reserves', 'spore', 1))).toBe(false);
  });
});

describe('fougère : expérience', () => {
  const etat = (...m: F.Fougere[]) => ({ montage: m.at(-1), mesures: m.map((x, i) => ({ n: i + 1, donnees: moteurFougere.mesurer(x, resoudreFougere(x)) })) }) as never;
  const defi = (id: string) => cycleFougere5e.defis.find((d) => d.id === id)!;
  it('les trois défis ont une solution et refusent un essai vide', () => {
    for (const d of cycleFougere5e.defis) expect(d.reussi(etat(debut())).ok).toBe(false);
    const sore = (v: number) => F.changerAir(F.changerPoste(debut(), 'sore'), v);
    expect(defi('six-cent-quarante').reussi(etat(sore(65))).ok).toBe(true);
    expect(defi('six-cent-quarante').reussi(etat(sore(64))).ok).toBe(false);
    const jeune = (j: number) => F.changerPoste(F.changerJour(eau(semis(60), 2), j), 'prothalle');
    expect(defi('deux-centimetres').reussi(etat(jeune(116))).ok).toBe(true);
    expect(defi('deux-centimetres').reussi(etat(jeune(125))).ok).toBe(false);
    expect(defi('sans-faute').reussi(etat(F.CYCLE.reduce((x, c) => F.poserEtape(x, c.id), F.changerPoste(debut(), 'cycle')))).ok).toBe(true);
  });
  it('les arrêts de « Étape suivante » montrent tous les stades', () => {
    const f = eau(semis(65), 2);
    expect(new Set(ARRETS.map((j: number) => F.stade(F.changerJour(f, j)).id))).toEqual(new Set(['spore', 'filament', 'coeur', 'oeuf', 'jeune', 'fougere']));
  });
  it('chaque légende a un nom et une explication', () => {
    for (const l of Object.values(LEGENDES).flat() as { nom: string; texte: string }[]) expect(l.nom.length * l.texte.length).toBeGreaterThan(50);
  });
});
