import { describe, expect, it } from 'vitest';
import {
  DUREE_TEST, GROUPES, LISTE_GROUPES, LISTE_MALADES, LISTE_TESTS, MALADES, NUMEROS, POCHES, amas, avance, balancer, basculer, carteJuste, changerPoste, choisirMalade, choisirPoche, choisirPuits, choisirReceveur, construit, croise, deposer, estFait,
  groupeDe, melanger, nommer, nomsJustes, noter, nouvelleGarde, ouvrir, possibles, reaction, sanguinDepart, serumsUtilises, tic, valider, verdict, verifierNoms, verser, verserLigne, type Malade, type Marque, type Sanguin,
} from '../../src/lab-engine/models/groupes/modele';
import { moteurGroupes } from '../../src/lab-engine/models/groupes/moteur';
import { PLACES, antigeneEn } from '../../src/lab-engine/web/svt3d/agglutination';
import { jouer } from './outils-4e';

const passer = (m: Sanguin, s: number) => { for (let i = 0; i < s * 10; i++) m = tic(m, 0.1); return m; };
const tester = (p: Malade, m = sanguinDepart('test')) => { m = deposer(choisirMalade(m, p)); for (const t of LISTE_TESTS) m = verser(m, t); return passer(balancer(m), 9); };
const perfuser = (j: Awaited<ReturnType<typeof jouer>>, r: Malade, p: string) => { j.a.receveur(r); j.a.poche(p); j.a.ouvrir(); for (let i = 0; i < 60; i++) j.a.tic(0.1); };
describe('groupes sanguins (SVT 3e, L9)', () => {
  it('groupes : le plasma contient exactement les anticorps des antigènes absents', () => {
    for (const g of LISTE_GROUPES) {
      expect([...GROUPES[g].antigenes, ...GROUPES[g].anticorps].sort()).toEqual(['A', 'B']);
      expect(amas(GROUPES[g].anticorps, GROUPES[g].antigenes)).toBe(false);
    }
  });
  it('mélanges de 1901 : tableau du cours', () => {
    const table = NUMEROS.map((s) => NUMEROS.map((h) => (croise(s, h) ? '+' : '.')).join(''));
    expect(table).toEqual(['.+..+', '+..++', '++.++', '.+..+', '.....']);
  });
  it('deux sérums suffisent : 1 et 2, mais pas 1 et 4', () => {
    const profils = (l: number[]) => new Map(NUMEROS.map((h) => [l.map((s) => croise(s, h)).join(), groupeDe(h)]));
    expect(profils([1, 2]).size).toBe(4);
    expect(profils([1, 4]).size).toBe(2);
  });
  it('plaque : mélanger une fois, remplir une ligne, vérifier avec des preuves', () => {
    let m = melanger(sanguinDepart());
    expect(estFait(m, 1, 2)).toBe(true);
    expect(melanger(m).refus).toContain('déjà');
    m = verserLigne(m);
    expect([m.puits.length, new Set(m.puits).size]).toEqual([5, 5]);
    expect(verserLigne(m).refus).toContain('ligne');
    expect(verifierNoms(m).refus).toContain('groupe');
    for (const n of NUMEROS) m = nommer(m, n, 'A');
    expect(nomsJustes(verifierNoms(m))).toBe(2);
    m = verserLigne(choisirPuits(m, 2, 1));
    expect(serumsUtilises(m)).toEqual([1, 2]);
    expect(verifierNoms({ ...m, puits: [] }).refus).toContain('preuves');
  });
  it('globule géant : seules quatre combinaisons sur seize existent', () => {
    let bons = 0;
    for (let i = 0; i < 16; i++) {
      let m = sanguinDepart('globule');
      (['A', 'B'] as Marque[]).forEach((x, k) => { if (i & (1 << k)) m = basculer(m, 'antigenes', x); if (i & (4 << k)) m = basculer(m, 'anticorps', x); });
      const c = construit(m); const v = valider(m);
      expect(v.trouves.length === 1).toBe(c.existe);
      if (c.existe) bons++; else expect(v.refus).not.toBe('');
    }
    expect(bons).toBe(4);
  });
  it('antigènes en 3D : chaque globule montre les antigènes de son groupe, et eux seuls', () => {
    for (const g of LISTE_GROUPES) for (const rh of [true, false]) {
      const vus = new Set(PLACES.map((_: unknown, i: number) => antigeneEn(i, GROUPES[g].antigenes, rh)).filter(Boolean));
      expect([...vus].sort()).toEqual([...GROUPES[g].antigenes, ...(rh ? ['D'] : [])].sort());
    }
  });
  it('test : ordre du protocole, témoin toujours négatif, lecture après 35 s', () => {
    let m = sanguinDepart('test');
    expect(verser(m, 'A').refus).toContain('goutte de sang');
    expect(balancer(deposer(m)).refus).toContain('quatre cases');
    expect(noter(m, { g: 'A' }).refus).toContain('Attends');
    m = tester('fatou');
    expect([m.s, m.marche]).toEqual([DUREE_TEST, false]);
    expect([avance(0), avance(8), avance(35)]).toEqual([0, 0, 1]);
    for (const p of LISTE_MALADES) expect(reaction(p, 'T')).toBe(false);
    m = noter(noter(m, { g: 'A' }), { rh: '-' });
    expect(carteJuste(m, 'fatou')).toBe(false);
    expect(carteJuste(noter(m, { rh: '+' }), 'fatou')).toBe(true);
  });
  it('transfusions : règles ABO et rhésus sur les 32 couples', () => {
    expect(Object.fromEntries(LISTE_MALADES.map((r) => [r, possibles(r)]))).toEqual({ fatou: ['O-', 'O+', 'A-', 'A+'], modou: ['O-'], khady: POCHES, samba: ['O-', 'O+', 'B-', 'B+'] });
    expect([verdict('B+', 'fatou'), verdict('O+', 'modou'), verdict('A+', 'modou')]).toEqual(['amas', 'rhesus', 'amas']);
    let m = passer(ouvrir(choisirPoche(choisirReceveur(sanguinDepart('transfusion'), 'samba'), 'AB+')), 6);
    expect(m.essais).toEqual([{ p: 'AB+', r: 'samba' }]);
    m = passer(ouvrir(m), 6);
    expect(m.essais).toHaveLength(1);
    expect(nouvelleGarde(m).essais).toEqual([]);
  });
  it('messages : ils nomment le bon anticorps et respectent le résultat', () => {
    const dire = (m: Sanguin) => moteurGroupes.resoudre(m).resultat.message;
    expect(dire({ ...sanguinDepart('transfusion'), poche: 'B+', receveur: 'fatou', u: 1 })).toContain('anti-B');
    expect(dire({ ...sanguinDepart('transfusion'), poche: 'O+', receveur: 'modou', u: 1 })).toContain('anti-D');
    expect(dire(melanger(sanguinDepart()))).toContain('des amas');
    for (const p of LISTE_MALADES) { const m = tester(p); expect(dire(noter(m, { g: MALADES[p].groupe, rh: MALADES[p].rh }))).toContain('Exact'); }
  });
  it('atelier complet : sept étapes', async () => {
    const j = await jouer('groupes-sanguins-3e');
    j.voirTout();
    for (const n of [1, 2, 3]) j.a.ligne(n);
    for (const n of NUMEROS) j.a.nommer(n, groupeDe(n));
    j.a.verifier(); j.mesurer();
    j.a.poste('globule');
    for (const g of LISTE_GROUPES) { for (const x of ['A', 'B'] as Marque[]) { if (j.m().antigenes[x] !== GROUPES[g].antigenes.includes(x)) j.a.antigene(x); if (j.m().anticorps[x] !== GROUPES[g].anticorps.includes(x)) j.a.anticorps(x); } expect(j.a.valider()).toBe(true); }
    j.mesurer();
    j.a.poste('test');
    for (const p of LISTE_MALADES) { j.a.malade(p); j.a.deposer(); for (const t of LISTE_TESTS) j.a.verser(t); j.a.balancer(); for (let i = 0; i < 90; i++) j.a.tic(0.1); j.a.noter({ g: MALADES[p].groupe, rh: MALADES[p].rh }); }
    j.mesurer();
    j.a.poste('transfusion');
    for (const r of LISTE_MALADES) perfuser(j, r, 'O-');
    perfuser(j, 'fatou', 'B+'); j.mesurer();
    expect(j.reste()).toEqual([]);
  });
  it('défi : deux sérums suffisent, trois sont de trop', async () => {
    const j = await jouer('groupes-sanguins-3e'); const d = j.defi('deux-serums');
    const trouver = () => { for (const n of NUMEROS) j.a.nommer(n, groupeDe(n)); j.a.verifier(); j.mesurer(); };
    for (const n of [1, 2, 3]) j.a.ligne(n);
    trouver(); expect(d().ok).toBe(false);
    j.a.vider(); j.a.ligne(1); j.a.ligne(2); trouver(); expect(d().ok).toBe(true);
  });
  it('défi : une garde sans accident, avec une seule sorte de poche', async () => {
    const j = await jouer('groupes-sanguins-3e'); const d = j.defi('sans-accident');
    perfuser(j, 'fatou', 'A+'); for (const r of ['modou', 'khady', 'samba'] as Malade[]) perfuser(j, r, 'O-');
    j.mesurer(); expect(d().ok).toBe(false);
    j.a.garde(); for (const r of LISTE_MALADES) perfuser(j, r, 'O-');
    j.mesurer(); expect(d().ok).toBe(true);
  });
  it('défi : le malade qui accepte les huit poches', async () => {
    const j = await jouer('groupes-sanguins-3e'); const d = j.defi('receveur-universel');
    for (const p of POCHES) perfuser(j, 'samba', p);
    j.mesurer(); expect(d().ok).toBe(false);
    for (const p of POCHES) perfuser(j, 'khady', p);
    j.mesurer(); expect(d().ok).toBe(true);
  });
  it('changer de poste garde le travail fait', () => {
    const m = changerPoste(verserLigne(sanguinDepart()), 'transfusion');
    expect(changerPoste(m, 'landsteiner').puits).toHaveLength(5);
  });
});
