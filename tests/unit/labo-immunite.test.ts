import { describe, expect, it } from 'vitest';
import { ETAPES, LISTE_SERUMS, MICROBES, PEAU_REPOS, PHASES, PRIMAIRE, SECONDAIRE, agglutine, anticorps, choisirDefenses, conclure, evolution, immuniteDepart, injecter, issue, jourProtege, laver, melanger, memoire, nommer, nomsJustes, ordreJuste, phaseDe, placerFilm, placerHeure, placerJour, plaie, prelever, ranger, suivrePhago, suivrePlaie, temperaturePeau, tic, verifierOrdre, type Etape, type Phase } from '@/lab-engine/models/immunite/modele';
import { jouer } from './outils-4e';

describe('réponse immunitaire (SVT 3e, L7)', () => {
  it('plaie non lavée : les microbes se multiplient, puis les globules blancs les éliminent', () => {
    const l = evolution('normales', null);
    const pic = l.reduce((a, p, i) => (p.microbes > l[a].microbes ? i : a), 0) / 10;
    expect(pic).toBeGreaterThan(8);
    expect(pic).toBeLessThan(20);
    expect(l[pic * 10].microbes).toBeGreaterThan(50);
    expect(l[480].microbes).toBeLessThan(0.5);
    for (const p of l) { expect(p.microbes).toBeGreaterThanOrEqual(0); expect(p.globules).toBeLessThanOrEqual(1); expect(p.rougeur).toBeLessThanOrEqual(1); }
    expect(temperaturePeau(0)).toBe(PEAU_REPOS);
    expect(temperaturePeau(1)).toBe(37);
  });
  it('la rougeur vient avant le gonflement, et le gonflement avant les globules blancs', () => {
    const [a, b] = [plaie('normales', null, 2), plaie('normales', null, 4)];
    expect(a.rougeur).toBeGreaterThan(a.gonflement);
    expect(b.gonflement).toBeGreaterThan(b.globules);
  });
  it('laver tôt réduit les microbes et l’inflammation ; défenses faibles : l’infection s’étend', () => {
    expect(plaie('normales', 1, 12).microbes).toBeLessThan(plaie('normales', null, 12).microbes / 50);
    expect(plaie('normales', 1, 12).rougeur).toBeLessThan(plaie('normales', null, 12).rougeur / 2);
    expect(issue('faibles', plaie('faibles', null, 48), 48)).toBe('depasse');
    expect(issue('normales', plaie('normales', null, 48), 48)).toBe('gueri');
  });
  it('étapes : cinq, dans l’ordre', () => {
    let m = immuniteDepart();
    expect(verifierOrdre(m).refus).not.toBe('');
    for (const e of ETAPES) m = ranger(m, e);
    expect(ordreJuste(m)).toBe(false);
    expect(ordreJuste(verifierOrdre(m))).toBe(true);
    m = ranger(ranger(m, 'entree'), 'entree');
    expect(ordreJuste(verifierOrdre(m))).toBe(false);
  });
  it('phagocytose : quatre phases nommées au bon moment', () => {
    expect([0, 0.2, 0.5, 0.7, 0.95, 1].map(phaseDe)).toEqual(['approche', 'adhesion', 'ingestion', 'digestion', 'rejet', 'rejet']);
    let m = immuniteDepart('phago');
    expect(nommer(m, 'adhesion').refus).not.toBe('');
    for (const [s, p] of [[0.27, 'adhesion'], [0.48, 'ingestion'], [0.7, 'rejet'], [0.94, 'rejet']] as [number, Phase][]) m = nommer(placerFilm(m, s), p);
    expect(nomsJustes(m)).toEqual(PHASES.filter((p) => p !== 'digestion'));
  });
  it('sérums : un anticorps ne reconnaît que son antigène', () => {
    expect(LISTE_SERUMS.flatMap((s) => MICROBES.filter((x) => agglutine(s, x)).map((x) => s + x))).toEqual(['antiXX', 'antiYY', 'inconnuY']);
    const m = melanger(immuniteDepart('serums'));
    expect(melanger(m).refus).not.toBe('');
    expect(conclure(m, 'Y').refus).not.toBe('');
  });
  it('courbe : réponse primaire, réponse secondaire, spécificité de la mémoire', () => {
    expect(anticorps(5, null, 'X').x).toBe(0);
    expect(anticorps(PRIMAIRE.delai + PRIMAIRE.montee, null, 'X').x).toBeCloseTo(12, 9);
    expect(anticorps(28 + SECONDAIRE.delai + SECONDAIRE.montee, 28, 'X').x).toBeCloseTo(120, 9);
    // Pour Y, injecté pour la première fois au jour 28, la réponse est celle d'un premier contact.
    for (const d of [3, 10, 14, 30]) expect(anticorps(28 + d, 28, 'XY').y).toBe(anticorps(d, null, 'X').x);
    expect(anticorps(40, 28, 'Y').x).toBeLessThan(12);
    expect([memoire(5), memoire(13), memoire(21), memoire(60)]).toEqual([0, 0.5, 1, 1]);
    expect(jourProtege(28, 'X')!).toBeLessThan(jourProtege(null, 'X')!);
  });
  it('garde-fous et horloge', () => {
    expect(laver(laver(placerHeure(immuniteDepart(), 1))).refus).not.toBe('');
    expect(choisirDefenses(placerHeure(immuniteDepart(), 9), 'faibles').t).toBe(0);
    expect(prelever(immuniteDepart('courbe')).refus).not.toBe('');
    let c = injecter(immuniteDepart('courbe'));
    expect(injecter(placerJour(c, 3)).refus).not.toBe('');
    c = injecter(placerJour(c, 28));
    expect(injecter(c).refus).not.toBe('');
    expect(placerJour(c, 3).j).toBe(28);
    for (const [m, fin] of [[suivrePlaie(immuniteDepart()), (x: typeof c) => x.t === 48], [suivrePhago(immuniteDepart('phago')), (x: typeof c) => x.s === 1], [c, (x: typeof c) => x.j === 90]] as const) {
      let x = m;
      for (let i = 0; i < 900; i++) x = tic(x, 0.05);
      expect(fin(x)).toBe(true);
      expect(x.marche).toBe(false);
    }
  });
});

describe('atelier immunite-3e', () => {
  it('protocole complet', async () => {
    const j = await jouer('immunite-3e');
    j.voirTout();
    j.a.heure(14);
    for (const e of ETAPES as Etape[]) j.a.ranger(e);
    j.a.verifier();
    j.mesurer();
    j.a.nouvelle(); j.a.heure(1); j.a.laver(); j.a.heure(12);
    j.mesurer();
    j.a.poste('phago');
    for (const [s, p] of [[0.27, 'adhesion'], [0.48, 'ingestion'], [0.7, 'digestion'], [0.94, 'rejet']] as [number, Phase][]) { j.a.placer(s); j.a.nommer(p); }
    j.mesurer();
    j.a.poste('serums');
    for (const s of ['antiX', 'antiY'] as const) for (const x of MICROBES) { j.a.serum(s); j.a.microbe(x); j.a.melanger(); }
    j.mesurer();
    j.a.poste('courbe');
    j.a.injecter(); j.a.jour(14); j.a.prelever(); j.mesurer();
    j.a.jour(28); j.a.injecter(); j.a.jour(36); j.a.prelever(); j.mesurer();
    j.a.souris(); j.a.rappel('XY'); j.a.injecter(); j.a.jour(28); j.a.injecter(); j.a.jour(40); j.a.prelever(); j.mesurer();
    expect(j.reste()).toEqual([]);
  });
  it('trois défis', async () => {
    let j = await jouer('immunite-3e');
    let d = j.defi('mystere');
    j.a.poste('serums'); j.a.serum('inconnu');
    for (const x of MICROBES) { j.a.microbe(x); j.a.melanger(); }
    j.a.avis('X'); j.mesurer();
    expect(d().ok).toBe(false);
    j.a.avis('Y'); j.mesurer();
    expect(d().ok).toBe(true);
    j = await jouer('immunite-3e');
    d = j.defi('dernier-moment');
    j.a.defenses('faibles'); j.a.heure(10); j.a.laver(); j.a.heure(48); j.mesurer();
    expect(d().ok).toBe(false);
    j.a.nouvelle(); j.a.heure(0.5); j.a.laver(); j.a.heure(48); j.mesurer();
    expect(d().ok).toBe(true);
    j = await jouer('immunite-3e');
    d = j.defi('rappel-trop-tot');
    j.a.poste('courbe'); j.a.injecter(); j.a.jour(10); j.a.injecter(); j.a.jour(19); j.a.prelever(); j.mesurer();
    expect(d().ok).toBe(true);
  });
});
