import { describe, expect, it } from 'vitest';
import {
  DUREE_CURE, DUREE_SERUM, INCUBATION, LISTE_ANTIBIO, LISTE_DISQUES, LISTE_SOINS, LISTE_SOUCHES, PAPIER, SEUIL, aideDepart, basculerPrise, changerPoste, choisirGerme, choisirSoin, choixJustes, etat, gueri, incuber, joursMalade, jourSansFievre, laisserPasser, meilleur,
  memoires, mesurerZone, nbPrises, placerCure, placerJour, placerMois, poser, poserTous, prescrire, preparer, protege, reglerPied, reglerPrises, rencontrer, tauxContact, tauxSoin, tauxVaccin, temperature, tic, total, toxineLibre, vacciner, viserDisque, zone, type Aide,
} from '../../src/lab-engine/models/aide/modele';
import { foule, moteurAide } from '../../src/lab-engine/models/aide/moteur';
import { PLACE, RAYON_BOITE, dessines } from '../../src/lab-engine/web/aide/noms';
import { bebe, epidemie, mere } from '../../src/components/svt/labo3e/aide';
import { jouer } from './outils-4e';

const passer = (m: Aide, s: number) => { for (let i = 0; i < s * 10 && m.marche; i++) m = tic(m, 0.1); return m; };
const max = (f: (t: number) => number, a: number, b: number) => { let x = 0; for (let t = a; t <= b; t += 0.05) x = Math.max(x, f(t)); return x; };
const TOUT = Array(7).fill(true) as boolean[];
type Jeu = Awaited<ReturnType<typeof jouer>>;
const attendre = (j: Jeu, s: number) => { for (let i = 0; i < s * 10; i++) j.a.tic(0.1); };
const boite = (j: Jeu, s: string) => { j.a.souche(s); j.a.poserTous(); j.a.incuber(); attendre(j, 6); for (const d of LISTE_DISQUES) { j.a.viser(d); j.a.pied(zone(s as 'awa', d)); j.a.mesurer(); } };
describe('aide à l’immunité (SVT 3e, L10)', () => {
  it('vaccins : chaque dose donne une réponse plus haute et plus durable', () => {
    expect([max((t) => tauxVaccin([0], t), 0, 60), max((t) => tauxVaccin([0, 1], t), 0, 60), max((t) => tauxVaccin([0, 1, 7], t), 0, 60)].map(Math.round)).toEqual([14, 90, 180]);
    expect(tauxVaccin([0, 1, 7], 60)).toBeGreaterThan(SEUIL);
    expect(tauxVaccin([0, 1, 3], 45)).toBeLessThan(SEUIL);
    expect(tauxVaccin([], 30)).toBe(0);
  });
  it('maladie : 12, 5, 2 ou 0 jours selon la mémoire et le taux', () => {
    expect([joursMalade([], 30), joursMalade([0], 30), joursMalade([0, 1], 30), joursMalade([0, 1, 7], 30)]).toEqual([12, 5, 2, 0]);
    expect(memoires([0, 1], 1.2)).toBe(1);
    expect(tauxContact([0, 1, 7], 40, 40.6)).toBeGreaterThan(3 * tauxContact([], 40, 40.6));
  });
  it('carnet : délai minimal, trois doses, un seul contact par suivi', () => {
    let m = vacciner(aideDepart());
    expect(vacciner(m).refus).toContain('Trop tôt');
    m = vacciner(placerMois(m, 1)); m = vacciner(placerMois(m, 7));
    expect(m.doses).toEqual([0, 1, 7]);
    expect(vacciner(placerMois(m, 12)).refus).toContain('trois doses');
    m = rencontrer(placerMois(m, 30));
    expect(m.contacts).toEqual([{ doses: 3, mois: 30, taux: Math.round(tauxVaccin([0, 1, 7], 30)), jours: 0 }]);
    expect(rencontrer(m).refus).not.toBe('');
    expect(passer(laisserPasser(aideDepart()), 40).t).toBe(60);
  });
  it('sérum et vaccin : seul l’ensemble protège aux deux blessures', () => {
    expect(LISTE_SOINS.map((s) => [protege(s, 1), protege(s, 2)])).toEqual([[false, false], [true, false], [false, true], [true, true]]);
    expect(tauxSoin('serum', 0)).toBe(100);
    expect(tauxSoin('serum', 60)).toBeLessThan(1);
    expect(toxineLibre('rien', 8)).toBeGreaterThan(0.9);
    expect(toxineLibre('deux', 8)).toBe(0);
  });
  it('sérum : quatre étapes de préparation avant de soigner', () => {
    let m = choisirSoin(aideDepart('serum'), 'serum');
    expect(m.refus).toContain('pas encore de sérum');
    for (let i = 0; i < 4; i++) m = preparer(m);
    m = placerJour(choisirSoin(m, 'serum'), DUREE_SERUM);
    expect(m.soins).toEqual(['serum']);
  });
  it('antibiogramme : ordre du protocole, tolérance, choix', () => {
    let m = aideDepart('antibiogramme');
    expect(incuber(poser(m, 'A')).refus).toContain('six disques');
    m = incuber(poserTous(m));
    expect(mesurerZone(m).refus).toContain('24 heures');
    m = passer(m, 10);
    expect([m.h, m.marche]).toEqual([INCUBATION, false]);
    expect(mesurerZone(reglerPied(viserDisque(m, 'A'), 25)).refus).toContain('deux bords');
    expect(prescrire(m, 'A').refus).toContain('cinq zones');
    for (const d of LISTE_ANTIBIO) m = mesurerZone(reglerPied(viserDisque(m, d), zone('awa', d) + 1));
    m = prescrire(prescrire(m, 'C'), 'A');
    expect([choixJustes(m), m.rates]).toEqual([['awa'], 1]);
    expect(LISTE_SOUCHES.map(meilleur)).toEqual(['A', 'D', 'E']);
    for (const s of LISTE_SOUCHES) expect(zone(s, 'T')).toBe(PAPIER);
  });
  it('boîte : les zones claires ne se touchent pas et restent dans la gelée', () => {
    for (const s of LISTE_SOUCHES) for (const d of LISTE_DISQUES) {
      const [x, y] = PLACE[d]; const r = zone(s, d) / 2;
      expect(Math.hypot(x, y) + r).toBeLessThanOrEqual(RAYON_BOITE);
      for (const e of LISTE_DISQUES) if (e !== d) expect(Math.hypot(x - PLACE[e][0], y - PLACE[e][1])).toBeGreaterThan(r + zone(s, e) / 2);
    }
  });
  it('traitement : seuls les sept jours complets guérissent, la fièvre tombe bien avant', () => {
    for (let k = 0; k < 128; k++) { const p = Array.from({ length: 7 }, (_, i) => !!(k & (1 << i))); expect(gueri('bacterie', p)).toBe(k === 127); }
    expect(jourSansFievre('bacterie', TOUT)!).toBeLessThan(3);
    const trois = reglerPrises(aideDepart('traitement'), 3).prises; const [avant, apres] = [etat('bacterie', trois, 0), etat('bacterie', trois, 14)];
    expect(apres.R / total(apres)).toBeGreaterThan(20 * (avant.R / total(avant)));
    // Tableau du cours : un million, environ mille, près de cent mille, plus d'un million.
    expect([0, 3, 7, 10].map((d) => Math.round(Math.log10(total(etat('bacterie', trois, d)))))).toEqual([6, 3, 5, 6]);
    expect([0, 10].map((d) => temperature(total(etat('bacterie', trois, d))).toFixed(1))).toEqual(['39.2', '39.4']);
  });
  it('rhume : l’antibiotique ne change rien', () => {
    for (const t of [0, 2, 4, 6]) expect(etat('virus', TOUT, t)).toEqual(etat('virus', TOUT.map(() => false), t));
    expect(gueri('virus', TOUT)).toBe(true);
    const m = placerCure(choisirGerme(aideDepart('traitement'), 'virus'), DUREE_CURE);
    expect(m.cures[0]).toMatchObject({ germe: 'virus', prises: 7, gueri: true });
  });
  it('pilulier, nombres écrits simplement, microbes dessinés', () => {
    expect(nbPrises(basculerPrise(aideDepart('traitement'), 3).prises)).toBe(6);
    expect([0, 46, 3745, 74000, 1e6, 41e6].map((n) => foule(n).replace(/\s/g, ' '))).toEqual(['0', '46', '3 700', '74 000', '1 million', '41 millions']);
    expect([dessines(0), dessines(1), dessines(1e8)]).toEqual([0, 2, 40]);
  });
  it('messages : ils suivent le résultat du calcul', () => {
    const dire = (m: Aide) => moteurAide.resoudre(m).resultat.message;
    expect(dire(rencontrer(placerMois(aideDepart(), 12)))).toContain('Malade 12 jours');
    expect(dire(placerCure(aideDepart('traitement'), 14))).toContain('Guéri');
    expect(dire(placerCure(reglerPrises(aideDepart('traitement'), 3), 14))).toContain('Rechute');
    expect(dire(placerJour(aideDepart('serum'), 60))).toContain('Aucune protection');
  });
  it('schémas du cours : vaccination du village et anticorps du bébé', () => {
    const tous = (n: number) => new Set(Array.from({ length: 100 }, (_, i) => i).filter((i) => i !== 44).slice(0, n));
    expect([epidemie(new Set()).size, epidemie(tous(99)).size]).toEqual([100, 1]);
    expect(epidemie(new Set([34, 43, 45, 54])).size).toBe(1);
    expect([mere(0), mere(1), mere(2)]).toEqual([10, 5, 2.5]);
    expect([2, 3, 4.5].every((t) => mere(t) + bebe(t) < 4.5)).toBe(true);
    expect([bebe(6) < 4.5, bebe(6.5) >= 4.5]).toEqual([true, true]);
  });
  it('atelier complet : sept étapes', async () => {
    const j = await jouer('aide-immunite-3e');
    j.voirTout();
    j.a.mois(6); j.a.rencontrer(); j.a.nouveau(); j.a.vacciner(); j.a.mois(1); j.a.vacciner(); j.a.mois(7); j.a.vacciner(); j.a.mois(36); j.a.rencontrer(); j.mesurer();
    j.a.poste('serum'); for (let i = 0; i < 4; i++) j.a.preparer(); for (const s of LISTE_SOINS) { j.a.soin(s); j.a.suivre(); attendre(j, 15); } j.mesurer();
    j.a.poste('antibiogramme'); for (const s of LISTE_SOUCHES) { boite(j, s); j.a.prescrire(meilleur(s)); } j.mesurer();
    j.a.poste('traitement'); j.a.suivre(); attendre(j, 12); j.a.prises(3); j.a.suivre(); attendre(j, 12); j.mesurer();
    expect(j.reste()).toEqual([]);
  });
  it('défi : protégé pendant cinq ans', async () => {
    const j = await jouer('aide-immunite-3e'); const d = j.defi('cinq-ans');
    const suivi = (doses: number[]) => { j.a.nouveau(); for (const x of doses) { j.a.mois(x); j.a.vacciner(); } j.a.mois(56); j.a.rencontrer(); j.mesurer(); };
    suivi([0, 1, 3]); expect(d().ok).toBe(false);
    suivi([0, 1, 7]); expect(d().ok).toBe(true);
  });
  it('défi : trois patients, aucune erreur', async () => {
    const j = await jouer('aide-immunite-3e'); const d = j.defi('sans-erreur');
    for (const s of LISTE_SOUCHES) { boite(j, s); expect(d().ok).toBe(false); j.a.prescrire(meilleur(s)); } j.mesurer();
    expect(d().ok).toBe(true);
  });
  it('défi : l’antibiotique et le rhume', async () => {
    const j = await jouer('aide-immunite-3e'); const d = j.defi('rhume');
    j.a.jour(14); j.mesurer(); expect(d().ok).toBe(false);
    j.a.prises(0); j.a.jour(14); j.mesurer(); expect(d().ok).toBe(true);
  });
  it('changer de poste garde le travail fait', () => {
    expect(changerPoste(changerPoste(vacciner(aideDepart()), 'serum'), 'vaccin').doses).toEqual([0]);
  });
});
